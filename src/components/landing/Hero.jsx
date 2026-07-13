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
        <div className="hero-intro">
          <p className="eyebrow">A practical guide to modern AI</p>
          <h1><span className="hero-title-main">AI</span>{' '}<span className="hero-title-nowrap">Without Mathematics</span></h1>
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

        <div className="hero-details">
          <p className="hero-subtitle">A Beginner-Friendly Guide to Modern AI</p>
          <p className="hero-text">
            Learn artificial intelligence without mathematics through a practical, systems-first explanation of LLMs, RAG, GraphRAG, AI agents, embeddings, evaluation, and real-world workflows.
          </p>
          <p className="context-links"><a href="#topics">Explore the AI topics covered in the book</a><a href="#audience">See who this beginner-friendly AI book is for</a></p>
          <div className="hero-actions">
            <Button as="a" href="#buy" onClick={() => {
              trackEvent('buy_section_click', { source: 'hero' });
            }}>Buy the Book <span aria-hidden="true">&rarr;</span></Button>
            <Button as="a" href="#explore" variant="secondary">Explore the Contents</Button>
          </div>
          <p className="trust-line">No equations. No unnecessary jargon. Practical from page one.</p>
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
