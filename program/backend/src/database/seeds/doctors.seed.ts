import { DataSource } from 'typeorm';
import { Doctor } from '../../doctors/entities/doctor.entity';
import { Specialty } from '../../specialties/entities/specialty.entity';

// [nama, slug poli, bio]
const data: [string, string, string][] = [
  [
    'dr. Fikri Muarif, Sp.PD',
    'penyakit-dalam',
    'Berpengalaman di bidang penyakit dalam dan diabetes.',
  ],
  [
    'dr. Elsanito, Sp.PD',
    'penyakit-dalam',
    'Fokus pada penyakit metabolik dan hipertensi.',
  ],
  [
    'dr. Rehan Sudrajat, Sp.A',
    'anak',
    'Dokter spesialis anak, tumbuh kembang dan imunisasi.',
  ],
  ['dr. Andrian Willy, Sp.A', 'anak', 'Konsultasi gizi dan alergi anak.'],
  [
    'dr. Syarif Hidayatulloh, Sp.OG',
    'kebidanan-kandungan',
    'Pemantauan kehamilan dan persalinan.',
  ],
  [
    'dr. Aldi Shevchenko, Sp.JP',
    'jantung',
    'Pencegahan dan terapi penyakit jantung koroner.',
  ],
  ['dr. Dewi Anggraini, Sp.B', 'bedah-umum', 'Bedah umum dan bedah digestif.'],
  ['dr. Fajar Nugroho, Sp.N', 'saraf', 'Penanganan nyeri kepala dan stroke.'],
  [
    'dr. Lina Marlina, Sp.THT',
    'tht',
    'Gangguan telinga, hidung, dan tenggorokan.',
  ],
  ['dr. Yoga Pratama, Sp.M', 'mata', 'Katarak dan gangguan refraksi mata.'],
];

export async function seedDoctors(ds: DataSource) {
  const repo = ds.getRepository(Doctor);
  if ((await repo.count()) > 0)
    return console.log('- doctors: sudah ada, dilewati');
  const specialties = await ds.getRepository(Specialty).find();
  const bySlug = new Map(specialties.map((s) => [s.slug, s.id]));
  await repo.save(
    data.map(([name, slug, bio]) =>
      repo.create({ name, bio, specialtyId: bySlug.get(slug)! }),
    ),
  );
  console.log('- doctors: ' + data.length + ' data');
}
