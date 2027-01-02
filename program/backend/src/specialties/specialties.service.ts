import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Specialty } from './entities/specialty.entity';

@Injectable()
export class SpecialtiesService {
  constructor(
    @InjectRepository(Specialty) private repo: Repository<Specialty>,
  ) {}

  findAll() {
    return this.repo.find({ order: { name: 'ASC' } });
  }

  async findBySlug(slug: string) {
    const specialty = await this.repo.findOne({
      where: { slug },
      relations: { doctors: true },
    });
    if (!specialty) throw new NotFoundException('Poli tidak ditemukan');
    return specialty;
  }
}
