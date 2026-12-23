'use client';
import { Input } from '@/components/ui/input';

export interface DoctorFilterValue { search: string; specialty: string; day: string }
export const EMPTY_FILTER: DoctorFilterValue = { search: '', specialty: 'all', day: 'all' };

export default function DoctorFilters({ value, onChange }: { value: DoctorFilterValue; onChange: (v: DoctorFilterValue) => void }) {
  const set = (patch: Partial<DoctorFilterValue>) => onChange({ ...value, ...patch });

  return (
    <div className="grid gap-3 rounded-xl bg-surface p-4 md:grid-cols-4">
      <Input placeholder="Cari nama dokter..." value={value.search} onChange={(e) => set({ search: e.target.value })} />
      {/* poli (F8) */}
      {/* hari (F9) */}
      {/* reset (F10) */}
    </div>
  );
}