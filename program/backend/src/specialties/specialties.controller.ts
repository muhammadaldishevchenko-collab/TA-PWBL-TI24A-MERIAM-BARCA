import { Controller, Get, Param } from '@nestjs/common';
import { SpecialtiesService } from './specialties.service';

@Controller('specialties')
export class SpecialtiesController {
  constructor(private readonly service: SpecialtiesService) {}

  @Get() findAll() {
    return this.service.findAll();
  }
  @Get(':slug') findOne(@Param('slug') slug: string) {
    return this.service.findBySlug(slug);
  }
}
