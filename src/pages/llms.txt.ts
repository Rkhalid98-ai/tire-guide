import type { APIRoute } from 'astro';
import { site } from '../data/site.ts';
import { getGuides } from '../lib/guides.ts';

// Optional llms.txt (checklist 09): a plain list of the key guides. Cheap to keep; no evidence yet that it helps.
export const GET: APIRoute = async ({ site: base }) => {
  const guides = await getGuides();
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    '## Guides',
    '',
    ...guides.map((g) => `- [${g.data.title}](${new URL(`/guides/${g.id}/`, base).href}): ${g.data.description}`),
    '',
    '## About',
    '',
    `- [How we make money](${new URL('/how-we-make-money/', base).href})`,
    `- [About](${new URL('/about/', base).href})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
