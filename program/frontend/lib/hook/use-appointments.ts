import useSWR from 'swr';
import { buildUrl } from '../fetcher';
import type { Appointment, Availability } from '../types/appointment';

export function useAvailability(scheduleId?: number, date?: string) {
  const key = scheduleId && date ? buildUrl('/appointments/availability', { scheduleId, date }) : null;
  const { data, error, isLoading, mutate } = useSWR<Availability>(key);
  return { availability: data, error, isLoading, mutate };
}

export function useAppointment(code?: string) {
  const { data, error, isLoading } = useSWR<Appointment>(code ? `/appointments/${code}` : null);
  return { appointment: data, error, isLoading };
}
