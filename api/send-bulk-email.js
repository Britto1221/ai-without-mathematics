import { HttpError, requireApprovedAdmin } from './_lib/admin-mail-guard.js';
import { buildEmailHtml, campaignConfirmation, chunk, isCampaignId, MAX_RECIPIENTS, validateCampaignInput } from './_lib/mail-utils.js';

const MAX_REQUEST_BODY = 64000;
const PROVIDER_BATCH_SIZE = 100;
const CAMPAIGN_COOLDOWN_MS = 10 * 60 * 1000;

async function readJson(req) {
  let size = 0;
  const chunks = [];
  for await (const part of req) {
    size += part.length;
    if (size > MAX_REQUEST_BODY) throw new HttpError(413, 'Campaign request is too large.');
    chunks.push(part);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
  } catch {
    throw new HttpError(400, 'Campaign request must be valid JSON.');
  }
}

async function getRecipients(supabase, requestedEmails) {
  if (requestedEmails) {
    const { data, error } = await supabase
      .from('newsletter_subscribers')
      .select('email,unsubscribe_token')
      .eq('consent', true)
      .is('unsubscribed_at', null)
      .in('email', requestedEmails)
      .limit(MAX_RECIPIENTS);
    if (error) throw new HttpError(503, 'Selected subscribers could not be checked.');
    const selected = data || [];
    if (!selected.length) throw new HttpError(400, 'None of the selected addresses are active, consented subscribers.');
    if (selected.length !== requestedEmails.length) throw new HttpError(400, 'Some selected addresses are not active, consented subscribers. Remove them and try again.');
    return selected;
  }

  const query = supabase.from('newsletter_subscribers').select('id', { count: 'exact', head: true }).eq('consent', true).is('unsubscribed_at', null);
  const { count, error: countError } = await query;
  if (countError) throw new HttpError(503, 'Subscriber eligibility could not be checked. Run the latest database migration.');
  if (!count) throw new HttpError(400, 'There are no eligible subscribers.');
  if (count > MAX_RECIPIENTS) throw new HttpError(409, `This guarded sender supports up to ${MAX_RECIPIENTS} recipients. Use a dedicated broadcast workflow for a larger list.`);

  const { data, error } = await supabase
    .from('newsletter_subscribers')
    .select('email,unsubscribe_token')
    .eq('consent', true)
    .is('unsubscribed_at', null)
    .order('created_at', { ascending: true })
    .range(0, MAX_RECIPIENTS - 1);
  if (error || !data?.length) throw new HttpError(503, 'Eligible subscribers could not be loaded.');
  return data;
}

async function enforceCooldown(supabase, userId) {
  const { data, error } = await supabase
    .from('email_campaigns')
    .select('created_at,status')
    .eq('admin_user_id', userId)
    .in('status', ['sending', 'sent'])
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) throw new HttpError(503, 'Campaign safety history could not be checked. Run the latest database migration.');
  if (!data) return;
  const elapsed = Date.now() - new Date(data.created_at).getTime();
  if (elapsed < CAMPAIGN_COOLDOWN_MS) {
    const minutes = Math.max(1, Math.ceil((CAMPAIGN_COOLDOWN_MS - elapsed) / 60000));
    throw new HttpError(429, `Wait ${minutes} minute${minutes === 1 ? '' : 's'} before sending another campaign.`);
  }
}

async function sendProviderBatch(batch, options, index) {
  const payload = batch.map((recipient) => {
    const unsubscribeUrl = `${options.siteUrl}/api/unsubscribe?token=${encodeURIComponent(recipient.unsubscribe_token)}`;
    return {
      from: options.from,
      to: [recipient.email],
      subject: options.subject,
      text: `${options.text}\n\nUnsubscribe: ${unsubscribeUrl}`,
      html: buildEmailHtml(options.text, unsubscribeUrl),
      ...(options.replyTo ? { reply_to: options.replyTo } : {})
    };
  });

  const response = await fetch('https://api.resend.com/emails/batch', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${options.apiKey}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': `${options.campaignId}-${index}`,
      'User-Agent': 'ai-without-mathematics/1.0'
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) throw new HttpError(502, 'The email provider rejected the campaign. No automatic retry was attempted.');
  const result = await response.json();
  return Array.isArray(result.data) ? result.data.map((item) => item.id).filter(Boolean) : [];
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed.' });

  let campaignRowId = null;
  let guardedClient = null;
  try {
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.NEWSLETTER_FROM_EMAIL;
    const replyTo = process.env.NEWSLETTER_REPLY_TO;
    const siteUrl = process.env.SITE_URL;
    if (!apiKey || !from || !siteUrl) throw new HttpError(503, 'Email delivery is not configured.');

    const { supabase, user } = await requireApprovedAdmin(req);
    guardedClient = supabase;
    const body = await readJson(req);
    const input = validateCampaignInput(body);
    if (input.error) throw new HttpError(400, input.error);

    await enforceCooldown(supabase, user.id);
    const recipients = await getRecipients(supabase, input.recipientEmails);
    const confirmation = campaignConfirmation(recipients.length);

    if (input.mode === 'preflight') {
      return res.status(200).json({ ok: true, recipient_count: recipients.length, confirmation_phrase: confirmation });
    }

    if (!isCampaignId(body.campaign_id)) throw new HttpError(400, 'A valid campaign ID is required.');
    if (body.confirmation !== confirmation) throw new HttpError(400, 'The campaign confirmation phrase does not match the current subscriber count.');

    const { data: campaign, error: campaignError } = await supabase.from('email_campaigns').insert({
      idempotency_key: body.campaign_id,
      admin_user_id: user.id,
      subject: input.subject,
      body_text: input.text,
      recipient_count: recipients.length,
      status: 'sending'
    }).select('id').single();
    if (campaignError?.code === '23505') throw new HttpError(409, 'This campaign has already been submitted.');
    if (campaignError || !campaign) throw new HttpError(503, 'The campaign audit record could not be created.');
    campaignRowId = campaign.id;

    const providerIds = [];
    const batches = chunk(recipients, PROVIDER_BATCH_SIZE);
    for (let index = 0; index < batches.length; index += 1) {
      const ids = await sendProviderBatch(batches[index], {
        apiKey,
        from,
        replyTo,
        siteUrl,
        subject: input.subject,
        text: input.text,
        campaignId: body.campaign_id
      }, index);
      providerIds.push(...ids);
    }

    await supabase.from('email_campaigns').update({ status: 'sent', sent_at: new Date().toISOString(), provider_message_ids: providerIds }).eq('id', campaignRowId);
    return res.status(200).json({ ok: true, sent_count: recipients.length });
  } catch (error) {
    if (campaignRowId && guardedClient) {
      await guardedClient.from('email_campaigns').update({ status: 'failed', error_message: String(error.message || 'Campaign failed.').slice(0, 300) }).eq('id', campaignRowId);
    }
    const status = error instanceof HttpError ? error.status : 500;
    const message = error instanceof HttpError ? error.message : 'The campaign could not be sent.';
    return res.status(status).json({ ok: false, error: message });
  }
}
