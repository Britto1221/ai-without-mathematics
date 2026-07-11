import { ALLOWED_ANALYTICS_EVENTS } from './constants.js';

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

export function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

export function isValidSlug(slug) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(String(slug || '').trim());
}

export function isSecureUrl(url) {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isOptionalSecureUrl(url) {
  return !String(url || '').trim() || isSecureUrl(url);
}

export function isAllowedAnalyticsEvent(eventName) {
  return ALLOWED_ANALYTICS_EVENTS.includes(eventName);
}

export function validatePlatform(platform, existingSlugs = []) {
  const errors = {};
  const name = String(platform.name || '').trim();
  const slug = String(platform.slug || '').trim();
  const url = String(platform.url || '').trim();
  const buttonText = String(platform.button_text || '').trim();

  if (!name) errors.name = 'Platform name is required.';
  if (!slug) errors.slug = 'Slug is required.';
  if (slug && !isValidSlug(slug)) errors.slug = 'Use lowercase letters, numbers, and hyphens only.';
  if (existingSlugs.includes(slug)) errors.slug = 'That slug is already in use.';
  if (!buttonText) errors.button_text = 'Button text is required.';
  if (url && !isSecureUrl(url)) errors.url = 'Use a secure https:// purchase URL.';

  return errors;
}

export function sanitizePlatform(raw) {
  return {
    name: String(raw.name || '').trim(),
    slug: String(raw.slug || '').trim(),
    description: String(raw.description || '').trim(),
    url: String(raw.url || '').trim(),
    button_text: String(raw.button_text || '').trim(),
    badge: String(raw.badge || '').trim(),
    icon_text: String(raw.icon_text || '').trim(),
    price_text: String(raw.price_text || '').trim(),
    format: String(raw.format || '').trim(),
    enabled: Boolean(raw.enabled),
    featured: Boolean(raw.featured),
    sort_order: Number.parseInt(raw.sort_order || 0, 10)
  };
}

export function escapeCsvValue(value) {
  const text = String(value ?? '');
  if (/[",\n\r]/.test(text)) return `"${text.replaceAll('"', '""')}"`;
  return text;
}
