'use client';
import { Check } from 'lucide-react';
import { useParams } from 'next/navigation';
import PageHeader from '@/components/PageHeader';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useMcuPackage } from '@/lib/hook/use-mcu';
import { formatRupiah } from '@/lib/format';

export default function McuDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { pkg } = useMcuPackage(slug);

  return (
    <>
      <PageHeader title={pkg?.name ?? 'Detail Paket'} subtitle={pkg?.description} />
      <div className="mx-auto max-w-4xl px-4 py-10">
        {pkg && <p className="text-3xl font-bold text-brand">{formatRupiah(pkg.price)}</p>}
        {pkg && (
          <section className="mt-8">
            <h2 className="mb-3 text-xl font-semibold text-primary">Pemeriksaan yang Didapat</h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {pkg.items.map((i) => (
                <li key={i} className="flex items-start gap-2 text-gray-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> {i}
                </li>
              ))}
            </ul>
          </section>
        )}
        {pkg?.preparation && (
          <Alert className="mt-8">
            <AlertTitle>Persiapan Sebelum Pemeriksaan</AlertTitle>
            <AlertDescription>{pkg.preparation}</AlertDescription>
          </Alert>
        )}
        {/* loading/error (A17) */}
        {/* tombol (A18) */}
      </div>
    </>
  );
}