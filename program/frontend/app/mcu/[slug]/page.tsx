'use client';
import { useParams } from 'next/navigation';
import PageHeader from '@/components/PageHeader';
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
        {/* daftar pemeriksaan (A15) */}
        {/* persiapan (A16) */}
        {/* loading/error (A17) */}
        {/* tombol (A18) */}
      </div>
    </>
  );
}