alter table public.newsletter_subscribers
  add column if not exists unsubscribe_token uuid not null default gen_random_uuid(),
  add column if not exists unsubscribed_at timestamptz;

create unique index if not exists newsletter_subscribers_unsubscribe_token_idx
  on public.newsletter_subscribers(unsubscribe_token);

create table if not exists public.email_campaigns (
  id uuid primary key default gen_random_uuid(),
  idempotency_key uuid unique not null,
  admin_user_id uuid not null references auth.users(id) on delete restrict,
  subject text not null,
  body_text text not null,
  recipient_count integer not null check (recipient_count > 0),
  status text not null check (status in ('sending', 'sent', 'failed')),
  provider_message_ids jsonb not null default '[]'::jsonb,
  error_message text,
  sent_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists email_campaigns_admin_created_idx
  on public.email_campaigns(admin_user_id, created_at desc);

alter table public.email_campaigns enable row level security;

create policy "Admins can read campaign history"
on public.email_campaigns for select
to authenticated
using (public.is_approved_admin());
