import React from 'react';
export function AuthorSection({ settings }) {
  const socials = [
    ['LinkedIn', settings.linkedin_url],
    ['GitHub', settings.github_url],
    ['YouTube', settings.youtube_url],
    ['Instagram', settings.instagram_url]
  ].filter(([, url]) => url);

  return (
    <section className="section" id="author" aria-labelledby="author-title">
      <div className="container author-layout">
        <div>
          <p className="section-kicker">About the Author</p>
          <h2 id="author-title">BRITTO</h2>
          <p>Britto is an AI and Data Science student and practical AI builder focused on large language models, RAG, GraphRAG, AI agents, benchmarking, and applied AI systems. He created AI Without Mathematics to help beginners understand modern AI through intuition, visual explanations, real system design, and practical projects.</p>
          {socials.length > 0 && <div className="social-links">{socials.map(([label, url]) => <a key={label} href={url} target="_blank" rel="noopener noreferrer">{label}</a>)}</div>}
        </div>
      </div>
    </section>
  );
}
