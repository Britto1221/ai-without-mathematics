import { describe, expect, it } from 'vitest';
import { buildEmailHtml, campaignConfirmation, chunk, escapeHtml, isCampaignId, normalizeRecipientEmails, validateCampaignInput } from '../../api/_lib/mail-utils.js';

describe('mail campaign safeguards', () => {
  it('validates subject and body length', () => {
    expect(validateCampaignInput({ subject: 'Hi', text: 'A useful message for readers' }).error).toMatch(/subject/i);
    expect(validateCampaignInput({ subject: 'Book update', text: 'Too short' }).error).toMatch(/message/i);
    expect(validateCampaignInput({ subject: 'Book update', text: 'A useful message for every reader.' })).toEqual({ mode: 'preflight', subject: 'Book update', text: 'A useful message for every reader.', recipientEmails: null });
  });

  it('normalizes and validates selected recipients', () => {
    expect(normalizeRecipientEmails([' Reader@Example.com ', 'reader@example.com'])).toEqual({ emails: ['reader@example.com'] });
    expect(normalizeRecipientEmails(['not-an-email']).error).toMatch(/invalid/i);
  });

  it('requires a version 4 campaign id and exact count phrase', () => {
    expect(isCampaignId('9f17c76a-7291-4ab0-bf41-2b694a314405')).toBe(true);
    expect(isCampaignId('campaign-1')).toBe(false);
    expect(campaignConfirmation(42)).toBe('SEND TO 42');
  });

  it('escapes email content and chunks provider payloads', () => {
    expect(escapeHtml('<script>')).toBe('&lt;script&gt;');
    expect(buildEmailHtml('Hello <reader>', 'https://example.com/unsubscribe')).toContain('Hello &lt;reader&gt;');
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });
});
