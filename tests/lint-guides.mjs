// Writing-rule checks for guides (checklist 05). Run: node tests/lint-guides.mjs
// Errors fail the run; warnings are printed for a human to judge.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = 'src/content/guides';
const banned = ['just', 'delve', 'leverage', 'seamless', 'hassle-free', 'navigate', 'game-changer', 'ultimate', 'cheapest', 'lowest price', 'guaranteed', 'we tested', 'our testing', 'lab results'];
const errors = [];
const warnings = [];

for (const name of readdirSync(dir).filter((f) => /\.mdx?$/.test(f))) {
  const raw = readFileSync(join(dir, name), 'utf8');
  const [, front = '', body = ''] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(raw) ?? [];
  const where = (msg) => `${name}: ${msg}`;

  // Prose only: drop MDX component blocks, tables and comments before checking sentences.
  const prose = body
    .replace(/<([A-Z]\w*)[\s\S]*?(\/>|<\/\1>)/g, ' ')
    .split('\n')
    .filter((l) => !l.trim().startsWith('|'))
    .join('\n');
  const text = `${front}\n${body}`;

  if (/—/.test(text)) errors.push(where('em dash found (checklist 05: no em dashes)'));
  for (const word of banned) {
    const re = new RegExp(`\\b${word.replace(/[-\s]/g, '[-\\s]')}\\b`, 'i');
    const line = text.split('\n').find((l) => re.test(l) && !l.trim().startsWith('#'));
    if (line) errors.push(where(`banned word or claim "${word}": ${line.trim().slice(0, 80)}`));
  }

  // Paragraphs of four sentences or fewer.
  for (const para of prose.split(/\n\s*\n/)) {
    const p = para.replace(/\n/g, ' ').trim();
    if (!p || p.startsWith('#') || p.startsWith('-') || /^\d+\./.test(p)) continue;
    const sentences = p.split(/(?<=[.!?])\s+(?=[A-Z0-9"“(])/).filter((s) => s.trim().length > 1);
    if (sentences.length > 4) errors.push(where(`paragraph with ${sentences.length} sentences: "${p.slice(0, 60)}..."`));
  }

  // Question-style H2s, sentence case.
  for (const m of body.matchAll(/^## (.+)$/gm)) {
    const h = m[1].trim();
    if (!h.endsWith('?') && !/^(Before you|A made-up example)/.test(h)) warnings.push(where(`H2 isn't a question: "${h}"`));
    const words = h.replace(/[?.,:]/g, '').split(' ').slice(1);
    const caps = words.filter((w) => /^[A-Z][a-z]+$/.test(w) && !['I', 'DOT', 'TPMS', 'AWD', 'NHTSA'].includes(w));
    if (caps.length > 1) warnings.push(where(`H2 may not be sentence case: "${h}"`));
  }

  // The body doesn't open with a question.
  const firstPara = prose.split(/\n\s*\n/).map((p) => p.trim()).find((p) => p && !p.startsWith('#'));
  if (firstPara?.trim().endsWith('?')) errors.push(where('body opens with a question'));

  // Short answer: two or three sentences.
  const answer = /answer: >-\n([\s\S]*?)\n\w+:/.exec(front)?.[1]?.replace(/\s+/g, ' ').trim() ?? '';
  const answerSentences = answer.split(/(?<=[.!?])\s+(?=[A-Z0-9])/).length;
  if (answer && (answerSentences < 2 || answerSentences > 3)) errors.push(where(`Short answer has ${answerSentences} sentences (2-3 expected)`));

  // Sources without links are allowed but flagged.
  const unlinked = [...front.matchAll(/- label: (.+)\n(?!\s+url:)/g)].map((m) => m[1]);
  for (const s of unlinked) warnings.push(where(`source without a URL: ${s}`));

  // Exactly one in-text shop link (README: Contextual link).
  const inline = (body.match(/<ShopLink\b/g) ?? []).length;
  if (inline !== 1) warnings.push(where(`${inline} in-text shop links (one expected)`));

  const words = prose.replace(/[#*|`[\]()]/g, ' ').split(/\s+/).filter(Boolean).length;
  if (words < 500) warnings.push(where(`only about ${words} words of prose`));
}

for (const w of warnings) console.log(`WARN  ${w}`);
for (const e of errors) console.log(`ERROR ${e}`);
if (errors.length) {
  console.log(`\n${errors.length} error(s).`);
  process.exit(1);
}
console.log('Guide writing checks passed.');
