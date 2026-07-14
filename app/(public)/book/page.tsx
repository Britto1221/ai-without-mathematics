import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { DownloadAction } from '@/components/site/DownloadAction';
import { FAQSection } from '@/components/site/FAQSection';
import { PurchasePlatformList } from '@/components/site/PurchasePlatformList';
import { JsonLd, bookSchema, breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/metadata';
import { audience, bookTopics, chapterOverview, homepageFaqs } from '@/content/site';

export const metadata: Metadata = buildMetadata({
  title: 'AI Without Mathematics Book | Practical Guide to Modern AI',
  description:
    'Explore AI Without Mathematics by Britto K, a practical beginner-friendly guide to LLMs, embeddings, RAG, GraphRAG, AI agents and production AI systems.',
  path: '/book',
  image: '/og/book.png'
});

export default function BookPage() {
  return (
    <>
      <JsonLd data={[bookSchema('/book'), breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Book', path: '/book' }])]} />
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Book', path: '/book' }]} />
      <section className="section">
        <div className="container book-page-grid">
          <Image
            src="/ai-without-mathematics-cover.png"
            alt="AI Without Mathematics book cover by Britto K"
            width={480}
            height={720}
            priority
          />
          <div className="prose-stack">
            <p className="section-kicker">The Book</p>
            <h1>AI Without Mathematics: A Practical Guide to Modern AI</h1>
            <p>
              AI Without Mathematics explains modern AI from the system level. It introduces
              large language models, embeddings, vector databases, RAG, GraphRAG, AI agents,
              evaluation, guardrails, fine-tuning, inference and production workflows without
              forcing beginners to start with complex derivations.
            </p>
            <p>
              The book is not anti-math. It gives readers a useful conceptual foundation first,
              then shows where deeper mathematics becomes important for research, optimization,
              statistical evaluation and theory.
            </p>
            <div className="hero-actions">
              <DownloadAction
                urlKey="sample_chapter_url"
                enabledKey="sample_chapter_enabled"
                label="Read a Free Sample"
                fallbackHref="/sample"
                fallbackLabel="Learn About the Sample"
                eventName="sample_chapter_click"
              />
              <Link className="button button-secondary" href="/community-edition">
                Download the Community Edition
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tinted" aria-labelledby="audience-book-title">
        <div className="container">
          <div className="section-heading">
            <p className="section-kicker">Audience</p>
            <h2 id="audience-book-title">Who should read it?</h2>
            <p>
              The intended reader wants clear AI vocabulary, practical examples and a map of how
              modern AI systems fit together before going deeper into programming, math or research.
            </p>
          </div>
          <div className="feature-grid">
            {audience.map((item) => (
              <article className="feature-card" key={item}>
                <h3>{item}</h3>
                <p>The book helps connect core concepts to real system behavior and trade-offs.</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="chapters-title">
        <div className="container split-section">
          <div className="section-heading">
            <p className="section-kicker">Contents</p>
            <h2 id="chapters-title">Concepts and chapter overview</h2>
            <p>
              The exact chapter list should be verified against the final manuscript. The public
              overview below reflects the educational scope promoted by the website.
            </p>
          </div>
          <div className="prose-stack">
            {chapterOverview.map((part) => (
              <article className="feature-card" key={part.title}>
                <h3>{part.title}</h3>
                <p>{part.body}</p>
              </article>
            ))}
            <ul className="topic-list">
              {bookTopics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-tinted" id="buy" aria-labelledby="book-buy-title">
        <div className="container">
          <div className="section-heading">
            <p className="section-kicker">Buy the Book</p>
            <h2 id="book-buy-title">Formats and purchasing platforms</h2>
            <p>
              Prices, formats and availability may vary by marketplace and country. This page does
              not publish fake offers, fake ratings or invented reviews.
            </p>
          </div>
          <PurchasePlatformList />
        </div>
      </section>

      <FAQSection faqs={homepageFaqs} title="Book Questions" />
    </>
  );
}
