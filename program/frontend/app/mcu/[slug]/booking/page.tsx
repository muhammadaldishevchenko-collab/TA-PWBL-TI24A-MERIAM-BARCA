'use client';
import { useParams } from 'next/navigation';
import PageHeader from '@/components/PageHeader';
import McuBookingForm from '@/components/mcu/McuBookingForm';
import ErrorState from '@/components/feedback/ErrorState';
import { Skeleton } from '@/components/ui/skeleton';
import { formatRupiah } from '@/lib/format';
import { useMcuPackage } from '@/lib/hook/use-mcu';

export default function McuBookingPage() {
  const { slug } = useParams<{ slug: string }>();
  const { pkg, error, isLoading } = useMcuPackage(slug);

  return (
    <>
      <PageHeader title="Booking Paket MCU" subtitle={pkg ? `${pkg.name} · ${formatRupiah(pkg.price)}` : undefined} />
      <div className="mx-auto max-w-xl px-4 py-10">
        {isLoading && <Skeleton className="h-96 w-full" />}
        {error && <ErrorState message={error.message} />}
        {pkg && <McuBookingForm pkg={pkg} />}
      </div>
    </>
  );
}