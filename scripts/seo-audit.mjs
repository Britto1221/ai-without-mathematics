import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const buildDir = path.join(root, '.next', 'server', 'app');
const articleSource = path.join(root, 'src', 'content', 'articles.ts');
const publicRoutes = new Set([
  '/',
  '/book',
  '/sample',
  '/community-edition',
  '/about-author',
  '/learn',
  '/faq',
  '/privacy',
  '/terms'
]);

function fail(message, details = '') {
  issues.push(details ? `${message}: ${details}` : message);
}

function walk(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else files.push(full);
  }
  return files;
}

function stripTags(value) {
  return value.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
}

function routeFromHtmlFile(file) {
  let relative = path.relative(buildDir, file).replaceAll(path.sep, '/');
  relative = relative.replace(/\/page\.html$/, '').replace(/\.html$/, '');
  relative = relative.replace(/\([^)]*\)\//g, '');
  if (relative === 'page' || relative === 'index' || relative === '') return '/';
  if (relative.endsWith('/page')) relative = relative.slice(0, -5);
  return `/${relative}`.replace(/\/+/g, '/');
}

function getArticleSlugs() {
  if (!fs.existsSync(articleSource)) return [];
  const text = fs.readFileSync(articleSource, 'utf8');
  return [...text.matchAll(/slug:\s*'([^']+)'/g)].map((match) => match[1]);
}

const issues = [];
const warnings = [];
const articleSlugs = getArticleSlugs();
for (const slug of articleSlugs) publicRoutes.add(`/learn/${slug}`);

if (!fs.existsSync(buildDir)) {
  console.error('Run npm run build before npm run seo:audit.');
  process.exit(1);
}

const htmlFiles = walk(buildDir).filter((file) => file.endsWith('.html'));
if (!htmlFiles.length) fail('No built HTML files found under .next/server/app');

const titleMap = new Map();
const descriptionMap = new Map();
const allInternalLinks = new Map();
const forbiddenPublicPatterns = [
  { label: 'placeholder copy', pattern: /placeholder/i },
  { label: 'visible TODO copy', pattern: /\bTODO\b/i },
  { label: 'launch verification copy', pattern: /verify (and|before|with)|should be updated/i },
  { label: 'configuration warning copy', pattern: /not configured|Supabase is not configured|publisher console/i },
  { label: 'empty launch copy', pattern: /coming soon|lorem ipsum|sample content/i },
  { label: 'production review copy', pattern: /review before production/i }
];

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const route = routeFromHtmlFile(file);
  if (route.startsWith('/_') || route.includes('/404')) continue;
  const isAdmin = route.startsWith('/admin');

  const title = stripTags(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '');
  const description = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i)?.[1] || '';
  const canonical = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i)?.[1] || '';
  const h1Count = (html.match(/<h1(?:\s|>)/gi) || []).length;
  const noindex = /<meta\s+name=["']robots["'][^>]+content=["'][^"']*noindex/i.test(html);
  const jsonLdBlocks = [...html.matchAll(/<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];

  if (!title) fail('Missing title', route);
  if (isAdmin) {
    if (!noindex) fail('Admin page is missing noindex', route);
  } else {
    if (!description) fail('Missing meta description', route);
    if (!canonical) fail('Missing canonical URL', route);
    if (h1Count !== 1) fail('Unexpected H1 count', `${route} has ${h1Count}`);
    if (noindex) fail('Public page has noindex', route);
    if (!jsonLdBlocks.length) fail('Missing structured data', route);
    const visibleText = stripTags(html);
    for (const check of forbiddenPublicPatterns) {
      if (check.pattern.test(visibleText)) fail('Public page contains forbidden copy', `${route}: ${check.label}`);
    }
  }

  for (const [, json] of jsonLdBlocks) {
    try {
      JSON.parse(json.replace(/&quot;/g, '"'));
    } catch {
      fail('Invalid structured data JSON', route);
    }
  }

  for (const [, attrs] of html.matchAll(/<img\b([^>]*)>/gi)) {
    if (!/\salt=(["'])(.*?)\1/i.test(attrs)) fail('Image missing alt text', route);
    if (!/\s(width|style)=/i.test(attrs) && !/\sheight=/i.test(attrs)) {
      warnings.push(`Image may be missing explicit dimensions: ${route}`);
    }
  }

  if (title && !isAdmin) {
    const routes = titleMap.get(title) || [];
    routes.push(route);
    titleMap.set(title, routes);
  }
  if (description && !isAdmin) {
    const routes = descriptionMap.get(description) || [];
    routes.push(route);
    descriptionMap.set(description, routes);
  }

  const links = [...html.matchAll(/<a\b[^>]*\shref=["']([^"']+)["']/gi)]
    .map((match) => match[1])
    .filter((href) => href.startsWith('/') && !href.startsWith('//'))
    .map((href) => href.split('#')[0].replace(/\/+$/, '') || '/')
    .filter((href) => !href.startsWith('/api') && !href.startsWith('/_next') && !href.startsWith('/og') && !href.includes('.'));
  if (!isAdmin) allInternalLinks.set(route, links);
}

for (const [title, routes] of titleMap) {
  if (routes.length > 1) fail('Duplicate title tag', `${title} on ${routes.join(', ')}`);
}

for (const [description, routes] of descriptionMap) {
  if (routes.length > 1) fail('Duplicate meta description', `${description} on ${routes.join(', ')}`);
}

for (const [route, links] of allInternalLinks) {
  for (const href of links) {
    if (!publicRoutes.has(href) && !href.startsWith('/admin')) {
      fail('Broken or unexpected internal link', `${route} links to ${href}`);
    }
  }
}

const sitemapSource = fs.existsSync(path.join(root, 'app', 'sitemap.ts'))
  ? fs.readFileSync(path.join(root, 'app', 'sitemap.ts'), 'utf8')
  : '';
if (/admin|\/api|auth|login|dashboard|preview/.test(sitemapSource)) fail('Private route appears in sitemap source');

if (warnings.length) {
  console.warn(`SEO audit warnings (${warnings.length}):`);
  for (const warning of warnings) console.warn(`- ${warning}`);
}

if (issues.length) {
  console.error(`SEO audit failed (${issues.length}):`);
  for (const issue of issues) console.error(`- ${issue}`);
  process.exit(1);
}

console.log(`SEO audit passed for ${htmlFiles.length} HTML files and ${publicRoutes.size} expected public routes.`);
