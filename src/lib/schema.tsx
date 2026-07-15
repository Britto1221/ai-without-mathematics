import { absoluteUrl, siteConfig } from '@/config/site';

type JsonLdProps = {
  data: Record<string, unknown> | Record<string, unknown>[];
};

export function JsonLd({ data }: JsonLdProps) {
  const safeJson = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson }} />;
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': absoluteUrl('/#website'),
    name: siteConfig.name,
    url: absoluteUrl('/'),
    inLanguage: 'en',
    publisher: { '@id': absoluteUrl('/#publisher') }
  };
}

export function publisherSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': absoluteUrl('/#publisher'),
    name: siteConfig.name,
    url: absoluteUrl('/'),
    logo: absoluteUrl('/favicon.svg')
  };
}

export function personSchema(path = '/about-author') {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': absoluteUrl('/about-author#person'),
    name: siteConfig.author,
    url: absoluteUrl(path),
    description:
      'Artificial Intelligence and Data Science student, builder, researcher and writer focused on practical AI systems.'
  };
}

export function profilePageSchema(path = '/about-author') {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': absoluteUrl(`${path}#profile`),
    url: absoluteUrl(path),
    name: `About ${siteConfig.author}`,
    isPartOf: { '@id': absoluteUrl('/#website') },
    mainEntity: { '@id': absoluteUrl('/about-author#person') }
  };
}

export function bookSchema(path = '/book') {
  return {
    '@context': 'https://schema.org',
    '@type': 'Book',
    '@id': absoluteUrl('/book#book'),
    name: siteConfig.name,
    url: absoluteUrl(path),
    image: absoluteUrl(siteConfig.bookCover),
    inLanguage: 'en',
    description:
      'A practical beginner-friendly guide to modern AI concepts including LLMs, embeddings, vector databases, RAG, GraphRAG, agents, evaluation and production AI systems.',
    author: { '@id': absoluteUrl('/about-author#person') }
  };
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path)
    }))
  };
}

export function faqSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };
}

export function articleSchema(article: {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
  updatedAt: string;
  image: string;
  imageAlt: string;
  readingTime: number;
}) {
  const url = absoluteUrl(`/learn/${article.slug}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': `${url}#article`,
    headline: article.title,
    description: article.description,
    image: {
      '@type': 'ImageObject',
      url: absoluteUrl(article.image),
      caption: article.imageAlt
    },
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: { '@id': absoluteUrl('/about-author#person') },
    publisher: { '@id': absoluteUrl('/#publisher') },
    mainEntityOfPage: url,
    timeRequired: `PT${article.readingTime}M`,
    inLanguage: 'en'
  };
}
