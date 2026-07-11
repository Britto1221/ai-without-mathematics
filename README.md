# AI Without Mathematics Site

Production-ready Vite/React website for **AI Without Mathematics** by **BRITTO**.

It includes a premium white-first responsive landing page, motion and scroll reveals, visual AI concept maps, moderated reader ratings, admin-published blog posts, Supabase-backed purchase platforms, protected admin tools, guarded subscriber campaigns, RLS SQL, tests, and Vercel deployment configuration.

## Tech Stack

- React, Vite, JavaScript, JSX
- React Router
- Supabase Auth, PostgreSQL, RLS
- Vercel Functions for analytics, subscriptions, guarded campaigns, and unsubscribe confirmation
- Resend batch email delivery
- Vanilla CSS
- Recharts for admin-only analytics charts
- ESLint
- Vitest and React Testing Library

## Local Setup

```bash
npm install
npm run dev
```

Create `.env` from `.env.example`:

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SERVICE_ROLE_KEY=
SITE_URL=http://localhost:5173
RESEND_API_KEY=
NEWSLETTER_FROM_EMAIL=AI Without Mathematics <updates@example.com>
NEWSLETTER_REPLY_TO=
```

Only `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` are exposed to the browser. If your Supabase dashboard still labels the browser key as an `anon` key, use that as the publishable key. The service-role key must never be placed in any variable beginning with `VITE_`.

## Supabase Setup

1. Create a Supabase project.
2. Copy the project URL into `VITE_SUPABASE_URL`.
3. Copy the public browser key into `VITE_SUPABASE_PUBLISHABLE_KEY`.
4. Open the Supabase SQL editor.
5. Run `supabase/migrations/001_initial_schema.sql`.
6. Run `supabase/migrations/002_email_campaigns.sql`.
7. Run `supabase/migrations/003_content_and_reviews.sql`.
8. Run `supabase/seed-example.sql` to create disabled placeholder purchase platforms and default settings.
9. Create the first admin manually in Supabase Authentication.
10. Copy the Auth user UUID.
11. Edit and run `supabase/admin-setup-example.sql`.
12. Sign in at `/admin/login`.

## Admin Permissions

Authentication alone is not enough. A user must exist in `public.admin_users` to access the dashboard and mutate data.

To revoke an admin:

```sql
delete from public.admin_users where user_id = 'REPLACE_WITH_AUTH_USER_UUID';
```

To create another admin, create another Supabase Auth user and insert that UUID into `public.admin_users`.

## RLS Verification

After running the migration:

- Anonymous visitors can select only enabled purchase platforms.
- Anonymous visitors can read only public site settings.
- Browser clients cannot insert analytics events directly.
- Browser clients cannot insert subscribers directly.
- Approved admins can manage platforms, settings, analytics reads, and subscribers.
- The Vercel server functions use the service-role key for analytics and newsletter inserts.

Do not disable RLS to work around permission errors. Fix policies or admin allowlisting.

## Purchase Platforms

Purchase cards come from `purchase_platforms`. The public site renders only rows that are:

- `enabled = true`
- sorted by `sort_order`
- configured with a valid `https://` URL

Seeded records are disabled and contain no fake URLs or prices. Add real URLs in the admin dashboard before enabling them.

## Site Settings

Manage these in the admin dashboard:

- Sample chapter URL
- Table of contents URL
- LinkedIn URL
- GitHub URL
- YouTube URL
- Instagram URL
- Public contact email
- Newsletter enabled
- Sample chapter enabled

Unconfigured social/sample links are hidden publicly.

## Analytics

The frontend calls `trackEvent(eventName, eventData)`, which sends events to `/api/track` using `sendBeacon` or `fetch` with `keepalive`.

Tracked events:

- `page_view`
- `buy_section_click`
- `platform_purchase_click`
- `sample_chapter_click`
- `table_of_contents_click`
- `navigation_click`
- `newsletter_submit`

The API allowlists event names, validates payload size, sanitizes strings, avoids raw IP storage, verifies platform IDs when possible, and inserts with the server-only service-role key.

## Newsletter

The newsletter form requires:

- Valid email
- Explicit consent
- Empty honeypot field

The API normalizes emails, treats duplicates as safe idempotent success, and never exposes subscribers publicly. Admins can search, paginate, delete, export subscribers as CSV, and send guarded campaigns.

### Bulk Email Campaigns

Configure a verified Resend sending domain, `RESEND_API_KEY`, `NEWSLETTER_FROM_EMAIL`, and `SITE_URL`. The Email Campaigns admin section uses this flow:

