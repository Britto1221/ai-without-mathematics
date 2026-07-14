import { campaignConfirmation, chunk, isCampaignId, sendProviderBatch, validateCampaignInput, MAX_RECIPIENTS } from '@/lib/server/mail';
import { HttpError, jsonError, readJson, requireApprovedAdmin, siteOrigin } from '@/lib/server/supabase';
import type { SupabaseClient } from '@supabase/supabase-js';

export const runtime = 'nodejs';

const PROVIDER_BATCH_SIZE = 100;
const CAMPAIGN_COOLDOWN_MS = 10 * 60 * 1000;

async function getRecipients(supabase: SupabaseClient, requestedEmails: string[] | null) {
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
    if (selected.length !== requestedEmails.length) {
      throw new HttpError(400, 'Some selected addresses are not active, consented subscribers. Remove them and try again.');
    }
    return selected;
  }

  const { count, error: countError } = await supabase
    .from('newsletter_subscribers')
    .select('id', { count: 'exact', head: true })
    .eq('consent', true)
    .is('unsubscribed_at', null);
  if (countError) throw new HttpError(503, 'Subscriber eligibility could not be checked.');
  if (!count) throw new HttpError(400, 'There are no eligible subscribers.');
  if (count > MAX_RECIPIENTS) throw new HttpError(409, `This guarded sender supports up to ${MAX_RECIPIENTS} recipients.`);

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

async function enforceCooldown(supabase: SupabaseClient, userId: string) {
  const { data, error } = await supabase
    .from('email_campaigns')
    .select('created_at,status')
    .eq('admin_user_id', userId)
    .in('status', ['sending', 'sent'])
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) throw new HttpError(503, 'Campaign safety history could not be checked.');
  if (!data) return;
  const elapsed = Date.now() - new Date(data.created_at).getTime();
  if (elapsed < CAMPAIGN_COOLDOWN_MS) {
    const minutes = Math.max(1, Math.ceil((CAMPAIGN_COOLDOWN_MS - elapsed) / 60000));
    throw new HttpError(429, `Wait ${minutes} minute${minutes === 1 ? '' : 's'} before sending another campaign.`);
  }
}

export async function POST(request: Request) {
  let campaignRowId: string | null = null;
  let guardedClient: SupabaseClient | null = null;
  try {
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.NEWSLETTER_FROM_EMAIL;
    const replyTo = process.env.NEWSLETTER_REPLY_TO;
    const configuredSiteUrl = siteOrigin();
    if (!apiKey || !from || !configuredSiteUrl) throw new HttpError(503, 'Email delivery is not configured.');

    const { supabase, user } = await requireApprovedAdmin(request);
    guardedClient = supabase;
    const body = await readJson(request, 64000);
    const input = validateCampaignInput(body);
    if (input.error) throw new HttpError(400, input.error);
    const subject = input.subject || '';
    const text = input.text || '';
    const recipientEmails = input.recipientEmails ?? null;

    await enforceCooldown(supabase, user.id);
    const recipients = await getRecipients(supabase, recipientEmails);
    const confirmation = campaignConfirmation(recipients.length);

    if (input.mode === 'preflight') {
      return Response.json({ ok: true, recipient_count: recipients.length, confirmation_phrase: confirmation });
    }

    if (!isCampaignId(body.campaign_id)) throw new HttpError(400, 'A valid campaign ID is required.');
    if (body.confirmation !== confirmation) throw new HttpError(400, 'The campaign confirmation phrase does not match the current subscriber count.');

    const { data: campaign, error: campaignError } = await supabase.from('email_campaigns').insert({
      idempotency_key: body.campaign_id,
      admin_user_id: user.id,
      subject,
      body_text: text,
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
        siteUrl: configuredSiteUrl,
        subject,
        text,
        campaignId: body.campaign_id
      }, index);
      providerIds.push(...ids);
    }

    await supabase.from('email_campaigns').update({
      status: 'sent',
      sent_at: new Date().toISOString(),
      provider_message_ids: providerIds
    }).eq('id', campaignRowId);
    return Response.json({ ok: true, sent_count: recipients.length });
  } catch (error) {
    if (campaignRowId && guardedClient) {
      await guardedClient.from('email_campaigns').update({
        status: 'failed',
        error_message: String(error instanceof Error ? error.message : 'Campaign failed.').slice(0, 300)
      }).eq('id', campaignRowId);
    }
    return jsonError(error, 'The campaign could not be sent.');
  }
}
