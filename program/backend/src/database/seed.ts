import { AppDataSource } from './data-source';

async function run() {
  await AppDataSource.initialize();
  console.log('Koneksi database OK, mulai seed...');
  // ↓ pemanggilan seed ditambahkan di commit berikutnya
  await AppDataSource.destroy();
  console.log('Seed selesai');
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});