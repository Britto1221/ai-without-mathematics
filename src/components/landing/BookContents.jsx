import React from 'react';
import { useState } from 'react';

const groups = [
  ['Foundations', ['Artificial Intelligence', 'Machine Learning', 'Deep Learning', 'Neural Networks', 'Training, Data, and Loss']],
  ['Modern Language Models', ['Large Language Models', 'Tokenization', 'Context Windows', 'Attention', 'Embeddings']],
  ['Building AI Systems', ['Vector Databases', 'Retrieval-Augmented Generation', 'GraphRAG', 'AI Agents', 'Memory', 'Guardrails']],
  ['Improving AI Systems', ['Evaluation', 'Fine-Tuning', 'Inference Optimization', 'Reliability']],
  ['Practical case studies', ['SEO AI Agent', 'Adaptive GraphRAG Benchmark', 'Multi-Token Decoding Research']]
];

export function BookContents() {
  const [open, setOpen] = useState('Foundations');
  return (
    <section className="section section-tinted" id="explore" aria-labelledby="inside-title">
      <div className="container">
        <div className="section-heading">
          <p className="section-kicker">Inside the Book</p>
          <h2 id="inside-title">Explore the Book</h2>
          <p>The chapters follow a structured path through the modern AI stack, from foundational ideas to LLMs for beginners, RAG, GraphRAG, agents, evaluation, fine-tuning, inference optimization, and practical case studies.</p>
          <a className="text-link context-link" href="#sample">Preview the explanation style in a sample</a>
        </div>
        <div className="accordion">
          {groups.map(([title, items]) => {
            const expanded = open === title;
            return (
              <article className="accordion-item" key={title}>
                <button type="button" className="accordion-trigger" aria-expanded={expanded} onClick={() => setOpen(expanded ? '' : title)}>
                  <span>{title}</span><span aria-hidden="true" />
                </button>
                <div className="accordion-panel" hidden={!expanded}>
                  <ul className="pill-list">{items.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
