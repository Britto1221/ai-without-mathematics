import { describe, expect, it } from 'vitest';
import { isAllowedAnalyticsEvent, isSecureUrl, isValidEmail, isValidSlug, validatePlatform } from '../lib/validation.js';

describe('validation helpers', () => {
  it('accepts only secure urls', () => {
    expect(isSecureUrl('https://example.com/book')).toBe(true);
    expect(isSecureUrl('http://example.com/book')).toBe(false);
    expect(isSecureUrl('#')).toBe(false);
  });

  it('validates slugs and emails', () => {
    expect(isValidSlug('amazon-paperback')).toBe(true);
    expect(isValidSlug('Amazon Paperback')).toBe(false);
    expect(isValidEmail('reader@example.com')).toBe(true);
    expect(isValidEmail('reader')).toBe(false);
  });

  it('rejects invalid platform data and duplicate slugs', () => {
    const errors = validatePlatform({ name: '', slug: 'amazon', url: 'http://bad.test', button_text: '' }, ['amazon']);
    expect(errors.name).toBeTruthy();
    expect(errors.url).toBeTruthy();
    expect(errors.slug).toBeTruthy();
    expect(errors.button_text).toBeTruthy();
  });

  it('allowlists analytics event names', () => {
    expect(isAllowedAnalyticsEvent('page_view')).toBe(true);
    expect(isAllowedAnalyticsEvent('password_capture')).toBe(false);
  });
});
