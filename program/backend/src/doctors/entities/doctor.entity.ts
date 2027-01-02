import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { Specialty } from '../../specialties/entities/specialty.entity';
import { Schedule } from '../../schedules/entities/schedule.entity';

@Entity('doctors')
export class Doctor {
  @PrimaryGeneratedColumn() id: number;
  @Column({ length: 150 }) name: string;
  @Column({ type: 'varchar', length: 255, nullable: true }) photoUrl:
    string | null;
  @Column({ type: 'text', nullable: true }) bio: string | null;
  @Column({ default: true }) isActive: boolean;

  @Column() specialtyId: number;
  @ManyToOne(() => Specialty, (s) => s.doctors, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'specialty_id' })
  specialty: Relation<Specialty>;

  @OneToMany(() => Schedule, (s: Schedule) => s.doctor) schedules: Schedule[];
}
