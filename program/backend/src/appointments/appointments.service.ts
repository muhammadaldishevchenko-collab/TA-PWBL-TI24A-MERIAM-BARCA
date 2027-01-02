import {
  BadRequestException, ConflictException, ForbiddenException,
  Injectable, InternalServerErrorException, NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Not, Repository } from 'typeorm';
import { DAY_NAMES_ID, MAX_DAYS_AHEAD } from '../common/constants';
import { BookingStatus } from '../common/enums';
import { generateBookingCode } from '../common/utils/booking-code';
import { normalizePhone } from '../common/utils/phone';
import { addDays, dayOfWeekOf, generateSlots, isPastSlot, isRealDate, todayStr } from '../common/utils/time';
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
}
