import { AppDataSource } from './data-source';
import { McuPackage } from '../mcu/entities/mcu-package.entity';
import { mcuPackages } from './data/mcu.data';

async function run() {
  await AppDataSource.initialize();
  const repo = AppDataSource.getRepository(McuPackage);
  for (const p of mcuPackages) {
    const exists = await repo.findOneBy({ slug: p.slug });
    if (!exists) {
      const entity = repo.create(p);
      await repo.save(entity);
    }
  }
  console.log('Seed paket MCU selesai');
  await AppDataSource.destroy();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
