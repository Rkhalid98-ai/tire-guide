// Screenshots at the four checklist sizes (checklist 04), plus layout checks:
// no sideways scroll, no console errors, and the phone shop bar hidden at the top of a guide
// and shown after scrolling past the first shop button.
//
// Usage: node tests/screenshots.mjs <baseUrl> [outDir]
//   e.g. serve a build first: npx astro preview   (then) node tests/screenshots.mjs http://localhost:4321
// Needs Playwright with Chromium installed (not a project dependency, to keep Cloudflare builds light).
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';

// Resolved with require so a globally installed Playwright works too.
const { chromium } = createRequire(import.meta.url)('playwright');

const base = (process.argv[2] ?? 'http://localhost:4321').replace(/\/$/, '');
const out = process.argv[3] ?? 'tests/screenshots';
const sizes = [
  { name: 'phone', width: 390, height: 844 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'laptop', width: 1280, height: 800 },
  { name: 'desktop', width: 1536, height: 960 },
];

mkdirSync(out, { recursive: true });
const sitemap = await (await fetch(`${base}/sitemap-0.xml`)).text().catch(() => '');
const fromSitemap = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const paths = [...new Set(['/', '/guides/', ...fromSitemap, '/links/', '/404.html', ...(process.env.EXTRA_PATHS ?? '').split(',').filter(Boolean)])];

const browser = await chromium.launch();
let problems = 0;
for (const path of paths) {
  for (const s of sizes) {
    const ctx = await browser.newContext({ viewport: { width: s.width, height: s.height } });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && !/404|Failed to load resource/.test(m.text()) && errors.push(m.text()));
    await page.goto(base + path, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    const slug = (path.replace(/^\/|\/$/g, '').replace(/\//g, '_') || 'home') + `-${s.name}.png`;
    await page.screenshot({ path: join(out, slug), fullPage: true });

    const notes = [];
    if (overflow > 0) notes.push(`overflows sideways by ${overflow}px`);
    if (errors.length) notes.push(`console errors: ${errors.join(' | ')}`);
    const bar = page.locator('[data-sticky-shop]');
    if (s.name === 'phone' && (await bar.count())) {
      const atTop = await bar.isVisible();
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
      await page.waitForTimeout(250);
      const scrolled = await bar.isVisible();
      if (atTop) notes.push('shop bar visible before the disclosure');
      if (!scrolled) notes.push('shop bar never appears after scrolling');
    }
    problems += notes.length;
    console.log(`${notes.length ? 'FAIL' : 'ok  '} ${path} ${s.name}${notes.length ? ': ' + notes.join('; ') : ''}`);
    await ctx.close();
  }
}
await browser.close();
console.log(problems ? `\n${problems} problem(s).` : `\nAll screenshots taken in ${out}/ with no problems.`);
process.exit(problems ? 1 : 0);
