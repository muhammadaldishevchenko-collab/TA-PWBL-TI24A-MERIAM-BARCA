'use client';
import { useMemo, useState } from 'react';
import PageHeader from '@/components/PageHeader';
import ArticleCard from '@/components/artikel/ArticleCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useArticleCategories, useArticles } from '@/lib/hook/use-articles';

export default function ArtikelPage() {
  const [category, setCategory] = useState('all');
  const [keyword, setKeyword] = useState('');
  const { categories } = useArticleCategories();
  const { articles } = useArticles({ category: category === 'all' ? undefined : category });
  const shown = useMemo(
    () => (articles ?? []).filter((a) => a.title.toLowerCase().includes(keyword.toLowerCase())),
    [articles, keyword],
  );

  return (
    <>
      <PageHeader title="Artikel Kesehatan" subtitle="Edukasi dari tim medis RS Husada" />
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-6 flex flex-wrap gap-2">
          {['all', ...(categories ?? [])].map((c) => (
            <Button key={c} size="sm" className="rounded-full"
              variant={category === c ? 'default' : 'outline'} onClick={() => setCategory(c)}>
              {c === 'all' ? 'Semua' : c}
            </Button>
          ))}
        </div>
        <Input
          placeholder="Cari judul artikel..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="mb-4 max-w-md"
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((a) => <ArticleCard key={a.id} article={a} />)}
        </div>
      </div>
    </>
  );
}