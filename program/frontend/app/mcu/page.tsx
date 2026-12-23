'use client';
import PageHeader from '@/components/PageHeader';
import McuCard from '@/components/mcu/McuCard';
import { useMcuPackages } from '@/lib/hook/use-mcu';

export default function McuPage() {
  const { packages } = useMcuPackages();

  return (
    <>
      <PageHeader title="Paket Medical Check Up" subtitle="Kenali kesehatan Anda lebih dini" />
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {packages?.map((p) => <McuCard key={p.id} pkg={p} />)}
        </div>
      </div>
    </>
  );
}