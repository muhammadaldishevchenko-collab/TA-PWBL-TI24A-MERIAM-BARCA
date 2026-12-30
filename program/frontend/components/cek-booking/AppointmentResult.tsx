import CopyButton from '@/components/ui/CopyButton';
import StatusBadge from '@/components/ui/StatusBadge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DAY_NAMES, formatDate, formatTime } from '@/lib/format';
import type { Appointment } from '@/lib/types/appointment';
import CancelAppointmentDialog from '@/components/cek-booking/CancelAppointmentDialog';
export default function AppointmentResult({ booking }: { booking: Appointment }) {
  const canCancel = booking.status === 'pending' || booking.status === 'confirmed';
  return (
    <Card className="mt-6">
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle className="text-primary">{booking.bookingCode}</CardTitle>
        <StatusBadge status={booking.status} />
      </CardHeader>
      <CardContent className="space-y-2 text-gray-700">
        <p><b>Dokter:</b> {booking.doctor?.name} ({booking.doctor?.specialty?.name})</p>
        <p><b>Jadwal:</b> {formatDate(booking.appointmentDate)}, pukul {formatTime(booking.slotTime)}
          {booking.schedule && ` (praktik hari ${DAY_NAMES[booking.schedule.dayOfWeek]})`}</p>
        <p><b>Nomor antrean:</b> <span className="text-xl font-bold text-brand">{booking.queueNumber}</span></p>
        <p><b>Pasien:</b> {booking.patientName} · {booking.patientPhone}</p>
        {booking.complaint && <p><b>Keluhan:</b> {booking.complaint}</p>}
        <div className="flex flex-wrap gap-2 pt-2">
          <CopyButton text={booking.bookingCode} />
          {canCancel && <CancelAppointmentDialog code={booking.bookingCode} />}
        </div>
      </CardContent>
    </Card>
  );
}