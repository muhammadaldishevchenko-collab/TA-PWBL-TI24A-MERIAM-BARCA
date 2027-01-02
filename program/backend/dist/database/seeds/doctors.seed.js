"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedDoctors = seedDoctors;
const doctor_entity_1 = require("../../doctors/entities/doctor.entity");
const specialty_entity_1 = require("../../specialties/entities/specialty.entity");
const data = [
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
async function seedDoctors(ds) {
    const repo = ds.getRepository(doctor_entity_1.Doctor);
    if ((await repo.count()) > 0)
        return console.log('- doctors: sudah ada, dilewati');
    const specialties = await ds.getRepository(specialty_entity_1.Specialty).find();
    const bySlug = new Map(specialties.map((s) => [s.slug, s.id]));
    await repo.save(data.map(([name, slug, bio]) => repo.create({ name, bio, specialtyId: bySlug.get(slug) })));
    console.log('- doctors: ' + data.length + ' data');
}
//# sourceMappingURL=doctors.seed.js.map