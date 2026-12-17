export interface Specialty {
  id: number;
  name: string;
  slug: string;
  description: string | null;
}

export interface Schedule {
  id: number;
  doctorId: number;
  dayOfWeek: number; // 0=Minggu ... 6=Sabtu
  startTime: string; // "08:00:00"
  endTime: string;
  slotMinutes: number;
  quota: number;
}

export interface Doctor {
  id: number;
  name: string;
  photoUrl: string | null;
  bio: string | null;
  isActive: boolean;
  specialtyId: number;
  specialty?: Specialty;
  schedules?: Schedule[];
}