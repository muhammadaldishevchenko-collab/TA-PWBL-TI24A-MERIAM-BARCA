import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QueryArticleDto } from './dto/query-article.dto';
import { Article } from './entities/article.entity';

@Injectable()
export class ArticlesService {
  constructor(
    @InjectRepository(Article)
    private readonly articleRepo: Repository<Article>,
  ) {}

  findAll(query: QueryArticleDto) {
    const qb = this.articleRepo
      .createQueryBuilder('a')
      .where('a.isPublished = true');

    if (query.category) {
      qb.andWhere('LOWER(a.category) = LOWER(:cat)', { cat: query.category });
    }

    if (query.search) {
      qb.andWhere(
        '(a.title ILIKE :s OR a.summary ILIKE :s OR a.content ILIKE :s)',
        { s: `%${query.search}%` },
      );
    }

    return qb.orderBy('a.publishedAt', 'DESC').getMany();
  }

  async findBySlug(slug: string) {
    const article = await this.articleRepo.findOneBy({
      slug,
      isPublished: true,
    });
    if (!article) {
      throw new NotFoundException('Artikel tidak ditemukan');
    }
    return article;
  }
}
