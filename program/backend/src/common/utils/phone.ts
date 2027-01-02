// 081234567890, +6281234567890, 6281234567890 dianggap SAMA
export const normalizePhone = (p: string) =>
  p.trim().replace(/^(\+62|62|0)/, '');
