'use client';
import { useState } from 'react';
import { toast } from 'sonner';
import SuccessNotice from '@/components/feedback/SuccessNotice';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { HOSPITAL } from '@/lib/constants';
import { createServiceRequest } from '@/lib/services/forms';
import { required, validPhone } from '@/lib/validators';
import type { ServiceRequestType } from '@/lib/types/service-request';

const TYPES: { value: ServiceRequestType; label: string }[] = [
  { value: 'konsultasi', label: 'Konsultasi' },
  { value: 'home_care', label: 'Home Care' },
  { value: 'penunjang', label: 'Layanan Penunjang' },
  { value: 'darurat', label: 'Darurat' },
];

type Field = 'type' | 'patientName' | 'phone' | 'message';
const Err = ({ m }: { m?: string }) => (m ? <p className="mt-1 text-sm text-destructive">{m}</p> : null);

export default function ServiceRequestForm() {
  const [type, setType] = useState('');
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const validate = () => {
    const next: Partial<Record<Field, string>> = {
      type: type ? undefined : 'Jenis layanan wajib dipilih',
      patientName: required(patientName, 'Nama'),
      phone: required(phone, 'Nomor HP') ?? validPhone(phone),
      message: required(message, 'Pesan'),
    };
    setErrors(next);
    return !Object.values(next).some(Boolean);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await createServiceRequest({
        type: type as ServiceRequestType,
        patientName: patientName.trim(),
        phone: phone.trim(),
        message: message.trim(),
      });
      setDone(true);
      toast.success('Permintaan terkirim');
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <SuccessNotice title="Permintaan layanan terkirim">
        <p>Tim kami akan menghubungi Anda secepatnya.</p>
        <Button className="mt-3" size="sm" onClick={() => { setDone(false); setType(''); setPatientName(''); setPhone(''); setMessage(''); }}>
          Kirim Permintaan Lain
        </Button>
      </SuccessNotice>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div>
        <Label>Jenis Layanan</Label>
        <Select value={type} onValueChange={setType}>
          <SelectTrigger className="w-full"><SelectValue placeholder="Pilih jenis layanan" /></SelectTrigger>
          <SelectContent>
            {TYPES.map((t) => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}
          </SelectContent>
        </Select>
        <Err m={errors.type} />
      </div>

      {type === 'darurat' && (
        <Alert variant="destructive">
          <AlertTitle>Kondisi darurat?</AlertTitle>
          <AlertDescription>
            Jangan menunggu balasan form ini. Hubungi IGD sekarang:{' '}
            <a className="font-bold underline" href={`tel:${HOSPITAL.emergencyTel}`}>{HOSPITAL.emergencyPhone}</a>
          </AlertDescription>
        </Alert>
      )}

      <div>
        <Label htmlFor="sr-name">Nama Lengkap</Label>
        <Input id="sr-name" value={patientName} onChange={(e) => setPatientName(e.target.value)} />
        <Err m={errors.patientName} />
      </div>
      <div>
        <Label htmlFor="sr-phone">Nomor HP</Label>
        <Input id="sr-phone" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <Err m={errors.phone} />
      </div>
      <div>
        <Label htmlFor="sr-msg">Pesan</Label>
        <Textarea id="sr-msg" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} />
        <Err m={errors.message} />
      </div>
      <Button type="submit" size="lg" className="w-full rounded-full" disabled={submitting}>
        {submitting ? 'Mengirim...' : 'Kirim Permintaan'}
      </Button>
    </form>
  );
}