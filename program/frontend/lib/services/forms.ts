import { api } from '../axios';
import type { CreateMcuBookingPayload, McuBooking } from '../types/mcu';
import type { CreateServiceRequestPayload } from '../types/service-request';

export async function createMcuBooking(payload: CreateMcuBookingPayload) {
  const { data } = await api.post<McuBooking>('/mcu/bookings', payload);
  return data;
}

export async function createServiceRequest(payload: CreateServiceRequestPayload) {
  const { data } = await api.post('/service-requests', payload);
  return data;
}