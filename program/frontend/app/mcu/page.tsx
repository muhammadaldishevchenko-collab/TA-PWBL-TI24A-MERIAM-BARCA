'use client';
import useSWR from 'swr';
import Link from 'next/link';
import SectionHeading from '@/components/SectionHeading';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

interface McuPackage {
  id: number | string;
  title: string;
  price: number;
  description?: string | null;
  items?: string[] | null;
}

const fmt = (n: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);

export default function McuPage() {
  const { data, isLoading } = useSWR<McuPackage[]>('/mcu-packages');
  const packages = Array.isArray(data) ? data : [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <SectionHeading
        title="Paket Medical Check Up (MCU)"
        subtitle="Pilih paket pemeriksaan kesehatan sesuai kebutuhan Anda dan keluarga."
      />

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => <Skeleton key={n} className="h-72 rounded-xl" />)}
        </div>
      ) : packages.length === 0 ? (
        <p className="rounded-xl border bg-surface p-8 text-center text-gray-600">
          Paket Medical Check Up belum tersedia.
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg) => (
            <Card key={pkg.id} className="flex flex-col justify-between transition hover:shadow-md">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-primary">{pkg.title}</h3>
                <p className="mt-2 text-2xl font-bold text-brand">{fmt(Number(pkg.price))}</p>
                {pkg.description && <p className="mt-3 text-sm text-gray-600">{pkg.description}</p>}
                {Array.isArray(pkg.items) && pkg.items.length > 0 && (
                  <ul className="mt-4 space-y-2 border-t pt-4 text-sm text-gray-700">
                    {pkg.items.map((it, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="font-bold text-brand">✓</span>
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
              <div className="border-t bg-gray-50/60 p-4">
                <Button asChild className="w-full rounded-full bg-primary hover:bg-primary-dark">
                  <Link href={`/booking?mcuId=${pkg.id}`}>Daftar Paket Ini</Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}