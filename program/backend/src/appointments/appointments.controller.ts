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

  @Get('code/:bookingCode')
  findByCode(@Param('bookingCode') bookingCode: string) {
    return this.service.findByCode(bookingCode);
  }

  @Patch(':bookingCode/cancel')
  cancel(
    @Param('bookingCode') bookingCode: string,
    @Body() dto: CancelAppointmentDto,
  ) {
    return this.service.cancel(bookingCode, dto);
  }
}
