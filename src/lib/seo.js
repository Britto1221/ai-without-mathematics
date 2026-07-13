export const SITE_URL = 'https://ai-without-mathematics.vercel.app';
export const BOOK_COVER_URL = `${SITE_URL}/ai-without-mathematics-cover.png`;
export const SOCIAL_IMAGE_URL = `${SITE_URL}/ai-without-mathematics-social-preview.webp`;

export const HOME_METADATA = {
  title: 'AI Without Mathematics | Beginner-Friendly AI Book',
  description: 'Learn LLMs, RAG, GraphRAG, AI agents, embeddings, evaluation and more with a practical, beginner-friendly guide to modern AI without complex equations.',
  ogDescription: 'A practical, systems-first guide to LLMs, RAG, GraphRAG, AI agents, embeddings, evaluation and modern AI systems.',
  twitterDescription: 'Learn modern AI systems through a practical, beginner-friendly, systems-first guide.',
  url: `${SITE_URL}/`,
  image: SOCIAL_IMAGE_URL,
  type: 'website',
  robots: 'index, follow'
};

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export function applyPageMetadata({ title, description, ogDescription = description, twitterDescription = description, url, image = SOCIAL_IMAGE_URL, type = 'website', robots = 'index, follow' }) {
  document.title = title;
  setMeta('name', 'description', description);
  setMeta('name', 'robots', robots);
  setMeta('property', 'og:type', type);
  setMeta('property', 'og:site_name', 'AI Without Mathematics');
  setMeta('property', 'og:title', title);
  setMeta('property', 'og:description', ogDescription);
  setMeta('property', 'og:url', url);
  setMeta('property', 'og:image', image);
  setMeta('property', 'og:image:alt', 'AI Without Mathematics book cover');
  setMeta('name', 'twitter:card', 'summary_large_image');
  setMeta('name', 'twitter:title', title);
  setMeta('name', 'twitter:description', twitterDescription);
  setMeta('name', 'twitter:image', image);

  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', url);
}
