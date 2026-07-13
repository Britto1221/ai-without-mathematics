import React from 'react';
import { Button } from '../common/Button.jsx';
import { trackEvent } from '../../lib/analytics.js';

export function FinalCTA() {
  return (
    <section className="section final-cta" id="get-the-book" aria-labelledby="final-title">
      <div className="container cta-panel">
        <div>
          <p className="section-kicker">Start Here</p>
          <h2 id="final-title">Get AI Without Mathematics</h2>
          <p>Build the intuition to discuss, design, evaluate, and improve modern AI applications with confidence.</p>
        </div>
        <div className="cta-actions">
          <Button as="a" href="#buy" onClick={() => {
            trackEvent('buy_section_click', { source: 'final_cta' });
          }}>Buy the Book</Button>
          <Button as="a" href="#explore" variant="secondary">Explore the Contents</Button>
        </div>
      </div>
    </section>
  );
}
