import { SpecialtiesService } from './specialties.service';
export declare class SpecialtiesController {
    private readonly service;
    constructor(service: SpecialtiesService);
    findAll(): Promise<import("./entities/specialty.entity").Specialty[]>;
    findOne(slug: string): Promise<import("./entities/specialty.entity").Specialty>;
}
