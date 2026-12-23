'use client';
import { useMemo, useState } from 'react';
import { mutate } from 'swr';
import EmptyState from '@/components/feedback/EmptyState';
import ErrorState from '@/components/feedback/ErrorState';
import PageHeader from '@/components/PageHeader';
import McuCard from '@/components/mcu/McuCard';
import McuCardSkeleton from '@/components/mcu/McuCardSkeleton';
import { Input } from '@/components/ui/input';
import { useMcuPackages } from '@/lib/hook/use-mcu';

export default function McuPage() {
  const { packages, isLoading, error } = useMcuPackages();
  const [keyword, setKeyword] = useState('');
  const filtered = useMemo(
    () => (packages ?? []).filter((p) => p.name.toLowerCase().includes(keyword.toLowerCase())),
    [packages, keyword],
  );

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
        <Input
          placeholder="Cari paket..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="mb-6 max-w-md"
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => <McuCard key={p.id} pkg={p} />)}
        </div>
      </div>
    </>
  );
}