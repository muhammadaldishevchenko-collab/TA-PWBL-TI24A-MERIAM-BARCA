'use client';
import Link from 'next/link';
import SectionHeading from '@/components/SectionHeading';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { formatRupiah } from '@/lib/format';
import { useMcuPackages } from '@/lib/hook/use-mcu';

export default function McuSection() {
  const { packages, isLoading } = useMcuPackages();
  const items = packages?.slice(0, 3) ?? [];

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
        ) : items.length === 0 ? (
          <p className="rounded-lg bg-white p-6 text-center text-gray-600">Paket MCU belum tersedia.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {items.map((pkg) => (
              <Card key={pkg.id} className="flex flex-col justify-between bg-white transition hover:shadow-md">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-primary">{pkg.name}</h3>
                  <p className="mt-2 text-2xl font-bold text-brand">{formatRupiah(pkg.price)}</p>
                  {pkg.description && <p className="mt-2 text-sm text-gray-600">{pkg.description}</p>}
                </CardContent>
                <div className="border-t p-4">
                  <Button asChild className="w-full rounded-full bg-primary hover:bg-primary-dark">
                    <Link href={`/mcu/${pkg.slug}`}>Daftar Paket Ini</Link>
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