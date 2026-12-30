import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-6xl font-bold text-primary">404</p>
      <h1 className="mt-4 text-2xl font-semibold">Halaman tidak ditemukan</h1>
      <p className="mt-2 text-gray-600">Alamat yang Anda tuju tidak tersedia.</p>
      <Button asChild className="mt-6 rounded-full"><Link href="/">Kembali ke Beranda</Link></Button>
    </div>
  );
}