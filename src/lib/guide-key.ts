/** The guide part of a subID: the guide slug on guide pages, otherwise a short page name. */
export function guideKey(pathname: string): string {
  const guide = /^\/guides\/([^/]+)\/?$/.exec(pathname)?.[1];
  if (guide) return guide;
  const page = pathname.replace(/^\/|\/$/g, '').replace(/\//g, '-');
  return page || 'home';
}

/** Estimated reading time in whole minutes, at about 220 words a minute. */
export function readingMinutes(text: string): number {
  const words = text
    .replace(/<[^>]+>/g, ' ')
    .replace(/[{}[\]()#*_`|>-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
