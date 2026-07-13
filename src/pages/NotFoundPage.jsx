import React from 'react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BOOK } from '../lib/constants.js';
import { applyPageMetadata, SITE_URL } from '../lib/seo.js';

export function NotFoundPage() {
  useEffect(() => {
    applyPageMetadata({ title: 'Page Not Found | AI Without Mathematics', description: 'The requested page could not be found.', url: `${SITE_URL}/404`, robots: 'noindex, follow' });
  }, []);
  return (
    <main className="center-shell">
      <div className="empty-state">
        <p className="section-kicker">{BOOK.title}</p>
        <h1>Page not found</h1>
        <p>This route does not exist. Return to the book landing page.</p>
        <Link className="button button-primary" to="/">Go Home</Link>
      </div>
    </main>
  );
}
