import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { DownloadAction } from '@/components/site/DownloadAction';
import { JsonLd, breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'Community Edition | AI Without Mathematics',
  description:
    'Learn what the AI Without Mathematics community edition is, how it differs from the full edition and how to download it when available.',
  path: '/community-edition',
  image: '/og/community-edition.png'
});

export default function CommunityEditionPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Community Edition', path: '/community-edition' }])} />
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Community Edition', path: '/community-edition' }]} />
      <section className="section">
        <div className="container page-hero">
          <p className="section-kicker">Community Edition</p>
          <h1>Download the AI Without Mathematics Community Edition</h1>
          <p>
            The community edition is a lower-barrier way to begin learning modern AI concepts. It
            may differ from the full edition in depth, completeness, formatting, updates or bonus
            material. The exact contents should be verified by the author before publication.
          </p>
          <DownloadAction
            urlKey="community_edition_url"
            enabledKey="community_edition_enabled"
            label="Download the Community Edition"
            fallbackHref="/sample"
            fallbackLabel="Read the Free Sample Instead"
            eventName="community_edition_download"
          />
        </div>
      </section>
      <section className="section section-tinted" aria-labelledby="community-details-title">
        <div className="container split-section">
          <div className="section-heading">
            <p className="section-kicker">Details</p>
            <h2 id="community-details-title">What readers should know</h2>
          </div>
          <div className="prose-stack">
            <p>
              The community edition exists to make the ideas more accessible. It should not be
              presented with fake scarcity, countdown timers or misleading urgency. If an email
              address is required to download it, the form should explain how that email will be
              used and how to unsubscribe.
            </p>
            <p>
              The full edition remains the complete paid book when purchase links are available.
              The community edition should clearly state what is included, what is omitted and how
              updates are handled.
            </p>
            <p>
              For privacy, download and newsletter behavior should follow the <Link href="/privacy">privacy policy</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
