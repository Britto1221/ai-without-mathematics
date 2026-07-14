import { getServerSupabase, jsonError, readJson } from '@/lib/server/supabase';
import { ALLOWED_ANALYTICS_EVENTS } from '@/lib/constants.js';

export const runtime = 'nodejs';

const bucket = new Map<string, { count: number; reset: number }>();

function sanitize(value: unknown, max = 240) {
  return typeof value === 'string' ? value.replace(/[<>]/g, '').slice(0, max) : null;
}

function rateLimited(request: Request) {
  const key = request.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown';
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

export async function POST(request: Request) {
  if (rateLimited(request)) return Response.json({ ok: false, error: 'Too many requests.' }, { status: 429 });
  try {
    const body = await readJson(request, 8192);
    const eventType = sanitize(body.event_type, 80);
    if (!eventType || !ALLOWED_ANALYTICS_EVENTS.includes(eventType)) {
      return Response.json({ ok: false, error: 'Unsupported event.' }, { status: 400 });
    }

    const supabase = getServerSupabase();
    let platform = { id: null as string | null, name: null as string | null };
    const platformId = sanitize(body.metadata?.platform_id, 80);
    if (platformId) {
      const { data } = await supabase.from('purchase_platforms').select('id,name').eq('id', platformId).maybeSingle();
      if (data) platform = data;
    }

    const referrerHost = (() => {
      try {
        return body.referrer ? new URL(body.referrer).host.slice(0, 180) : null;
      } catch {
        return null;
      }
    })();
    const path = sanitize(body.path, 180) || '/';
    const url = new URL(`https://example.com${path}`);
    const metadata = body.metadata && typeof body.metadata === 'object'
      ? {
          source: sanitize(body.metadata.source, 80),
          label: sanitize(body.metadata.label, 120),
          slug: sanitize(body.metadata.slug, 120),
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
    return Response.json({ ok: true });
  } catch (error) {
    return jsonError(error, 'Analytics event could not be recorded.');
  }
}
