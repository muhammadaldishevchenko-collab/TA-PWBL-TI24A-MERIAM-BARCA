import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ServiceRequestStatus, ServiceRequestType } from '../../common/enums';

@Entity('service_requests')
export class ServiceRequest {
  @PrimaryGeneratedColumn() id: number;
  @Column({ type: 'varchar', length: 20 }) type: ServiceRequestType;
  @Column({ length: 150 }) patientName: string;
  @Column({ length: 20 }) phone: string;
  @Column({ type: 'text' }) message: string;
  @Column({ type: 'varchar', length: 20, default: ServiceRequestStatus.NEW })
  status: ServiceRequestStatus;
  @CreateDateColumn() createdAt: Date;
}
