const toMin = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};
const fmt = (n: number) => `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;

// generateSlots('08:00:00', '12:00:00', 30) -> ['08:00','08:30',...,'11:30']
export function generateSlots(start: string, end: string, minutes: number): string[] {
  const slots: string[] = [];
  for (let t = toMin(start); t + minutes <= toMin(end); t += minutes) slots.push(fmt(t));
  return slots;
}
