import { Repository } from 'typeorm';
import { CreateServiceRequestDto } from './dto/create-service-request.dto';
import { ServiceRequest } from './entities/service-request.entity';
export declare class ServiceRequestsService {
    private repo;
    constructor(repo: Repository<ServiceRequest>);
    create(dto: CreateServiceRequestDto): Promise<ServiceRequest>;
    findAll(): Promise<ServiceRequest[]>;
}
