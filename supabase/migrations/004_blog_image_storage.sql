insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('blog-images', 'blog-images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

create policy "Public can view blog images" on storage.objects for select using (bucket_id = 'blog-images');
create policy "Admins can upload blog images" on storage.objects for insert to authenticated with check (bucket_id = 'blog-images' and public.is_approved_admin());
create policy "Admins can update blog images" on storage.objects for update to authenticated using (bucket_id = 'blog-images' and public.is_approved_admin()) with check (bucket_id = 'blog-images' and public.is_approved_admin());
create policy "Admins can delete blog images" on storage.objects for delete to authenticated using (bucket_id = 'blog-images' and public.is_approved_admin());
