import { getCollection, type CollectionEntry } from 'astro:content';
import { stages, type StageId } from '../data/stages.ts';

export type Guide = CollectionEntry<'guides'>;

/**
 * Drafts show in `astro dev`, and in builds with SHOW_DRAFTS=true (for Cloudflare preview
 * deployments). Production builds leave them out. The owner reads every guide before it's
 * published (checklist 05).
 */
export const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === 'true';

export async function getGuides(): Promise<Guide[]> {
  const all = await getCollection('guides', ({ data }) => showDrafts || !data.draft);
  return all.sort((a, b) => b.data.updated.getTime() - a.data.updated.getTime());
}

export async function findGuide(id: string): Promise<Guide | undefined> {
  return (await getGuides()).find((g) => g.id === id);
}

export async function guidesByStage(): Promise<{ stage: (typeof stages)[number]; guides: Guide[] }[]> {
  const guides = await getGuides();
  return stages.map((stage) => ({
    stage,
    guides: guides
      .filter((g) => g.data.stage === stage.id)
      .sort(byReadingOrder),
  }));
}

/** Checklist 05 order first, then title, so each stage reads in the order you'd need it. */
export function byReadingOrder(a: Guide, b: Guide): number {
  return (a.data.order ?? 999) - (b.data.order ?? 999) || a.data.title.localeCompare(b.data.title);
}

export function guidesInStage(guides: Guide[], stage: StageId): Guide[] {
  return guides.filter((g) => g.data.stage === stage).sort(byReadingOrder);
}

export function formatDate(d: Date): string {
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
