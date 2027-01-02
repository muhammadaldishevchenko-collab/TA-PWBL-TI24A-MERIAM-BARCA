"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const data_source_1 = require("./data-source");
const article_entity_1 = require("../articles/entities/article.entity");
const articles_data_1 = require("./data/articles.data");
async function run() {
    await data_source_1.AppDataSource.initialize();
    const repo = data_source_1.AppDataSource.getRepository(article_entity_1.Article);
    for (const a of articles_data_1.articles) {
        const exists = await repo.findOneBy({ slug: a.slug });
        if (!exists)
            await repo.save(repo.create(a));
    }
    console.log('Seed artikel selesai');
    await data_source_1.AppDataSource.destroy();
}
run().catch((e) => {
    console.error(e);
    process.exit(1);
});
//# sourceMappingURL=seed-articles.js.map