import type { ArticleSection } from '@/content/articles';

export function TableOfContents({ sections }: { sections: ArticleSection[] }) {
  return (
    <nav className="toc" aria-label="Table of contents">
      <p className="section-kicker">On This Page</p>
      <ol>
        {sections.map((section) => (
          <li key={section.id}>
            <a href={`#${section.id}`}>{section.title}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
