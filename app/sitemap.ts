import type { MetadataRoute } from 'next';
import { absoluteUrl, publicRoutes } from '@/config/site';
import { articles } from '@/content/articles';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = publicRoutes.map((route) => ({
    url: absoluteUrl(route),
    lastModified: new Date('2026-07-14'),
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : 0.75
  }));

  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: absoluteUrl(`/learn/${article.slug}`),
    lastModified: new Date(article.updatedAt),
    changeFrequency: 'monthly',
    priority: 0.7
  }));

  return [...staticRoutes, ...articleRoutes];
}
