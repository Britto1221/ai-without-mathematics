import { createClient } from '@supabase/supabase-js';

const MAX_BODY = 4096;

function getClient() {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('Server Supabase environment is not configured.');
  return createClient(url, key, { auth: { persistSession: false } });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function readJson(req) {
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY) throw new Error('Payload too large.');
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  try {
    const siteUrl = process.env.SITE_URL;
    const origin = req.headers.origin;
    if (siteUrl && origin && origin !== siteUrl) return res.status(403).json({ ok: false, error: 'Request origin is not allowed.' });

    const body = await readJson(req);
    if (body.company) return res.status(200).json({ ok: true });
    const email = String(body.email || '').trim().toLowerCase();
    if (!isValidEmail(email)) return res.status(400).json({ ok: false, error: 'Enter a valid email address.' });
    if (body.consent !== true) return res.status(400).json({ ok: false, error: 'Consent is required.' });

    const supabase = getClient();
    const { error } = await supabase.from('newsletter_subscribers').upsert({
      email,
      consent: true,
      unsubscribed_at: null,
      source: String(body.source || 'website').slice(0, 80)
    }, { onConflict: 'email', ignoreDuplicates: false });
    if (error) throw error;
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(400).json({ ok: false, error: 'Subscription could not be saved.' });
  }
}
