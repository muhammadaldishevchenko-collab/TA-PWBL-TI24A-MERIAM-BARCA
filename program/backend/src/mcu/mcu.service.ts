import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BookingStatus } from '../common/enums';
import { generateBookingCode } from '../common/utils/booking-code';
import { CreateMcuBookingDto } from './dto/create-mcu-booking.dto';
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
    if (!booking)
      throw new NotFoundException('Kode booking MCU tidak ditemukan');
    return booking;
  }

  async createBooking(dto: CreateMcuBookingDto) {
    const pkg = await this.pkgRepo.findOneBy({
      id: dto.mcuPackageId,
      isActive: true,
    });
    if (!pkg) throw new NotFoundException('Paket MCU tidak ditemukan');

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (new Date(dto.plannedDate) < today) {
      throw new BadRequestException(
        'Tanggal rencana pemeriksaan tidak boleh di masa lalu',
      );
    }

    for (let i = 0; i < 5; i++) {
      try {
        const booking = this.bookingRepo.create({
          ...dto,
          bookingCode: generateBookingCode('MCU'),
          status: BookingStatus.PENDING,
        });
        const saved = await this.bookingRepo.save(booking);
        return this.findBookingByCode(saved.bookingCode);
      } catch (e: any) {
        if (e?.code !== '23505') throw e;
      }
    }
    throw new InternalServerErrorException(
      'Gagal membuat kode booking, silakan coba lagi',
    );
  }
}
