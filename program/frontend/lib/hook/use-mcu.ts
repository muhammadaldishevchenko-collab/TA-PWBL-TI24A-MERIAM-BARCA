import useSWR from 'swr';
import type { McuBooking, McuPackage } from '../types/mcu';

export function useMcuPackages() {
  const { data, error, isLoading } = useSWR<McuPackage[]>('/mcu');
  return { packages: data, error, isLoading };
}

export function useMcuPackage(slug?: string) {
  const { data, error, isLoading } = useSWR<McuPackage>(slug ? `/mcu/${slug}` : null);
  return { pkg: data, error, isLoading };
}

export function useMcuBooking(code?: string) {
  const { data, error, isLoading } = useSWR<McuBooking>(code ? `/mcu/bookings/${code}` : null);
  return { booking: data, error, isLoading };
}