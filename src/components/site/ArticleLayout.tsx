import Link from 'next/link';
import type { Article } from '@/content/articles';
import { AuthorCard } from './AuthorCard';
import { ConceptDiagram } from './ConceptDiagram';
import { RelatedArticles } from './RelatedArticles';
import { TableOfContents } from './TableOfContents';
import { ArticleViewTracker } from './ArticleViewTracker';

export function ArticleLayout({ article }: { article: Article }) {
  return (
    <>
      <ArticleViewTracker slug={article.slug} />
      <article className="article-shell">
        <header className="container article-hero">
          <p className="section-kicker">{article.category}</p>
          <h1>{article.h1}</h1>
          <p className="article-deck">{article.description}</p>
          <p className="article-meta">
            By <Link href="/about-author">{article.author}</Link> | Published{' '}
            <time dateTime={article.publishedAt}>{article.publishedAt}</time> | Updated{' '}
            <time dateTime={article.updatedAt}>{article.updatedAt}</time> | {article.readingTime} min read
          </p>
        </header>
        <div className="container article-layout">
          <aside>
            <TableOfContents sections={article.sections} />
          </aside>
          <div className="article-body">
            <section className="direct-answer" aria-labelledby="direct-answer-title">
              <h2 id="direct-answer-title">Overview</h2>
              {article.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
            {article.sections.map((section) => (
              <section id={section.id} key={section.id}>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.bullets ? (
                  <ul>
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
                {section.example ? (
                  <aside className="example-box">
                    <h3>{section.example.title}</h3>
                    <p>{section.example.body}</p>
                  </aside>
                ) : null}
                {section.diagram ? <ConceptDiagram diagram={section.diagram} /> : null}
              </section>
            ))}
            <section>
              <h2>Key Takeaways</h2>
              <ul>
                {article.takeaways.map((takeaway) => (
                  <li key={takeaway}>{takeaway}</li>
                ))}
              </ul>
            </section>
            {article.references?.length ? (
              <section className="references-section">
                <h2>References and Further Reading</h2>
                <ul>
                  {article.references.map((reference) => (
                    <li key={reference.url}>
                      <a href={reference.url} target="_blank" rel="noopener noreferrer">
                        {reference.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
            {article.faqs.length ? (
              <section>
                <h2>Article FAQ</h2>
                <div className="faq-list">
                  {article.faqs.map((faq) => (
                    <details key={faq.question}>
                      <summary>{faq.question}</summary>
                      <p>{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}
            <section className="article-cta">
              <h2>Learn the System Behind the Concept</h2>
              <p>{article.cta}</p>
              <div className="cta-actions">
                <Link className="button button-primary" href="/book">
                  Explore the Book
                </Link>
                <Link className="button button-secondary" href="/learn">
                  Return to Learning Hub
                </Link>
              </div>
            </section>
            <AuthorCard />
          </div>
        </div>
      </article>
      <RelatedArticles slugs={article.relatedSlugs} />
    </>
  );
}
