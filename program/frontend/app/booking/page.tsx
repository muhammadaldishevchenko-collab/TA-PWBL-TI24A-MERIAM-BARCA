import { Suspense } from 'react';
import BookingForm from '@/components/booking/BookingForm';
import PageHeader from '@/components/PageHeader';
import { Skeleton } from '@/components/ui/skeleton';

export default function BookingPage() {
  return (
    <>
      <PageHeader title="Booking Janji Temu" subtitle="Pesan jadwal dokter tanpa antre" />
      <div className="mx-auto max-w-xl px-4 py-10">
        <Suspense fallback={<Skeleton className="h-96 w-full" />}>
          <BookingForm />
        </Suspense>
      </div>
    </>
  );
}