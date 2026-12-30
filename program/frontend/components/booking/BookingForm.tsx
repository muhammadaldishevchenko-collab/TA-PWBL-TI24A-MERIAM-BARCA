'use client';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { mutate } from 'swr';
import { toast } from 'sonner';
import SlotPicker from '@/components/booking/SlotPicker';
import CopyButton from '@/components/ui/CopyButton';
import SuccessNotice from '@/components/feedback/SuccessNotice';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import type { ApiError } from '@/lib/axios';
import { nextDatesForDay } from '@/lib/dates';
import { DAY_NAMES, formatDate, formatTime } from '@/lib/format';
import { useDoctors, useSpecialties } from '@/lib/hook/use-doctors';
import { createAppointment } from '@/lib/services/appointments';
import type { Appointment } from '@/lib/types/appointment';
import { required, validPhone } from '@/lib/validators';

const Err = ({ m }: { m?: string }) => (m ? <p className="mt-1 text-sm text-destructive">{m}</p> : null);

export default function BookingForm() {
  const sp = useSearchParams();
  const [specialty, setSpecialty] = useState('all');
  const [doctorId, setDoctorId] = useState(sp.get('doctorId') ?? '');
  const [scheduleId, setScheduleId] = useState(sp.get('scheduleId') ?? '');
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [complaint, setComplaint] = useState('');
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<Appointment | null>(null);

  const { specialties } = useSpecialties();
  const { doctors } = useDoctors({ specialty: specialty === 'all' ? undefined : specialty });
  const doctor = doctors?.find((d) => String(d.id) === doctorId);
  const schedule = doctor?.schedules?.find((s) => String(s.id) === scheduleId);
  const dates = schedule ? nextDatesForDay(schedule.dayOfWeek) : [];

  // Saat pilihan atas berubah, pilihan di bawahnya direset
  const pickSpecialty = (v: string) => { setSpecialty(v); setDoctorId(''); setScheduleId(''); setDate(''); setSlot(''); };
  const pickDoctor = (v: string) => { setDoctorId(v); setScheduleId(''); setDate(''); setSlot(''); };
  const pickSchedule = (v: string) => { setScheduleId(v); setDate(''); setSlot(''); };
  const pickDate = (v: string) => { setDate(v); setSlot(''); };
const validate = () => {
    const onSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!validate()) return;
  setSubmitting(true);
  try {
    const data = await createAppointment({
      scheduleId: Number(scheduleId),
      appointmentDate: date,
      slotTime: slot,
      patientName: name.trim(),
      patientPhone: phone.trim(),
      complaint: complaint.trim() || undefined,
    });
    setResult(data);
    toast.success('Booking berhasil dibuat');
  } catch (err) {
    const e = err as ApiError;
    toast.error(e.message);
    if (e.status === 409) {
  setSlot(''); // kosongkan pilihan lama
  // muat ulang semua data ketersediaan
  mutate((key) => typeof key === 'string' && key.startsWith('/appointments/availability'));
}
  } finally {
    setSubmitting(false);
  }
};
  const next = {
    doctor: doctorId ? undefined : 'Dokter wajib dipilih',
    schedule: scheduleId ? undefined : 'Hari praktik wajib dipilih',
    date: date ? undefined : 'Tanggal wajib dipilih',
    slot: slot ? undefined : 'Jam kunjungan wajib dipilih',
    name: required(name, 'Nama lengkap'),
    phone: required(phone, 'Nomor HP') ?? validPhone(phone),
  };
  setErrors(next);
  return !Object.values(next).some(Boolean);
};
if (result) {
  return (
    <SuccessNotice title="Booking janji temu berhasil">
      <p>Simpan kode booking Anda:</p>
      <p className="my-2 text-3xl font-bold tracking-wider text-primary">{result.bookingCode}</p>
      <ul className="space-y-1 text-sm">
        <li><b>Dokter:</b> {result.doctor?.name}</li>
        <li><b>Jadwal:</b> {formatDate(result.appointmentDate)}, pukul {formatTime(result.slotTime)}</li>
        <li><b>Nomor antrean:</b> {result.queueNumber}</li>
        <li><b>Status:</b> menunggu konfirmasi admin</li>
      </ul>
      <div className="mt-4 flex flex-wrap gap-2">
        <CopyButton text={result.bookingCode} />
        <Button asChild size="sm"><a href="/cek-booking">Cek Status Booking</a></Button>
        <Button size="sm" variant="outline" onClick={() => { setResult(null); setDate(''); setSlot(''); }}>Booking Lagi</Button>
      </div>
    </SuccessNotice>
  );
}
  return (
    <form className="space-y-5" noValidate>
      <div>
  <Label>Poli (opsional, untuk menyaring dokter)</Label>
  <Select value={specialty} onValueChange={pickSpecialty}>
    <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
    <SelectContent>
      <SelectItem value="all">Semua poli</SelectItem>
      {specialties?.map((s) => <SelectItem key={s.id} value={s.slug}>{s.name}</SelectItem>)}
    </SelectContent>
  </Select>
</div>
<div>
  <Label>Dokter</Label>
  <Select value={doctorId} onValueChange={pickDoctor}>
    <SelectTrigger className="w-full"><SelectValue placeholder="Pilih dokter" /></SelectTrigger>
    <SelectContent>
      {doctors?.map((d) => <SelectItem key={d.id} value={String(d.id)}>{d.name}</SelectItem>)}
    </SelectContent>
  </Select>
  <Err m={errors.doctor} />
</div>
<div>
  <Label>Hari Praktik</Label>
  <Select value={scheduleId} onValueChange={pickSchedule} disabled={!doctor}>
    <SelectTrigger className="w-full"><SelectValue placeholder="Pilih hari praktik" /></SelectTrigger>
    <SelectContent>
      {doctor?.schedules?.map((s) => (
        <SelectItem key={s.id} value={String(s.id)}>
          {DAY_NAMES[s.dayOfWeek]}, {formatTime(s.startTime)}–{formatTime(s.endTime)}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
  <Err m={errors.schedule} />
</div>
<div>
  <Label>Tanggal Kunjungan</Label>
  <Select value={date} onValueChange={pickDate} disabled={!schedule}>
    <SelectTrigger className="w-full"><SelectValue placeholder="Pilih tanggal" /></SelectTrigger>
    <SelectContent>
      {dates.map((d) => <SelectItem key={d} value={d}>{formatDate(d)}</SelectItem>)}
    </SelectContent>
  </Select>
  <Err m={errors.date} />
</div>
<div>
  <Label>Jam Kunjungan</Label>
  <div className="mt-2">
    <SlotPicker scheduleId={schedule?.id} date={date || undefined} value={slot} onChange={setSlot} />
  </div>
  <Err m={errors.slot} />
</div>
      <div>
  <Label htmlFor="b-name">Nama Lengkap</Label>
  <Input id="b-name" value={name} onChange={(e) => setName(e.target.value)} />
  <Err m={errors.name} />
</div>
<div>
  <Label htmlFor="b-phone">Nomor HP</Label>
  <Input id="b-phone" inputMode="tel" placeholder="081234567890" value={phone} onChange={(e) => setPhone(e.target.value)} />
  <Err m={errors.phone} />
</div>
<div>
  <Label htmlFor="b-complaint">Keluhan Singkat (opsional)</Label>
  <Textarea id="b-complaint" rows={3} value={complaint} onChange={(e) => setComplaint(e.target.value)} />
</div>
<Button type="submit" size="lg" className="w-full rounded-full" disabled={submitting}>
  {submitting ? 'Memproses...' : 'Booking Sekarang'}
</Button>
    </form>
  );
}