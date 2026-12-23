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

  return (
    <form className="space-y-5" noValidate>
      {/* kolom (A29) */}
    </form>
  );
}