'use client';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import PageHeader from '@/components/PageHeader';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/lib/format';
import { useArticle } from '@/lib/hook/use-articles';

export default function ArtikelDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { article } = useArticle(slug);

  return (
    <>
      <PageHeader title={article?.title ?? 'Artikel'} />
      <article className="mx-auto max-w-3xl px-4 py-10">
        {article && (
          <>
            <div className="mb-6 flex items-center gap-3 text-sm text-gray-500">
              <Badge variant="secondary">{article.category}</Badge>
              {formatDate(article.publishedAt)}
            </div>
            <div className="space-y-4 leading-relaxed text-gray-700">
              {article.content?.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </>
        )}
        {/* loading/error (A40) */}
      </article>
    </>
  );
}