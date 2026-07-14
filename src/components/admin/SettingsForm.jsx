import React from 'react';
import { useEffect, useState } from 'react';
import { Button } from '../common/Button.jsx';
import { DEFAULT_SETTINGS } from '../../lib/constants.js';
import { isOptionalSecureUrl } from '../../lib/validation.js';
import { supabase, getMissingEnvMessage } from '../../lib/supabase.js';
import { useToast } from '../../hooks/useToast.jsx';

export function SettingsForm() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const { pushToast } = useToast();

  useEffect(() => {
    async function load() {
      if (!supabase) return;
      const { data } = await supabase.from('site_settings').select('key,value');
      if (!data) return;
      const next = { ...DEFAULT_SETTINGS };
      data.forEach((row) => { next[row.key] = row.value; });
      setSettings(next);
    }
    load();
  }, []);

  function update(key, value) {
    setSettings((current) => ({ ...current, [key]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    setError('');
    const urlKeys = Object.keys(settings).filter((key) => key.endsWith('_url'));
    if (!urlKeys.every((key) => isOptionalSecureUrl(settings[key]))) {
      setError('All configured URLs must start with https://.');
      return;
    }
    if (!supabase) {
      setError(getMissingEnvMessage());
      return;
    }
    setSaving(true);
    const rows = Object.entries(settings).map(([key, value]) => ({ key, value, is_public: key !== 'public_contact_email' || Boolean(value) }));
    const { error: saveError } = await supabase.from('site_settings').upsert(rows, { onConflict: 'key' });
    setSaving(false);
    if (saveError) setError(saveError.message);
    else pushToast('Settings saved.', 'success');
  }

  return (
    <section className="admin-section">
      <h2>Site Settings</h2>
      <form className="admin-form" onSubmit={submit}>
        <div className="form-grid">
          {['sample_chapter_url', 'community_edition_url', 'table_of_contents_url', 'linkedin_url', 'github_url', 'youtube_url', 'instagram_url', 'medium_url', 'reddit_url', 'public_contact_email'].map((key) => (
            <label key={key}>{key.replaceAll('_', ' ')}<input value={settings[key] || ''} onChange={(event) => update(key, event.target.value)} /></label>
          ))}
        </div>
        <div className="check-row">
          <label><input type="checkbox" checked={Boolean(settings.newsletter_enabled)} onChange={(event) => update('newsletter_enabled', event.target.checked)} /> Newsletter enabled</label>
          <label><input type="checkbox" checked={Boolean(settings.sample_chapter_enabled)} onChange={(event) => update('sample_chapter_enabled', event.target.checked)} /> Sample chapter enabled</label>
          <label><input type="checkbox" checked={Boolean(settings.community_edition_enabled)} onChange={(event) => update('community_edition_enabled', event.target.checked)} /> Community edition enabled</label>
        </div>
        <Button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save Settings'}</Button>
        <p className="form-error" aria-live="polite">{error}</p>
      </form>
    </section>
  );
}
