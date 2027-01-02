import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { AppointmentsService } from './appointments.service';
import { CancelAppointmentDto } from './dto/cancel-appointment.dto';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { QueryAvailabilityDto } from './dto/query-availability.dto';

@Controller('appointments')
export class AppointmentsController {
  constructor(private readonly service: AppointmentsService) {}

  @Get('availability')
  getAvailability(@Query() query: QueryAvailabilityDto) {
    return this.service.getAvailability(query);
  }

  @Post()
  create(@Body() dto: CreateAppointmentDto) {
    return this.service.create(dto);
  }

  @Get(':code')
  findOne(@Param('code') code: string) {
    return this.service.findByCode(code);
  }

  @Patch(':code/cancel')
  cancel(
    @Param('code') code: string,
    @Body() dto: CancelAppointmentDto,
  ) {
    return this.service.cancel(code, dto);
  }
}
