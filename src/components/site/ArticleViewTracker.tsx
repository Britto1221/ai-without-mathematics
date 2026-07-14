'use client';

import { useEffect } from 'react';
import { trackEvent } from '@/lib/analytics.js';

export function ArticleViewTracker({ slug }: { slug: string }) {
  useEffect(() => {
    trackEvent('article_view', { slug });
  }, [slug]);

  return null;
}
