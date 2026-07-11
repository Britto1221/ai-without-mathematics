import React from 'react';
import { Link } from 'react-router-dom';
import { BOOK } from '../../lib/constants.js';

export function Footer({ settings }) {
  const socials = [
    ['LinkedIn', settings.linkedin_url],
    ['GitHub', settings.github_url],
    ['YouTube', settings.youtube_url],
    ['Instagram', settings.instagram_url]
  ].filter(([, url]) => url);

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <strong>{BOOK.title}</strong>
          <p>By {BOOK.author}</p>
          <p className="fine-print">Availability, formats, and prices may vary by platform and region.</p>
        </div>
        <nav aria-label="Footer navigation">
          <a href="#overview">Overview</a>
          <a href="#learn">What You'll Learn</a>
          <a href="#inside">Inside the Book</a>
          <a href="#buy">Buy the Book</a>
        </nav>
        <div>
          {socials.length > 0 && (
            <div className="social-links">
              {socials.map(([label, url]) => (
                <a key={label} href={url} target="_blank" rel="noopener noreferrer">{label}</a>
              ))}
            </div>
          )}
          <p><a href="/privacy">Privacy</a> · <a href="/terms">Terms</a></p>
          <p>&copy; {new Date().getFullYear()} {BOOK.author}. All rights reserved.</p>
          <p><Link className="admin-link" to="/admin/login">Admin login</Link></p>
        </div>
      </div>
    </footer>
  );
}
