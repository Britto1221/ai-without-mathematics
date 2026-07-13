export const MAX_CAMPAIGN_BODY = 12000;
export const MAX_CAMPAIGN_SUBJECT = 120;
export const MAX_RECIPIENTS = 1000;

export function normalizeRecipientEmails(value) {
  if (value === undefined) return { emails: null };
  if (!Array.isArray(value)) return { error: 'Recipient emails must be provided as a list.' };
  const emails = [...new Set(value.map((email) => String(email || '').trim().toLowerCase()).filter(Boolean))];
  if (!emails.length) return { error: 'Add at least one recipient email.' };
  if (emails.length > MAX_RECIPIENTS) return { error: `Select no more than ${MAX_RECIPIENTS} recipients.` };
  if (emails.some((email) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) return { error: 'One or more recipient emails are invalid.' };
  return { emails };
}

export function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

export function validateCampaignInput(body) {
  const subject = String(body.subject || '').trim();
  const text = String(body.text || '').trim();
  const mode = body.mode === 'send' ? 'send' : 'preflight';

  if (subject.length < 3 || subject.length > MAX_CAMPAIGN_SUBJECT) {
    return { error: `Subject must be between 3 and ${MAX_CAMPAIGN_SUBJECT} characters.` };
  }
  if (text.length < 10 || text.length > MAX_CAMPAIGN_BODY) {
    return { error: `Message must be between 10 and ${MAX_CAMPAIGN_BODY} characters.` };
  }
  const recipients = normalizeRecipientEmails(body.recipient_emails);
  if (recipients.error) return { error: recipients.error };
  return { mode, subject, text, recipientEmails: recipients.emails };
}

export function campaignConfirmation(count) {
  return `SEND TO ${count}`;
}

export function isCampaignId(value) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(String(value || ''));
}

export function chunk(items, size) {
  const groups = [];
  for (let index = 0; index < items.length; index += size) groups.push(items.slice(index, index + size));
  return groups;
}

export function buildEmailHtml(text, unsubscribeUrl) {
  const paragraphs = escapeHtml(text).split(/\r?\n/).filter(Boolean).map((line) => `<p style="margin:0 0 16px">${line}</p>`).join('');
  return `<!doctype html><html><body style="margin:0;background:#f5f5f7;color:#1d1d1f;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif"><main style="max-width:620px;margin:0 auto;padding:40px 24px"><div style="background:#ffffff;border:1px solid #e5e5ea;border-radius:12px;padding:32px">${paragraphs}<hr style="border:0;border-top:1px solid #e5e5ea;margin:32px 0 20px"><p style="margin:0;color:#6e6e73;font-size:13px">You are receiving this because you subscribed to AI Without Mathematics updates. <a href="${escapeHtml(unsubscribeUrl)}" style="color:#c74412">Unsubscribe</a>.</p></div></main></body></html>`;
}
