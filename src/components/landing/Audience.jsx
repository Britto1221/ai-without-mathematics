import React from 'react';
const audiences = [
  ['Students', 'Beginning their AI journey with a clear foundation.'],
  ['Software Developers', 'Moving into AI engineering and practical system design.'],
  ['Product Builders', 'Creating AI applications that need reliable workflows.'],
  ['Founders', 'Evaluating AI opportunities, limitations, and trade-offs.'],
  ['Self-Taught Learners', 'Intimidated by math-heavy explanations but ready to build.']
];

export function Audience() {
  return (
    <section className="section" id="audience" aria-labelledby="audience-title">
      <div className="container">
        <div className="section-heading">
          <p className="section-kicker">Who It's For</p>
          <h2 id="audience-title">For learners who want clarity before complexity.</h2>
          <p>The book does not require advanced mathematics, but it still covers practical results, system architecture, evaluation, reliability, limitations, and technical trade-offs.</p>
        </div>
        <div className="audience-grid">{audiences.map(([title, text]) => <article className="audience-card" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
      </div>
    </section>
  );
}
