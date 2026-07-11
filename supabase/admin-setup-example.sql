-- 1. Create a user manually in Supabase Authentication.
-- 2. Copy the created user's UUID.
-- 3. Replace the placeholders below.
-- 4. Run this SQL in the Supabase SQL editor.
-- 5. Sign in at /admin/login and verify dashboard access.

insert into public.admin_users (user_id, email)
values ('REPLACE_WITH_AUTH_USER_UUID', 'REPLACE_WITH_ADMIN_EMAIL')
on conflict (user_id) do update set email = excluded.email;

-- To revoke admin access:
-- delete from public.admin_users where user_id = 'REPLACE_WITH_AUTH_USER_UUID';
