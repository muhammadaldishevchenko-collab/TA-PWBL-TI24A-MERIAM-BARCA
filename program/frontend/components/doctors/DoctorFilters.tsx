'use client';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DAY_NAMES } from '@/lib/format';
import { Button } from '@/components/ui/button';
import { useSpecialties } from '@/lib/hook/use-doctors';

export interface DoctorFilterValue { search: string; specialty: string; day: string }
export const EMPTY_FILTER: DoctorFilterValue = { search: '', specialty: 'all', day: 'all' };

export default function DoctorFilters({ value, onChange }: { value: DoctorFilterValue; onChange: (v: DoctorFilterValue) => void }) {
    const { specialties } = useSpecialties();
  const set = (patch: Partial<DoctorFilterValue>) => onChange({ ...value, ...patch });

  return (
    <div className="grid gap-3 rounded-xl bg-surface p-4 md:grid-cols-4">
      <Input placeholder="Cari nama dokter..." value={value.search} onChange={(e) => set({ search: e.target.value })} />
      <Select value={value.specialty} onValueChange={(v) => set({ specialty: v })}>
  <SelectTrigger className="w-full bg-white"><SelectValue placeholder="Semua poli" /></SelectTrigger>
  <SelectContent>
    <SelectItem value="all">Semua poli</SelectItem>
    {specialties?.map((s) => <SelectItem key={s.id} value={s.slug}>{s.name}</SelectItem>)}
  </SelectContent>
</Select>
      <Select value={value.day} onValueChange={(v) => set({ day: v })}>
  <SelectTrigger className="w-full bg-white"><SelectValue placeholder="Semua hari" /></SelectTrigger>
  <SelectContent>
    <SelectItem value="all">Semua hari</SelectItem>
    {DAY_NAMES.map((d, i) => <SelectItem key={d} value={String(i)}>{d}</SelectItem>)}
  </SelectContent>
</Select>
      <Button type="button" variant="outline" onClick={() => onChange(EMPTY_FILTER)}>Reset</Button>
    </div>
  );
}