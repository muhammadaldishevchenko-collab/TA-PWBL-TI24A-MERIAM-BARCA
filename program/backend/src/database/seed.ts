import { AppDataSource } from './data-source';
import { seedSpecialties } from './seeds/specialties.seed';
import { seedDoctors } from './seeds/doctors.seed';
import { seedAdmin } from './seeds/admin.seed';
import { seedSchedules } from './seeds/schedules.seed';

async function run() {
  await AppDataSource.initialize();
  console.log('Koneksi database OK, mulai seed...');
  // ↓ pemanggilan seed ditambahkan di commit berikutnya
  await seedSpecialties(AppDataSource);
  await seedDoctors(AppDataSource);
  await seedSchedules(AppDataSource);
  await seedAdmin(AppDataSource);
  await AppDataSource.destroy();
  console.log('Seed selesai');
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
