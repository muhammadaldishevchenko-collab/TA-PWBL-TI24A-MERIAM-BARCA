import { AppointmentsService } from './appointments.service';
import { CancelAppointmentDto } from './dto/cancel-appointment.dto';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { QueryAvailabilityDto } from './dto/query-availability.dto';
export declare class AppointmentsController {
    private readonly service;
    constructor(service: AppointmentsService);
    getAvailability(query: QueryAvailabilityDto): Promise<{
        scheduleId: number;
        date: string;
        startTime: string;
        endTime: string;
        quota: number;
        booked: number;
        remaining: number;
        slots: {
            time: string;
            available: boolean;
        }[];
    }>;
    create(dto: CreateAppointmentDto): Promise<import("./entities/appointment.entity").Appointment>;
    findOne(code: string): Promise<import("./entities/appointment.entity").Appointment>;
    cancel(code: string, dto: CancelAppointmentDto): Promise<import("./entities/appointment.entity").Appointment>;
}
