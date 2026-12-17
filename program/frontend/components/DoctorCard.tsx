import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export interface DoctorItem {
  id: number | string;
  name: string;
  specialization: string;
  bio?: string | null;
  photoUrl?: string | null;
  schedules?: { dayOfWeek: number; startTime: string; endTime: string }[];
}

export default function DoctorCard({ doctor }: { doctor: DoctorItem }) {
  return (
    <Card className="flex h-full flex-col justify-between overflow-hidden transition hover:shadow-md">
      <CardContent className="p-5">
        <div className="flex items-center gap-4">
          {doctor.photoUrl ? (
            <img src={doctor.photoUrl} alt={doctor.name} className="h-16 w-16 rounded-full object-cover border" />
          ) : (
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-surface text-xl font-bold text-primary">
              {doctor.name.replace(/^dr\.\s*/i, '').charAt(0)}
            </div>
          )}
          <div>
            <h3 className="font-semibold text-primary">{doctor.name}</h3>
            <p className="text-sm font-medium text-brand">{doctor.specialization}</p>
          </div>
        </div>
        {doctor.bio && <p className="mt-3 line-clamp-2 text-sm text-gray-600">{doctor.bio}</p>}
      </CardContent>
      <div className="border-t bg-gray-50/60 px-5 py-3">
        <Button asChild size="sm" className="w-full rounded-full bg-primary hover:bg-primary-dark">
          <Link href={`/booking?doctorId=${doctor.id}`}>Booking Jadwal</Link>
        </Button>
      </div>
    </Card>
  );
}