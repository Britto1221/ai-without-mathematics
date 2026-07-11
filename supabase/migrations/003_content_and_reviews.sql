create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 60),
  rating smallint not null check (rating between 1 and 5),
  review text not null check (char_length(review) between 20 and 600),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  featured boolean not null default false,
  source text not null default 'website',
  moderated_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 3 and 140),
  slug text unique not null check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  excerpt text not null check (char_length(excerpt) between 20 and 320),
  body text not null check (char_length(body) between 50 and 30000),
  cover_image_url text,
  author_name text not null default 'BRITTO',
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger blog_posts_updated_at
before update on public.blog_posts
for each row execute function public.set_updated_at();

create index testimonials_status_featured_idx on public.testimonials(status, featured, created_at desc);
create index blog_posts_published_idx on public.blog_posts(published, published_at desc);
create index blog_posts_slug_idx on public.blog_posts(slug);

alter table public.testimonials enable row level security;
alter table public.blog_posts enable row level security;

create policy "Public can read approved testimonials"
on public.testimonials for select
using (status = 'approved');

create policy "Admins can read all testimonials"
on public.testimonials for select
to authenticated
using (public.is_approved_admin());

create policy "Admins can update testimonials"
on public.testimonials for update
to authenticated
using (public.is_approved_admin())
with check (public.is_approved_admin());

create policy "Admins can delete testimonials"
on public.testimonials for delete
to authenticated
using (public.is_approved_admin());

create policy "Public can read published blog posts"
on public.blog_posts for select
using (published = true);

create policy "Admins can read all blog posts"
on public.blog_posts for select
to authenticated
using (public.is_approved_admin());

create policy "Admins can create blog posts"
on public.blog_posts for insert
to authenticated
with check (public.is_approved_admin());

create policy "Admins can update blog posts"
on public.blog_posts for update
to authenticated
using (public.is_approved_admin())
with check (public.is_approved_admin());

create policy "Admins can delete blog posts"
on public.blog_posts for delete
to authenticated
using (public.is_approved_admin());
