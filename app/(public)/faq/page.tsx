import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { FAQSection } from '@/components/site/FAQSection';
import { JsonLd, breadcrumbSchema, faqSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/metadata';
import { faqPageItems } from '@/content/site';

export const metadata: Metadata = buildMetadata({
  title: 'FAQ | AI Without Mathematics',
  description:
    'Answers to common questions about AI Without Mathematics, learning AI without advanced math, editions, purchasing and author contact.',
  path: '/faq',
  image: '/og/faq.png'
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={[faqSchema(faqPageItems), breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'FAQ', path: '/faq' }])]} />
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'FAQ', path: '/faq' }]} />
      <section className="section">
        <div className="container page-hero">
          <p className="section-kicker">FAQ</p>
          <h1>Frequently Asked Questions</h1>
          <p>
            Conservative answers about the book, the editions, learning AI without advanced
            mathematics and what readers should expect.
          </p>
        </div>
      </section>
      <FAQSection faqs={faqPageItems} title="Common Questions" />
    </>
  );
}
