import useSWR from 'swr';
import { buildUrl } from '../fetcher';
import type { Doctor, Specialty } from '../types/doctor';

export function useDoctors(params: { search?: string; specialty?: string; day?: number } = {}) {
  const { data, error, isLoading, mutate } = useSWR<Doctor[]>(buildUrl('/doctors', params));
  return { doctors: data, error, isLoading, mutate };
}

export function useDoctor(id?: number) {
  const { data, error, isLoading } = useSWR<Doctor>(id ? `/doctors/${id}` : null);
  return { doctor: data, error, isLoading };
}

export function useSpecialties() {
  const { data, error, isLoading } = useSWR<Specialty[]>('/specialties');
  return { specialties: data, error, isLoading };
}