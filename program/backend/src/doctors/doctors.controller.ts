import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { DoctorsService } from './doctors.service';
import { QueryDoctorDto } from './dto/query-doctor.dto';

@Controller('doctors')
export class DoctorsController {
  constructor(private readonly service: DoctorsService) {}

  @Get()
  findAll(@Query() query: QueryDoctorDto) {
    return this.service.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }
}
