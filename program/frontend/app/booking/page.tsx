'use client';
import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import useSWR from 'swr';
import { toast } from 'sonner';
import SectionHeading from '@/components/SectionHeading';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { api } from '@/lib/axios';

interface DoctorOption {
  id: number | string;
  name: string;
  specialization: string;
  schedules?: { dayOfWeek: number; startTime: string; endTime: string }[];
}

interface McuOption {
  id: number | string;
  title: string;
  price: number;
}

interface BookingResult {
  bookingCode?: string;
  booking_code?: string;
  patientName?: string;
  patient_name?: string;
  bookingDate?: string;
  booking_date?: string;
  status?: string;
}

const DAYS = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

function BookingForm({
  initialDoctorId,
  initialMcuId,
}: {
  initialDoctorId: string;
  initialMcuId: string;
}) {
  const [type, setType] = useState<'DOCTOR' | 'MCU'>(initialMcuId ? 'MCU' : 'DOCTOR');
  const [doctorId, setDoctorId] = useState(initialDoctorId);
  const [mcuPackageId, setMcuPackageId] = useState(initialMcuId);
  const [bookingDate, setBookingDate] = useState('');
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<BookingResult | null>(null);

  const { data: doctorsData } = useSWR<DoctorOption[]>('/doctors');
  const { data: mcuData } = useSWR<McuOption[]>('/mcu-packages');

  const doctors = Array.isArray(doctorsData) ? doctorsData : [];
  const packages = Array.isArray(mcuData) ? mcuData : [];

  const selectedDoctor = doctors.find((d) => String(d.id) === String(doctorId));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!bookingDate || !patientName.trim() || !patientPhone.trim()) {
      toast.error('Lengkapi jenis layanan, tanggal kunjungan, nama pasien, dan nomor HP.');
      return;
    }
    if (type === 'DOCTOR' && !doctorId) {
      toast.error('Silakan pilih dokter terlebih dahulu.');
      return;
    }
    if (type === 'MCU' && !mcuPackageId) {
      toast.error('Silakan pilih paket MCU terlebih dahulu.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        type,
        doctorId: type === 'DOCTOR' ? Number(doctorId) || doctorId : undefined,
        mcuPackageId: type === 'MCU' ? Number(mcuPackageId) || mcuPackageId : undefined,
        bookingDate,
        patientName: patientName.trim(),
        patientPhone: patientPhone.trim(),
        patientEmail: patientEmail.trim() || undefined,
        notes: notes.trim() || undefined,
      };
      const res = await api.post<BookingResult>('/bookings', payload);
      setResult(res.data);
      toast.success('Booking berhasil dibuat!');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal mengirim booking.';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  }

  const code = result?.bookingCode ?? result?.booking_code;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <SectionHeading
        title="Booking Janji Temu & Medical Check Up"
        subtitle="Isi formulir di bawah ini untuk mendaftarkan jadwal kunjungan Anda di RS Husada."
      />

      {result && (
        <Card className="mb-8 border-2 border-brand bg-surface">
          <CardContent className="p-6">
            <h3 className="text-lg font-bold text-primary">Pendaftaran Berhasil Tercatat</h3>
            {code && (
              <p className="mt-2 text-sm text-gray-700">
                Kode Booking Anda: <span className="rounded bg-white px-2.5 py-1 font-mono text-base font-bold text-brand">{code}</span>
              </p>
            )}
            <p className="mt-2 text-sm text-gray-600">
              Simpan kode booking untuk mengecek atau membatalkan jadwal melalui menu <strong>Cek Booking</strong>.
            </p>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardContent className="p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="booking-type">Jenis Layanan</Label>
                <select
                  id="booking-type"
                  value={type}
                  onChange={(e) => setType(e.target.value as 'DOCTOR' | 'MCU')}
                  className="mt-1.5 h-10 w-full rounded-md border bg-white px-3 text-sm"
                >
                  <option value="DOCTOR">Konsultasi Dokter Spesialis</option>
                  <option value="MCU">Paket Medical Check Up (MCU)</option>
                </select>
              </div>

              <div>
                <Label htmlFor="booking-date">Tanggal Kunjungan</Label>
                <Input
                  id="booking-date"
                  type="date"
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="mt-1.5"
                  required
                />
              </div>
            </div>

            {type === 'DOCTOR' ? (
              <div>
                <Label htmlFor="doctor-select">Pilih Dokter</Label>
                <select
                  id="doctor-select"
                  value={doctorId}
                  onChange={(e) => setDoctorId(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-md border bg-white px-3 text-sm"
                >
                  <option value="">-- Pilih Dokter --</option>
                  {doctors.map((d) => (
                    <option key={d.id} value={String(d.id)}>
                      {d.name} ({d.specialization})
                    </option>
                  ))}
                </select>
                {selectedDoctor && Array.isArray(selectedDoctor.schedules) && selectedDoctor.schedules.length > 0 && (
                  <p className="mt-2 text-xs text-gray-600">
                    <span className="font-semibold text-primary">Jadwal praktik: </span>
                    {selectedDoctor.schedules.map((sc, idx) => (
                      <span key={idx}>
                        {idx > 0 && ' • '}
                        {DAYS[sc.dayOfWeek] ?? sc.dayOfWeek} {sc.startTime}–{sc.endTime}
                      </span>
                    ))}
                  </p>
                )}
              </div>
            ) : (
              <div>
                <Label htmlFor="mcu-select">Pilih Paket MCU</Label>
                <select
                  id="mcu-select"
                  value={mcuPackageId}
                  onChange={(e) => setMcuPackageId(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-md border bg-white px-3 text-sm"
                >
                  <option value="">-- Pilih Paket MCU --</option>
                  {packages.map((p) => (
                    <option key={p.id} value={String(p.id)}>
                      {p.title} — Rp {Number(p.price).toLocaleString('id-ID')}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <Label htmlFor="patient-name">Nama Lengkap Pasien</Label>
                <Input
                  id="patient-name"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Nama sesuai identitas"
                  className="mt-1.5"
                  required
                />
              </div>
              <div>
                <Label htmlFor="patient-phone">Nomor HP / WhatsApp</Label>
                <Input
                  id="patient-phone"
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  placeholder="08xxxxxxxxxx"
                  className="mt-1.5"
                  required
                />
              </div>
              <div>
                <Label htmlFor="patient-email">Email (Opsional)</Label>
                <Input
                  id="patient-email"
                  type="email"
                  value={patientEmail}
                  onChange={(e) => setPatientEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="mt-1.5"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="booking-notes">Keluhan / Catatan Tambahan (Opsional)</Label>
              <Input
                id="booking-notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Contoh: Kontrol rutin atau keluhan singkat"
                className="mt-1.5"
              />
            </div>

            <Button type="submit" disabled={submitting} size="lg" className="w-full rounded-full bg-brand hover:bg-brand/90 sm:w-auto sm:px-8">
              {submitting ? 'Mengirim...' : 'Kirim Booking'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

function BookingContent() {
  const searchParams = useSearchParams();
  const initialDoctorId = searchParams.get('doctorId') ?? '';
  const initialMcuId = searchParams.get('mcuId') ?? '';

  return (
    <BookingForm
      key={`${initialDoctorId}-${initialMcuId}`}
      initialDoctorId={initialDoctorId}
      initialMcuId={initialMcuId}
    />
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-4xl px-4 py-12">Memuat formulir booking...</div>}>
      <BookingContent />
    </Suspense>
  );
}