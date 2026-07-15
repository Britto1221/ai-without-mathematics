import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { ArticleCard } from '@/components/site/ArticleCard';
import { JsonLd, breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/metadata';
import { articleCategories, articles } from '@/content/articles';

export const metadata: Metadata = buildMetadata({
  title: 'Learn Modern AI Without Complex Mathematics',
  description:
    'A learning hub for beginner-friendly guides to AI fundamentals, LLMs, embeddings, RAG, GraphRAG, agents, evaluation and production AI systems.',
  path: '/learn',
  image: '/og/learn.png'
});

export default function LearnPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Learn', path: '/learn' }])} />
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Learn', path: '/learn' }]} />
      <section className="section">
        <div className="container page-hero">
          <p className="section-kicker">Learning Hub</p>
          <h1>Learn Modern AI Without Complex Mathematics</h1>
          <p>
            Use this library to build a practical mental model of modern AI systems. Start with
            the artificial intelligence overview if you are new, then move into language models,
            embeddings, retrieval, agents, evaluation and production trade-offs.
          </p>
          <p>
            The guides are grouped by topic, but every article remains visible as crawlable HTML
            with normal links, summaries, reading time and update dates.
          </p>
        </div>
      </section>
      {articleCategories.map((category) => {
        const categoryArticles = articles.filter((article) => article.category === category);
        if (!categoryArticles.length) return null;
        return (
          <section className="section section-tinted" aria-labelledby={`${category.replaceAll(' ', '-')}-title`} key={category}>
            <div className="container">
              <div className="section-heading">
                <p className="section-kicker">Guides</p>
                <h2 id={`${category.replaceAll(' ', '-')}-title`}>{category}</h2>
              </div>
              <div className="article-grid">
                {categoryArticles.map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
