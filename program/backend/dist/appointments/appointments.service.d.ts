import { DataSource, Repository } from 'typeorm';
import { Schedule } from '../schedules/entities/schedule.entity';
import { CancelAppointmentDto } from './dto/cancel-appointment.dto';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { QueryAvailabilityDto } from './dto/query-availability.dto';
import { Appointment } from './entities/appointment.entity';
export declare class AppointmentsService {
    private repo;
    private scheduleRepo;
    private dataSource;
    constructor(repo: Repository<Appointment>, scheduleRepo: Repository<Schedule>, dataSource: DataSource);
    private assertBookableDate;
    getAvailability(q: QueryAvailabilityDto): Promise<{
        scheduleId: number;
        date: string;
        startTime: string;
        endTime: string;
        quota: number;
        booked: number;
        remaining: number;
        slots: {
            time: string;
            available: boolean;
        }[];
    }>;
    private createOnce;
    create(dto: CreateAppointmentDto): Promise<Appointment>;
    findByCode(code: string): Promise<Appointment>;
    cancel(code: string, dto: CancelAppointmentDto): Promise<Appointment>;
}
