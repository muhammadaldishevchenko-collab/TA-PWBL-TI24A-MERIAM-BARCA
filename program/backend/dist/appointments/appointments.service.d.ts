import { DataSource, Repository } from 'typeorm';
import { Schedule } from '../schedules/entities/schedule.entity';
import { Appointment } from './entities/appointment.entity';
export declare class AppointmentsService {
    private repo;
    private scheduleRepo;
    private dataSource;
    constructor(repo: Repository<Appointment>, scheduleRepo: Repository<Schedule>, dataSource: DataSource);
}
