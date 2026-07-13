insert into public.site_settings (key, value, is_public)
values
  ('medium_url', '""'::jsonb, true),
  ('reddit_url', '""'::jsonb, true)
on conflict (key) do nothing;
