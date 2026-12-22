import { Badge } from '@/components/ui/badge';

const MAP: Record<string, { label: string; className: string }> = {
  pending: { label: 'Menunggu Konfirmasi', className: 'border-amber-300 bg-amber-100 text-amber-800' },
  confirmed: { label: 'Dikonfirmasi', className: 'border-blue-300 bg-blue-100 text-blue-800' },
  completed: { label: 'Selesai', className: 'border-green-300 bg-green-100 text-green-800' },
  cancelled: { label: 'Dibatalkan', className: 'border-red-300 bg-red-100 text-red-800' },
};

export default function StatusBadge({ status }: { status: string }) {
  const s = MAP[status] ?? { label: status, className: '' };
  return <Badge variant="outline" className={s.className}>{s.label}</Badge>;
}