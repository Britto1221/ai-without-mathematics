create extension if not exists pgcrypto;

create table public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text,
  created_at timestamptz default now()
);

create table public.purchase_platforms (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  description text,
  url text not null default '',
  button_text text not null,
  badge text,
  icon_text text,
  price_text text,
  format text,
  enabled boolean default true,
  featured boolean default false,
  sort_order integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  event_type text not null,
  platform_id uuid null references public.purchase_platforms(id) on delete set null,
  platform_name text null,
  path text,
  referrer_host text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  session_id text,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table public.site_settings (
  key text primary key,
  value jsonb,
  is_public boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  consent boolean not null,
  source text,
  created_at timestamptz default now()
);

create or replace function public.is_approved_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (select 1 from public.admin_users where user_id = auth.uid());
$$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger purchase_platforms_updated_at before update on public.purchase_platforms for each row execute function public.set_updated_at();
create trigger site_settings_updated_at before update on public.site_settings for each row execute function public.set_updated_at();

create index purchase_platforms_enabled_sort_idx on public.purchase_platforms(enabled, sort_order);
create index purchase_platforms_slug_idx on public.purchase_platforms(slug);
create index analytics_events_type_created_idx on public.analytics_events(event_type, created_at);
create index analytics_events_platform_idx on public.analytics_events(platform_id);
create index analytics_events_referrer_idx on public.analytics_events(referrer_host);
create index analytics_events_utm_source_idx on public.analytics_events(utm_source);
create index newsletter_subscribers_email_idx on public.newsletter_subscribers(email);
create index newsletter_subscribers_created_idx on public.newsletter_subscribers(created_at);

alter table public.admin_users enable row level security;
alter table public.purchase_platforms enable row level security;
alter table public.analytics_events enable row level security;
alter table public.site_settings enable row level security;
alter table public.newsletter_subscribers enable row level security;

create policy "Public can read active purchase platforms"
on public.purchase_platforms for select
using (enabled = true);

create policy "Admins can read all purchase platforms"
on public.purchase_platforms for select
to authenticated
using (public.is_approved_admin());

create policy "Admins can insert purchase platforms"
on public.purchase_platforms for insert
to authenticated
with check (public.is_approved_admin());

create policy "Admins can update purchase platforms"
on public.purchase_platforms for update
to authenticated
using (public.is_approved_admin())
with check (public.is_approved_admin());

create policy "Admins can delete purchase platforms"
on public.purchase_platforms for delete
to authenticated
using (public.is_approved_admin());

create policy "Approved users can verify own admin row"
on public.admin_users for select
to authenticated
using (user_id = auth.uid());

create policy "Admins can read analytics"
on public.analytics_events for select
to authenticated
using (public.is_approved_admin());

create policy "Public can read public site settings"
on public.site_settings for select
using (is_public = true);

create policy "Admins can read all site settings"
on public.site_settings for select
to authenticated
using (public.is_approved_admin());

create policy "Admins can insert site settings"
on public.site_settings for insert
to authenticated
with check (public.is_approved_admin());

create policy "Admins can update site settings"
on public.site_settings for update
to authenticated
using (public.is_approved_admin())
with check (public.is_approved_admin());

create policy "Admins can read subscribers"
on public.newsletter_subscribers for select
to authenticated
using (public.is_approved_admin());

create policy "Admins can delete subscribers"
on public.newsletter_subscribers for delete
to authenticated
using (public.is_approved_admin());
