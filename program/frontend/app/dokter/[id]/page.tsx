
'use client';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import EmptyState from '@/components/feedback/EmptyState';
import ErrorState from '@/components/feedback/ErrorState';
import PageHeader from '@/components/PageHeader';
import { Skeleton } from '@/components/ui/skeleton';
import { useDoctor } from '@/lib/hook/use-doctors';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DAY_NAMES, formatTime } from '@/lib/format';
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
        {doctor?.schedules && (
  <Table className="mt-8">
    <TableHeader>
      <TableRow><TableHead>Hari</TableHead><TableHead>Jam</TableHead><TableHead>Kuota</TableHead><TableHead /></TableRow>
    </TableHeader>
    <TableBody>
      {doctor.schedules.map((s) => (
        <TableRow key={s.id}>
          <TableCell>{DAY_NAMES[s.dayOfWeek]}</TableCell>
          <TableCell>{formatTime(s.startTime)}–{formatTime(s.endTime)}</TableCell>
          <TableCell>{s.quota} pasien</TableCell>
          <TableCell>
            <Button asChild size="sm"><Link href={`/booking?doctorId=${doctor.id}&scheduleId=${s.id}`}>Booking</Link></Button>
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
)}
        <Link href="/dokter" className="mt-10 inline-block text-primary hover:underline">← Kembali ke daftar dokter</Link>
      </div>
    </>
  );
}