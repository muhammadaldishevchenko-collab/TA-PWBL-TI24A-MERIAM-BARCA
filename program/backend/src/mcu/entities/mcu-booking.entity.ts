import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';
import { BookingStatus } from '../../common/enums';
import { McuPackage } from './mcu-package.entity';

@Entity('mcu_bookings')
export class McuBooking {
  @PrimaryGeneratedColumn() id: number;
  @Column({ length: 20, unique: true }) bookingCode: string;

  @Column() mcuPackageId: number;
  @ManyToOne(() => McuPackage, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'mcu_package_id' })
  mcuPackage: Relation<McuPackage>;

  @Column({ type: 'date' }) plannedDate: string;
  @Column({ length: 150 }) patientName: string;
  @Column({ length: 20 }) patientPhone: string;
  @Column({ type: 'varchar', length: 150, nullable: true }) patientEmail:
    string | null;
  @Column({ type: 'text', nullable: true }) notes: string | null;

  @Column({ type: 'varchar', length: 20, default: BookingStatus.PENDING })
  status: BookingStatus;

  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
