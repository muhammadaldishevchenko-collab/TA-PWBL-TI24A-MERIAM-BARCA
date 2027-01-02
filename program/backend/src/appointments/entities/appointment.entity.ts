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
import { Doctor } from '../../doctors/entities/doctor.entity';
import { Schedule } from '../../schedules/entities/schedule.entity';

@Index('uq_active_slot', ['scheduleId', 'appointmentDate', 'slotTime'], {
  unique: true,
  where: `"status" <> 'cancelled'`,
})
@Entity('appointments')
export class Appointment {
  @PrimaryGeneratedColumn() id: number;
  @Column({ length: 20, unique: true }) bookingCode: string;

  @Column() scheduleId: number;
  @ManyToOne(() => Schedule, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'schedule_id' })
  schedule: Relation<Schedule>;

  @Column() doctorId: number;
  @ManyToOne(() => Doctor, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'doctor_id' })
  doctor: Relation<Doctor>;

  @Column({ type: 'date' }) appointmentDate: string;
  @Column({ type: 'time' }) slotTime: string;
  @Column() queueNumber: number;

  @Column({ length: 150 }) patientName: string;
  @Column({ length: 20 }) patientPhone: string;
  @Column({ type: 'text', nullable: true }) complaint: string | null;

  @Column({ type: 'varchar', length: 20, default: BookingStatus.PENDING })
  status: BookingStatus;

  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
