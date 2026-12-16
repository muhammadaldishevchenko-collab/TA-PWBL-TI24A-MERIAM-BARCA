export type ServiceRequestType = 'konsultasi' | 'home_care' | 'darurat' | 'penunjang';

export interface CreateServiceRequestPayload {
  type: ServiceRequestType;
  patientName: string;
  phone: string;
  message: string;
}