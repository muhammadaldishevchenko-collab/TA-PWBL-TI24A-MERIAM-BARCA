'use client';
import useSWR from 'swr';
import Link from 'next/link';
import SectionHeading from '@/components/SectionHeading';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

interface ArticleItem {
  id: number | string;
  slug: string;
  title: string;
  excerpt?: string | null;
  category?: string | null;
  publishedAt?: string | null;
}

export default function ArticlesSection() {
  const { data, isLoading } = useSWR<ArticleItem[]>('/articles');
  const articles = Array.isArray(data) ? data.slice(0, 3) : [];

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading title="Artikel & Edukasi Kesehatan" subtitle="Informasi kesehatan terpercaya dari tim medis RS Husada." />
        <Link href="/artikel" className="mb-8 text-sm font-semibold text-primary hover:text-brand">
          Semua Artikel →
        </Link>
      </div>

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-3">
          {[1, 2, 3].map((n) => <Skeleton key={n} className="h-48 rounded-xl" />)}
        </div>
      ) : articles.length === 0 ? (
        <p className="rounded-lg bg-surface p-6 text-center text-gray-600">Belum ada artikel kesehatan.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          {articles.map((art) => (
            <Link key={art.id} href={`/artikel/${art.slug}`} className="group">
              <Card className="h-full transition hover:shadow-md">
                <CardContent className="p-6">
                  {art.category && (
                    <span className="inline-block rounded-full bg-surface px-3 py-1 text-xs font-semibold text-brand">
                      {art.category}
                    </span>
                  )}
                  <h3 className="mt-3 text-lg font-bold text-primary group-hover:text-brand line-clamp-2">{art.title}</h3>
                  {art.excerpt && <p className="mt-2 line-clamp-3 text-sm text-gray-600">{art.excerpt}</p>}
                  <p className="mt-4 text-xs font-semibold text-primary">Baca Selengkapnya →</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}