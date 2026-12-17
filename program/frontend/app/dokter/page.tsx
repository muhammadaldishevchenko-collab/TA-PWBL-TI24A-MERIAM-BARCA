'use client';
import { useState } from 'react';
import useSWR from 'swr';
import SectionHeading from '@/components/SectionHeading';
import DoctorCard, { DoctorItem } from '@/components/DoctorCard';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';

const DAYS = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

export default function DoctorsPage() {
  const [q, setQ] = useState('');
  const [spec, setSpec] = useState('');
  const [day, setDay] = useState('');

  const params = new URLSearchParams();
  if (q.trim()) params.set('q', q.trim());
  if (spec) params.set('specialization', spec);
  if (day !== '') params.set('dayOfWeek', day);

  const queryStr = params.toString();
  const { data, isLoading } = useSWR<DoctorItem[]>(`/doctors${queryStr ? `?${queryStr}` : ''}`);
  const { data: allDoctors } = useSWR<DoctorItem[]>('/doctors');

  const specs = Array.from(
    new Set((Array.isArray(allDoctors) ? allDoctors : []).map((d) => d.specialization).filter(Boolean))
  );
  const doctors = Array.isArray(data) ? data : [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <SectionHeading
        title="Jadwal & Profil Dokter Spesialis"
        subtitle="Cari dokter berdasarkan nama, spesialisasi, atau hari praktik."
      />

      <div className="mb-8 grid gap-4 rounded-xl border bg-surface p-4 sm:grid-cols-3">
        <Input
          placeholder="Cari nama dokter..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="bg-white"
        />
        <select
          value={spec}
          onChange={(e) => setSpec(e.target.value)}
          aria-label="Filter spesialisasi"
          className="h-9 rounded-md border bg-white px-3 text-sm"
        >
          <option value="">Semua Spesialisasi</option>
          {specs.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <select
          value={day}
          onChange={(e) => setDay(e.target.value)}
          aria-label="Filter hari praktik"
          className="h-9 rounded-md border bg-white px-3 text-sm"
        >
          <option value="">Semua Hari</option>
          {DAYS.map((label, idx) => (
            <option key={label} value={String(idx)}>{label}</option>
          ))}
        </select>
      </div>

      {isLoading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => <Skeleton key={n} className="h-52 rounded-xl" />)}
        </div>
      ) : doctors.length === 0 ? (
        <p className="rounded-xl border bg-surface p-8 text-center text-gray-600">
          Tidak ada dokter yang sesuai dengan filter yang dipilih.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doc) => (
            <div key={doc.id} className="flex flex-col">
              <DoctorCard doctor={doc} />
              {Array.isArray(doc.schedules) && doc.schedules.length > 0 && (
                <div className="-mt-1 rounded-b-xl border border-t-0 bg-white px-4 py-2.5 text-xs text-gray-600">
                  <span className="font-semibold text-primary">Jadwal: </span>
                  {doc.schedules.map((sc, idx) => (
                    <span key={idx}>
                      {idx > 0 && ' • '}
                      {DAYS[sc.dayOfWeek] ?? sc.dayOfWeek} {sc.startTime}–{sc.endTime}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}