import { Repository } from 'typeorm';
import { QueryDoctorDto } from './dto/query-doctor.dto';
import { Doctor } from './entities/doctor.entity';
export declare class DoctorsService {
    private repo;
    constructor(repo: Repository<Doctor>);
    findAll(q: QueryDoctorDto): Promise<Doctor[]>;
    findOne(id: number): Promise<Doctor>;
}
