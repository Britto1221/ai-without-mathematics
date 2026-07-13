import React from 'react';
import { Icon } from '../common/Icon.jsx';
export function AuthorSection({ settings }) {
  const socials = [
    ['LinkedIn', settings.linkedin_url, 'linkedin'],
    ['GitHub', settings.github_url, 'github'],
    ['YouTube', settings.youtube_url, 'youtube'],
    ['Instagram', settings.instagram_url, 'instagram'],
    ['Medium', settings.medium_url, 'medium'],
    ['Reddit', settings.reddit_url, 'reddit']
  ].filter(([, url]) => url);

  return (
    <section className="section" id="author" aria-labelledby="author-title">
      <div className="container author-layout">
        <div>
          <p className="section-kicker">About the Author</p>
          <h2 id="author-title">About the Author</h2>
          <p className="author-name">BRITTO</p>
          <p>Britto is a practical AI builder focused on large language models, RAG, GraphRAG, AI agents, benchmarking, and applied AI systems. He created AI Without Mathematics to help beginners understand modern AI through intuition, visual explanations, real system design, and practical projects.</p>
          {socials.length > 0 && <div className="social-links">{socials.map(([label, url, icon]) => <a key={label} href={url} target="_blank" rel="noopener noreferrer"><Icon name={icon} size={17} /><span>{label}</span></a>)}</div>}
        </div>
      </div>
    </section>
  );
}
