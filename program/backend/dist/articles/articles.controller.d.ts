import { ArticlesService } from './articles.service';
import { QueryArticleDto } from './dto/query-article.dto';
export declare class ArticlesController {
    private readonly service;
    constructor(service: ArticlesService);
    findAll(query: QueryArticleDto): Promise<import("./entities/article.entity").Article[]>;
    findOne(slug: string): Promise<import("./entities/article.entity").Article>;
}
