import Link from 'next/link';
import type { Article } from '@/content/articles';

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="article-card">
      <p className="card-kicker">{article.category}</p>
      <h3>
        <Link href={`/learn/${article.slug}`}>{article.title}</Link>
      </h3>
      <p>{article.description}</p>
      <footer>
        <span>{article.readingTime} min read</span>
        <span>Updated {new Date(article.updatedAt).toLocaleDateString('en', {
          month: 'short',
          day: 'numeric',
          year: 'numeric'
        })}</span>
      </footer>
    </article>
  );
}
