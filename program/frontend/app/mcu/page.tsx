'use client';
import { mutate } from 'swr';
import EmptyState from '@/components/feedback/EmptyState';
import ErrorState from '@/components/feedback/ErrorState';
import PageHeader from '@/components/PageHeader';
import McuCard from '@/components/mcu/McuCard';
import McuCardSkeleton from '@/components/mcu/McuCardSkeleton';
import { useMcuPackages } from '@/lib/hook/use-mcu';

export default function McuPage() {
  const { packages, isLoading, error } = useMcuPackages();

  return (
    <>
      <PageHeader title="Paket Medical Check Up" subtitle="Kenali kesehatan Anda lebih dini" />
      <div className="mx-auto max-w-7xl px-4 py-10">
        {isLoading && (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => <McuCardSkeleton key={n} />)}
          </div>
        )}
        {error && <ErrorState message={error.message} onRetry={() => mutate('/mcu')} />}
        {packages && packages.length === 0 && <EmptyState title="Belum ada paket MCU" />}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {packages?.map((p) => <McuCard key={p.id} pkg={p} />)}
        </div>
      </div>
    </>
  );
}