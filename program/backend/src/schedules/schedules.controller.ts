import { Controller, Get, Query } from '@nestjs/common';
import { QueryScheduleDto } from './dto/query-schedule.dto';
import { SchedulesService } from './schedules.service';

@Controller('schedules')
export class SchedulesController {
  constructor(private readonly service: SchedulesService) {}

  @Get()
  findAll(@Query() query: QueryScheduleDto) {
    return this.service.findAll(query);
  }
}
