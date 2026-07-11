import React from 'react';
import { trackEvent } from '../../lib/analytics.js';

export function SampleChapter({ settings }) {
  const sampleVisible = settings.sample_chapter_enabled && settings.sample_chapter_url;
  const tocVisible = settings.table_of_contents_url;
  if (!sampleVisible && !tocVisible) return null;

  return (
    <section className="section sample-section" aria-labelledby="sample-title">
      <div className="container cta-panel">
        <div>
          <p className="section-kicker">Sample Chapter</p>
          <h2 id="sample-title">Read Before You Buy</h2>
          <p>Preview the tone, structure, and practical explanation style before choosing a purchase platform.</p>
        </div>
        <div className="cta-actions">
          {sampleVisible && <a className="button button-primary" href={settings.sample_chapter_url} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('sample_chapter_click')}>Read a Free Sample</a>}
          {tocVisible && <a className="text-link" href={settings.table_of_contents_url} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('table_of_contents_click')}>View the Table of Contents</a>}
        </div>
      </div>
    </section>
  );
}
