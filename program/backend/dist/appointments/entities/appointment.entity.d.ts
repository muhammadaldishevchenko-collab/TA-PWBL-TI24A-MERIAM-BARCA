import { type Relation } from 'typeorm';
import { BookingStatus } from '../../common/enums';
import { Doctor } from '../../doctors/entities/doctor.entity';
import { Schedule } from '../../schedules/entities/schedule.entity';
export declare class Appointment {
    id: number;
    bookingCode: string;
    scheduleId: number;
    schedule: Relation<Schedule>;
    doctorId: number;
    doctor: Relation<Doctor>;
    appointmentDate: string;
    slotTime: string;
    queueNumber: number;
    patientName: string;
    patientPhone: string;
    complaint: string | null;
    status: BookingStatus;
    createdAt: Date;
    updatedAt: Date;
}
