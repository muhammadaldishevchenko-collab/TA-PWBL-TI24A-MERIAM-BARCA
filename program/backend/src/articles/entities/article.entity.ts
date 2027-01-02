import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('articles')
export class Article {
  @PrimaryGeneratedColumn() id: number;
  @Column({ length: 200 }) title: string;
  @Column({ length: 220, unique: true }) slug: string;
  @Column({ length: 80 }) category: string;
  @Column({ type: 'text' }) excerpt: string;
  @Column({ type: 'text' }) content: string;
  @Column({ type: 'varchar', length: 255, nullable: true }) imageUrl:
    string | null;
  @CreateDateColumn() publishedAt: Date;
}
