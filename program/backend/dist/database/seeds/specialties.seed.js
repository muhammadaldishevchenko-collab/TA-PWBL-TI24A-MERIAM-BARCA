"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedSpecialties = seedSpecialties;
const specialty_entity_1 = require("../../specialties/entities/specialty.entity");
const data = [
    {
        name: 'Penyakit Dalam',
        slug: 'penyakit-dalam',
        description: 'Diagnosis dan terapi penyakit organ dalam dewasa.',
    },
    {
        name: 'Anak',
        slug: 'anak',
        description: 'Kesehatan bayi, anak, dan remaja.',
    },
    {
        name: 'Kebidanan & Kandungan',
        slug: 'kebidanan-kandungan',
        description: 'Kehamilan, persalinan, dan kesehatan reproduksi.',
    },
    {
        name: 'Jantung & Pembuluh Darah',
        slug: 'jantung',
        description: 'Pencegahan dan terapi penyakit jantung.',
    },
    {
        name: 'Bedah Umum',
        slug: 'bedah-umum',
        description: 'Tindakan bedah umum dan digestif.',
    },
    {
        name: 'Saraf',
        slug: 'saraf',
        description: 'Gangguan otak, saraf tepi, dan tulang belakang.',
    },
    {
        name: 'THT',
        slug: 'tht',
        description: 'Telinga, hidung, dan tenggorokan.',
    },
    {
        name: 'Mata',
        slug: 'mata',
        description: 'Pemeriksaan dan pengobatan gangguan penglihatan.',
    },
];
async function seedSpecialties(ds) {
    const repo = ds.getRepository(specialty_entity_1.Specialty);
    if ((await repo.count()) > 0)
        return console.log('- specialties: sudah ada, dilewati');
    await repo.save(data.map((d) => repo.create(d)));
    console.log('- specialties: ' + data.length + ' data');
}
//# sourceMappingURL=specialties.seed.js.map