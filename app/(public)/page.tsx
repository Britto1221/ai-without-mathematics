import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArticleCard } from '@/components/site/ArticleCard';
import { CallToAction } from '@/components/site/CallToAction';
import { FAQSection } from '@/components/site/FAQSection';
import { NewsletterForm } from '@/components/site/NewsletterForm';
import { PurchasePlatformList } from '@/components/site/PurchasePlatformList';
import { JsonLd, bookSchema, faqSchema, personSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/metadata';
import { articles } from '@/content/articles';
import { audience, bookTopics, chapterOverview, homepageFaqs, purchaseFallbacks } from '@/content/site';

export const metadata: Metadata = buildMetadata({
  title: 'AI Without Mathematics | Learn LLMs, RAG and AI Agents',
  description:
    'Learn modern AI through clear explanations of LLMs, embeddings, RAG, GraphRAG, agents and inference without starting with complex mathematics.',
  path: '/',
  image: '/og/home.png'
});

export default function HomePage() {
  const featuredArticles = articles.slice(0, 6);
  const proof = [
    ['20+', 'Modern AI concepts', 'proof-red'],
    ['3', 'Practical case studies', 'proof-yellow'],
    ['0', 'Equations required', 'proof-green'],
    ['100%', 'Builder focused', 'proof-dark']
  ];

  return (
    <>
      <JsonLd data={[bookSchema('/book'), personSchema('/about-author'), faqSchema(homepageFaqs)]} />
      <section className="hero section" id="overview">
        <div className="container hero-grid">
          <div className="hero-intro">
            <p className="eyebrow">A practical guide to modern AI</p>
            <h1>
              <span className="hero-title-main">AI</span>{' '}
              <span className="hero-title-nowrap">Without Mathematics</span>
            </h1>
          </div>

          <div className="cover-stage">
            <div className="motion-grid" aria-hidden="true">
              <span className="motion-block motion-red" />
              <span className="motion-block motion-yellow" />
              <span className="motion-block motion-green" />
              <span className="motion-line" />
            </div>
            <div className="book-mockup">
              <Image
                src="/ai-without-mathematics-cover.png"
                alt="AI Without Mathematics book cover by Britto K"
                width={480}
                height={720}
                className="book-cover"
                priority
              />
            </div>
            <p className="cover-caption">
              Written by <strong>Britto K</strong>
            </p>
          </div>

          <div className="hero-details">
            <p className="hero-subtitle">Systems-first AI, explained without equations.</p>
            <p className="hero-text">
              Learn artificial intelligence without mathematics through a practical, systems-first
              explanation of LLMs, RAG, GraphRAG, AI agents, embeddings, evaluation, and real-world
              workflows.
            </p>
            <p>
              The book is for readers who want to understand how current AI products work before
              diving into advanced equations. It explains the moving parts of modern AI systems:
              what goes into a model, how context changes an answer, why retrieval matters, how
              agents use tools and where evaluation and guardrails protect users.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary button-arrow" href="/book#buy">
                Buy the Book
              </Link>
              <Link className="button button-secondary" href="#learn-title">
                Explore the Contents
              </Link>
            </div>
            <p className="trust-line">No equations. No unnecessary jargon. Practical from page one.</p>
          </div>
        </div>

        <div className="container hero-proof" aria-label="Book highlights">
          {proof.map(([value, label, className]) => (
            <div className={className} key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="value-title">
        <div className="container split-section">
          <div className="section-heading">
            <p className="section-kicker">Value Proposition</p>
            <h2 id="value-title">A clear path into modern AI systems</h2>
            <p>
              Many AI introductions begin either too high-level or too mathematical. This site
              takes a systems-first route. You learn what each part does, how the parts connect,
              where the failure modes are and what questions a builder should ask before shipping.
            </p>
          </div>
          <div className="feature-grid">
            {chapterOverview.map((part) => (
              <article className="feature-card" key={part.title}>
                <h3>{part.title}</h3>
                <p>{part.body}</p>
              </article>
            ))}
            <article className="feature-card">
              <h3>People-first learning</h3>
              <p>
                The content avoids fake hype, invented credentials and keyword stuffing. It gives
                beginners useful mental models while staying honest about where deeper study is
                required.
              </p>
            </article>
            <article className="feature-card">
              <h3>Production mindset</h3>
              <p>
                AI systems are not only prompts. The book connects model behavior to retrieval,
                latency, cost, privacy, monitoring and evaluation.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-tinted" aria-labelledby="audience-title">
        <div className="container">
          <div className="section-heading">
            <p className="section-kicker">Who It Is For</p>
            <h2 id="audience-title">Built for curious beginners and practical builders</h2>
            <p>
              You do not need to begin with advanced mathematics to understand the architecture of
              useful AI applications. You do need clear vocabulary, careful examples and enough
              honesty to know when math, programming or domain expertise becomes necessary.
            </p>
          </div>
          <div className="feature-grid">
            {audience.map((item) => (
              <article className="feature-card" key={item}>
                <h3>{item}</h3>
                <p>
                  Learn the concept from the system level first, then decide what technical depth
                  to add next.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="learn-title">
        <div className="container">
          <div className="section-heading">
            <p className="section-kicker">What Readers Will Learn</p>
            <h2 id="learn-title">Major concepts covered in plain language</h2>
            <p>
              The book and learning hub explain the vocabulary behind current AI products, from
              tokenization and embeddings to GraphRAG, agents, fine-tuning and evaluation. Each
              concept is linked to a practical system question: what problem does it solve, where
              does it fail and how should a builder evaluate it?
            </p>
          </div>
          <ul className="topic-list">
            {bookTopics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-tinted" aria-labelledby="different-title">
        <div className="container split-section">
          <div className="section-heading">
            <p className="section-kicker">How It Is Different</p>
            <h2 id="different-title">No fake shortcuts, no false promises</h2>
          </div>
          <div className="prose-stack">
            <p>
              AI Without Mathematics does not claim that mathematics is useless. Instead, it says
              beginners can first understand how AI systems are assembled: model, prompt, context,
              retrieval, tool, memory, evaluation and guardrail. That foundation makes later math
              and research papers less intimidating.
            </p>
            <p>
              The site also avoids manufactured trust signals. There are no fake ratings, no
              invented reader counts and no guaranteed career outcomes. The focus is real reader
              value: clear explanations, practical trade-offs and links to deeper guides.
            </p>
            <p>
              If you are trying to learn artificial intelligence without mathematics as your first
              step, this is a map of the territory. It helps you see where large language models
              fit, why retrieval matters, what agents actually do and how production systems are
              checked before users depend on them.
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="editions-title">
        <div className="container">
          <div className="section-heading">
            <p className="section-kicker">Read or Download</p>
            <h2 id="editions-title">Start with a sample, community edition or full book</h2>
            <p>
              The sample and community edition give readers a lower-barrier way to evaluate the
              tone and structure. The full edition is the complete book. Exact formats, prices and
              availability are controlled by the author and may vary by marketplace and country.
            </p>
          </div>
          <div className="edition-grid">
            {purchaseFallbacks.map((edition) => (
              <article className="edition-card" key={edition.name}>
                <span className="badge">{edition.badge}</span>
                <h3>{edition.name}</h3>
                <p>{edition.description}</p>
                <Link className="button button-secondary" href={edition.href}>
                  {edition.buttonText}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tinted" id="buy" aria-labelledby="buy-title">
        <div className="container">
          <div className="section-heading">
            <p className="section-kicker">Purchase Platforms</p>
            <h2 id="buy-title">Available purchasing platforms</h2>
            <p>
              Current purchase destinations are loaded from the publisher configuration when
              available. This page does not invent prices, discounts, stock limits or reviews.
            </p>
          </div>
          <PurchasePlatformList />
        </div>
      </section>

      <section className="section" aria-labelledby="resources-title">
        <div className="container">
          <div className="section-heading">
            <p className="section-kicker">Learning Hub</p>
            <h2 id="resources-title">Educational resource previews</h2>
            <p>
              These guides are designed to be useful even if a visitor never buys the book. They
              answer common beginner questions and link related ideas together so readers can build
              a coherent mental model of modern AI.
            </p>
          </div>
          <div className="article-grid">
            {featuredArticles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
          <p className="context-links">
            <Link href="/learn">Visit the full learning hub</Link>
          </p>
        </div>
      </section>

      <section className="section section-tinted" aria-labelledby="author-title">
        <div className="container newsletter-panel">
          <div>
            <p className="section-kicker">Author</p>
            <h2 id="author-title">About Britto K</h2>
            <p>
              Britto K is positioned here as an AI builder, learner, researcher and writer focused
              on explaining practical AI systems clearly. The author page keeps claims conservative
              and should be updated only with verified profile links, projects and credentials.
            </p>
            <p className="context-links">
              <Link href="/about-author">Read the author profile</Link>
            </p>
          </div>
          <div>
            <p className="section-kicker">Newsletter</p>
            <h2>Get occasional practical AI notes</h2>
            <p>
              Subscribe for book updates and beginner-friendly AI resources. The form requires
              explicit consent and uses the existing newsletter endpoint.
            </p>
            <NewsletterForm />
          </div>
        </div>
      </section>

      <FAQSection faqs={homepageFaqs} />

      <CallToAction
        title="Choose your next step into modern AI"
        body="Read the sample, explore the educational guides or review the full book page before choosing a marketplace."
        primaryHref="/sample"
        primaryLabel="Read a Free Sample"
        secondaryHref="/book"
        secondaryLabel="Explore the Book"
      />
    </>
  );
}
