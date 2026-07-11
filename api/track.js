import { createClient } from '@supabase/supabase-js';

const ALLOWED = new Set(['page_view', 'buy_section_click', 'platform_purchase_click', 'sample_chapter_click', 'table_of_contents_click', 'navigation_click', 'newsletter_submit', 'testimonial_submit', 'blog_open']);
const MAX_BODY = 8192;
const bucket = new Map();

function sanitize(value, max = 240) {
  return typeof value === 'string' ? value.replace(/[<>]/g, '').slice(0, max) : null;
}

function getClient() {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('Server Supabase environment is not configured.');
  return createClient(url, key, { auth: { persistSession: false } });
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

function rateLimited(req) {
  const key = req.headers['x-forwarded-for']?.split(',')[0] || 'unknown';
  const now = Date.now();
  const entry = bucket.get(key) || { count: 0, reset: now + 60000 };
  if (now > entry.reset) {
    entry.count = 0;
    entry.reset = now + 60000;
  }
  entry.count += 1;
  bucket.set(key, entry);
  return entry.count > 90;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  if (rateLimited(req)) return res.status(429).json({ ok: false, error: 'Too many requests.' });

  try {
    const body = await readJson(req);
    const eventType = sanitize(body.event_type, 80);
    if (!ALLOWED.has(eventType)) return res.status(400).json({ ok: false, error: 'Unsupported event.' });

    const supabase = getClient();
    let platform = { id: null, name: null };
    const platformId = sanitize(body.metadata?.platform_id, 80);
    if (platformId) {
      const { data } = await supabase.from('purchase_platforms').select('id,name').eq('id', platformId).maybeSingle();
      if (data) platform = data;
    }

    const referrerHost = (() => {
      try { return body.referrer ? new URL(body.referrer).host.slice(0, 180) : null; } catch { return null; }
    })();
    const path = sanitize(body.path, 180);
    const url = new URL(`https://example.com${path || '/'}`);

    const metadata = body.metadata && typeof body.metadata === 'object'
      ? {
          source: sanitize(body.metadata.source, 80),
          label: sanitize(body.metadata.label, 120),
          format: sanitize(body.metadata.format, 80)
        }
      : {};

    const { error } = await supabase.from('analytics_events').insert({
      event_type: eventType,
      platform_id: platform.id,
      platform_name: platform.name,
      path,
      referrer_host: referrerHost,
      utm_source: sanitize(url.searchParams.get('utm_source'), 80),
      utm_medium: sanitize(url.searchParams.get('utm_medium'), 80),
      utm_campaign: sanitize(url.searchParams.get('utm_campaign'), 80),
      session_id: sanitize(body.session_id, 80),
      metadata
    });
    if (error) throw error;
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(400).json({ ok: false, error: 'Analytics event could not be recorded.' });
  }
}
