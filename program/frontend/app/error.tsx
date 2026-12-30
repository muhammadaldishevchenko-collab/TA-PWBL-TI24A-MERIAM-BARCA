'use client';
import { Button } from '@/components/ui/button';

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-2xl font-semibold text-destructive">Terjadi kesalahan</h1>
      <p className="mt-2 text-gray-600">Silakan coba lagi beberapa saat.</p>
      <Button className="mt-6 rounded-full" onClick={reset}>Coba Lagi</Button>
    </div>
  );
}