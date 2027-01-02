import { DataSource } from 'typeorm';
import { Doctor } from '../../doctors/entities/doctor.entity';
import { Schedule } from '../../schedules/entities/schedule.entity';

export async function seedSchedules(ds: DataSource) {
  const repo = ds.getRepository(Schedule);
  if ((await repo.count()) > 0)
    return console.log('- schedules: sudah ada, dilewati');
  const doctors = await ds.getRepository(Doctor).find({ order: { id: 'ASC' } });

  // Tiap dokter: 2 hari praktik (Senin-Jumat), pagi & sore. 4 jam / 30 menit = 8 slot
  const rows = doctors.flatMap((d, i) => [
    {
      doctorId: d.id,
      dayOfWeek: (i % 5) + 1,
      startTime: '08:00',
      endTime: '12:00',
      slotMinutes: 30,
      quota: 8,
    },
    {
      doctorId: d.id,
      dayOfWeek: ((i + 2) % 5) + 1,
      startTime: '16:00',
      endTime: '20:00',
      slotMinutes: 30,
      quota: 8,
    },
  ]);
  await repo.save(rows.map((r) => repo.create(r)));
  console.log('- schedules: ' + rows.length + ' data');
}
