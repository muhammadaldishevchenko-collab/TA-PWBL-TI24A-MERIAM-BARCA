import { QueryScheduleDto } from './dto/query-schedule.dto';
import { SchedulesService } from './schedules.service';
export declare class SchedulesController {
    private readonly service;
    constructor(service: SchedulesService);
    findAll(query: QueryScheduleDto): Promise<import("./entities/schedule.entity").Schedule[]>;
}
