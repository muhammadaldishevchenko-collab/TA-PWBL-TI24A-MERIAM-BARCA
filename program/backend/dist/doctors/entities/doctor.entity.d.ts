import { type Relation } from 'typeorm';
import { Specialty } from '../../specialties/entities/specialty.entity';
import { Schedule } from '../../schedules/entities/schedule.entity';
export declare class Doctor {
    id: number;
    name: string;
    photoUrl: string | null;
    bio: string | null;
    isActive: boolean;
    specialtyId: number;
    specialty: Relation<Specialty>;
    schedules: Schedule[];
}
