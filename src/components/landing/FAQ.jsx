import React from 'react';
import { useState } from 'react';

const faqs = [
  ['Do I need a mathematics background?', 'No. The book emphasizes conceptual understanding and practical system construction rather than mathematical derivations.'],
  ['Is this suitable for complete beginners?', 'Yes. It starts with foundations and builds toward modern AI systems step by step.'],
  ['Does the book include practical projects?', 'Yes. It uses practical workflows and real project lessons to connect concepts with implementation.'],
  ['Does it teach programming?', 'It explains practical AI building concepts, but it is not a full programming-language course.'],
  ['What formats are available?', 'The currently active platform cards show available formats. Formats may vary by platform and region.'],
  ['Where can I purchase the book?', 'Use the active purchase platform cards in the Buy the Book section.'],
  ['Will the book help experienced developers?', 'Yes, especially developers who want clearer mental models for AI architecture, evaluation, and trade-offs.'],
  ['Is this an academic textbook?', 'No. It is a practical builder’s guide focused on intuition, workflows, and applied system design.']
];

export function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section className="section" id="faq" aria-labelledby="faq-title">
      <div className="container narrow">
        <div className="section-heading"><p className="section-kicker">FAQ</p><h2 id="faq-title">Frequently Asked Questions</h2><p>Find practical answers about the intended audience, required background, topics, projects, formats, and purchasing options.</p></div>
        <div className="accordion">
          {faqs.map(([question, answer], index) => {
            const expanded = open === index;
            return (
              <article className="accordion-item" key={question}>
                <button type="button" className="accordion-trigger" aria-expanded={expanded} onClick={() => setOpen(expanded ? null : index)}><span>{question}</span><span aria-hidden="true" /></button>
                <div className="accordion-panel" hidden={!expanded}><p>{answer}</p></div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
