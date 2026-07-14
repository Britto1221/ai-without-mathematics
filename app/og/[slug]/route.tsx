import { ImageResponse } from 'next/og';
import { articles, getArticle } from '@/content/articles';
import { siteConfig } from '@/config/site';

export const runtime = 'edge';
const imageSize = {
  width: 1200,
  height: 630
};

const namedPages: Record<string, { title: string; label: string }> = {
  home: { title: 'Learn LLMs, RAG and AI Agents Without Starting With Mathematics', label: 'AI Without Mathematics' },
  book: { title: 'A Practical Guide to Modern AI', label: 'The Book' },
  learn: { title: 'Learn Modern AI Without Complex Mathematics', label: 'Learning Hub' },
  sample: { title: 'Read a Free Sample', label: 'Free Sample' },
  'community-edition': { title: 'Download the Community Edition', label: 'Community Edition' },
  'about-author': { title: 'About Britto K', label: 'Author' },
  faq: { title: 'Common Questions About Learning AI', label: 'FAQ' },
  privacy: { title: 'Privacy Policy', label: 'Privacy' },
  terms: { title: 'Terms of Use', label: 'Terms' }
};

export function generateStaticParams() {
  return [
    ...Object.keys(namedPages).map((slug) => ({ slug })),
    ...articles.map((article) => ({ slug: article.slug }))
  ];
}

export function GET(_request: Request, { params }: { params: { slug: string } }) {
  const article = getArticle(params.slug);
  const page = namedPages[params.slug];
  const title = article?.title || page?.title || siteConfig.name;
  const label = article?.category || page?.label || 'Modern AI';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: '#f7f8fa',
          color: '#111318',
          fontFamily: 'Arial, Helvetica, sans-serif'
        }}
      >
        <div
          style={{
            width: 420,
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#111318'
          }}
        >
          <div
            style={{
              width: 260,
              height: 390,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: 28,
              background: '#ffffff',
              boxShadow: '22px 22px 0 #e43b32',
              border: '2px solid #111318'
            }}
          >
            <div style={{ fontSize: 18, fontWeight: 800, color: '#e43b32' }}>AI</div>
            <div style={{ fontSize: 44, lineHeight: 1, fontWeight: 900 }}>Without Mathematics</div>
            <div style={{ fontSize: 20, fontWeight: 700 }}>Britto K</div>
          </div>
        </div>
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 28,
            padding: '58px 72px'
          }}
        >
          <div style={{ display: 'flex', gap: 14 }}>
            <span style={{ width: 52, height: 52, background: '#e43b32' }} />
            <span style={{ width: 52, height: 52, background: '#f1bd24' }} />
            <span style={{ width: 52, height: 52, background: '#159a63' }} />
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, color: '#e43b32', textTransform: 'uppercase' }}>{label}</div>
          <div style={{ fontSize: 64, lineHeight: 1.04, fontWeight: 900, letterSpacing: 0 }}>{title}</div>
          <div style={{ fontSize: 30, lineHeight: 1.25, color: '#555b65' }}>
            LLMs, embeddings, RAG, GraphRAG, agents, evaluation and production AI systems.
          </div>
        </div>
      </div>
    ),
    imageSize
  );
}
