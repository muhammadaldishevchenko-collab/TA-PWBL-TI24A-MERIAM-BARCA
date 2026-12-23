import { toISODate } from './format';

// nextDatesForDay(1) -> 4 tanggal Senin terdekat (hari ini termasuk jika Senin)
export function nextDatesForDay(dayOfWeek: number, count = 4): string[] {
  const result: string[] = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  while (result.length < count) {
    if (d.getDay() === dayOfWeek) result.push(toISODate(d));
    d.setDate(d.getDate() + 1);
  }
  return result;
}