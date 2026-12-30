'use client';
import { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function CekBookingPage() {
  const [input, setInput] = useState('');
  const [code, setCode] = useState('');

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCode(input.trim().toUpperCase());
  };

  return (
    <>
      <PageHeader title="Cek Status Booking" subtitle="Masukkan kode booking janji temu (HSD-...) atau MCU (MCU-...)" />
      <div className="mx-auto max-w-2xl px-4 py-10">
        <form onSubmit={onSubmit} className="flex gap-2">
          <Input placeholder="Contoh: HSD-2026-K7M2" value={input} onChange={(e) => setInput(e.target.value)} />
          <Button type="submit" disabled={!input.trim()}>Cari</Button>
        </form>
        {/* hasil (A42) */}
      </div>
    </>
  );
}