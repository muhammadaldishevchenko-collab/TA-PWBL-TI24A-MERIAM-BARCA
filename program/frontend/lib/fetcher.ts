import { api } from './axios';

// Fungsi yang dipakai SWR: terima alamat, kembalikan data
export const fetcher = (url: string) => api.get(url).then((res) => res.data);

// buildUrl('/doctors', { search: 'sari', day: undefined }) -> '/doctors?search=sari'
export function buildUrl(path: string, params: Record<string, string | number | undefined> = {}) {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== '') qs.set(k, String(v));
  });
  const str = qs.toString();
  return str ? `${path}?${str}` : path;
}