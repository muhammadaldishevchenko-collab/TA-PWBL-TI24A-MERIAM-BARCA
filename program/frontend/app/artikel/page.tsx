'use client';
import PageHeader from '@/components/PageHeader';
import ArticleCard from '@/components/artikel/ArticleCard';
import { useArticles } from '@/lib/hook/use-articles';

export default function ArtikelPage() {
  const { articles } = useArticles();

  return (
    <>
      <PageHeader title="Artikel Kesehatan" subtitle="Edukasi dari tim medis RS Husada" />
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {articles?.map((a) => <ArticleCard key={a.id} article={a} />)}
        </div>
      </div>
    </>
  );
}