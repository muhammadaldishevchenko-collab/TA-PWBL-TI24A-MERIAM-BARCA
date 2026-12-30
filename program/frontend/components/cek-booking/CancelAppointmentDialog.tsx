'use client';
import { useState } from 'react';
import { toast } from 'sonner';
import { mutate } from 'swr';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { cancelAppointment } from '@/lib/services/appointments';

export default function CancelAppointmentDialog({ code }: { code: string }) {
  const [open, setOpen] = useState(false);
  const [phone, setPhone] = useState('');
  const [busy, setBusy] = useState(false);

  const onCancel = async () => {
    setBusy(true);
    try {
      await cancelAppointment(code, phone.trim());
      toast.success('Booking dibatalkan');
      await mutate(`/appointments/${code}`); // muat ulang data di halaman
      setOpen(false);
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild><Button variant="destructive" size="sm">Batalkan Booking</Button></DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Batalkan booking {code}?</DialogTitle>
          <DialogDescription>Masukkan nomor HP yang dipakai saat booking untuk verifikasi.</DialogDescription>
        </DialogHeader>
        <Input placeholder="081234567890" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>Tidak</Button>
          <Button variant="destructive" disabled={busy || !phone.trim()} onClick={onCancel}>
            {busy ? 'Memproses...' : 'Ya, Batalkan'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}