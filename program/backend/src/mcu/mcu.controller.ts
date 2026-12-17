import { Controller, Get, Param, Query } from '@nestjs/common';
import { QueryMcuDto } from './dto/query-mcu.dto';
import { McuService } from './mcu.service';

@Controller('mcu')
export class McuController {
  constructor(private readonly service: McuService) {}

  @Get()
  findAll(@Query() query: QueryMcuDto) {
    return this.service.findAllPackages(query);
  }

  @Get(':slug')
  findOne(@Param('slug') slug: string) {
    return this.service.findPackageBySlug(slug);
  }
}
