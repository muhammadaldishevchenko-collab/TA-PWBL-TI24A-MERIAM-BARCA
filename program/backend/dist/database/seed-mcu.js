"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const data_source_1 = require("./data-source");
const mcu_package_entity_1 = require("../mcu/entities/mcu-package.entity");
const mcu_data_1 = require("./data/mcu.data");
async function run() {
    await data_source_1.AppDataSource.initialize();
    const repo = data_source_1.AppDataSource.getRepository(mcu_package_entity_1.McuPackage);
    for (const p of mcu_data_1.mcuPackages) {
        const exists = await repo.findOneBy({ slug: p.slug });
        if (!exists) {
            const entity = repo.create(p);
            await repo.save(entity);
        }
    }
    console.log('Seed paket MCU selesai');
    await data_source_1.AppDataSource.destroy();
}
run().catch((e) => {
    console.error(e);
    process.exit(1);
});
//# sourceMappingURL=seed-mcu.js.map