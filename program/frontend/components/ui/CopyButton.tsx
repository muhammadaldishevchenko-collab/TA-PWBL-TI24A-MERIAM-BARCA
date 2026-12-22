'use client';
import { Copy } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

export default function CopyButton({ text, label = 'Salin kode' }: { text: string; label?: string }) {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success('Kode disalin');
    } catch {
      toast.error('Gagal menyalin, salin manual saja');
    }
  };
  return (
    <Button type="button" variant="outline" size="sm" onClick={copy}>
      <Copy /> {label}
    </Button>
  );
}