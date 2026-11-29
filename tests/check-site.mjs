// Site checks (checklist 04, P1). Run after `astro build`: node tests/check-site.mjs [distDir]
// Fails with a non-zero exit code on any error. Warnings are printed but don't fail.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { parse } from 'node-html-parser';
import { merchants } from '../src/data/merchants.ts';
import { site } from '../src/data/site.ts';

const dist = process.argv[2] ?? 'dist';
const BUDGET_KB = 250;
const errors = [];
const warnings = [];
const err = (page, msg) => errors.push(`${page}: ${msg}`);
const warn = (page, msg) => warnings.push(`${page}: ${msg}`);

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const files = walk(dist);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const routeOf = (file) => '/' + relative(dist, file).replace(/index\.html$/, '').replace(/\.html$/, '');
const pages = htmlFiles.map((file) => ({ file, route: routeOf(file), root: parse(readFileSync(file, 'utf8')) }));
const byRoute = new Map(pages.map((p) => [p.route, p]));

function resolveInternal(href) {
  const path = href.split('#')[0].split('?')[0];
  if (path === '') return true;
  const candidates = [join(dist, path), join(dist, path, 'index.html'), join(dist, `${path}.html`)];
  return candidates.some((c) => existsSync(c) && statSync(c).isFile());
}

const titles = new Map();
const descriptions = new Map();

for (const { route, root } of pages) {
  const is404 = route === '/404';
  const robots = root.querySelector('meta[name="robots"]')?.getAttribute('content') ?? '';
  const noindex = robots.includes('noindex');

  // Basics
  const title = root.querySelector('title')?.text.trim();
  const desc = root.querySelector('meta[name="description"]')?.getAttribute('content')?.trim();
  if (!title) err(route, 'missing <title>');
  if (!desc) err(route, 'missing meta description');
  if (!is404 && !root.querySelector('link[rel="canonical"]')) err(route, 'missing canonical link');
  const h1s = root.querySelectorAll('h1').length;
  if (h1s !== 1) err(route, `expected exactly one <h1>, found ${h1s}`);
  if (title && !noindex) titles.set(title, [...(titles.get(title) ?? []), route]);
  if (desc && !noindex) descriptions.set(desc, [...(descriptions.get(desc) ?? []), route]);
  if (!root.querySelector('html')?.getAttribute('lang')) err(route, 'missing <html lang>');

  // Links
  const anchors = root.querySelectorAll('a[href]');
  const ids = new Set(root.querySelectorAll('[id]').map((el) => el.getAttribute('id')));
  for (const a of anchors) {
    const href = a.getAttribute('href');
    if (href.startsWith('#') && href.length > 1 && !ids.has(decodeURIComponent(href.slice(1)))) {
      err(route, `in-page link to missing #${href.slice(1)}`);
    }
    if (href.startsWith('/') && !href.startsWith('//') && !href.startsWith('/go/')) {
      if (!resolveInternal(href)) err(route, `broken internal link ${href}`);
      const hash = href.split('#')[1];
      const target = byRoute.get(href.split('#')[0].split('?')[0]);
      if (hash && target && !target.root.querySelector(`[id="${hash}"]`)) err(route, `link to missing anchor ${href}`);
    }
  }

  // Affiliate links: allowlisted, labeled, rel sponsored, after the disclosure (checklists 02 and 04)
  const all = root.querySelectorAll('[data-disclosure], a[href^="/go/"]');
  let seenDisclosure = false;
  for (const el of all) {
    if (el.hasAttribute('data-disclosure')) {
      seenDisclosure = true;
      continue;
    }
    const href = el.getAttribute('href');
    const url = new URL(href, 'https://x.test');
    const merchant = url.pathname.replace(/^\/go\//, '').replace(/\/$/, '');
    const to = url.searchParams.get('to');
    if (!Object.hasOwn(merchants, merchant)) err(route, `/go/ link to unknown merchant "${merchant}"`);
    else if (!to || !Object.hasOwn(merchants[merchant].destinations, to)) err(route, `/go/ link to unknown destination "${to}"`);
    if (!url.searchParams.get('p')) err(route, `/go/ link without a placement (p=): ${href}`);
    const rel = (el.getAttribute('rel') ?? '').split(/\s+/);
    if (!rel.includes('sponsored') || !rel.includes('noopener')) err(route, `/go/ link without rel="sponsored noopener": ${href}`);
    if (!el.getAttribute('data-cta')) err(route, `/go/ link without data-cta: ${href}`);
    if (!seenDisclosure) err(route, `/go/ link before any disclosure: ${href}`);
    const isButton = (el.getAttribute('class') ?? '').includes('btn');
    if (isButton && !el.parentNode?.querySelector('.shop-cta__label')) err(route, `shop button without its label: ${href}`);
    if (!isButton) {
      const after = el.nextSibling?.text ?? '';
      if (!/^\s*\((affiliate link|goes to [^)]+)\)/.test(after)) err(route, `in-text shop link without its label: ${href}`);
    }
  }

  // Guides (checklist 04 site checks)
  if (/^\/guides\/[^/]+\/$/.test(route)) {
    if (!root.querySelector('.quick-answer')) err(route, 'guide without a Short answer');
    if (!root.querySelector('time[datetime]')) err(route, 'guide without an updated date');
    if (root.querySelectorAll('.sources li').length < 1) err(route, 'guide without sources');
    const ld = root.querySelectorAll('script[type="application/ld+json"]').map((s) => JSON.parse(s.text));
    if (!ld.some((x) => x['@type'] === 'Article' && x.dateModified)) err(route, 'guide without Article schema and dateModified');
    if (!ld.some((x) => x['@type'] === 'BreadcrumbList')) err(route, 'guide without BreadcrumbList schema');
    if (root.querySelector('.draft-flag')) warn(route, 'draft guide included in this build (SHOW_DRAFTS)');
  }

  // Performance budget: HTML + stylesheets + preloaded fonts + scripts (checklist 04)
  let bytes = Buffer.byteLength(root.toString());
  const assets = [
    ...root.querySelectorAll('link[rel="stylesheet"]').map((l) => l.getAttribute('href')),
    ...root.querySelectorAll('link[rel="preload"]').map((l) => l.getAttribute('href')),
    ...root.querySelectorAll('script[src]').map((s) => s.getAttribute('src')),
  ].filter((h) => h && h.startsWith('/'));
  for (const h of new Set(assets)) {
    const f = join(dist, h.split('?')[0]);
    if (existsSync(f)) bytes += statSync(f).size;
  }
  const kb = Math.round(bytes / 1024);
  if (kb > BUDGET_KB) err(route, `first load ${kb} KB is over the ${BUDGET_KB} KB budget`);
  pages.find((p) => p.route === route).kb = kb;
}

