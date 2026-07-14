type Faq = {
  question: string;
  answer: string;
};

export function FAQSection({ faqs, title = 'Frequently Asked Questions' }: { faqs: Faq[]; title?: string }) {
  return (
    <section className="section faq-block" aria-labelledby="faq-title">
      <div className="container narrow">
        <p className="section-kicker">FAQ</p>
        <h2 id="faq-title">{title}</h2>
        <div className="faq-list">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
