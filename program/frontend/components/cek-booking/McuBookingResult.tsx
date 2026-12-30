import CopyButton from '@/components/ui/CopyButton';
import StatusBadge from '@/components/ui/StatusBadge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDate, formatRupiah } from '@/lib/format';
import type { McuBooking } from '@/lib/types/mcu';

export default function McuBookingResult({ booking }: { booking: McuBooking }) {
  const pkg = booking.mcuPackage;
  return (
    <Card className="mt-6">
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle className="text-primary">{booking.bookingCode}</CardTitle>
        <StatusBadge status={booking.status} />
      </CardHeader>
      <CardContent className="space-y-2 text-gray-700">
        <p><b>Paket:</b> {pkg?.name} {pkg && `(${formatRupiah(pkg.price)})`}</p>
        <p><b>Tanggal rencana:</b> {formatDate(booking.plannedDate)}</p>
        <p><b>Pasien:</b> {booking.patientName} · {booking.patientPhone}</p>
        {booking.notes && <p><b>Catatan:</b> {booking.notes}</p>}
        {pkg?.preparation && (
          <Alert className="mt-3">
            <AlertTitle>Persiapan</AlertTitle>
            <AlertDescription>{pkg.preparation}</AlertDescription>
          </Alert>
        )}
        <CopyButton text={booking.bookingCode} />
      </CardContent>
    </Card>
  );
}