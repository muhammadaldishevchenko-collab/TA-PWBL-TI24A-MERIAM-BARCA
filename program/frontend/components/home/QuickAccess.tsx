import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';

const ITEMS = [
  { title: 'Cari Jadwal Dokter', desc: 'Cek spesialisasi dan hari praktik dokter RS Husada.', href: '/dokter', icon: '🩺' },
  { title: 'Booking Janji Temu', desc: 'Daftar konsultasi rawat jalan secara online dengan cepat.', href: '/booking', icon: '📅' },
  { title: 'Paket Medical Check Up', desc: 'Pilihan paket pemeriksaan kesehatan menyeluruh.', href: '/mcu', icon: '🧪' },
  { title: 'Layanan 24 Jam & IGD', desc: 'Informasi UGD, rawat inap, farmasi, dan jam besuk.', href: '/layanan', icon: '🚑' },
];

export default function QuickAccess() {
  return (
    <section className="mx-auto -mt-10 max-w-7xl px-4 relative z-10 sm:px-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map((item) => (
          <Link key={item.href} href={item.href} className="group">
            <Card className="h-full border-t-4 border-t-brand transition hover:-translate-y-1 hover:shadow-lg">
              <CardContent className="p-6">
                <div className="text-3xl">{item.icon}</div>
                <h3 className="mt-3 text-lg font-semibold text-primary group-hover:text-brand">{item.title}</h3>
                <p className="mt-1.5 text-sm text-gray-600">{item.desc}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}