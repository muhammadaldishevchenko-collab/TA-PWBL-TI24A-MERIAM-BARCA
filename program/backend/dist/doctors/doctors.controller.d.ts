import { DoctorsService } from './doctors.service';
import { QueryDoctorDto } from './dto/query-doctor.dto';
export declare class DoctorsController {
    private readonly service;
    constructor(service: DoctorsService);
    findAll(query: QueryDoctorDto): Promise<import("./entities/doctor.entity").Doctor[]>;
    findOne(id: number): Promise<import("./entities/doctor.entity").Doctor>;
}
