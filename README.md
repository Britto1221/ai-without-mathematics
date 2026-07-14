# AI Without Mathematics Site

SEO-focused Next.js website for **AI Without Mathematics** by **Britto K**.

The public marketing and educational pages use the Next.js App Router and static generation so crawlers receive real HTML for copy, headings, links, metadata and structured data. The existing Supabase-backed admin console, purchase-platform management, analytics, newsletter and guarded subscriber campaign workflows are preserved behind noindex admin routes and API route handlers.

## Tech Stack

- Next.js App Router, React and TypeScript
- Static generation for public pages and educational guides
- Structured local article content in `src/content/articles.ts`
- Supabase Auth, PostgreSQL, RLS
- Vercel-compatible route handlers for analytics, subscriptions, guarded campaigns, and unsubscribe confirmation
- Resend batch email delivery
- Vanilla CSS
- Recharts for admin-only analytics charts
- ESLint
- TypeScript, Vitest and React Testing Library

## Local Setup

```bash
npm install
npm run dev
```

Create `.env` from `.env.example`:

```env
NEXT_PUBLIC_SITE_URL=https://ai-without-mathematics.vercel.app
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SERVICE_ROLE_KEY=
SITE_URL=https://ai-without-mathematics.vercel.app
GOOGLE_SITE_VERIFICATION=
RESEND_API_KEY=
NEWSLETTER_FROM_EMAIL=AI Without Mathematics <updates@example.com>
NEWSLETTER_REPLY_TO=
```

Only variables beginning with `NEXT_PUBLIC_` are exposed to the browser. If your Supabase dashboard still labels the browser key as an `anon` key, use that as the publishable key. The service-role key and Resend key must never be placed in any variable beginning with `NEXT_PUBLIC_`.

## Public Routes

- `/`
- `/book`
- `/sample`
- `/community-edition`
- `/about-author`
- `/learn`
- `/learn/what-is-artificial-intelligence`
- `/learn/how-large-language-models-generate-text`
- `/learn/what-are-embeddings`
- `/learn/vector-databases-explained`
- `/learn/rag-explained`
- `/learn/rag-vs-fine-tuning`
- `/learn/graphrag-vs-rag`
- `/learn/ai-agents-explained`
- `/learn/ai-evaluation-and-guardrails`
- `/learn/can-you-learn-ai-without-mathematics`
- `/faq`
- `/privacy`
- `/terms`
- `/rss.xml`
- `/robots.txt`
- `/sitemap.xml`

Admin routes (`/admin`, `/admin/login`) and API routes (`/api/*`) are noindex and excluded from the sitemap.

## Supabase Setup

1. Create a Supabase project.
2. Copy the project URL into `NEXT_PUBLIC_SUPABASE_URL`.
3. Copy the public browser key into `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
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
- Community edition URL
- Table of contents URL
- LinkedIn URL
- GitHub URL
- YouTube URL
- Instagram URL
- Public contact email
- Newsletter enabled
- Sample chapter enabled
- Community edition enabled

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
- `article_view`
- `community_edition_download`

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

## Educational Content

Public learning guides are stored in `src/content/articles.ts` and generated at `/learn/:slug`.

Each article includes title, description, slug, dates, author, category, keywords, image alt text, sections, diagrams, takeaways, FAQs, related resources and a call to action. Reading time is calculated from the article text.

Legacy `/blog/:slug` URLs permanently redirect to `/learn/:slug`.

## Replacing Images

The supplied production cover is stored at `public/ai-without-mathematics-cover.png`. Replace any of these files when updated artwork is available:

- `ai-without-mathematics-cover.png`
- `social-preview-placeholder.webp`
- `favicon.svg`

Keep filenames the same unless you also update references in the App Router metadata, content files and React components.

## SEO Metadata

Shared SEO utilities live in:

- `src/config/site.ts`
- `src/lib/metadata.ts`
- `src/lib/schema.tsx`
- `app/sitemap.ts`
- `app/robots.ts`
- `app/rss.xml/route.ts`
- `app/og/[slug]/route.tsx`

The site generates unique metadata, self-referencing canonicals, Open Graph/Twitter metadata, JSON-LD, RSS, robots and sitemap entries from shared configuration and content. Do not add fake ISBNs, publication dates, prices, currencies, ratings, reviews, reader counts or awards.

## Vercel Deployment

Expected settings:

```text
Framework preset: Next.js
Install command: npm install
Build command: npm run build
Output directory: .next
```

Steps:

1. Push this folder to GitHub.
2. Import the repository into Vercel.
3. Confirm Next.js framework detection.
4. Add `NEXT_PUBLIC_SUPABASE_URL`.
5. Add `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
6. Add server-only `SUPABASE_SERVICE_ROLE_KEY`.
7. Add `NEXT_PUBLIC_SITE_URL` and `SITE_URL` with the production origin.
8. Add `GOOGLE_SITE_VERIFICATION` after Search Console provides it.
9. Add `RESEND_API_KEY` and a verified-domain `NEWSLETTER_FROM_EMAIL`.
10. Optionally add `NEWSLETTER_REPLY_TO`.
11. Deploy.
12. Add the production URL to Supabase Auth site URL configuration.
13. Add allowed redirect URLs for the production domain and local dev domain.
14. Test `/`, `/learn`, `/book`, `/admin/login`, `/admin`, `/api/track`, `/api/subscribe`, `/robots.txt`, `/sitemap.xml`, and `/rss.xml`.
15. Connect a custom domain if desired.

## Google Search Console

1. Deploy to Vercel.
2. Set `NEXT_PUBLIC_SITE_URL` to the production origin.
3. Add the Search Console token to `GOOGLE_SITE_VERIFICATION`.
4. Redeploy.
5. Verify the property in Google Search Console.
6. Submit `/sitemap.xml`.
7. Use URL Inspection for the homepage.
8. Request indexing after the production deployment is stable.

To change the canonical domain later, update `NEXT_PUBLIC_SITE_URL`, `SITE_URL`, Supabase Auth URLs and Vercel domain settings, then redeploy and resubmit the sitemap.

## Security Notes

- Never expose `SUPABASE_SERVICE_ROLE_KEY` in React.
- Never prefix the service-role key with `NEXT_PUBLIC_`.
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
npm run lint
npm run typecheck
npm run build
npm run seo:audit
npm run preview
npm run test
npm run test:watch
```

Run `npm run seo:audit` after `npm run build`. The audit checks generated HTML for missing titles, descriptions, canonicals, H1 issues, missing image alt text, accidental public noindex, duplicate metadata, invalid JSON-LD and broken internal links. It is a technical quality-control tool, not a ranking guarantee.

## Troubleshooting

- **Admin can sign in but cannot access dashboard:** verify the user UUID exists in `public.admin_users`.
- **Public purchase cards are empty:** enable platforms and add valid `https://` URLs.
- **Analytics are not stored:** verify `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_SITE_URL`, and `SITE_URL` in Vercel.
- **Newsletter fails:** verify the migration ran and the server function has service-role access.
- **Campaign preflight fails:** run `002_email_campaigns.sql` and verify the Resend/server environment variables.
- **Reviews or blog posts do not load:** run `003_content_and_reviews.sql` and verify the admin is allowlisted.
- **Campaign returns 403:** verify the signed-in Auth UUID exists in `admin_users` and `SITE_URL` exactly matches the production origin.
- **RLS errors in admin:** verify the authenticated user is approved and policies were created.
- **Canonical URLs are wrong:** update `NEXT_PUBLIC_SITE_URL`, redeploy, and resubmit the sitemap.
# ai-without-mathematics
# ai-without-mathematics
# ai-without-mathematics
