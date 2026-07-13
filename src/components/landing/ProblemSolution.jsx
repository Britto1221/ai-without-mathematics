import React from 'react';
export function ProblemSolution() {
  return (
    <section className="section" id="about" aria-labelledby="problem-title">
      <div className="container split">
        <div>
          <p className="section-kicker">The Problem</p>
          <h2 id="problem-title">Learn Modern AI Through a Systems-First Approach</h2>
          <p>AI Without Mathematics begins with how complete systems work, then introduces the technical vocabulary behind them. Readers can connect models, retrieval, tools, memory, evaluation, and guardrails before studying implementation details.</p>
          <a className="text-link context-link" href="#topics">Explore the AI topics covered in the book</a>
        </div>
        <div className="comparison-grid">
          <article className="info-card warning-card">
            <h3>What slows beginners down</h3>
            <ul>
              <li>AI explanations often start with equations before intuition.</li>
              <li>Terminology appears before readers understand the system.</li>
              <li>Individual tools are explained without showing how they work together.</li>
              <li>Beginners struggle to translate concepts into actual projects.</li>
              <li>AI content frequently ignores evaluation, failure modes, and reliability.</li>
            </ul>
          </article>
          <article className="info-card success-card">
            <h3>The book's approach</h3>
            <ul>
              <li>Intuitive explanations and visual mental models.</li>
              <li>End-to-end workflows and practical projects.</li>
              <li>Technical trade-offs and reliability guidance.</li>
              <li>Clear explanations of when to use each approach.</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
