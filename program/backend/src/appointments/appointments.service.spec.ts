import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { BookingStatus } from '../common/enums';
import { addDays, todayStr } from '../common/utils/time';
import { Doctor } from '../doctors/entities/doctor.entity';
import { Schedule } from '../schedules/entities/schedule.entity';
import { AppointmentsService } from './appointments.service';
import { Appointment } from './entities/appointment.entity';

describe('AppointmentsService', () => {
  let service: AppointmentsService;

  const mockRepo = {
    find: jest.fn(),
    findOne: jest.fn(),
    save: jest.fn(),
  };

  const mockScheduleRepo = {
    findOne: jest.fn(),
    findOneBy: jest.fn(),
  };

  const qb = {
    select: jest.fn().mockReturnThis(),
    where: jest.fn().mockReturnThis(),
    getRawOne: jest.fn(),
  };

  const manager = {
    findOne: jest.fn(),
    find: jest.fn(),
    count: jest.fn(),
    createQueryBuilder: jest.fn(() => qb),
    create: jest.fn((_, data) => data),
    save: jest.fn(async (_, data) => ({ id: 1, ...data })),
  };

  const mockDataSource = {
    transaction: jest.fn(async (cb) => cb(manager)),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const moduleRef = await Test.createTestingModule({
      providers: [
        AppointmentsService,
        { provide: getRepositoryToken(Appointment), useValue: mockRepo },
        { provide: getRepositoryToken(Schedule), useValue: mockScheduleRepo },
        { provide: DataSource, useValue: mockDataSource },
      ],
    }).compile();

    service = moduleRef.get(AppointmentsService);
  });

  it('menolak tanggal booking yang sudah lewat', async () => {
    mockScheduleRepo.findOneBy.mockResolvedValue({
      id: 1,
      dayOfWeek: 1,
      startTime: '08:00',
      endTime: '10:00',
      slotMinutes: 30,
      quota: 2,
    });

    await expect(
      service.getAvailability({ scheduleId: 1, date: '2020-01-01' }),
    ).rejects.toThrow(BadRequestException);
  });

  it('menolak ketersediaan jika hari tidak sesuai jadwal dokter', async () => {
    mockScheduleRepo.findOneBy.mockResolvedValue({
      id: 1,
      dayOfWeek: 1, // Senin
      startTime: '08:00',
      endTime: '10:00',
      slotMinutes: 30,
      quota: 2,
    });

    await expect(
      service.getAvailability({ scheduleId: 1, date: '2027-01-02' }), // Sabtu
    ).rejects.toThrow(BadRequestException);
  });

  it('menolak booking jika kuota slot sudah penuh dalam transaksi', async () => {
    const tomorrow = addDays(todayStr(), 1);
    const dayOfWeek = new Date(`${tomorrow}T00:00:00`).getDay();

    manager.findOne.mockImplementation(async (entity: any) => {
      if (entity === Schedule) {
        return {
          id: 1,
          doctorId: 10,
          dayOfWeek,
          startTime: '08:00',
          endTime: '10:00',
          slotMinutes: 30,
          quota: 1,
        };
      }
      if (entity === Doctor) return { id: 10, isActive: true };
      return null;
    });
    manager.count.mockResolvedValue(1);

    await expect(
      service.create({
        scheduleId: 1,
        appointmentDate: tomorrow,
        slotTime: '08:00',
        patientName: 'Budi',
        patientPhone: '081234567890',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('menolak pembatalan jika nomor HP tidak cocok', async () => {
    manager.findOne.mockResolvedValueOnce({
      bookingCode: 'HSD-2027-ABCD',
      patientPhone: '081234567890',
      status: BookingStatus.PENDING,
    });

    await expect(
      service.cancel('HSD-2027-ABCD', { patientPhone: '089999999999' }),
    ).rejects.toThrow(ForbiddenException);
  });

  it('melempar NotFoundException jika kode booking tidak ada', async () => {
    manager.findOne.mockResolvedValueOnce(null);
    await expect(service.findByCode('HSD-2027-NONE')).rejects.toThrow(
      NotFoundException,
    );
  });
});
