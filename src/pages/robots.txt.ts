import type { APIRoute } from 'astro';

// Crawler access (checklist 09). Everything is allowed except the /go/ redirect.
// Bot names come from checklist 09 and must be re-checked against each company's docs before launch.
// Training crawlers (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended) are allowed by the
// wildcard group for now; the owner hasn't decided yet (checklist README open questions).
const searchAndUserBots = [
  'Googlebot',
  'Bingbot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Applebot',
];

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL('/sitemap-index.xml', site).href;
  const groups = [
    ['User-agent: *', 'Allow: /', 'Disallow: /go/'].join('\n'),
    ...searchAndUserBots.map((bot) => [`User-agent: ${bot}`, 'Allow: /', 'Disallow: /go/'].join('\n')),
  ];
  const body = `${groups.join('\n\n')}\n\nSitemap: ${sitemap}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
