import { Repository } from 'typeorm';
import { Specialty } from './entities/specialty.entity';
export declare class SpecialtiesService {
    private repo;
    constructor(repo: Repository<Specialty>);
    findAll(): Promise<Specialty[]>;
    findBySlug(slug: string): Promise<Specialty>;
}
