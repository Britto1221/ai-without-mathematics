import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { ProfileLinks } from '@/components/site/ProfileLinks';
import { JsonLd, breadcrumbSchema, personSchema, profilePageSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/metadata';
import { authorProfile } from '@/content/site';

export const metadata: Metadata = buildMetadata({
  title: 'About Britto K | Author of AI Without Mathematics',
  description:
    'Learn about Britto K, an Artificial Intelligence and Data Science student, builder, researcher and writer focused on practical AI systems.',
  path: '/about-author',
  image: '/og/about-author.png'
});

export default function AboutAuthorPage() {
  return (
    <>
      <JsonLd
        data={[
          profilePageSchema('/about-author'),
          personSchema('/about-author'),
          breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'About Britto K', path: '/about-author' }])
        ]}
      />
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'About Britto K', path: '/about-author' }]} />
      <section className="section">
        <div className="container book-page-grid">
          <div className="author-avatar" role="img" aria-label="Initials avatar for Britto K">
            BK
          </div>
          <div className="prose-stack">
            <p className="section-kicker">Author</p>
            <h1>About Britto K</h1>
            <p>{authorProfile.summary}</p>
            <p>
              Britto created AI Without Mathematics for readers who want to understand modern AI
              application architecture before committing to advanced mathematics, research papers
              or implementation-heavy material.
            </p>
            <ProfileLinks />
            <div className="hero-actions">
              <Link className="button button-primary" href="/book">
                Explore the Book
              </Link>
              <Link className="button button-secondary" href="/learn">
                Visit the Learning Hub
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-tinted" aria-labelledby="author-evidence-title">
        <div className="container">
          <div className="section-heading">
            <p className="section-kicker">Focus Areas</p>
            <h2 id="author-evidence-title">How Britto approaches AI education</h2>
            <p>
              The author profile is grounded in study, building and writing. The focus is on
              practical AI systems, clear explanations and responsible beginner education.
            </p>
          </div>
          <div className="feature-grid">
            {authorProfile.focusAreas.map((item) => (
              <article className="feature-card" key={item}>
                <h3>{item}</h3>
                <p>
                  The focus is practical understanding: what the component does, where it fails
                  and how it connects to a complete AI system.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="author-projects-title">
        <div className="container split-section">
          <div className="section-heading">
            <p className="section-kicker">Projects and Interests</p>
            <h2 id="author-projects-title">Practical systems Britto studies and writes about</h2>
          </div>
          <ul className="topic-list">
            {authorProfile.projects.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
