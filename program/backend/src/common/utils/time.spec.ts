import { addDays, dayOfWeekOf, generateSlots, isRealDate } from './time';

describe('generateSlots', () => {
  it('praktik 4 jam, 30 menit per pasien = 8 slot', () => {
    const slots = generateSlots('08:00:00', '12:00:00', 30);
    expect(slots).toHaveLength(8);
    expect(slots[0]).toBe('08:00');
    expect(slots[7]).toBe('11:30');
  });
});
