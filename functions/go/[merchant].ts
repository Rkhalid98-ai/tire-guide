// Cloudflare Pages Function: /go/<merchant>/?to=<destination>&g=<guide>&p=<placement>
// Builds the retailer link with a subID and returns a 302 (checklists 04 and 07).
// Unknown merchants or destinations fail closed to the guides index, so this is never an open redirect.

import { buildSubId, resolveRedirect } from '../../src/lib/affiliate.ts';

interface PagesContext {
  request: Request;
  params: Record<string, string | string[] | undefined>;
}

export function onRequestGet(context: PagesContext): Response {
  const url = new URL(context.request.url);
  const merchant = String(context.params.merchant ?? '');

  // First-party source cookie set on landing (src/components/SourceTag.astro). No personal data.
  const cookie = context.request.headers.get('Cookie') ?? '';
  const source = /(?:^|;\s*)ct_src=([a-z0-9-]{1,12})/.exec(cookie)?.[1] ?? null;

  const subId = buildSubId({
    source,
    guide: url.searchParams.get('g'),
    placement: url.searchParams.get('p'),
  });
  const result = resolveRedirect(merchant, url.searchParams.get('to'), subId);

  const headers = new Headers({
    'Cache-Control': 'no-store',
    'X-Robots-Tag': 'noindex, nofollow',
    Location: result.ok ? result.location : '/guides/',
  });
  return new Response(null, { status: 302, headers });
}
