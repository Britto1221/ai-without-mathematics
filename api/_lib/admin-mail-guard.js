import { createClient } from '@supabase/supabase-js';

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function getBearerToken(req) {
  const value = String(req.headers.authorization || '');
  return value.startsWith('Bearer ') ? value.slice(7).trim() : '';
}

export function getServerClient() {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new HttpError(503, 'Server data access is not configured.');
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false }
  });
}

export async function requireApprovedAdmin(req) {
  const configuredOrigin = process.env.SITE_URL;
  const requestOrigin = req.headers.origin;
  if (configuredOrigin && requestOrigin && requestOrigin !== configuredOrigin) {
    throw new HttpError(403, 'Request origin is not allowed.');
  }

  const token = getBearerToken(req);
  if (!token) throw new HttpError(401, 'An authenticated admin session is required.');

  const supabase = getServerClient();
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
