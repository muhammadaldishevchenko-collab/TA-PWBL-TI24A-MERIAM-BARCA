import { addDays, dayOfWeekOf, generateSlots, isRealDate } from './time';

describe('generateSlots', () => {
  it('praktik 4 jam, 30 menit per pasien = 8 slot', () => {
    const slots = generateSlots('08:00:00', '12:00:00', 30);
    expect(slots).toHaveLength(8);
    expect(slots[0]).toBe('08:00');
    expect(slots[7]).toBe('11:30');
  });
});

describe('util tanggal', () => {
  it('dayOfWeekOf', () => expect(dayOfWeekOf('2027-01-04')).toBe(1)); // Senin
  it('isRealDate menolak tanggal palsu', () => {
    expect(isRealDate('2027-02-31')).toBe(false);
    expect(isRealDate('2027-02-28')).toBe(true);
  });
  it('addDays lintas tahun', () =>
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01'));
});
