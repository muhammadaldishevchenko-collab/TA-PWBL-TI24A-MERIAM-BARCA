'use client';
import { useState } from 'react';
import EmptyState from '@/components/feedback/EmptyState';
import ErrorState from '@/components/feedback/ErrorState';
import PageHeader from '@/components/PageHeader';
import AppointmentResult from '@/components/cek-booking/AppointmentResult';
import McuBookingResult from '@/components/cek-booking/McuBookingResult';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { useAppointment } from '@/lib/hook/use-appointments';
import { useMcuBooking } from '@/lib/hook/use-mcu';

export default function CekBookingPage() {
  const [input, setInput] = useState('');
  const [code, setCode] = useState('');

  const isMcu = code.startsWith('MCU-');
  const isAppt = code.startsWith('HSD-');
  const mcu = useMcuBooking(isMcu ? code : undefined);
  const appt = useAppointment(isAppt ? code : undefined);

  const loading = mcu.isLoading || appt.isLoading;
  const error = mcu.error ?? appt.error;
  const unknownCode = code !== '' && !isMcu && !isAppt;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCode(input.trim().toUpperCase());
  };

  return (
    <>
      <PageHeader title="Cek Status Booking" subtitle="Masukkan kode booking janji temu (HSD-...) atau MCU (MCU-...)" />
      <div className="mx-auto max-w-2xl px-4 py-10">
        <form onSubmit={onSubmit} className="flex gap-2">
          <Input placeholder="Contoh: HSD-2026-K7M2" value={input} onChange={(e) => setInput(e.target.value)} />
          <Button type="submit" disabled={!input.trim()}>Cari</Button>
        </form>

        {unknownCode && <div className="mt-6"><EmptyState title="Kode tidak dikenali" description="Kode diawali HSD- (janji temu) atau MCU- (paket MCU)." /></div>}
        {loading && <Skeleton className="mt-6 h-48 w-full" />}
        {error && !loading && (
          <div className="mt-6">
            <ErrorState message={error.message} />
          </div>
        )}
        {mcu.booking && <McuBookingResult booking={mcu.booking} />}
        {appt.appointment && <AppointmentResult booking={appt.appointment} />}
      </div>
    </>
  );
}