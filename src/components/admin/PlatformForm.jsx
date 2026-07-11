import React from 'react';
import { useEffect, useState } from 'react';
import { Button } from '../common/Button.jsx';
import { sanitizePlatform, validatePlatform } from '../../lib/validation.js';

const blankPlatform = {
  name: '', slug: '', description: '', url: '', button_text: '', badge: '', icon_text: '', price_text: '', format: '', enabled: false, featured: false, sort_order: 0
};

export function PlatformForm({ platform, existingSlugs, onSubmit, onCancel, saving }) {
  const [form, setForm] = useState(blankPlatform);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(platform ? { ...blankPlatform, ...platform } : blankPlatform);
    setErrors({});
  }, [platform]);

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function submit(event) {
    event.preventDefault();
    const sanitized = sanitizePlatform(form);
    const duplicates = existingSlugs.filter((slug) => slug !== platform?.slug);
    const nextErrors = validatePlatform(sanitized, duplicates);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onSubmit(sanitized);
  }

  return (
    <form className="admin-form" onSubmit={submit} noValidate>
      <div className="form-grid">
        <label>Name<input value={form.name} onChange={(event) => update('name', event.target.value)} aria-invalid={Boolean(errors.name)} />{errors.name && <span className="form-error">{errors.name}</span>}</label>
        <label>Slug<input value={form.slug} onChange={(event) => update('slug', event.target.value)} aria-invalid={Boolean(errors.slug)} />{errors.slug && <span className="form-error">{errors.slug}</span>}</label>
        <label>Purchase URL<input value={form.url} onChange={(event) => update('url', event.target.value)} aria-invalid={Boolean(errors.url)} placeholder="https://..." />{errors.url && <span className="form-error">{errors.url}</span>}</label>
        <label>Button text<input value={form.button_text} onChange={(event) => update('button_text', event.target.value)} aria-invalid={Boolean(errors.button_text)} />{errors.button_text && <span className="form-error">{errors.button_text}</span>}</label>
        <label>Badge<input value={form.badge} onChange={(event) => update('badge', event.target.value)} /></label>
        <label>Icon text<input value={form.icon_text} onChange={(event) => update('icon_text', event.target.value)} maxLength="4" /></label>
        <label>Format<input value={form.format} onChange={(event) => update('format', event.target.value)} /></label>
        <label>Price text<input value={form.price_text} onChange={(event) => update('price_text', event.target.value)} /></label>
        <label>Sort order<input type="number" value={form.sort_order} onChange={(event) => update('sort_order', event.target.value)} /></label>
      </div>
      <label>Description<textarea value={form.description} onChange={(event) => update('description', event.target.value)} /></label>
      <div className="check-row">
        <label><input type="checkbox" checked={form.enabled} onChange={(event) => update('enabled', event.target.checked)} /> Enabled</label>
        <label><input type="checkbox" checked={form.featured} onChange={(event) => update('featured', event.target.checked)} /> Featured</label>
      </div>
      <div className="form-actions">
        <Button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save Platform'}</Button>
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  );
}
