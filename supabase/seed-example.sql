insert into public.purchase_platforms
  (name, slug, description, url, button_text, badge, icon_text, price_text, format, enabled, featured, sort_order)
values
  ('Amazon Paperback', 'amazon-paperback', 'Paperback purchase link placeholder.', '', 'Buy Paperback', 'Paperback', 'A', '', 'Paperback', false, true, 10),
  ('Amazon Kindle', 'amazon-kindle', 'Kindle purchase link placeholder.', '', 'Buy Kindle Edition', 'Kindle', 'K', '', 'Kindle', false, false, 20),
  ('Leanpub', 'leanpub', 'Digital edition purchase link placeholder.', '', 'Buy on Leanpub', 'PDF + EPUB', 'L', '', 'PDF, EPUB', false, false, 30),
  ('Gumroad', 'gumroad', 'Digital bundle purchase link placeholder.', '', 'Buy on Gumroad', 'Digital Bundle', 'G', '', 'Digital Bundle', false, false, 40),
  ('Direct Purchase', 'direct-purchase', 'Direct purchase link placeholder.', '', 'Buy Direct', 'Digital', 'D', '', 'Digital Bundle', false, false, 50)
on conflict (slug) do nothing;

insert into public.site_settings (key, value, is_public)
values
  ('sample_chapter_url', '""', true),
  ('table_of_contents_url', '""', true),
  ('linkedin_url', '""', true),
  ('github_url', '""', true),
  ('youtube_url', '""', true),
  ('instagram_url', '""', true),
  ('medium_url', '""', true),
  ('reddit_url', '""', true),
  ('public_contact_email', '""', true),
  ('newsletter_enabled', 'true', true),
  ('sample_chapter_enabled', 'false', true)
on conflict (key) do update set value = excluded.value, is_public = excluded.is_public;
