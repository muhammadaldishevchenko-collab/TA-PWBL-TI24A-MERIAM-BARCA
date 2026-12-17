'use client';
import useSWR from 'swr';
import Link from 'next/link';
import SectionHeading from '@/components/SectionHeading';
import DoctorCard, { DoctorItem } from '@/components/DoctorCard';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export default function FeaturedDoctors() {
  const { data, isLoading } = useSWR<DoctorItem[]>('/doctors');
  const doctors = Array.isArray(data) ? data.slice(0, 4) : [];

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading title="Dokter Spesialis Kami" subtitle="Tim dokter berpengalaman siap membantu kesehatan Anda." />
        <Button asChild variant="outline" className="mb-8 rounded-full border-primary text-primary hover:bg-surface">
          <Link href="/dokter">Lihat Semua Dokter →</Link>
        </Button>
      </div>

      {isLoading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((n) => <Skeleton key={n} className="h-52 rounded-xl" />)}
        </div>
      ) : doctors.length === 0 ? (
        <p className="rounded-lg bg-surface p-6 text-center text-gray-600">Data dokter belum tersedia.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((d) => <DoctorCard key={d.id} doctor={d} />)}
        </div>
      )}
    </section>
  );
}