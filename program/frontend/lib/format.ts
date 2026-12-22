export const DAY_NAMES = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

// 750000 -> "Rp 750.000"
export const formatRupiah = (n: number) => 'Rp ' + n.toLocaleString('id-ID');
// '2027-01-15' atau '2027-01-15T10:00:00Z' -> "Jumat, 15 Januari 2027"
export function formatDate(iso: string) {
  const d = new Date(iso.length === 10 ? iso + 'T00:00:00' : iso);
  return d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

// '08:00:00' -> '08:00'
export const formatTime = (t: string) => t.slice(0, 5);
// Date -> 'YYYY-MM-DD' (memakai jam lokal, bukan UTC)
export function toISODate(d: Date) {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}