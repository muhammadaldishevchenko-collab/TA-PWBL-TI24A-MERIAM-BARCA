import { CreateServiceRequestDto } from './dto/create-service-request.dto';
import { ServiceRequestsService } from './service-requests.service';
export declare class ServiceRequestsController {
    private readonly service;
    constructor(service: ServiceRequestsService);
    create(dto: CreateServiceRequestDto): Promise<import("./entities/service-request.entity").ServiceRequest>;
    findAll(): Promise<import("./entities/service-request.entity").ServiceRequest[]>;
}
