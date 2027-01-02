import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Doctor } from '../../doctors/entities/doctor.entity';

@Entity('specialties')
export class Specialty {
  @PrimaryGeneratedColumn() id: number;
  @Column({ length: 100 }) name: string;
  @Column({ length: 120, unique: true }) slug: string;
  @Column({ type: 'text', nullable: true }) description: string | null;
  @OneToMany(() => Doctor, (d) => d.specialty) doctors: Doctor[];
}
