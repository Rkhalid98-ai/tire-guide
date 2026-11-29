// Analytics settings (checklist 07). GA4 loads only after the page finishes loading, and only on
// the production hostnames, so local runs and Cloudflare previews record nothing.

export const tracking = {
  /** TODO(owner): the GA4 measurement ID (G-XXXXXXXXXX). Empty means no analytics load anywhere. */
  ga4Id: '',
  /** TODO(owner): the production hostnames, for example ['www.cleartread.com']. */
  productionHosts: [] as string[],
} as const;
