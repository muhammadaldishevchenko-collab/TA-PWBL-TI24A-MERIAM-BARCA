import type { Doctor, Schedule } from './doctor';

export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface Appointment {
  id: number;
  bookingCode: string;
  scheduleId: number;
  schedule?: Schedule;
  doctorId: number;
  doctor?: Doctor;
  appointmentDate: string; // 'YYYY-MM-DD'
  slotTime: string;        // '08:00:00'
  queueNumber: number;
  patientName: string;
  patientPhone: string;
  complaint: string | null;
  status: BookingStatus;
  createdAt: string;
}

export interface SlotInfo { time: string; available: boolean }

export interface Availability {
  scheduleId: number;
  date: string;
  startTime: string;
  endTime: string;
  quota: number;
  booked: number;
  remaining: number;
  slots: SlotInfo[];
}

export interface CreateAppointmentPayload {
  scheduleId: number;
  appointmentDate: string;
  slotTime: string; // 'HH:mm'
  patientName: string;
  patientPhone: string;
  complaint?: string;
}
