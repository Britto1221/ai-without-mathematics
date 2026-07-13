import React from 'react';
const cards = [
  ['How Large Language Models Generate Text', 'Understand tokens, context, prediction, and why generated text feels conversational.', 'M4 20h32M8 8h24M8 16h18'],
  ['How Embeddings and Vector Databases Work', 'Learn how meaning becomes searchable and useful for AI systems.', 'M8 8h4v4H8zM22 6h4v4h-4zM18 22h4v4h-4zM12 12l8-4M12 12l8 12'],
  ['How Retrieval-Augmented Generation Works End to End', 'Connect documents, retrieval, prompts, and answers into one working flow.', 'M5 8h8v8H5zM19 16h8v8h-8zM13 12h6'],
  ['When GraphRAG Is More Appropriate Than Standard RAG', 'See when entities and relationships improve retrieval quality.', 'M8 24a4 4 0 108 0 4 4 0 00-8 0M22 8a4 4 0 108 0 4 4 0 00-8 0M16 16a4 4 0 108 0 4 4 0 00-8 0M15 22l4-4M20 12l-3 2'],
  ['How AI Agents Use Tools, Memory, and Workflows', 'Build intuition for agents that plan, call tools, remember context, and act safely.', 'M8 8h16v5H8zM8 19h8v5H8zM20 19h4v5h-4z'],
  ['How to Evaluate, Fine-Tune, Optimize, and Improve AI Systems', 'Move beyond demos with testing, reliability checks, and improvement loops.', 'M6 24h24M9 20l5-6 5 3 7-9']
];

function Icon({ path }) {
  return <svg className="card-icon" viewBox="0 0 36 36" aria-hidden="true"><path d={path} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function LearningOutcomes() {
  return (
    <section className="section section-tinted" id="topics" aria-labelledby="learn-title">
      <div className="container">
        <div className="section-heading">
          <p className="section-kicker">What Readers Will Learn</p>
          <h2 id="learn-title">What You Will Learn</h2>
          <p>Modern AI concepts are explained from a builder's point of view, with plain-language mental models for large language models, embeddings and vector databases, retrieval-augmented generation, GraphRAG, AI agents, evaluation, guardrails, and fine-tuning.</p>
        </div>
        <div className="card-grid six-grid">
          {cards.map(([title, text, path]) => (
            <article className="learning-card" key={title}>
              <Icon path={path} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
