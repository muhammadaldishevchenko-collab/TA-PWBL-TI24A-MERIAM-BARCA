import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DAY_NAMES, formatTime } from '@/lib/format';
import { Button } from '@/components/ui/button';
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
        <ul className="space-y-2">
  {doctor.schedules?.map((s) => (
    <li key={s.id} className="flex items-center justify-between gap-2 rounded-md bg-surface px-3 py-2 text-sm">
      <span>
        <b>{DAY_NAMES[s.dayOfWeek]}</b> · {formatTime(s.startTime)}–{formatTime(s.endTime)}
      </span>
      <Button asChild size="sm" className="rounded-full">
  <Link href={`/booking?doctorId=${doctor.id}&scheduleId=${s.id}`}>Booking</Link>
</Button>
    </li>
  ))}
</ul>
      </CardContent>
    </Card>
  );
}