for (const [t, routes] of titles) if (routes.length > 1) err(routes.join(', '), `duplicate title "${t}"`);
for (const [d, routes] of descriptions) if (routes.length > 1) err(routes.join(', '), `duplicate description "${d.slice(0, 40)}..."`);

// robots.txt and sitemap (checklist 09)
const robots = existsSync(join(dist, 'robots.txt')) ? readFileSync(join(dist, 'robots.txt'), 'utf8') : '';
if (!robots) err('/robots.txt', 'missing');
if (!/Disallow: \/go\//.test(robots)) err('/robots.txt', 'does not disallow /go/');
if (!/^Sitemap: https?:\/\//m.test(robots)) err('/robots.txt', 'no absolute Sitemap line');
const sitemapFiles = files.filter((f) => /sitemap-\d+\.xml$/.test(f));
const inSitemap = new Set(
  sitemapFiles.flatMap((f) => [...readFileSync(f, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)),
);
for (const { route, root } of pages) {
  const noindex = (root.querySelector('meta[name="robots"]')?.getAttribute('content') ?? '').includes('noindex');
  if (route === '/404') continue;
  if (noindex && inSitemap.has(route)) err(route, 'noindex page is listed in the sitemap');
  if (!noindex && !inSitemap.has(route)) err(route, 'indexable page missing from the sitemap');
}

if (site.url.includes('example.com')) warn('site.ts', 'site.url is still the placeholder; set the real domain before launch');

// Report
const widest = pages.map((p) => `${p.route} ${p.kb} KB`).join(', ');
console.log(`Checked ${pages.length} pages in ${dist}. First load: ${widest}`);
for (const w of warnings) console.log(`WARN  ${w}`);
for (const e of errors) console.log(`ERROR ${e}`);
if (errors.length) {
  console.log(`\n${errors.length} error(s).`);
  process.exit(1);
}
console.log('All site checks passed.');
