import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Not, Repository } from 'typeorm';
import { DAY_NAMES_ID, MAX_DAYS_AHEAD } from '../common/constants';
import { BookingStatus } from '../common/enums';
import { generateBookingCode } from '../common/utils/booking-code';
import { normalizePhone } from '../common/utils/phone';
import {
  addDays,
  dayOfWeekOf,
  generateSlots,
  isPastSlot,
  isRealDate,
  todayStr,
} from '../common/utils/time';
import { Doctor } from '../doctors/entities/doctor.entity';
import { Schedule } from '../schedules/entities/schedule.entity';
import { CancelAppointmentDto } from './dto/cancel-appointment.dto';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { QueryAvailabilityDto } from './dto/query-availability.dto';
import { Appointment } from './entities/appointment.entity';

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment) private repo: Repository<Appointment>,
    @InjectRepository(Schedule) private scheduleRepo: Repository<Schedule>,
    private dataSource: DataSource, // dipakai untuk transaksi
  ) {}

  // N16: Dipakai oleh cek ketersediaan DAN pembuatan booking
  private assertBookableDate(schedule: Schedule, date: string) {
    if (!isRealDate(date)) throw new BadRequestException('Tanggal tidak valid');
    const today = todayStr();
    if (date < today)
      throw new BadRequestException(
        'Tanggal kunjungan tidak boleh di masa lalu',
      );
    if (date > addDays(today, MAX_DAYS_AHEAD)) {
      throw new BadRequestException(
        `Booking maksimal ${MAX_DAYS_AHEAD} hari ke depan`,
      );
    }
    const day = dayOfWeekOf(date);
    if (day !== schedule.dayOfWeek) {
      throw new BadRequestException(
        `Dokter hanya praktik hari ${DAY_NAMES_ID[schedule.dayOfWeek]}, tanggal ini jatuh pada hari ${DAY_NAMES_ID[day]}`,
      );
    }
  }

  // N17: service cek ketersediaan slot
  async getAvailability(q: QueryAvailabilityDto) {
    const schedule = await this.scheduleRepo.findOneBy({ id: q.scheduleId });
    if (!schedule)
      throw new NotFoundException('Jadwal praktik tidak ditemukan');
    this.assertBookableDate(schedule, q.date);

    // booking AKTIF saja (yang dibatalkan tidak menghabiskan slot/kuota)
    const active = await this.repo.find({
      where: {
        scheduleId: schedule.id,
        appointmentDate: q.date,
        status: Not(BookingStatus.CANCELLED),
      },
    });
    const taken = new Set(active.map((a) => a.slotTime.slice(0, 5)));
    const remaining = Math.max(schedule.quota - active.length, 0);

    const slots = generateSlots(
      schedule.startTime,
      schedule.endTime,
      schedule.slotMinutes,
    ).map((time) => ({
      time,
      available: remaining > 0 && !taken.has(time) && !isPastSlot(q.date, time),
    }));

    return {
      scheduleId: schedule.id,
      date: q.date,
      startTime: schedule.startTime,
      endTime: schedule.endTime,
      quota: schedule.quota,
      booked: active.length,
      remaining,
      slots,
    };
  }

  // N20, N21, N22, N23: transaksi + kunci jadwal + validasi slot + kuota + antrean
  private createOnce(dto: CreateAppointmentDto): Promise<string> {
    return this.dataSource.transaction(async (manager) => {
      // Kunci baris jadwal ini. Request lain untuk jadwal yang sama menunggu di sini.
      const schedule = await manager.findOne(Schedule, {
        where: { id: dto.scheduleId },
        lock: { mode: 'pessimistic_write' },
      });
      if (!schedule)
        throw new NotFoundException('Jadwal praktik tidak ditemukan');

      const doctor = await manager.findOne(Doctor, {
        where: { id: schedule.doctorId, isActive: true },
      });
      if (!doctor) throw new NotFoundException('Dokter tidak tersedia');

      this.assertBookableDate(schedule, dto.appointmentDate);

      // N21: validasi slot waktu
      const validSlots = generateSlots(
        schedule.startTime,
        schedule.endTime,
        schedule.slotMinutes,
      );
      if (!validSlots.includes(dto.slotTime)) {
        throw new BadRequestException('Jam tersebut bukan slot praktik dokter');
      }
      if (isPastSlot(dto.appointmentDate, dto.slotTime)) {
        throw new BadRequestException('Jam tersebut sudah lewat');
      }

      // N22: cek kuota harian
      const activeCount = await manager.count(Appointment, {
        where: {
          scheduleId: schedule.id,
          appointmentDate: dto.appointmentDate,
          status: Not(BookingStatus.CANCELLED),
        },
      });
      if (activeCount >= schedule.quota) {
        throw new ConflictException(
          'Kuota praktik pada tanggal ini sudah penuh',
        );
      }

      // N23: nomor antrean & simpan
      const row = await manager
        .createQueryBuilder(Appointment, 'a')
        .select('COALESCE(MAX(a.queueNumber), 0)', 'max')
        .where('a.scheduleId = :sid AND a.appointmentDate = :d', {
          sid: schedule.id,
          d: dto.appointmentDate,
        })
        .getRawOne<{ max: string }>();
      const queueNumber = Number(row?.max ?? 0) + 1;

      const saved = await manager.save(
        manager.create(Appointment, {
          bookingCode: generateBookingCode('HSD'),
          scheduleId: schedule.id,
          doctorId: schedule.doctorId,
          appointmentDate: dto.appointmentDate,
          slotTime: dto.slotTime,
          queueNumber,
          patientName: dto.patientName.trim(),
          patientPhone: dto.patientPhone.trim(),
          complaint: dto.complaint?.trim() || null,
          status: BookingStatus.PENDING,
        }),
      );
      return saved.bookingCode;
    });
  }

  // N24: method create + coba ulang kode kembar
  async create(dto: CreateAppointmentDto) {
    let code: string | null = null;

    for (let attempt = 0; attempt < 5; attempt++) {
      try {
        code = await this.createOnce(dto);
        break;
      } catch (e: any) {
        if (e?.code !== '23505') throw e;

        if (e.constraint === 'uq_active_slot') {
          throw new ConflictException(
            'Slot ini baru saja dipesan pasien lain. Silakan pilih slot lain.',
          );
        }
      }
    }
    if (!code)
      throw new InternalServerErrorException(
        'Gagal membuat kode booking, silakan coba lagi',
      );
    return this.findByCode(code);
  }

  // N26: service cari booking by kode
  async findByCode(code: string) {
    const booking = await this.repo.findOne({
      where: { bookingCode: code.toUpperCase() },
      relations: { doctor: { specialty: true }, schedule: true },
    });
    if (!booking) throw new NotFoundException('Kode booking tidak ditemukan');
    return booking;
  }

  // N28: service batalkan booking
  async cancel(code: string, dto: CancelAppointmentDto) {
    await this.dataSource.transaction(async (manager) => {
      const booking = await manager.findOne(Appointment, {
        where: { bookingCode: code.toUpperCase() },
        lock: { mode: 'pessimistic_write' },
      });
      if (!booking) throw new NotFoundException('Kode booking tidak ditemukan');

      if (
        normalizePhone(booking.patientPhone) !==
        normalizePhone(dto.patientPhone)
      ) {
        throw new ForbiddenException(
          'Nomor HP tidak cocok dengan data booking',
        );
      }
      if (
        booking.status !== BookingStatus.PENDING &&
        booking.status !== BookingStatus.CONFIRMED
      ) {
        throw new BadRequestException(
          `Booking berstatus "${booking.status}" tidak dapat dibatalkan`,
        );
      }
      booking.status = BookingStatus.CANCELLED;
      await manager.save(booking);
    });
    return this.findByCode(code);
  }
}
