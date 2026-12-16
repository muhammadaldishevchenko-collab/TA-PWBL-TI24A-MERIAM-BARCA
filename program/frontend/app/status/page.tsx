'use client';
import useSWR from 'swr';
import { fetcher } from '@/lib/fetcher';

export default function StatusPage() {
  const { data, error, isLoading } = useSWR<{ status: string; message: string }>('/health', fetcher);

  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold">Status API</h1>
      {isLoading && <p>Memeriksa koneksi...</p>}
      {error && <p className="text-red-600">Gagal: {error.message}</p>}
      {data && <p className="text-green-700">{data.message}</p>}
    </main>
  );
}