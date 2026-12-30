'use client';
import Link from 'next/link';
import { useState } from 'react';
import { toast } from 'sonner';
import CopyButton from '@/components/ui/CopyButton';
import SuccessNotice from '@/components/feedback/SuccessNotice';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { formatDate, toISODate } from '@/lib/format';
import { createMcuBooking } from '@/lib/services/forms';
import type { McuBooking, McuPackage } from '@/lib/types/mcu';
import { required, validEmail, validPhone } from '@/lib/validators';

const EMPTY = { plannedDate: '', patientName: '', patientPhone: '', patientEmail: '', notes: '' };
type Field = 'plannedDate' | 'patientName' | 'patientPhone' | 'patientEmail';

// komponen kecil untuk menampilkan pesan error di bawah kolom
const Err = ({ m }: { m?: string }) => (m ? <p className="mt-1 text-sm text-destructive">{m}</p> : null);

export default function McuBookingForm({ pkg }: { pkg: McuPackage }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<McuBooking | null>(null);

  // set('patientName') menghasilkan fungsi onChange untuk kolom itu
  const set = (k: keyof typeof EMPTY) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const next: Partial<Record<Field, string>> = {
      plannedDate:
        required(form.plannedDate, 'Tanggal pemeriksaan') ??
        (form.plannedDate < toISODate(new Date()) ? 'Tanggal tidak boleh di masa lalu' : undefined),
      patientName: required(form.patientName, 'Nama lengkap'),
      patientPhone: required(form.patientPhone, 'Nomor HP') ?? validPhone(form.patientPhone),
      patientEmail: validEmail(form.patientEmail),
    };
    setErrors(next);
    return !Object.values(next).some(Boolean); // true jika tidak ada error
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      const data = await createMcuBooking({
        mcuPackageId: pkg.id,
        plannedDate: form.plannedDate,
        patientName: form.patientName.trim(),
        patientPhone: form.patientPhone.trim(),
        // kolom kosong harus undefined, bukan '' (backend menolak email '')
        patientEmail: form.patientEmail.trim() || undefined,
        notes: form.notes.trim() || undefined,
      });
      setResult(data);
      toast.success('Booking MCU berhasil dibuat');
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <SuccessNotice title="Booking MCU berhasil dibuat">
        <p>Simpan kode booking Anda:</p>
        <p className="my-2 text-3xl font-bold tracking-wider text-primary">{result.bookingCode}</p>
        <p className="text-sm">{result.mcuPackage?.name} · {formatDate(result.plannedDate)}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <CopyButton text={result.bookingCode} />
          <Button asChild size="sm"><Link href="/cek-booking">Cek Status Booking</Link></Button>
        </div>
      </SuccessNotice>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div>
        <Label htmlFor="patientName">Nama Lengkap</Label>
        <Input id="patientName" value={form.patientName} onChange={set('patientName')} />
        <Err m={errors.patientName} />
      </div>
      <div>
        <Label htmlFor="patientPhone">Nomor HP</Label>
        <Input id="patientPhone" inputMode="tel" placeholder="081234567890" value={form.patientPhone} onChange={set('patientPhone')} />
        <Err m={errors.patientPhone} />
      </div>
      <div>
        <Label htmlFor="plannedDate">Tanggal Rencana Pemeriksaan</Label>
        <Input id="plannedDate" type="date" value={form.plannedDate} onChange={set('plannedDate')} />
        <Err m={errors.plannedDate} />
      </div>
      <div>
        <Label htmlFor="patientEmail">Email (opsional)</Label>
        <Input id="patientEmail" type="email" value={form.patientEmail} onChange={set('patientEmail')} />
        <Err m={errors.patientEmail} />
      </div>
      <div>
        <Label htmlFor="notes">Catatan (opsional)</Label>
        <Textarea id="notes" rows={3} value={form.notes} onChange={set('notes')} />
      </div>
      <Button type="submit" size="lg" className="w-full rounded-full" disabled={submitting}>
        {submitting ? 'Mengirim...' : `Booking ${pkg.name}`}
      </Button>
    </form>
  );
}