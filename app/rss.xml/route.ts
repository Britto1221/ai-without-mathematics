import { absoluteUrl, siteConfig } from '@/config/site';
import { articles } from '@/content/articles';

export const dynamic = 'force-static';

function escapeXml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export function GET() {
  const lastBuildDate = articles.reduce((latest, article) => {
    const updated = new Date(article.updatedAt);
    return updated > latest ? updated : latest;
  }, new Date('2026-07-14'));

  const items = articles.map((article) => {
    const url = absoluteUrl(`/learn/${article.slug}`);
    return `<item>
      <title>${escapeXml(article.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <description>${escapeXml(article.description)}</description>
      <pubDate>${new Date(article.publishedAt).toUTCString()}</pubDate>
      <author>${escapeXml(siteConfig.author)}</author>
    </item>`;
  }).join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
  <rss version="2.0">
    <channel>
      <title>${escapeXml(siteConfig.name)}</title>
      <link>${absoluteUrl('/learn')}</link>
      <description>${escapeXml(siteConfig.defaultDescription)}</description>
      <language>en</language>
      <lastBuildDate>${lastBuildDate.toUTCString()}</lastBuildDate>
      ${items}
    </channel>
  </rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600'
    }
  });
}
