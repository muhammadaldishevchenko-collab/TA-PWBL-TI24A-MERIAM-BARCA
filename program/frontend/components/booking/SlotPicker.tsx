'use client';
import ErrorState from '@/components/feedback/ErrorState';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useAvailability } from '@/lib/hook/use-appointments';

interface Props {
  scheduleId?: number;
  date?: string;
  value: string;
  onChange: (time: string) => void;
}

export default function SlotPicker({ scheduleId, date, value, onChange }: Props) {
  const { availability, error, isLoading, mutate } = useAvailability(scheduleId, date);

  if (!scheduleId || !date) {
    return <p className="text-sm text-gray-500">Pilih jadwal dan tanggal terlebih dahulu.</p>;
  }
  if (isLoading) {
    return <div className="grid grid-cols-4 gap-2">{Array.from({ length: 8 }, (_, i) => <Skeleton key={i} className="h-9" />)}</div>;
  }
  if (error) return <ErrorState message={error.message} onRetry={() => mutate()} />;
  if (!availability) return null;

  return (
    <div>
      <p className="mb-2 text-sm text-gray-600">
        Sisa kuota: <b>{availability.remaining}</b> dari {availability.quota} pasien
      </p>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {availability.slots.map((s) => (
          <Button key={s.time} type="button" disabled={!s.available}
            variant={value === s.time ? 'default' : 'outline'} onClick={() => onChange(s.time)}>
            {s.time}
          </Button>
        ))}
      </div>
    </div>
  );
}