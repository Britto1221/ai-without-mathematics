import { createClient } from '@supabase/supabase-js';

const MAX_BODY = 4096;
const rateBucket = new Map();

function getClient() {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('Server data access is not configured.');
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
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

function isRateLimited(req) {
  const key = String(req.headers['x-forwarded-for'] || 'unknown').split(',')[0];
  const now = Date.now();
  const entry = rateBucket.get(key) || { count: 0, reset: now + 60 * 60 * 1000 };
  if (now > entry.reset) {
    entry.count = 0;
    entry.reset = now + 60 * 60 * 1000;
  }
  entry.count += 1;
  rateBucket.set(key, entry);
  return entry.count > 3;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  if (isRateLimited(req)) return res.status(429).json({ ok: false, error: 'Too many reviews were submitted. Try again later.' });

  try {
    const configuredOrigin = process.env.SITE_URL;
    const requestOrigin = req.headers.origin;
    if (configuredOrigin && requestOrigin && configuredOrigin !== requestOrigin) return res.status(403).json({ ok: false, error: 'Request origin is not allowed.' });

    const body = await readJson(req);
    if (body.company) return res.status(200).json({ ok: true });

    const name = String(body.name || '').trim().replace(/[<>]/g, '');
    const review = String(body.review || '').trim().replace(/[<>]/g, '');
    const rating = Number.parseInt(body.rating, 10);
    if (name.length < 2 || name.length > 60) return res.status(400).json({ ok: false, error: 'Name must be between 2 and 60 characters.' });
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) return res.status(400).json({ ok: false, error: 'Choose a rating from 1 to 5.' });
    if (review.length < 20 || review.length > 600) return res.status(400).json({ ok: false, error: 'Review must be between 20 and 600 characters.' });

    const supabase = getClient();
    const { error } = await supabase.from('testimonials').insert({ name, rating, review, status: 'pending', source: 'website' });
    if (error) throw error;
    return res.status(201).json({ ok: true, message: 'Thanks. Your review will appear after moderation.' });
  } catch {
    return res.status(400).json({ ok: false, error: 'Your review could not be submitted.' });
  }
}
