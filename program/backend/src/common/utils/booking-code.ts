import { randomInt } from 'crypto';

// Huruf & angka yang mudah dibaca (tanpa O/0 dan I/1 yang mirip)
const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

// Hasil contoh: HSD-2026-K7M2
export function generateBookingCode(prefix: string, date = new Date()): string {
  let suffix = '';
  for (let i = 0; i < 4; i++) suffix += CHARS[randomInt(CHARS.length)];
  return `${prefix}-${date.getFullYear()}-${suffix}`;
}
