import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { formatRupiah } from '@/lib/format';
import type { McuPackage } from '@/lib/types/mcu';

export default function McuCard({ pkg }: { pkg: McuPackage }) {
  const rest = pkg.items.length - 3;
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-primary">{pkg.name}</CardTitle>
        <CardDescription>{pkg.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 space-y-3">
        <p className="text-2xl font-bold text-brand">{formatRupiah(pkg.price)}</p>
        <ul className="list-disc space-y-1 pl-5 text-sm text-gray-600">
          {pkg.items.slice(0, 3).map((i) => <li key={i}>{i}</li>)}
        </ul>
        {rest > 0 && <p className="text-sm text-gray-500">+ {rest} pemeriksaan lainnya</p>}
      </CardContent>
      <CardFooter className="gap-2">
        <Button asChild variant="outline" className="flex-1 rounded-full">
          <Link href={`/mcu/${pkg.slug}`}>Detail</Link>
        </Button>
        <Button asChild className="flex-1 rounded-full">
          <Link href={`/mcu/${pkg.slug}/booking`}>Booking</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}