import { Controller, Get, Query } from '@nestjs/common';
import { DoctorsService } from './doctors.service';
import { QueryDoctorDto } from './dto/query-doctor.dto';

@Controller('doctors')
export class DoctorsController {
  constructor(private readonly service: DoctorsService) {}

  @Get()
  findAll(@Query() query: QueryDoctorDto) {
    return this.service.findAll(query);
  }
}