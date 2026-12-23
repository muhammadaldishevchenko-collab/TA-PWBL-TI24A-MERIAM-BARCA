import { api } from '../axios';
import type { Appointment, CreateAppointmentPayload } from '../types/appointment';

export async function createAppointment(payload: CreateAppointmentPayload) {
  const { data } = await api.post<Appointment>('/appointments', payload);
  return data;
}

export async function cancelAppointment(code: string, patientPhone: string) {
  const { data } = await api.patch<Appointment>(`/appointments/${code}/cancel`, { patientPhone });
  return data;
}
