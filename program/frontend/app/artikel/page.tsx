'use client';
import { useState } from 'react';
import useSWR from 'swr';
import Link from 'next/link';
import SectionHeading from '@/components/SectionHeading';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';

interface ArticleItem {
  id: number | string;
  slug: string;
  title: string;
  excerpt?: string | null;
  category?: string | null;
  publishedAt?: string | null;
}

export default function ArticlesPage() {
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');

  const { data, isLoading } = useSWR<ArticleItem[]>('/articles');
  const allArticles = Array.isArray(data) ? data : [];

  const categories = Array.from(
    new Set(allArticles.map((a) => a.category).filter((c): c is string => Boolean(c)))
  );

  const filtered = allArticles.filter((art) => {
    const matchQ =
      !q.trim() ||
      art.title.toLowerCase().includes(q.trim().toLowerCase()) ||
      (art.excerpt && art.excerpt.toLowerCase().includes(q.trim().toLowerCase()));
    const matchCat = !category || art.category === category;
    return matchQ && matchCat;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <SectionHeading
        title="Artikel & Edukasi Kesehatan"
        subtitle="Baca panduan kesehatan, pencegahan penyakit, dan tips hidup sehat dari RS Husada."
      />

      <div className="mb-8 grid gap-4 rounded-xl border bg-surface p-4 sm:grid-cols-2">
        <Input
          placeholder="Cari judul atau topik artikel..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="bg-white"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Filter kategori artikel"
          className="h-9 rounded-md border bg-white px-3 text-sm"
        >
          <option value="">Semua Kategori</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => <Skeleton key={n} className="h-52 rounded-xl" />)}
        </div>
      ) : filtered.length === 0 ? (
        <p className="rounded-xl border bg-surface p-8 text-center text-gray-600">
          Tidak ada artikel yang sesuai dengan pencarian Anda.
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((art) => (
            <Link key={art.id} href={`/artikel/${art.slug}`} className="group">
              <Card className="flex h-full flex-col justify-between transition hover:shadow-md">
                <CardContent className="p-6">
                  {art.category && (
                    <span className="inline-block rounded-full bg-surface px-3 py-1 text-xs font-semibold text-brand">
                      {art.category}
                    </span>
                  )}
                  <h3 className="mt-3 text-lg font-bold text-primary group-hover:text-brand line-clamp-2">
                    {art.title}
                  </h3>
                  {art.excerpt && <p className="mt-2 line-clamp-3 text-sm text-gray-600">{art.excerpt}</p>}
                  <p className="mt-4 text-xs font-semibold text-primary">Baca Selengkapnya →</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}