import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDate } from '@/lib/format';
import type { Article } from '@/lib/types/article';

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <Link href={`/artikel/${article.slug}`}>
      <Card className="h-full transition hover:shadow-md">
        <CardHeader>
          <Badge variant="secondary" className="w-fit">{article.category}</Badge>
          <CardTitle className="mt-2 text-primary">{article.title}</CardTitle>
          <CardDescription>{article.excerpt}</CardDescription>
          <p className="pt-2 text-xs text-gray-500">{formatDate(article.publishedAt)}</p>
        </CardHeader>
      </Card>
    </Link>
  );
}