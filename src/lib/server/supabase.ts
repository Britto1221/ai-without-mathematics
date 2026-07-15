import { createClient } from '@supabase/supabase-js';

export class HttpError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export function getServerSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new HttpError(503, 'This feature is temporarily unavailable. Please try again later.');
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false }
  });
}

export function siteOrigin() {
  return (process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || '').replace(/\/+$/, '');
}

export function assertOrigin(request: Request) {
  const configured = siteOrigin();
  const origin = request.headers.get('origin');
  if (configured && origin && origin !== configured) {
    throw new HttpError(403, 'Request origin is not allowed.');
  }
}

export async function readJson(request: Request, maxBytes: number) {
  const length = Number(request.headers.get('content-length') || 0);
  if (length > maxBytes) throw new HttpError(413, 'Request payload is too large.');
  try {
    return await request.json();
  } catch {
    throw new HttpError(400, 'Request must be valid JSON.');
  }
}

export function jsonError(error: unknown, fallback = 'Request failed.') {
  const status = error instanceof HttpError ? error.status : 500;
  const message = error instanceof HttpError ? error.message : fallback;
  return Response.json({ ok: false, error: message }, { status });
}

export async function requireApprovedAdmin(request: Request) {
  assertOrigin(request);
  const value = request.headers.get('authorization') || '';
  const token = value.startsWith('Bearer ') ? value.slice(7).trim() : '';
  if (!token) throw new HttpError(401, 'An authenticated admin session is required.');

  const supabase = getServerSupabase();
  const { data: userData, error: userError } = await supabase.auth.getUser(token);
  if (userError || !userData.user) throw new HttpError(401, 'The admin session is no longer valid.');

  const { data: admin, error: adminError } = await supabase
    .from('admin_users')
    .select('user_id')
    .eq('user_id', userData.user.id)
    .maybeSingle();

  if (adminError || !admin) throw new HttpError(403, 'This account is not approved to send campaigns.');
  return { supabase, user: userData.user };
}
