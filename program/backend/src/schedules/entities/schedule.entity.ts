import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';

import { Doctor } from '../../doctors/entities/doctor.entity';

@Entity('schedules')
export class Schedule {
  @PrimaryGeneratedColumn() id: number;

  @Column() doctorId: number;
  @ManyToOne(() => Doctor, (d) => d.schedules, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'doctor_id' })
  doctor: Relation<Doctor>;

  @Column({ type: 'smallint' }) dayOfWeek: number; // 0=Minggu, 1=Senin, ... 6=Sabtu
  @Column({ type: 'time' }) startTime: string;
  @Column({ type: 'time' }) endTime: string;
  @Column({ default: 30 }) slotMinutes: number;
  @Column({ default: 8 }) quota: number; // maksimal pasien per hari praktik
}
