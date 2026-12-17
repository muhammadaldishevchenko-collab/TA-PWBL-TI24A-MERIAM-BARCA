import { ServiceRequestStatus, ServiceRequestType } from '../../common/enums';
export declare class ServiceRequest {
    id: number;
    type: ServiceRequestType;
    patientName: string;
    phone: string;
    message: string;
    status: ServiceRequestStatus;
    createdAt: Date;
}
