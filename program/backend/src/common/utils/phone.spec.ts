import { normalizePhone } from './phone';

it('format HP berbeda dianggap sama', () => {
  expect(normalizePhone('081234567890')).toBe('81234567890');
  expect(normalizePhone('+6281234567890')).toBe('81234567890');
  expect(normalizePhone('6281234567890')).toBe('81234567890');
});
