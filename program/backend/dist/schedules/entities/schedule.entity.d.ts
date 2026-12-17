import { type Relation } from 'typeorm';
import { Doctor } from '../../doctors/entities/doctor.entity';
export declare class Schedule {
    id: number;
    doctorId: number;
    doctor: Relation<Doctor>;
    dayOfWeek: number;
    startTime: string;
    endTime: string;
    slotMinutes: number;
    quota: number;
}
