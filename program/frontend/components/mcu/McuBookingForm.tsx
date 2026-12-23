'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { McuBooking, McuPackage } from '@/lib/types/mcu';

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

  return (
    <form className="space-y-5" noValidate>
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