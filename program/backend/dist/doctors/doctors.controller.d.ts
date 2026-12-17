import { DoctorsService } from './doctors.service';
export declare class DoctorsController {
    private readonly service;
    constructor(service: DoctorsService);
    findOne(id: number): Promise<import("./entities/doctor.entity").Doctor>;
}