1. Validate the subject and plain-text message.
2. Verify the Supabase JWT with the Auth server.
3. Confirm the user exists in `admin_users`.
4. Re-count consenting, non-unsubscribed recipients on the server.
5. Enforce a ten-minute cooldown and a 1,000-recipient safety limit.
6. Require the displayed phrase before sending.
7. Create a unique campaign audit record before contacting Resend.
8. Send individual recipient messages in batches of up to 100 with provider idempotency keys.

Each email includes an unsubscribe link that opens a confirmation page. For lists larger than the built-in safety limit or advanced marketing automation, move the workflow to a dedicated broadcast product rather than raising the limit blindly.

## Reader Reviews

Visitors can submit a name, 1-5 rating, and written review through `/api/testimonials`. New reviews are stored as `pending`; they cannot publish themselves. Approved admins can approve, reject, feature, or permanently delete reviews. Only approved rows are publicly readable through RLS.

The endpoint validates field lengths and rating bounds, uses a honeypot and basic rate limiting, checks the configured site origin, and does not store raw IP addresses.

## Blog Publishing

Admins can create, edit, publish, unpublish, and delete plain-text blog posts from the dashboard. Drafts remain private. Published posts appear in the landing-page blog section and at `/blog/:slug`.

Optional cover images must use secure `https://` URLs. Article bodies render as text paragraphs rather than raw HTML.

## Replacing Images

The supplied production cover is stored at `public/ai-without-mathematics-cover.png`. Replace any of these files when updated artwork is available:

- `ai-without-mathematics-cover.png`
- `social-preview-placeholder.webp`
- `favicon.svg`

Keep filenames the same unless you also update references in `index.html` and React components.

## SEO Metadata

Before launch, update `index.html`:

- Title
- Meta description
- Canonical URL
- Open Graph URL/image
- Twitter/X image
- Schema.org Book JSON-LD

Do not add fake ISBNs, publication dates, prices, currencies, ratings, reviews, or awards.

## Vercel Deployment

Expected settings:

```text
Build command: npm run build
Output directory: dist
Install command: npm install
```

Steps:

1. Push this folder to GitHub.
2. Import the repository into Vercel.
3. Confirm Vite framework detection.
4. Add `VITE_SUPABASE_URL`.
5. Add `VITE_SUPABASE_PUBLISHABLE_KEY`.
6. Add server-only `SUPABASE_SERVICE_ROLE_KEY`.
7. Add `SITE_URL` with the production origin.
8. Add `RESEND_API_KEY` and a verified-domain `NEWSLETTER_FROM_EMAIL`.
9. Optionally add `NEWSLETTER_REPLY_TO`.
10. Deploy.
11. Add the production URL to Supabase Auth site URL configuration.
12. Add allowed redirect URLs for the production domain and local dev domain.
13. Test `/`, `/admin/login`, `/admin`, `/api/track`, `/api/subscribe`, and a small campaign to test recipients.
14. Connect a custom domain if desired.

`vercel.json` keeps React Router refreshes working while preserving all `/api` routes as server functions.

## Security Notes

- Never expose `SUPABASE_SERVICE_ROLE_KEY` in React.
- Never prefix the service-role key with `VITE_`.
- Do not hard-code admin passwords.
- Do not create public registration.
- Do not store passwords in application tables.
- Do not rely on hidden buttons for authorization.
- Never call Resend directly from the browser or expose `RESEND_API_KEY`.
- Keep the campaign preflight, confirmation, cooldown, and idempotency checks server-side.
- Keep `.env` out of Git.
- External links use `noopener noreferrer`.
- Server functions return safe errors and do not log secrets.

## Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
npm run test
npm run test:watch
```

## Troubleshooting

- **Admin can sign in but cannot access dashboard:** verify the user UUID exists in `public.admin_users`.
- **Public purchase cards are empty:** enable platforms and add valid `https://` URLs.
- **Analytics are not stored:** verify `SUPABASE_SERVICE_ROLE_KEY` and `SITE_URL` in Vercel.
- **Newsletter fails:** verify the migration ran and the server function has service-role access.
- **Campaign preflight fails:** run `002_email_campaigns.sql` and verify the Resend/server environment variables.
- **Reviews or blog posts do not load:** run `003_content_and_reviews.sql` and verify the admin is allowlisted.
- **Campaign returns 403:** verify the signed-in Auth UUID exists in `admin_users` and `SITE_URL` exactly matches the production origin.
- **RLS errors in admin:** verify the authenticated user is approved and policies were created.
- **Route refresh fails on Vercel:** confirm `vercel.json` is deployed at the repository root.
# ai-without-mathematics
# ai-without-mathematics
# ai-without-mathematics
