import { AppDataSource } from './data-source';
import { Article } from '../articles/entities/article.entity';
import { articles } from './data/articles.data';

async function run() {
  await AppDataSource.initialize();
  const repo = AppDataSource.getRepository(Article);
  for (const a of articles) {
    const exists = await repo.findOneBy({ slug: a.slug });
    if (!exists) await repo.save(repo.create(a));
  }
  console.log('Seed artikel selesai');
  await AppDataSource.destroy();
}
run().catch((e) => {
  console.error(e);
  process.exit(1);
});
