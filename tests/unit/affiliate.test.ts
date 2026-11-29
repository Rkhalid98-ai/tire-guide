// Unit tests for the /go/ redirect logic and helpers. Run: npm test (node --test, native TS).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { merchants } from '../../src/data/merchants.ts';
import { buildSubId, resolveRedirect, sanitizePart } from '../../src/lib/affiliate.ts';
import { guideKey, readingMinutes } from '../../src/lib/guide-key.ts';

test('sanitizePart keeps only a-z, 0-9 and single hyphens', () => {
  assert.equal(sanitizePart('  TikTok_Video 12!! ', 20), 'tiktok-video-12');
  assert.equal(sanitizePart('a--b', 10), 'a-b');
  assert.equal(sanitizePart('<script>alert(1)</script>', 30), 'scriptalert1script');
  assert.equal(sanitizePart(null, 10), '');
  assert.equal(sanitizePart('abcdef-ghij', 7), 'abcdef', 'no trailing hyphen after trimming');
});

test('buildSubId follows <source>-<guide>-<placement> and fills gaps', () => {
  assert.equal(buildSubId({ source: 'tt', guide: 'how-to-read-your-tire-size', placement: 'mid' }), 'tt-how-to-read-your-tire-size-mid');
  assert.equal(buildSubId({}), 'na-site-na');
  assert.ok(buildSubId({ source: 'x'.repeat(50), guide: 'y'.repeat(80), placement: 'z'.repeat(40) }).length <= 64);
  assert.ok(buildSubId({ source: 'seo', guide: 'g', placement: 'end' }, 10).length <= 10);
});

test('resolveRedirect fails closed for unknown merchants and destinations', () => {
  assert.deepEqual(resolveRedirect('nope', 'size-search', 'x'), { ok: false });
  assert.deepEqual(resolveRedirect('tirerack', 'https://evil.example', 'x'), { ok: false });
  assert.deepEqual(resolveRedirect('tirerack', null, 'x'), { ok: false });
  assert.deepEqual(resolveRedirect('__proto__', 'size-search', 'x'), { ok: false });
  assert.deepEqual(resolveRedirect('tirerack', 'toString', 'x'), { ok: false });
});

test('resolveRedirect goes straight to the retailer until the program is approved', () => {
  assert.equal(merchants.tirerack.affiliate, null, 'update this test when the affiliate settings are filled in');
  const r = resolveRedirect('tirerack', 'size-search', 'na-site-na');
  assert.deepEqual(r, { ok: true, location: merchants.tirerack.destinations['size-search'] });
});

test('every destination is an https URL on the retailer domain', () => {
  for (const url of Object.values(merchants.tirerack.destinations)) {
    const u = new URL(url);
    assert.equal(u.protocol, 'https:');
    assert.match(u.hostname, /(^|\.)tirerack\.com$/);
  }
});

test('guideKey names guides by slug and other pages by path', () => {
  assert.equal(guideKey('/guides/how-to-read-your-tire-size/'), 'how-to-read-your-tire-size');
  assert.equal(guideKey('/'), 'home');
  assert.equal(guideKey('/links/'), 'links');
});

test('readingMinutes rounds to at least one minute', () => {
  assert.equal(readingMinutes('word '.repeat(10)), 1);
  assert.equal(readingMinutes('word '.repeat(1100)), 5);
});
