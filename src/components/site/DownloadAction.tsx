'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase.js';
import { trackEvent } from '@/lib/analytics.js';

type DownloadActionProps = {
  urlKey: string;
  enabledKey: string;
  label: string;
  fallbackHref: string;
  fallbackLabel: string;
  eventName: string;
};

export function DownloadAction({
  urlKey,
  enabledKey,
  label,
  fallbackHref,
  fallbackLabel,
  eventName
}: DownloadActionProps) {
  const [url, setUrl] = useState('');
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    async function load() {
      if (!supabase) return;
      const { data } = await supabase
        .from('site_settings')
        .select('key,value,is_public')
        .in('key', [urlKey, enabledKey])
        .eq('is_public', true);
      if (!data) return;
      const map = Object.fromEntries(data.map((row) => [row.key, row.value]));
      setUrl(String(map[urlKey] || ''));
      setEnabled(map[enabledKey] === true || map[enabledKey] === 'true');
    }
    load();
  }, [enabledKey, urlKey]);

  if (enabled && url) {
    return (
      <a
        className="button button-primary"
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent(eventName, { source: urlKey })}
      >
        {label}
      </a>
    );
  }

  return (
    <div className="download-fallback" aria-label="Alternative next step">
      <Link className="button button-secondary" href={fallbackHref}>
        {fallbackLabel}
      </Link>
    </div>
  );
}
