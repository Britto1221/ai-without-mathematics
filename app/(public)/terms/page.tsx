import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { JsonLd, breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'Terms | AI Without Mathematics',
  description:
    'Terms for using the AI Without Mathematics website, including informational purpose, copyright, marketplace links and no guaranteed outcomes.',
  path: '/terms',
  image: '/og/terms.png'
});

export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Terms', path: '/terms' }])} />
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Terms', path: '/terms' }]} />
      <article className="section legal-page container">
        <p className="section-kicker">Terms</p>
        <h1>Terms of Use</h1>
        <p className="fine-print">Effective date: July 15, 2026. Last updated: July 15, 2026.</p>
        <p>
          These terms describe the basic expectations for using the AI Without Mathematics website,
          educational articles, downloads and marketplace links.
        </p>
        <section>
          <h2>Informational Purpose</h2>
          <p>
            The educational content is provided for learning and general information. It should
            not be treated as professional, legal, financial, medical or career advice.
          </p>
        </section>
        <section>
          <h2>Copyright and Content Usage</h2>
          <p>
            The book name, site content, downloadable materials and educational guides belong to
            their respective owner unless otherwise stated. Do not republish substantial portions
            without permission.
          </p>
        </section>
        <section>
          <h2>External Marketplace Links</h2>
          <p>
            Purchase links may lead to third-party marketplaces. Prices, taxes, availability,
            refund policies and formats may vary by country and marketplace.
          </p>
        </section>
        <section>
          <h2>No Guaranteed Outcome</h2>
          <p>
            The book and website can help you learn modern AI concepts, but they do not guarantee
            employment, expertise, business results, rankings or any specific professional outcome.
          </p>
        </section>
        <section>
          <h2>Responsible Use</h2>
          <p>
            Use the educational material responsibly. Do not treat examples as a substitute for
            professional review when building high-impact, safety-critical, legal, medical or
            financial systems.
          </p>
        </section>
        <section>
          <h2>Changes to the Website</h2>
          <p>
            Pages, downloads, marketplace links and learning resources may change as the book and
            companion material evolve. Continued use of the website means you accept the current
            version of these terms.
          </p>
        </section>
      </article>
    </>
  );
}
