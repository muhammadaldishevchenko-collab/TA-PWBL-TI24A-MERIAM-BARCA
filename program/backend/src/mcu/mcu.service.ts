import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QueryMcuDto } from './dto/query-mcu.dto';
import { McuBooking } from './entities/mcu-booking.entity';
import { McuPackage } from './entities/mcu-package.entity';

@Injectable()
export class McuService {
  constructor(
    @InjectRepository(McuPackage) private pkgRepo: Repository<McuPackage>,
    @InjectRepository(McuBooking) private bookingRepo: Repository<McuBooking>,
  ) {}

  findAllPackages(q: QueryMcuDto) {
    const qb = this.pkgRepo.createQueryBuilder('p').where('p.isActive = true');
    if (q.search) qb.andWhere('p.name ILIKE :s', { s: `%${q.search}%` });
    return qb.orderBy('p.price', 'ASC').getMany();
  }

  async findPackageBySlug(slug: string) {
    const pkg = await this.pkgRepo.findOneBy({ slug, isActive: true });
    if (!pkg) throw new NotFoundException('Paket MCU tidak ditemukan');
    return pkg;
  }

  async findBookingByCode(code: string) {
    const booking = await this.bookingRepo.findOne({
      where: { bookingCode: code.toUpperCase() },
      relations: { mcuPackage: true },
    });
    if (!booking) throw new NotFoundException('Kode booking MCU tidak ditemukan');
    return booking;
  }
}
