import { ServiceRequestType } from '../../common/enums';
export declare class CreateServiceRequestDto {
    type: ServiceRequestType;
    patientName: string;
    phone: string;
    message: string;
}
