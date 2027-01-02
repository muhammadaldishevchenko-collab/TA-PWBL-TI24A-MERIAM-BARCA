import {
  BadRequestException, ConflictException, ForbiddenException, Injectable,
  InternalServerErrorException, NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Not, Repository } from 'typeorm';
import { DAY_NAMES_ID, MAX_DAYS_AHEAD } from '../common/constants';
import { BookingStatus } from '../common/enums';
import { generateBookingCode } from '../common/utils/booking-code';
import { normalizePhone } from '../common/utils/phone';
import { addDays, dayOfWeekOf, generateSlots, isPastSlot, isRealDate, todayStr } from '../common/utils/time';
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

  private assertBookableDate(dateStr: string): void {
    if (!isRealDate(dateStr)) {
      throw new BadRequestException('Tanggal tidak valid');
    }
    const today = todayStr();
    if (dateStr < today) {
      throw new BadRequestException('Tidak bisa booking untuk tanggal yang sudah lewat');
    }
    const maxDate = addDays(today, MAX_DAYS_AHEAD);
    if (dateStr > maxDate) {
      throw new BadRequestException(`Booking maksimal H+${MAX_DAYS_AHEAD} dari hari ini`);
    }
  }

  async getAvailability(query: QueryAvailabilityDto) {
    this.assertBookableDate(query.date);

    const schedule = await this.scheduleRepo.findOne({
      where: { id: query.scheduleId },
      relations: ['doctor', 'doctor.specialty'],
    });
    if (!schedule) throw new NotFoundException('Jadwal praktik tidak ditemukan');

    const dayOfWeek = dayOfWeekOf(query.date);
    if (schedule.dayOfWeek !== dayOfWeek) {
      return {
        scheduleId: schedule.id,
        date: query.date,
        dayName: DAY_NAMES_ID[dayOfWeek],
        isOpen: false,
        reason: `Dokter tidak praktik pada hari ${DAY_NAMES_ID[dayOfWeek]}`,
        slotDurationMinutes: schedule.slotMinutes,
        quotaPerSlot: schedule.quota,
        slots: [],
      };
    }

    const activeBookings = await this.repo.find({
      where: {
        scheduleId: schedule.id,
        appointmentDate: query.date,
        status: Not(BookingStatus.CANCELLED),
      },
      select: ['slotTime'],
    });

    const countBySlot = new Map<string, number>();
    for (const b of activeBookings) {
      countBySlot.set(b.slotTime, (countBySlot.get(b.slotTime) ?? 0) + 1);
    }

    const allSlots = generateSlots(schedule.startTime, schedule.endTime, schedule.slotMinutes);

    const slots = allSlots.map((time) => {
      const booked = countBySlot.get(time) ?? 0;
      const isPast = isPastSlot(query.date, time);
      const remaining = Math.max(0, schedule.quota - booked);
      return {
        time,
        booked,
        quota: schedule.quota,
        remaining,
        isPast,
        available: !isPast && remaining > 0,
      };
    });

    return {
      scheduleId: schedule.id,
      date: query.date,
      dayName: DAY_NAMES_ID[dayOfWeek],
      isOpen: true,
      slotDurationMinutes: schedule.slotMinutes,
      quotaPerSlot: schedule.quota,
      slots,
    };
  }

  async create(dto: CreateAppointmentDto) {
    this.assertBookableDate(dto.appointmentDate);

    const schedule = await this.scheduleRepo.findOne({
      where: { id: dto.scheduleId },
      relations: ['doctor', 'doctor.specialty'],
    });
    if (!schedule) throw new NotFoundException('Jadwal praktik tidak ditemukan');

    const dayOfWeek = dayOfWeekOf(dto.appointmentDate);
    if (schedule.dayOfWeek !== dayOfWeek) {
      throw new BadRequestException(`Dokter tidak praktik pada hari ${DAY_NAMES_ID[dayOfWeek]}`);
    }

    const validSlots = generateSlots(schedule.startTime, schedule.endTime, schedule.slotMinutes);
    if (!validSlots.includes(dto.slotTime)) {
      throw new BadRequestException('Jam slot tidak tersedia pada jadwal ini');
    }

    if (isPastSlot(dto.appointmentDate, dto.slotTime)) {
      throw new BadRequestException('Jam slot sudah lewat');
    }

    const phoneNormalized = normalizePhone(dto.patientPhone);

    return this.dataSource.transaction(async (manager) => {
      // Lock baris jadwal untuk mencegah race condition saat booking bersamaan
      const lockedSchedule = await manager.findOne(Schedule, {
        where: { id: schedule.id },
        lock: { mode: 'pessimistic_write' },
      });
      if (!lockedSchedule) throw new NotFoundException('Jadwal praktik tidak ditemukan');

      const existingSameSlot = await manager.find(Appointment, {
        where: {
          scheduleId: schedule.id,
          appointmentDate: dto.appointmentDate,
          slotTime: dto.slotTime,
          status: Not(BookingStatus.CANCELLED),
        },
        select: ['patientPhone'],
      });
      const hasDuplicatePhone = existingSameSlot.some(
        (b) => normalizePhone(b.patientPhone) === phoneNormalized,
      );
      if (hasDuplicatePhone) {
        throw new ConflictException('Nomor HP ini sudah terdaftar pada slot yang sama');
      }

      const bookedCount = existingSameSlot.length;
      if (bookedCount >= lockedSchedule.quota) {
        throw new ConflictException('Kuota slot sudah penuh');
      }

      let bookingCode = generateBookingCode('HSD');
      for (let i = 0; i < 5; i++) {
        const exists = await manager.findOne(Appointment, { where: { bookingCode } });
        if (!exists) break;
        bookingCode = generateBookingCode('HSD');
      }

      const entity = manager.create(Appointment, {
        bookingCode,
        scheduleId: schedule.id,
        doctorId: schedule.doctorId,
        appointmentDate: dto.appointmentDate,
        slotTime: dto.slotTime,
        queueNumber: bookedCount + 1,
        patientName: dto.patientName.trim(),
        patientPhone: dto.patientPhone.trim(),
        complaint: dto.complaint?.trim() || null,
        status: BookingStatus.PENDING,
      });

      try {
        const saved = await manager.save(Appointment, entity);
        return {
          ...saved,
          doctor: schedule.doctor,
          schedule,
        };
      } catch (err: any) {
        if (err?.code === '23505') {
          throw new ConflictException('Slot baru saja terisi, silakan pilih slot lain');
        }
        throw new InternalServerErrorException('Gagal menyimpan pendaftaran');
      }
    });
  }

  async findByCode(bookingCode: string) {
    const normalizedCode = bookingCode.trim().toUpperCase();
    const appointment = await this.repo.findOne({
      where: { bookingCode: normalizedCode },
      relations: ['doctor', 'doctor.specialty', 'schedule'],
    });
    if (!appointment) {
      throw new NotFoundException('Kode booking tidak ditemukan');
    }
    return appointment;
  }

  async cancel(bookingCode: string, dto: CancelAppointmentDto) {
    const appointment = await this.findByCode(bookingCode);

    if (normalizePhone(appointment.patientPhone) !== normalizePhone(dto.patientPhone)) {
      throw new ForbiddenException('Nomor HP tidak cocok dengan data booking');
    }

    if (appointment.status === BookingStatus.CANCELLED) {
      throw new ConflictException('Booking sudah dibatalkan sebelumnya');
    }

    if (appointment.status === BookingStatus.COMPLETED) {
      throw new BadRequestException('Booking yang sudah selesai tidak dapat dibatalkan');
    }

    appointment.status = BookingStatus.CANCELLED;
    return this.repo.save(appointment);
  }
}
