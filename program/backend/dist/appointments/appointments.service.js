"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppointmentsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const constants_1 = require("../common/constants");
const enums_1 = require("../common/enums");
const booking_code_1 = require("../common/utils/booking-code");
const phone_1 = require("../common/utils/phone");
const time_1 = require("../common/utils/time");
const doctor_entity_1 = require("../doctors/entities/doctor.entity");
const schedule_entity_1 = require("../schedules/entities/schedule.entity");
const appointment_entity_1 = require("./entities/appointment.entity");
let AppointmentsService = class AppointmentsService {
    repo;
    scheduleRepo;
    dataSource;
    constructor(repo, scheduleRepo, dataSource) {
        this.repo = repo;
        this.scheduleRepo = scheduleRepo;
        this.dataSource = dataSource;
    }
    assertBookableDate(schedule, date) {
        if (!(0, time_1.isRealDate)(date))
            throw new common_1.BadRequestException('Tanggal tidak valid');
        const today = (0, time_1.todayStr)();
        if (date < today)
            throw new common_1.BadRequestException('Tanggal kunjungan tidak boleh di masa lalu');
        if (date > (0, time_1.addDays)(today, constants_1.MAX_DAYS_AHEAD)) {
            throw new common_1.BadRequestException(`Booking maksimal ${constants_1.MAX_DAYS_AHEAD} hari ke depan`);
        }
        const day = (0, time_1.dayOfWeekOf)(date);
        if (day !== schedule.dayOfWeek) {
            throw new common_1.BadRequestException(`Dokter hanya praktik hari ${constants_1.DAY_NAMES_ID[schedule.dayOfWeek]}, tanggal ini jatuh pada hari ${constants_1.DAY_NAMES_ID[day]}`);
        }
    }
    async getAvailability(q) {
        const schedule = await this.scheduleRepo.findOneBy({ id: q.scheduleId });
        if (!schedule)
            throw new common_1.NotFoundException('Jadwal praktik tidak ditemukan');
        this.assertBookableDate(schedule, q.date);
        const active = await this.repo.find({
            where: {
                scheduleId: schedule.id,
                appointmentDate: q.date,
                status: (0, typeorm_2.Not)(enums_1.BookingStatus.CANCELLED),
            },
        });
        const taken = new Set(active.map((a) => a.slotTime.slice(0, 5)));
        const remaining = Math.max(schedule.quota - active.length, 0);
        const slots = (0, time_1.generateSlots)(schedule.startTime, schedule.endTime, schedule.slotMinutes).map((time) => ({
            time,
            available: remaining > 0 && !taken.has(time) && !(0, time_1.isPastSlot)(q.date, time),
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
    createOnce(dto) {
        return this.dataSource.transaction(async (manager) => {
            const schedule = await manager.findOne(schedule_entity_1.Schedule, {
                where: { id: dto.scheduleId },
                lock: { mode: 'pessimistic_write' },
            });
            if (!schedule)
                throw new common_1.NotFoundException('Jadwal praktik tidak ditemukan');
            const doctor = await manager.findOne(doctor_entity_1.Doctor, {
                where: { id: schedule.doctorId, isActive: true },
            });
            if (!doctor)
                throw new common_1.NotFoundException('Dokter tidak tersedia');
            this.assertBookableDate(schedule, dto.appointmentDate);
            const validSlots = (0, time_1.generateSlots)(schedule.startTime, schedule.endTime, schedule.slotMinutes);
            if (!validSlots.includes(dto.slotTime)) {
                throw new common_1.BadRequestException('Jam tersebut bukan slot praktik dokter');
            }
            if ((0, time_1.isPastSlot)(dto.appointmentDate, dto.slotTime)) {
                throw new common_1.BadRequestException('Jam tersebut sudah lewat');
            }
            const activeCount = await manager.count(appointment_entity_1.Appointment, {
                where: {
                    scheduleId: schedule.id,
                    appointmentDate: dto.appointmentDate,
                    status: (0, typeorm_2.Not)(enums_1.BookingStatus.CANCELLED),
                },
            });
            if (activeCount >= schedule.quota) {
                throw new common_1.ConflictException('Kuota praktik pada tanggal ini sudah penuh');
            }
            const row = await manager
                .createQueryBuilder(appointment_entity_1.Appointment, 'a')
                .select('COALESCE(MAX(a.queueNumber), 0)', 'max')
                .where('a.scheduleId = :sid AND a.appointmentDate = :d', {
                sid: schedule.id,
                d: dto.appointmentDate,
            })
                .getRawOne();
            const queueNumber = Number(row?.max ?? 0) + 1;
            const saved = await manager.save(manager.create(appointment_entity_1.Appointment, {
                bookingCode: (0, booking_code_1.generateBookingCode)('HSD'),
                scheduleId: schedule.id,
                doctorId: schedule.doctorId,
                appointmentDate: dto.appointmentDate,
                slotTime: dto.slotTime,
                queueNumber,
                patientName: dto.patientName.trim(),
                patientPhone: dto.patientPhone.trim(),
                complaint: dto.complaint?.trim() || null,
                status: enums_1.BookingStatus.PENDING,
            }));
            return saved.bookingCode;
        });
    }
    async create(dto) {
        let code = null;
        for (let attempt = 0; attempt < 5; attempt++) {
            try {
                code = await this.createOnce(dto);
                break;
            }
            catch (e) {
                if (e?.code !== '23505')
                    throw e;
                if (e.constraint === 'uq_active_slot') {
                    throw new common_1.ConflictException('Slot ini baru saja dipesan pasien lain. Silakan pilih slot lain.');
                }
            }
        }
        if (!code)
            throw new common_1.InternalServerErrorException('Gagal membuat kode booking, silakan coba lagi');
        return this.findByCode(code);
    }
    async findByCode(code) {
        const booking = await this.repo.findOne({
            where: { bookingCode: code.toUpperCase() },
            relations: { doctor: { specialty: true }, schedule: true },
        });
        if (!booking)
            throw new common_1.NotFoundException('Kode booking tidak ditemukan');
        return booking;
    }
    async cancel(code, dto) {
        await this.dataSource.transaction(async (manager) => {
            const booking = await manager.findOne(appointment_entity_1.Appointment, {
                where: { bookingCode: code.toUpperCase() },
                lock: { mode: 'pessimistic_write' },
            });
            if (!booking)
                throw new common_1.NotFoundException('Kode booking tidak ditemukan');
            if ((0, phone_1.normalizePhone)(booking.patientPhone) !==
                (0, phone_1.normalizePhone)(dto.patientPhone)) {
                throw new common_1.ForbiddenException('Nomor HP tidak cocok dengan data booking');
            }
            if (booking.status !== enums_1.BookingStatus.PENDING &&
                booking.status !== enums_1.BookingStatus.CONFIRMED) {
                throw new common_1.BadRequestException(`Booking berstatus "${booking.status}" tidak dapat dibatalkan`);
            }
            booking.status = enums_1.BookingStatus.CANCELLED;
            await manager.save(booking);
        });
        return this.findByCode(code);
    }
};
exports.AppointmentsService = AppointmentsService;
exports.AppointmentsService = AppointmentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(appointment_entity_1.Appointment)),
    __param(1, (0, typeorm_1.InjectRepository)(schedule_entity_1.Schedule)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.DataSource])
], AppointmentsService);
//# sourceMappingURL=appointments.service.js.map