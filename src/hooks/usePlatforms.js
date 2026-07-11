import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.js';
import { isSecureUrl } from '../lib/validation.js';

const fallbackPlatforms = [
  {
    id: 'fallback-amazon',
    name: 'Amazon',
    slug: 'amazon-paperback',
    description: 'Paperback purchase link can be enabled from the admin dashboard.',
    url: '',
    button_text: 'Coming Soon',
    badge: 'Paperback',
    icon_text: 'A',
    price_text: 'Availability varies by region',
    format: 'Paperback',
    enabled: false,
    featured: true,
    sort_order: 1
  }
];

export function filterRenderablePlatforms(platforms) {
  return platforms
    .filter((platform) => platform.enabled && isSecureUrl(platform.url))
    .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
}

export function usePlatforms({ admin = false } = {}) {
  const [platforms, setPlatforms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadPlatforms = useCallback(async () => {
    setLoading(true);
    setError('');
    if (!supabase) {
      setPlatforms(admin ? [] : filterRenderablePlatforms(fallbackPlatforms));
      setLoading(false);
      return;
    }
    const query = supabase
      .from('purchase_platforms')
      .select('id,name,slug,description,url,button_text,badge,icon_text,price_text,format,enabled,featured,sort_order,created_at,updated_at')
      .order('sort_order', { ascending: true });
    const { data, error: queryError } = admin ? await query : await query.eq('enabled', true);
    if (queryError) {
      setError('Purchase platforms could not be loaded.');
      setPlatforms([]);
    } else {
      setPlatforms(admin ? data : filterRenderablePlatforms(data || []));
    }
    setLoading(false);
  }, [admin]);

  useEffect(() => {
    loadPlatforms();
  }, [loadPlatforms]);

  return { platforms, loading, error, retry: loadPlatforms };
}
