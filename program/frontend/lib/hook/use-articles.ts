import useSWR from 'swr';
import { buildUrl } from '../fetcher';
import type { Article } from '../types/article';

export function useArticles(params: { category?: string; search?: string } = {}) {
  const { data, error, isLoading } = useSWR<Article[]>(buildUrl('/articles', params));
  return { articles: data, error, isLoading };
}

export function useArticle(slug?: string) {
  const { data, error, isLoading } = useSWR<Article>(slug ? `/articles/${slug}` : null);
  return { article: data, error, isLoading };
}

export function useArticleCategories() {
  const { data, error, isLoading } = useSWR<string[]>('/articles/categories');
  return { categories: data, error, isLoading };
}