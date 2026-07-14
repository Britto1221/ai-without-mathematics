import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { ArticleLayout } from '@/components/site/ArticleLayout';
import { JsonLd, articleSchema, breadcrumbSchema, faqSchema, personSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/metadata';
import { articles, getArticle } from '@/content/articles';

type ArticlePageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export function generateMetadata({ params }: ArticlePageProps): Metadata {
  const article = getArticle(params.slug);
  if (!article) return {};
  return buildMetadata({
    title: `${article.title} | AI Without Mathematics`,
    description: article.description,
    path: `/learn/${article.slug}`,
    image: article.image,
    type: 'article',
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt
  });
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const article = getArticle(params.slug);
  if (!article) notFound();
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Learn', path: '/learn' },
    { name: article.title, path: `/learn/${article.slug}` }
  ];
  return (
    <>
      <JsonLd data={[
        personSchema('/about-author'),
        articleSchema(article),
        breadcrumbSchema(breadcrumbs),
        faqSchema(article.faqs)
      ]} />
      <Breadcrumbs items={breadcrumbs} />
      <ArticleLayout article={article} />
    </>
  );
}
