const toMin = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};
const fmt = (n: number) =>
  `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;

// generateSlots('08:00:00', '12:00:00', 30) -> ['08:00','08:30',...,'11:30']
export function generateSlots(
  start: string,
  end: string,
  minutes: number,
): string[] {
  const slots: string[] = [];
  for (let t = toMin(start); t + minutes <= toMin(end); t += minutes)
    slots.push(fmt(t));
  return slots;
}

// Tanggal hari ini 'YYYY-MM-DD' (jam lokal server)
export function todayStr(now = new Date()): string {
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${m}-${d}`;
}

// '2027-01-04' -> 1 (Senin). 0 = Minggu
export function dayOfWeekOf(dateStr: string): number {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d).getDay();
}

// menolak tanggal palsu seperti 2027-02-31
export function isRealDate(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return (
    date.getFullYear() === y &&
    date.getMonth() === m - 1 &&
    date.getDate() === d
  );
}

export function addDays(dateStr: string, n: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  return todayStr(new Date(y, m - 1, d + n));
}

// true jika tanggal = hari ini dan jam slot sudah lewat
export function isPastSlot(
  dateStr: string,
  slot: string,
  now = new Date(),
): boolean {
  if (dateStr !== todayStr(now)) return false;
  const nowMin = now.getHours() * 60 + now.getMinutes();
  return toMin(slot) <= nowMin;
}
