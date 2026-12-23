'use client';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { mutate } from 'swr';
import EmptyState from '@/components/feedback/EmptyState';
import ErrorState from '@/components/feedback/ErrorState';
import PageHeader from '@/components/PageHeader';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import type { ApiError } from '@/lib/axios';
import { formatDate } from '@/lib/format';
import { useArticle } from '@/lib/hook/use-articles';

export default function ArtikelDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { article, error, isLoading } = useArticle(slug);

  return (
    <>
      <PageHeader title={article?.title ?? 'Artikel'} />
      <article className="mx-auto max-w-3xl px-4 py-10">
        {isLoading && <Skeleton className="h-96 w-full" />}
        {error && (error as ApiError).status === 404 ? (
          <EmptyState title="Artikel tidak ditemukan" description="Periksa kembali alamat halaman." />
        ) : error ? (
          <ErrorState message={error.message} onRetry={() => mutate(`/articles/${slug}`)} />
        ) : null}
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
        <Link href="/artikel" className="mt-10 inline-block text-primary hover:underline">
          ← Kembali ke daftar artikel
        </Link>
      </article>
    </>
  );
}