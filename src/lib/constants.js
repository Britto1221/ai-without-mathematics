export const BOOK = {
  title: 'AI Without Mathematics',
  subtitle: "A Practical Builder's Guide to LLMs, RAG, GraphRAG, Agents, and Fine-Tuning",
  author: 'BRITTO',
  positioning:
    'A beginner-friendly guide that explains modern AI systems through intuition, visual mental models, practical workflows, real projects, technical trade-offs, and system design rather than mathematical derivations.'
};

export const ALLOWED_ANALYTICS_EVENTS = [
  'page_view',
  'buy_section_click',
  'platform_purchase_click',
  'sample_chapter_click',
  'table_of_contents_click',
  'navigation_click',
  'newsletter_submit',
  'testimonial_submit',
  'blog_open',
  'article_view',
  'community_edition_download',
  'external_marketplace_click'
];

export const DEFAULT_SETTINGS = {
  sample_chapter_url: '',
  table_of_contents_url: '',
  linkedin_url: '',
  github_url: '',
  youtube_url: '',
  instagram_url: '',
  medium_url: '',
  reddit_url: '',
  public_contact_email: '',
  newsletter_enabled: true,
  sample_chapter_enabled: false,
  community_edition_url: '',
  community_edition_enabled: false
};

export const DATE_RANGES = [
  { label: 'Last 7 days', value: '7' },
  { label: 'Last 30 days', value: '30' },
  { label: 'Last 90 days', value: '90' },
  { label: 'All time', value: 'all' }
];
