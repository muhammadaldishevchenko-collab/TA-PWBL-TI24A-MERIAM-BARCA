import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const ITEMS = [
  { icon: '🚑', title: 'IGD 24 Jam', desc: 'Penanganan gawat darurat setiap saat.' },
  { icon: '🧫', title: 'Laboratorium', desc: 'Pemeriksaan darah dan urine lengkap.' },
  { icon: '🩻', title: 'Radiologi', desc: 'Rontgen, USG, dan CT scan.' },
  { icon: '💊', title: 'Farmasi 24 Jam', desc: 'Obat tersedia kapan saja.' },
  { icon: '🏠', title: 'Home Care', desc: 'Perawatan dan kunjungan dokter ke rumah.' },
];

export default function FacilityInfo() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {ITEMS.map((i) => (
        <Card key={i.title}>
          <CardHeader>
            <div className="text-3xl">{i.icon}</div>
            <CardTitle className="text-primary">{i.title}</CardTitle>
            <CardDescription>{i.desc}</CardDescription>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}