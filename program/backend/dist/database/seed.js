"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const data_source_1 = require("./data-source");
const specialties_seed_1 = require("./seeds/specialties.seed");
const doctors_seed_1 = require("./seeds/doctors.seed");
const admin_seed_1 = require("./seeds/admin.seed");
const schedules_seed_1 = require("./seeds/schedules.seed");
async function run() {
    await data_source_1.AppDataSource.initialize();
    console.log('Koneksi database OK, mulai seed...');
    await (0, specialties_seed_1.seedSpecialties)(data_source_1.AppDataSource);
    await (0, doctors_seed_1.seedDoctors)(data_source_1.AppDataSource);
    await (0, schedules_seed_1.seedSchedules)(data_source_1.AppDataSource);
    await (0, admin_seed_1.seedAdmin)(data_source_1.AppDataSource);
    await data_source_1.AppDataSource.destroy();
    console.log('Seed selesai');
}
run().catch((e) => {
    console.error(e);
    process.exit(1);
});
//# sourceMappingURL=seed.js.map