'use client';
import { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import DoctorCard from '@/components/doctors/DoctorCard';
import DoctorFilters, { EMPTY_FILTER } from '@/components/doctors/DoctorFilters';
import { useDebounce } from '@/lib/hook/use-debounce';
import DoctorCardSkeleton from '@/components/doctors/DoctorCardSkeleton';
import ErrorState from '@/components/feedback/ErrorState';
import EmptyState from '@/components/feedback/EmptyState';
import { useDoctors } from '@/lib/hook/use-doctors';

export default function DokterPage() {
  const [filter, setFilter] = useState(EMPTY_FILTER);
  const search = useDebounce(filter.search);

  const { doctors, isLoading, error, mutate } = useDoctors({
    search: search || undefined,
    specialty: filter.specialty === 'all' ? undefined : filter.specialty,
    day: filter.day === 'all' ? undefined : Number(filter.day),
    
    
  });

  return (
    <>
      <PageHeader title="Cari Dokter" subtitle="Direktori dokter dan jadwal praktik" />
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-10">
        <DoctorFilters value={filter} onChange={setFilter} />
        {error && <ErrorState message={error.message} onRetry={() => mutate()} />}
        {isLoading && (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => <DoctorCardSkeleton key={n} />)}
          </div>
        )}
        {doctors && doctors.length === 0 && (
  <EmptyState title="Dokter tidak ditemukan" description="Coba ubah kata kunci atau filter Anda." />
)}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {doctors?.map((d) => <DoctorCard key={d.id} doctor={d} />)}
        </div>
      </div>
    </>
  );
}