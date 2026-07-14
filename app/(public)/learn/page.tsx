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
            These educational guides explain modern AI concepts with direct answers, practical
            examples, diagrams, related resources and honest limitations. They are organized by
            the way a beginner naturally builds a mental model: fundamentals, language models,
            retrieval, agents, production systems and safety.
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
                <p className="section-kicker">{category}</p>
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
