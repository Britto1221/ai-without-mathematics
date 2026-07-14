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
        <p>
          This policy explains how the AI Without Mathematics website may collect and use data. It
          is intentionally practical and should be reviewed by the site owner before production use.
        </p>
        <section>
          <h2>Analytics</h2>
          <p>
            The site may record privacy-conscious analytics events such as page views, article
            views, sample clicks, community edition downloads, purchase link clicks and newsletter
            submissions. Analytics should not expose private admin data to public users.
          </p>
        </section>
        <section>
          <h2>Newsletter and Email</h2>
          <p>
            If you subscribe, the site stores your email address, consent status and source of
            signup. Email campaigns should include an unsubscribe link. Do not subscribe if you do
            not want to receive occasional book or AI learning updates.
          </p>
        </section>
        <section>
          <h2>Cookies and Local Storage</h2>
          <p>
            The site may use local storage for preferences such as theme. Authentication and
            newsletter systems may rely on cookies or provider-managed storage where required.
          </p>
        </section>
        <section>
          <h2>Third-Party Links and Hosting</h2>
          <p>
            Purchase links may lead to external marketplaces with their own privacy practices. The
            site is designed for Vercel-compatible hosting and may use Supabase for database,
            authentication, analytics and newsletter storage.
          </p>
        </section>
        <section>
          <h2>Contact and Rights</h2>
          <p>
            Use the verified contact or profile links configured on the site to request correction,
            deletion or clarification about stored data. Applicable rights depend on your location
            and the services used by the site owner.
          </p>
        </section>
      </article>
    </>
  );
}
