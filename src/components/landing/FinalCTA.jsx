import React from 'react';
import { Button } from '../common/Button.jsx';
import { trackEvent } from '../../lib/analytics.js';

export function FinalCTA() {
  return (
    <section className="section final-cta" aria-labelledby="final-title">
      <div className="container cta-panel">
        <div>
          <p className="section-kicker">Start Here</p>
          <h2 id="final-title">Start Understanding AI From the Systems Up</h2>
          <p>Build the intuition to discuss, design, evaluate, and improve modern AI applications with confidence.</p>
        </div>
        <div className="cta-actions">
          <Button as="button" onClick={() => {
            trackEvent('buy_section_click', { source: 'final_cta' });
            document.getElementById('buy')?.scrollIntoView({ behavior: 'smooth' });
          }}>Buy the Book</Button>
          <Button as="button" variant="secondary" onClick={() => document.getElementById('inside')?.scrollIntoView({ behavior: 'smooth' })}>Explore the Contents</Button>
        </div>
      </div>
    </section>
  );
}
