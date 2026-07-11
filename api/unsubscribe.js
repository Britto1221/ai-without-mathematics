import { getServerClient } from './_lib/admin-mail-guard.js';

function validToken(value) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(String(value || ''));
}

function page(title, message, token = '') {
  const action = token ? `<form method="post" action="/api/unsubscribe?token=${token}"><button type="submit">Unsubscribe</button></form>` : '<a href="/">Return to the website</a>';
  return `<!doctype html><html lang="en"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#111;color:#f5f5f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif}.box{width:min(100% - 32px,520px);padding:32px;border:1px solid #38383a;border-radius:12px;background:#1c1c1e}p{color:#b8b8bd;line-height:1.6}button,a{display:inline-flex;margin-top:12px;border:0;border-radius:999px;background:#ff5a1f;color:#fff;padding:12px 18px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer}</style><main class="box"><h1>${title}</h1><p>${message}</p>${action}</main></html>`;
}

export default async function handler(req, res) {
  const token = String(req.query.token || '');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  if (!validToken(token)) return res.status(400).send(page('Invalid link', 'This unsubscribe link is not valid.'));
  if (req.method === 'GET') return res.status(200).send(page('Unsubscribe?', 'Confirm that you no longer want to receive AI Without Mathematics updates.', token));
  if (req.method !== 'POST') return res.status(405).send(page('Method not allowed', 'This request cannot be completed.'));

  try {
    const supabase = getServerClient();
    const { error } = await supabase.from('newsletter_subscribers').update({ consent: false, unsubscribed_at: new Date().toISOString() }).eq('unsubscribe_token', token);
    if (error) throw error;
    return res.status(200).send(page('You are unsubscribed', 'Your email has been removed from future campaign sends.'));
  } catch {
    return res.status(500).send(page('Something went wrong', 'Your request could not be completed. Please try again later.'));
  }
}
