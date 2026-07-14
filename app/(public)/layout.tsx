import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteHeader } from '@/components/site/SiteHeader';
import { JsonLd, publisherSchema, websiteSchema } from '@/lib/schema';

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <JsonLd data={[websiteSchema(), publisherSchema()]} />
      <SiteHeader />
      <main id="main-content">{children}</main>
      <SiteFooter />
    </>
  );
}
