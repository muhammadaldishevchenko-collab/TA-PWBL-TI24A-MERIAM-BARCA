import { Repository } from 'typeorm';
import { QueryArticleDto } from './dto/query-article.dto';
import { Article } from './entities/article.entity';
export declare class ArticlesService {
    private readonly articleRepo;
    constructor(articleRepo: Repository<Article>);
    findAll(query: QueryArticleDto): Promise<Article[]>;
    findBySlug(slug: string): Promise<Article>;
}
