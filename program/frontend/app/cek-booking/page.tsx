'use client';
import { useState } from 'react';
import { toast } from 'sonner';
import SectionHeading from '@/components/SectionHeading';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { api } from '@/lib/axios';

interface BookingDetail {
  id?: number | string;
  bookingCode?: string;
  booking_code?: string;
  type?: string;
  bookingDate?: string;
  booking_date?: string;
  patientName?: string;
  patient_name?: string;
  patientPhone?: string;
  patient_phone?: string;
  status?: string;
  notes?: string | null;
  doctor?: { name?: string; specialization?: string } | null;
  mcuPackage?: { title?: string; price?: number } | null;
}

export default function CekBookingPage() {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [booking, setBooking] = useState<BookingDetail | null>(null);
  const [notFound, setNotFound] = useState(false);

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = code.trim();
    if (!trimmed) {
      toast.error('Masukkan kode booking terlebih dahulu.');
      return;
    }

    setLoading(true);
    setNotFound(false);
    setBooking(null);
    try {
      const res = await api.get<BookingDetail>(`/bookings/${encodeURIComponent(trimmed)}`);
      setBooking(res.data);
    } catch {
      setNotFound(true);
      toast.error('Kode booking tidak ditemukan.');
    } finally {
      setLoading(false);
    }
  }

  async function handleCancel() {
    const targetCode = (booking?.bookingCode ?? booking?.booking_code ?? code).trim();
    if (!targetCode) return;

    setCancelling(true);
    try {
      const res = await api.patch<BookingDetail>(`/bookings/${encodeURIComponent(targetCode)}/cancel`);
      setBooking(res.data ?? { ...booking, status: 'CANCELLED' });
      toast.success('Booking berhasil dibatalkan.');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal membatalkan booking.';
      toast.error(msg);
    } finally {
      setCancelling(false);
    }
  }

  const bookingCode = booking?.bookingCode ?? booking?.booking_code ?? code.trim();
  const patientName = booking?.patientName ?? booking?.patient_name ?? '-';
  const patientPhone = booking?.patientPhone ?? booking?.patient_phone ?? '-';
  const bookingDate = booking?.bookingDate ?? booking?.booking_date ?? '-';
  const status = (booking?.status ?? 'PENDING').toUpperCase();
  const isCancelled = status === 'CANCELLED' || status === 'CANCELED';

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <SectionHeading
        title="Cek Status & Pembatalan Booking"
        subtitle="Masukkan kode booking Anda untuk melihat detail jadwal atau membatalkan janji temu."
      />

      <Card className="mb-8">
        <CardContent className="p-6">
          <form onSubmit={handleSearch} className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <div className="flex-1">
              <Label htmlFor="booking-code">Kode Booking</Label>
              <Input
                id="booking-code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Contoh: HSD-2026-001"
                className="mt-1.5 uppercase"
              />
            </div>
            <Button type="submit" disabled={loading} className="rounded-full bg-primary hover:bg-primary-dark px-6">
              {loading ? 'Mencari...' : 'Cek Booking'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {notFound && (
        <Card>
          <CardContent className="p-6 text-center text-sm text-gray-600">
            Data booking dengan kode tersebut tidak ditemukan. Periksa kembali penulisan kode booking Anda.
          </CardContent>
        </Card>
      )}

      {booking && (
        <Card className="border-2 border-primary/20">
          <CardContent className="space-y-4 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-4">
              <div>
                <p className="text-xs text-gray-500">Kode Booking</p>
                <p className="font-mono text-lg font-bold text-primary">{bookingCode}</p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  isCancelled
                    ? 'bg-red-100 text-red-700'
                    : 'bg-surface text-brand'
                }`}
              >
                {status}
              </span>
            </div>

            <div className="grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <p className="text-gray-500">Nama Pasien</p>
                <p className="font-semibold text-gray-800">{patientName}</p>
              </div>
              <div>
                <p className="text-gray-500">Nomor HP</p>
                <p className="font-semibold text-gray-800">{patientPhone}</p>
              </div>
              <div>
                <p className="text-gray-500">Tanggal Kunjungan</p>
                <p className="font-semibold text-gray-800">{bookingDate}</p>
              </div>
              <div>
                <p className="text-gray-500">Layanan</p>
                <p className="font-semibold text-gray-800">
                  {booking.doctor?.name
                    ? `${booking.doctor.name} (${booking.doctor.specialization ?? 'Spesialis'})`
                    : booking.mcuPackage?.title
                    ? `MCU: ${booking.mcuPackage.title}`
                    : booking.type ?? '-'}
                </p>
              </div>
            </div>

            {booking.notes && (
              <div className="text-sm">
                <p className="text-gray-500">Catatan</p>
                <p className="text-gray-800">{booking.notes}</p>
              </div>
            )}

            {!isCancelled && (
              <div className="border-t pt-4">
                <Button
                  type="button"
                  variant="destructive"
                  disabled={cancelling}
                  onClick={handleCancel}
                  className="rounded-full"
                >
                  {cancelling ? 'Membatalkan...' : 'Batalkan Booking'}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}