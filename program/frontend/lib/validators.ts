// Sama dengan aturan di backend (common/constants.ts)
export const PHONE_REGEX = /^(\+62|62|0)8[0-9]{8,12}$/;

export const required = (v: string, label: string) =>
  v.trim() ? undefined : `${label} wajib diisi`;

export const validPhone = (v: string) =>
  PHONE_REGEX.test(v.trim()) ? undefined : 'Nomor HP tidak valid (contoh: 081234567890)';

// email boleh kosong, tapi kalau diisi harus benar
export const validEmail = (v: string) =>
  !v || /^\S+@\S+\.\S+$/.test(v) ? undefined : 'Format email tidak valid';