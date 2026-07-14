import { getServerSupabase } from '@/lib/server/supabase';

export const runtime = 'nodejs';

function validToken(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{12}$/i.test(value);
}

function page(title: string, message: string, token = '') {
  const action = token
    ? `<form method="post" action="/api/unsubscribe?token=${token}"><button type="submit">Unsubscribe</button></form>`
    : '<a href="/">Return to the website</a>';
  return `<!doctype html><html lang="en"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${title}</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#111;color:#f5f5f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif}.box{width:min(100% - 32px,520px);padding:32px;border:1px solid #38383a;border-radius:12px;background:#1c1c1e}p{color:#b8b8bd;line-height:1.6}button,a{display:inline-flex;margin-top:12px;border:0;border-radius:999px;background:#e43b32;color:#fff;padding:12px 18px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer}</style><main class="box"><h1>${title}</h1><p>${message}</p>${action}</main></html>`;
}

function html(body: string, status = 200) {
  return new Response(body, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get('token') || '';
  if (!validToken(token)) return html(page('Invalid link', 'This unsubscribe link is not valid.'), 400);
  return html(page('Unsubscribe?', 'Confirm that you no longer want to receive AI Without Mathematics updates.', token));
}

export async function POST(request: Request) {
  const token = new URL(request.url).searchParams.get('token') || '';
  if (!validToken(token)) return html(page('Invalid link', 'This unsubscribe link is not valid.'), 400);
  try {
    const supabase = getServerSupabase();
    const { error } = await supabase
      .from('newsletter_subscribers')
      .update({ consent: false, unsubscribed_at: new Date().toISOString() })
      .eq('unsubscribe_token', token);
    if (error) throw error;
    return html(page('You are unsubscribed', 'Your email has been removed from future campaign sends.'));
  } catch {
    return html(page('Something went wrong', 'Your request could not be completed. Please try again later.'), 500);
  }
}
