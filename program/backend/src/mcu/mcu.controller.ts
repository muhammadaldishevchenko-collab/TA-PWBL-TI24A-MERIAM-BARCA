import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { CreateMcuBookingDto } from './dto/create-mcu-booking.dto';
import { QueryMcuDto } from './dto/query-mcu.dto';
import { McuService } from './mcu.service';

@Controller('mcu')
export class McuController {
  constructor(private readonly service: McuService) {}

  @Get()
  findAll(@Query() query: QueryMcuDto) {
    return this.service.findAllPackages(query);
  }

  @Post('bookings')
  createBooking(@Body() dto: CreateMcuBookingDto) {
    return this.service.createBooking(dto);
  }

  @Get('bookings/:code')
  findBooking(@Param('code') code: string) {
    return this.service.findBookingByCode(code);
  }

  @Get(':slug')
  findOne(@Param('slug') slug: string) {
    return this.service.findPackageBySlug(slug);
  }
}
