import type { Metadata } from 'next';
import Image from 'next/image';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { ProfileLinks } from '@/components/site/ProfileLinks';
import { JsonLd, breadcrumbSchema, personSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/metadata';
import { authorProfile } from '@/content/site';

export const metadata: Metadata = buildMetadata({
  title: 'About Britto K | Author of AI Without Mathematics',
  description:
    'Learn about Britto K, author of AI Without Mathematics, with conservative and verifiable positioning around practical AI systems.',
  path: '/about-author',
  image: '/og/about-author.png'
});

export default function AboutAuthorPage() {
  return (
    <>
      <JsonLd data={[personSchema('/about-author'), breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'About Britto K', path: '/about-author' }])]} />
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'About Britto K', path: '/about-author' }]} />
      <section className="section">
        <div className="container book-page-grid">
          <Image src="/author-placeholder.webp" alt="Portrait placeholder for Britto K" width={420} height={420} />
          <div className="prose-stack">
            <p className="section-kicker">Author</p>
            <h1>About Britto K</h1>
            <p>{authorProfile.summary}</p>
            <p>
              This page deliberately avoids unsupported claims about seniority, employment history,
              awards, sales numbers or professional credentials. Add profile links and evidence
              only after they are verified.
            </p>
            <ProfileLinks />
          </div>
        </div>
      </section>
      <section className="section section-tinted" aria-labelledby="author-evidence-title">
        <div className="container">
          <div className="section-heading">
            <p className="section-kicker">Relevant Evidence To Verify</p>
            <h2 id="author-evidence-title">Areas that may support the author profile</h2>
            <p>
              The following items are phrased as evidence areas, not claims of awards, employment
              or seniority. They should be backed by genuine public profiles, projects or portfolio
              links before being expanded.
            </p>
          </div>
          <div className="feature-grid">
            {authorProfile.evidence.map((item) => (
              <article className="feature-card" key={item}>
                <h3>{item}</h3>
                <p>Verify and link to a genuine source before making stronger public claims.</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
