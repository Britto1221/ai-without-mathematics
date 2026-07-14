import { getRelatedArticles } from '@/content/articles';
import { ArticleCard } from './ArticleCard';

export function RelatedArticles({ slugs }: { slugs: string[] }) {
  const related = getRelatedArticles(slugs);
  if (!related.length) return null;
  return (
    <section className="section section-tinted related-resources" aria-labelledby="related-title">
      <div className="container">
        <div className="section-heading">
          <p className="section-kicker">Related Resources</p>
          <h2 id="related-title">Continue Learning</h2>
        </div>
        <div className="article-grid">
          {related.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}
