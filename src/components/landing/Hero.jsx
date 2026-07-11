import React from 'react';
import { Button } from '../common/Button.jsx';
import { BOOK } from '../../lib/constants.js';
import { trackEvent } from '../../lib/analytics.js';

const proof = [
  ['20+', 'Modern AI concepts', 'proof-red'],
  ['3', 'Practical case studies', 'proof-yellow'],
  ['0', 'Equations required', 'proof-green'],
  ['100%', 'Builder focused', 'proof-dark']
];

export function Hero() {
  return (
    <section className="hero section" id="overview">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">A practical guide to modern AI</p>
          <h1>AI Without <span>Mathematics</span></h1>
          <p className="hero-text">
            Understand how LLMs, RAG, GraphRAG, agents, evaluation, and fine-tuning work through clear mental models and real systems.
          </p>
          <div className="hero-actions">
            <Button as="button" onClick={() => {
              trackEvent('buy_section_click', { source: 'hero' });
              document.getElementById('buy')?.scrollIntoView({ behavior: 'smooth' });
            }}>Buy the Book <span aria-hidden="true">&rarr;</span></Button>
            <Button as="button" variant="secondary" onClick={() => document.getElementById('inside')?.scrollIntoView({ behavior: 'smooth' })}>Explore the Contents</Button>
          </div>
          <p className="trust-line">No equations. No unnecessary jargon. Practical from page one.</p>
        </div>

        <div className="cover-stage">
          <div className="motion-grid" aria-hidden="true">
            <span className="motion-block motion-red" />
            <span className="motion-block motion-yellow" />
            <span className="motion-block motion-green" />
            <span className="motion-line" />
          </div>
          <img src="/ai-without-mathematics-cover.png" width="1024" height="1536" alt={`${BOOK.title} book cover by ${BOOK.author}`} className="book-cover" />
          <p className="cover-caption">Written by <strong>{BOOK.author}</strong></p>
        </div>
      </div>

      <div className="container hero-proof" aria-label="Book highlights">
        {proof.map(([value, label, className]) => (
          <div className={className} key={label}><strong>{value}</strong><span>{label}</span></div>
        ))}
      </div>
    </section>
  );
}
