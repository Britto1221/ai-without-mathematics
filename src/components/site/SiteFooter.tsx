import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { articles } from '@/content/articles';

export function SiteFooter() {
  const featured = articles.slice(0, 5);

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <strong>{siteConfig.name}</strong>
          <p>
            A practical beginner-friendly guide to LLMs, RAG, GraphRAG, AI agents,
            evaluation and modern AI systems.
          </p>
          <p className="fine-print">
            Availability, formats and prices may vary by marketplace and region.
          </p>
        </div>
        <nav aria-label="Main footer navigation">
          <Link href="/book">The Book</Link>
          <Link href="/sample">Free Sample</Link>
          <Link href="/community-edition">Community Edition</Link>
          <Link href="/about-author">About Britto K</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/rss.xml">RSS Feed</Link>
        </nav>
        <nav aria-label="Learning resources">
          {featured.map((article) => (
            <Link key={article.slug} href={`/learn/${article.slug}`}>
              {article.title}
            </Link>
          ))}
        </nav>
        <div>
          <nav aria-label="Legal links">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
          <p>&copy; {new Date().getFullYear()} {siteConfig.author}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
