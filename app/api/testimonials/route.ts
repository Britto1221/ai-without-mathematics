import { assertOrigin, getServerSupabase, jsonError, readJson } from '@/lib/server/supabase';

export const runtime = 'nodejs';

const rateBucket = new Map<string, { count: number; reset: number }>();

function isRateLimited(request: Request) {
  const key = String(request.headers.get('x-forwarded-for') || 'unknown').split(',')[0];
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

export async function POST(request: Request) {
  if (isRateLimited(request)) {
    return Response.json({ ok: false, error: 'Too many reviews were submitted. Try again later.' }, { status: 429 });
  }
  try {
    assertOrigin(request);
    const body = await readJson(request, 4096);
    if (body.company) return Response.json({ ok: true });

    const name = String(body.name || '').trim().replace(/[<>]/g, '');
    const review = String(body.review || '').trim().replace(/[<>]/g, '');
    const rating = Number.parseInt(body.rating, 10);
    if (name.length < 2 || name.length > 60) {
      return Response.json({ ok: false, error: 'Name must be between 2 and 60 characters.' }, { status: 400 });
    }
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return Response.json({ ok: false, error: 'Choose a rating from 1 to 5.' }, { status: 400 });
    }
    if (review.length < 20 || review.length > 600) {
      return Response.json({ ok: false, error: 'Review must be between 20 and 600 characters.' }, { status: 400 });
    }

    const supabase = getServerSupabase();
    const { error } = await supabase.from('testimonials').insert({ name, rating, review, status: 'pending', source: 'website' });
    if (error) throw error;
    return Response.json({ ok: true, message: 'Thanks. Your review will appear after moderation.' }, { status: 201 });
  } catch (error) {
    return jsonError(error, 'Your review could not be submitted.');
  }
}
