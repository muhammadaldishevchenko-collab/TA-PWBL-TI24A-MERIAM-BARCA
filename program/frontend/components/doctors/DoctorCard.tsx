import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Doctor } from '@/lib/types/doctor';

// "dr. Sari Lestari, Sp.PD" -> "SL"
const initials = (name: string) =>
  name.replace(/^dr\.\s*/i, '').split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase();

export default function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <Card>
      <CardHeader className="flex-row items-center gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xl font-bold text-primary">
          {initials(doctor.name)}
        </div>
        <div>
          <CardTitle className="text-primary">
            <Link href={`/dokter/${doctor.id}`} className="hover:underline">{doctor.name}</Link>
          </CardTitle>
          {doctor.specialty && <Badge variant="secondary" className="mt-1">{doctor.specialty.name}</Badge>}
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {doctor.bio && <p className="text-sm text-gray-600">{doctor.bio}</p>}
        {/* jadwal (F5) */}
      </CardContent>
    </Card>
  );
}