import { assertOrigin, getServerSupabase, jsonError, readJson } from '@/lib/server/supabase';

export const runtime = 'nodejs';

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    assertOrigin(request);
    const body = await readJson(request, 4096);
    if (body.company) return Response.json({ ok: true });
    const email = String(body.email || '').trim().toLowerCase();
    if (!isValidEmail(email)) return Response.json({ ok: false, error: 'Enter a valid email address.' }, { status: 400 });
    if (body.consent !== true) return Response.json({ ok: false, error: 'Consent is required.' }, { status: 400 });

    const supabase = getServerSupabase();
    const { error } = await supabase.from('newsletter_subscribers').upsert({
      email,
      consent: true,
      unsubscribed_at: null,
      source: String(body.source || 'website').slice(0, 80)
    }, { onConflict: 'email', ignoreDuplicates: false });
    if (error) throw error;
    return Response.json({ ok: true });
  } catch (error) {
    return jsonError(error, 'Subscription could not be saved.');
  }
}
