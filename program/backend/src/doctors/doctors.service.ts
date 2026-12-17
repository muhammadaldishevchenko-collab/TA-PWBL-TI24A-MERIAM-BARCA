import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QueryDoctorDto } from './dto/query-doctor.dto';
import { Doctor } from './entities/doctor.entity';

@Injectable()
export class DoctorsService {
  constructor(@InjectRepository(Doctor) private repo: Repository<Doctor>) {}

  findAll(q: QueryDoctorDto) {
    const qb = this.repo
      .createQueryBuilder('d')
      .leftJoinAndSelect('d.specialty', 's')
      .leftJoinAndSelect('d.schedules', 'sc')
      .where('d.isActive = true');

    if (q.search) qb.andWhere('d.name ILIKE :search', { search: `%${q.search}%` });
    if (q.specialty) qb.andWhere('s.slug = :specialty', { specialty: q.specialty });
    if (q.day !== undefined) {
      qb.andWhere('d.id IN (SELECT doctor_id FROM schedules WHERE day_of_week = :day)', { day: q.day });
    }
    return qb.orderBy('d.name', 'ASC').addOrderBy('sc.dayOfWeek', 'ASC').getMany();
  }

  // method detail ditambahkan DI BAWAH sini
}