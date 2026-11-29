// Retailer link settings for the /go/ redirect (checklists 03, 04 and 07).
// Destinations are an allowlist, so /go/ can never be used as an open redirect.

export interface AffiliateSettings {
  /**
   * The network's deep-link template. `{url}` is replaced with the encoded destination
   * and `{subid}` with the encoded subID. Fill in from the network dashboard after approval.
   */
  linkTemplate: string;
  /** The network's subID length limit (checklist 03: confirm in the dashboard). */
  subIdMaxLength: number;
}

export interface Merchant {
  name: string;
  network: 'CJ' | 'Awin';
  /** Destination key -> plain retailer URL. */
  destinations: Record<string, string>;
  /** Null until the program approves the site. Links then go straight to the retailer, untracked. */
  affiliate: AffiliateSettings | null;
}

export const merchants = {
  tirerack: {
    name: 'Tire Rack',
    network: 'CJ',
    destinations: {
      // TODO(03): replace with the deep links to the size search, category pages and installer
      // information once the program is approved. tirerack.com could not be reached from the build
      // environment, so these point to the homepage, which has the size search.
      'size-search': 'https://www.tirerack.com/',
      'installers': 'https://www.tirerack.com/',
      'categories': 'https://www.tirerack.com/',
    },
    affiliate: null,
  },
} as const satisfies Record<string, Merchant>;

export type MerchantKey = keyof typeof merchants;
export type DestinationKey = keyof (typeof merchants)['tirerack']['destinations'];
