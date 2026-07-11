import React from 'react';
import { Link } from 'react-router-dom';
import { BOOK } from '../lib/constants.js';

export function NotFoundPage() {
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
