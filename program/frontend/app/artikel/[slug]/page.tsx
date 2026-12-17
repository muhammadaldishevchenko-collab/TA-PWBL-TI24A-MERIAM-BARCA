'use client';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import useSWR from 'swr';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

interface ArticleDetail {
  id: number | string;
  slug: string;
  title: string;
  content?: string | null;
  excerpt?: string | null;
  category?: string | null;
  author?: string | null;
  publishedAt?: string | null;
}

export default function ArticleDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? '';

  const { data, isLoading, error } = useSWR<ArticleDetail>(
    slug ? `/articles/${encodeURIComponent(slug)}` : null
  );

  const bodyText = data?.content ?? data?.excerpt ?? '';
  const paragraphs = bodyText
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="mb-6">
        <Button asChild variant="outline" size="sm" className="rounded-full border-primary text-primary">
          <Link href="/artikel">← Kembali ke Daftar Artikel</Link>
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-5 w-1/3" />
          <Skeleton className="h-64 w-full rounded-xl" />
        </div>
      ) : error || !data ? (
        <Card>
          <CardContent className="p-8 text-center">
            <h2 className="text-xl font-bold text-primary">Artikel Tidak Ditemukan</h2>
            <p className="mt-2 text-sm text-gray-600">
              Artikel yang Anda cari mungkin sudah dihapus atau tautan tidak valid.
            </p>
            <Button asChild className="mt-6 rounded-full bg-primary hover:bg-primary-dark">
              <Link href="/artikel">Lihat Artikel Lainnya</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <article>
          <Card>
            <CardContent className="p-6 sm:p-10">
              {data.category && (
                <span className="inline-block rounded-full bg-surface px-3 py-1 text-xs font-semibold text-brand">
                  {data.category}
                </span>
              )}
              <h1 className="mt-3 text-2xl font-bold text-primary sm:text-3xl">{data.title}</h1>
              {(data.author || data.publishedAt) && (
                <p className="mt-2 text-xs text-gray-500">
                  {data.author ? `Oleh ${data.author}` : ''}
                  {data.author && data.publishedAt ? ' • ' : ''}
                  {data.publishedAt
                    ? new Date(data.publishedAt).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })
                    : ''}
                </p>
              )}

              <div className="mt-6 space-y-4 border-t pt-6 text-base leading-relaxed text-gray-700">
                {paragraphs.length > 0 ? (
                  paragraphs.map((para, idx) => <p key={idx}>{para}</p>)
                ) : (
                  <p>Konten artikel belum tersedia.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </article>
      )}
    </div>
  );
}   