// Pure logic behind the /go/ redirect (functions/go/[merchant].ts). Kept free of Cloudflare
// types so it can be unit-tested with node --test.

import { merchants, type Merchant } from '../data/merchants.ts';

/** Lowercase, keep only a-z, 0-9 and single hyphens, then trim to `max` characters. */
export function sanitizePart(value: string | null | undefined, max: number): string {
  return (value ?? '')
    .toLowerCase()
    .replace(/[\s_]+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, max)
    .replace(/-$/, '');
}

/**
 * The subID scheme from checklist 07: `<source>-<guide>-<placement>`, for example
 * `tt-how-to-read-your-tire-size-mid`. No personal data, ever.
 */
export function buildSubId(
  parts: { source?: string | null; guide?: string | null; placement?: string | null },
  maxLength = 64,
): string {
  const source = sanitizePart(parts.source, 8) || 'na';
  const guide = sanitizePart(parts.guide, 40) || 'site';
  const placement = sanitizePart(parts.placement, 12) || 'na';
  return `${source}-${guide}-${placement}`.slice(0, maxLength).replace(/-$/, '');
}

export type RedirectResult = { ok: true; location: string } | { ok: false };

/** Resolve a merchant and destination key to the URL to redirect to, or fail closed. */
export function resolveRedirect(merchantKey: string, to: string | null, subId: string): RedirectResult {
  if (!Object.hasOwn(merchants, merchantKey)) return { ok: false };
  const merchant: Merchant = merchants[merchantKey as keyof typeof merchants];
  if (!to || !Object.hasOwn(merchant.destinations, to)) return { ok: false };
  const destination = merchant.destinations[to];
  if (!destination) return { ok: false };

  // Not approved yet: send readers straight to the retailer, untracked.
  if (!merchant.affiliate) return { ok: true, location: destination };

  const { linkTemplate, subIdMaxLength } = merchant.affiliate;
  const location = linkTemplate
    .replace('{url}', encodeURIComponent(destination))
    .replace('{subid}', encodeURIComponent(subId.slice(0, subIdMaxLength)));
  return { ok: true, location };
}
