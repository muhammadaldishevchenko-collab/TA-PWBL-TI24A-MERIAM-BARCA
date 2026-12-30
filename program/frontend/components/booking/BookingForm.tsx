'use client';
import { useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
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
  const dates = useMemo(() => (schedule ? nextDatesForDay(schedule.dayOfWeek) : []), [schedule]);

  // Saat pilihan atas berubah, pilihan di bawahnya direset
  const pickSpecialty = (v: string) => { setSpecialty(v); setDoctorId(''); setScheduleId(''); setDate(''); setSlot(''); };
  const pickDoctor = (v: string) => { setDoctorId(v); setScheduleId(''); setDate(''); setSlot(''); };
  const pickSchedule = (v: string) => { setScheduleId(v); setDate(''); setSlot(''); };
  const pickDate = (v: string) => { setDate(v); setSlot(''); };

  return (
    <form className="space-y-5" noValidate>
      {/* pilihan (F20, F21, F22) */}
      {/* data pasien (F24) */}
    </form>
  );
}