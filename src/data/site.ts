// Site-wide settings. Values marked TODO need an owner decision before launch.

export const site = {
  /** Working name from checklist 01. Not yet checked for availability or trademarks. */
  name: 'ClearTread',
  /** TODO(owner): the real domain (checklist 01). Used for canonical URLs, the sitemap and robots.txt. */
  url: 'https://www.example.com',
  tagline: 'Buy tires online without the upsell.',
  description:
    'Plain guides to tire sizes, prices and installation, so you know what you need before anyone quotes you. Then shop by your size.',
  /**
   * True once the primary affiliate program has approved the site (checklist 03).
   * Until then the links earn nothing, so the disclosure and button labels say so honestly.
   */
  affiliateApproved: false,
  /** Utility pages that always carry noindex and stay out of the sitemap. */
  noindexPaths: ['/links/'],
  /**
   * Pages still waiting on the owner (and, for privacy and terms, an attorney). They show a draft
   * notice, carry noindex and stay out of the sitemap. Remove a path once it's signed off.
   */
  draftPages: ['/about/', '/how-we-make-money/', '/privacy/', '/terms/'] as string[],
  /** The byline is the site itself, not a person (owner decision, 2026-11-29). */
  author: {
    name: 'ClearTread',
    bio: 'ClearTread guides are researched from primary sources, such as NHTSA, federal rules and tire manufacturers, and each one lists its sources. No guide is paid for by a retailer or tire brand.',
  },
  /** TODO(owner): a domain email once Email Routing is set up (checklist 01). */
  contactEmail: 'hello@example.com',
} as const;

/** The disclosure shown before the first shop link on every page that has one (checklist 02). */
export function disclosureText(): string {
  return site.affiliateApproved
    ? 'We earn a commission if you buy through links on this page, at no extra cost to you.'
    : 'We may earn a commission if you buy through links on this page, at no extra cost to you.';
}

/** The small label beside every shop button (checklist 02). */
export function shopLinkLabel(merchantName: string): string {
  return site.affiliateApproved ? 'Affiliate link' : `Goes to ${merchantName}`;
}
