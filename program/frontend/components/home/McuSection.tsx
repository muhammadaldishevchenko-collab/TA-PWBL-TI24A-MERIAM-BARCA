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

const fmt = (n: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);

export default function McuSection() {
  const { data, isLoading } = useSWR<McuPackage[]>('/mcu-packages');
  const packages = Array.isArray(data) ? data.slice(0, 3) : [];

  return (
    <section className="bg-surface py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading title="Paket Medical Check Up" subtitle="Pemeriksaan kesehatan berkala dengan hasil akurat dan cepat." />
          <Button asChild variant="outline" className="mb-8 rounded-full border-primary text-primary hover:bg-white">
            <Link href="/mcu">Semua Paket MCU →</Link>
          </Button>
        </div>

        {isLoading ? (
          <div className="grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((n) => <Skeleton key={n} className="h-64 rounded-xl" />)}
          </div>
        ) : packages.length === 0 ? (
          <p className="rounded-lg bg-white p-6 text-center text-gray-600">Paket MCU belum tersedia.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {packages.map((pkg) => (
              <Card key={pkg.id} className="flex flex-col justify-between bg-white transition hover:shadow-md">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-primary">{pkg.title}</h3>
                  <p className="mt-2 text-2xl font-bold text-brand">{fmt(pkg.price)}</p>
                  {pkg.description && <p className="mt-2 text-sm text-gray-600">{pkg.description}</p>}
                  {Array.isArray(pkg.items) && pkg.items.length > 0 && (
                    <ul className="mt-4 space-y-1.5 text-sm text-gray-700">
                      {pkg.items.slice(0, 4).map((it, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-brand">✓</span>
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </CardContent>
                <div className="border-t p-4">
                  <Button asChild className="w-full rounded-full bg-primary hover:bg-primary-dark">
                    <Link href={`/booking?mcuId=${pkg.id}`}>Daftar Paket Ini</Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}