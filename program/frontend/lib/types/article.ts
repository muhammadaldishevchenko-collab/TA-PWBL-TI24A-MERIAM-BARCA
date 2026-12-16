export interface Article {
  id: number;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content?: string; // hanya ada di endpoint detail
  imageUrl: string | null;
  publishedAt: string;
}