import { Repository } from 'typeorm';
import { QueryScheduleDto } from './dto/query-schedule.dto';
import { Schedule } from './entities/schedule.entity';
export declare class SchedulesService {
    private repo;
    constructor(repo: Repository<Schedule>);
    findAll(q: QueryScheduleDto): Promise<Schedule[]>;
}
