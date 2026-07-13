import React from 'react';
import { BOOK } from '../../lib/constants.js';
import { Icon } from '../common/Icon.jsx';

export function Footer({ settings }) {
  const socials = [
    ['LinkedIn', settings.linkedin_url, 'linkedin'],
    ['GitHub', settings.github_url, 'github'],
    ['YouTube', settings.youtube_url, 'youtube'],
    ['Instagram', settings.instagram_url, 'instagram'],
    ['Medium', settings.medium_url, 'medium'],
    ['Reddit', settings.reddit_url, 'reddit']
  ].filter(([, url]) => url);

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <strong>{BOOK.title}</strong>
          <p>By {BOOK.author}</p>
          <p className="fine-print">Availability, formats, and prices may vary by platform and region.</p>
        </div>
        <nav aria-label="Book information">
          <a href="#about">About the Book</a>
          <a href="#topics">What You'll Learn</a>
          <a href="#sample">Read a Sample</a>
          <a href="#buy">Choose Where to Buy</a>
          <a href="#faq">Frequently Asked Questions</a>
        </nav>
        <div>
          {socials.length > 0 && (
            <div className="social-links">
              {socials.map(([label, url, icon]) => (
                <a key={label} href={url} target="_blank" rel="noopener noreferrer"><Icon name={icon} size={17} /><span>{label}</span></a>
              ))}
            </div>
          )}
          <p>&copy; {new Date().getFullYear()} {BOOK.author}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
