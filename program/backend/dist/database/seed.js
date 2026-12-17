"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const data_source_1 = require("./data-source");
async function run() {
    await data_source_1.AppDataSource.initialize();
    console.log('Koneksi database OK, mulai seed...');
    await data_source_1.AppDataSource.destroy();
    console.log('Seed selesai');
}
run().catch((e) => {
    console.error(e);
    process.exit(1);
});
//# sourceMappingURL=seed.js.map