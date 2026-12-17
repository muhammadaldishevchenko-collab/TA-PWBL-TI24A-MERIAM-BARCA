import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { McuBooking } from './entities/mcu-booking.entity';
import { McuPackage } from './entities/mcu-package.entity';
import { McuController } from './mcu.controller';
import { McuService } from './mcu.service';

@Module({
  imports: [TypeOrmModule.forFeature([McuPackage, McuBooking])],
  controllers: [McuController],
  providers: [McuService],
})
export class McuModule {}
