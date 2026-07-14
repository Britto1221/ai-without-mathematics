const fallbackUrl = 'https://ai-without-mathematics.vercel.app';

function cleanUrl(value: string | undefined) {
  return (value || fallbackUrl).replace(/\/+$/, '');
}

export const siteConfig = {
  name: 'AI Without Mathematics',
  author: 'Britto K',
  url: cleanUrl(process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL),
  defaultDescription:
    'Learn modern AI through clear explanations of LLMs, embeddings, RAG, GraphRAG, agents and inference without starting with complex mathematics.',
  socialImage: '/og/home.png',
  bookCover: '/ai-without-mathematics-cover.png',
  rssPath: '/rss.xml'
};

export function absoluteUrl(path = '/') {
  if (/^https?:\/\//.test(path)) return path;
  return `${siteConfig.url}${path.startsWith('/') ? path : `/${path}`}`;
}

export function canonicalPath(path = '/') {
  if (!path || path === '/') return '/';
  return `/${path.replace(/^\/+|\/+$/g, '')}`;
}

export const publicRoutes = [
  '/',
  '/book',
  '/sample',
  '/community-edition',
  '/about-author',
  '/learn',
  '/faq',
  '/privacy',
  '/terms'
];
