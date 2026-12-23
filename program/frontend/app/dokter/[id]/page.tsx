
'use client';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import EmptyState from '@/components/feedback/EmptyState';
import ErrorState from '@/components/feedback/ErrorState';
import PageHeader from '@/components/PageHeader';
import { Skeleton } from '@/components/ui/skeleton';
import { useDoctor } from '@/lib/hook/use-doctors';
import type { ApiError } from '@/lib/axios';

export default function DokterDetailPage() {
  const { id } = useParams<{ id: string }>();
  const numericId = Number(id);
  const { doctor, error, isLoading } = useDoctor(Number.isNaN(numericId) ? undefined : numericId);

  return (
    <>
      <PageHeader title={doctor?.name ?? 'Detail Dokter'} subtitle={doctor?.specialty?.name} />
      <div className="mx-auto max-w-4xl px-4 py-10">
        {isLoading && <Skeleton className="h-48 w-full" />}
        {error && (error as ApiError).status === 404
          ? <EmptyState title="Dokter tidak ditemukan" />
          : error && <ErrorState message={error.message} />}
        {Number.isNaN(numericId) && <EmptyState title="Dokter tidak ditemukan" />}
        {doctor?.bio && <p className="text-gray-700">{doctor.bio}</p>}
        {/* tabel jadwal (F17) */}
        <Link href="/dokter" className="mt-10 inline-block text-primary hover:underline">← Kembali ke daftar dokter</Link>
      </div>
    </>
  );
}