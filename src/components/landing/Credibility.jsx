import React from 'react';
const statements = [
  ['Practical AI Projects', 'Based on practical AI projects and applied system-building lessons.'],
  ['Complete Workflows', 'Covers complete AI system workflows rather than isolated terms.'],
  ['Capabilities and Limits', 'Explains capabilities, limitations, and failure modes.'],
  ['Evaluation and Reliability', 'Includes evaluation, reliability, and improvement concepts.'],
  ['Beginner Design', 'Designed specifically for beginners building intuition first.']
];

export const futureTestimonials = [];

export function Credibility() {
  return (
    <section className="section section-tinted" aria-labelledby="credibility-title">
      <div className="container">
        <div className="section-heading">
          <p className="section-kicker">Credibility</p>
          <h2 id="credibility-title">Built around substance, not hype.</h2>
        </div>
        <div className="cred-grid">{statements.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
      </div>
    </section>
  );
}
