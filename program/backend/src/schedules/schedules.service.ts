import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, Repository } from 'typeorm';
import { QueryScheduleDto } from './dto/query-schedule.dto';
import { Schedule } from './entities/schedule.entity';

@Injectable()
export class SchedulesService {
  constructor(@InjectRepository(Schedule) private repo: Repository<Schedule>) {}

  findAll(q: QueryScheduleDto) {
    const where: FindOptionsWhere<Schedule> = {};
    if (q.doctorId) where.doctorId = q.doctorId;
    if (q.day !== undefined) where.dayOfWeek = q.day;
    return this.repo.find({
      where,
      relations: { doctor: true },
      order: { dayOfWeek: 'ASC', startTime: 'ASC' },
    });
  }
}
