import Link from 'next/link';
import SectionHeading from '@/components/SectionHeading';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { HOSPITAL } from '@/lib/constants';

const SERVICES = [
  {
    title: 'Instalasi Gawat Darurat (IGD) 24 Jam',
    desc: 'Pelayanan kegawatdaruratan medis 24 jam penuh dengan dokter jaga, perawat terlatih, dan ambulans siaga.',
    badge: '24 Jam',
  },
  {
    title: 'Rawat Inap & ICU / HCU',
    desc: 'Kamar perawatan yang nyaman dengan pemantauan medis berkesinambungan sesuai kebutuhan pasien.',
    badge: 'Rawat Inap',
  },
  {
    title: 'Laboratorium & Patologi Klinik',
    desc: 'Pemeriksaan darah rutin, kimia klinik, mikrobiologi, dan penunjang diagnostik dengan hasil terstandar.',
    badge: 'Diagnostik',
  },
  {
    title: 'Radiologi & Pencitraan Medis',
    desc: 'Layanan rontgen, USG, dan pemeriksaan pencitraan lainnya untuk mendukung ketepatan diagnosis dokter.',
    badge: 'Penunjang',
  },
  {
    title: 'Farmasi 24 Jam',
    desc: 'Penyediaan obat resep dokter dan kebutuhan medis pasien dengan pelayanan cepat dan informatif.',
    badge: '24 Jam',
  },
  {
    title: 'Klinik Spesialis Rawat Jalan',
    desc: 'Konsultasi dokter spesialis berbagai bidang dengan jadwal praktik teratur dan sistem booking online.',
    badge: 'Rawat Jalan',
  },
];

export default function LayananPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <SectionHeading
        title="Layanan 24 Jam & Fasilitas Penunjang"
        subtitle="Komitmen RS Husada menghadirkan pelayanan medis tanggap, lengkap, dan terintegrasi."
      />

      <div className="mb-10 rounded-2xl bg-primary p-6 text-white sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <span className="inline-block rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">
              Siaga Darurat 24 Jam
            </span>
            <h3 className="mt-3 text-2xl font-bold">Butuh Bantuan Medis Segera?</h3>
            <p className="mt-1 text-sm text-white/90">
              Hubungi IGD RS Husada di <span className="font-semibold">{HOSPITAL.emergencyPhone}</span> atau kunjungi {HOSPITAL.address}.
            </p>
            <p className="mt-2 text-xs text-white/80">
              Jam Besuk: {HOSPITAL.visitHours.join(' • ')} | Jam Klinik: {HOSPITAL.clinicHours}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild className="rounded-full bg-brand hover:bg-brand/90">
              <a href={`tel:${HOSPITAL.emergencyTel}`}>Telepon IGD</a>
            </Button>
            <Button asChild variant="outline" className="rounded-full border-white bg-transparent text-white hover:bg-white/10">
              <Link href="/booking">Booking Konsultasi</Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((srv) => (
          <Card key={srv.title} className="transition hover:shadow-md">
            <CardContent className="p-6">
              <span className="inline-block rounded-full bg-surface px-3 py-1 text-xs font-semibold text-brand">
                {srv.badge}
              </span>
              <h3 className="mt-3 text-lg font-bold text-primary">{srv.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{srv.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}