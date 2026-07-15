import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { JsonLd, breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'Privacy Policy | AI Without Mathematics',
  description:
    'Privacy information for AI Without Mathematics, including analytics, newsletter data, cookies, hosting and third-party purchase links.',
  path: '/privacy',
  image: '/og/privacy.png'
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Privacy', path: '/privacy' }])} />
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Privacy', path: '/privacy' }]} />
      <article className="section legal-page container">
        <p className="section-kicker">Privacy</p>
        <h1>Privacy Policy</h1>
        <p className="fine-print">Effective date: July 15, 2026. Last updated: July 15, 2026.</p>
        <p>
          This policy explains how AI Without Mathematics handles information when you read the
          site, subscribe to updates, use download links or visit external purchase platforms.
        </p>
        <section>
          <h2>Information Collected</h2>
          <p>
            The site can record basic interaction events such as article views, sample clicks,
            community-edition downloads, purchase-link clicks and newsletter submissions. If you
            subscribe, the newsletter system stores your email address, consent status, signup
            source and unsubscribe token.
          </p>
        </section>
        <section>
          <h2>How Information Is Used</h2>
          <p>
            Information is used to operate the website, understand which educational resources are
            useful, send requested updates, prevent duplicate newsletter subscriptions and support
            unsubscribe requests.
          </p>
        </section>
        <section>
          <h2>Cookies and Local Storage</h2>
          <p>
            The site uses browser storage for preferences such as theme. Supabase authentication
            and related services may use cookies or provider-managed storage when admin users sign
            in or when forms interact with the database.
          </p>
        </section>
        <section>
          <h2>Third-Party Services</h2>
          <p>
            The site is hosted on Vercel-compatible infrastructure and uses Supabase for database,
            authentication, analytics and newsletter storage. Purchase buttons may send you to
            external marketplaces, which have their own privacy practices and account systems.
          </p>
        </section>
        <section>
          <h2>Data Requests</h2>
          <p>
            You can unsubscribe from email updates using the unsubscribe link in an email campaign.
            For other data requests, use any public profile or contact route deliberately published
            on the author page.
          </p>
        </section>
      </article>
    </>
  );
}
