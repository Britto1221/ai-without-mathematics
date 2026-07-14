'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase.js';

const labels: Record<string, string> = {
  linkedin_url: 'LinkedIn',
  github_url: 'GitHub',
  medium_url: 'Medium',
  youtube_url: 'YouTube',
  instagram_url: 'Instagram',
  reddit_url: 'Reddit'
};

export function ProfileLinks() {
  const [links, setLinks] = useState<Array<{ key: string; url: string }>>([]);

  useEffect(() => {
    async function load() {
      if (!supabase) return;
      const keys = Object.keys(labels);
      const { data } = await supabase
        .from('site_settings')
        .select('key,value,is_public')
        .in('key', keys)
        .eq('is_public', true);
      setLinks((data || []).filter((row) => row.value).map((row) => ({ key: row.key, url: row.value })));
    }
    load();
  }, []);

  if (!links.length) {
    return (
      <p className="fine-print">
        Verified profile links have not been configured yet. Add only genuine public profiles
        through the publisher console.
      </p>
    );
  }

  return (
    <div className="social-links">
      {links.map((link) => (
        <a key={link.key} href={link.url} target="_blank" rel="noopener noreferrer">
          {labels[link.key]}
        </a>
      ))}
    </div>
  );
}
