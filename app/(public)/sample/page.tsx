import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { DownloadAction } from '@/components/site/DownloadAction';
import { ArticleCard } from '@/components/site/ArticleCard';
import { JsonLd, breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/metadata';
import { articles } from '@/content/articles';

export const metadata: Metadata = buildMetadata({
  title: 'Free Sample | AI Without Mathematics',
  description:
    'Read a free sample introduction to AI Without Mathematics and learn what the sample includes before downloading.',
  path: '/sample',
  image: '/og/sample.png'
});

export default function SamplePage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Sample', path: '/sample' }])} />
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Sample', path: '/sample' }]} />
      <section className="section">
        <div className="container page-hero">
          <p className="section-kicker">Free Sample</p>
          <h1>Read a Free Sample of AI Without Mathematics</h1>
          <p>
            The sample is intended to help readers evaluate the tone, structure and practical
            approach before buying the full book. It should include a crawlable introduction on
            this page, even when the downloadable file is a PDF, EPUB or marketplace preview.
          </p>
          <DownloadAction
            urlKey="sample_chapter_url"
            enabledKey="sample_chapter_enabled"
            label="Download or Read the Free Sample"
            fallbackHref="/book"
            fallbackLabel="Explore the Book Page"
            eventName="sample_chapter_click"
          />
        </div>
      </section>
      <section className="section section-tinted" aria-labelledby="sample-includes-title">
        <div className="container split-section">
          <div className="section-heading">
            <p className="section-kicker">What It Includes</p>
            <h2 id="sample-includes-title">A practical preview before you commit</h2>
          </div>
          <div className="prose-stack">
            <p>
              The sample should show how the book explains AI without hiding behind equations or
              buzzwords. Readers should see how concepts are introduced, how diagrams support the
              explanations and how the writing connects AI vocabulary to real system design.
            </p>
            <p>
              The exact file format and reading time must be verified once the final sample file is
              configured. This page avoids claiming a specific page count, file size or duration
              until that information is known.
            </p>
            <p>
              If you are unsure whether the book is right for you, start with the sample and then
              read the related learning guides below.
            </p>
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="sample-related-title">
        <div className="container">
          <div className="section-heading">
            <p className="section-kicker">Related Guides</p>
            <h2 id="sample-related-title">Useful reading before or after the sample</h2>
          </div>
          <div className="article-grid">
            {articles.slice(0, 3).map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
          <p className="context-links"><Link href="/learn">Explore all guides</Link></p>
        </div>
      </section>
    </>
  );
}
