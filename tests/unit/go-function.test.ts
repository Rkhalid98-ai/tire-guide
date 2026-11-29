// Exercises the Cloudflare Pages Function handler directly with Web-standard Request objects.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { onRequestGet } from '../../functions/go/[merchant].ts';

function call(path: string, merchant: string, cookie?: string): Response {
  const headers = cookie ? { Cookie: cookie } : undefined;
  return onRequestGet({ request: new Request(`https://site.test${path}`, { headers }), params: { merchant } });
}

test('known destination: 302 to the retailer, noindex, no-store', () => {
  const res = call('/go/tirerack?to=size-search&g=how-to-read-your-tire-size&p=mid', 'tirerack', 'ct_src=tt');
  assert.equal(res.status, 302);
  assert.match(res.headers.get('Location') ?? '', /^https:\/\/www\.tirerack\.com\//);
  assert.equal(res.headers.get('X-Robots-Tag'), 'noindex, nofollow');
  assert.equal(res.headers.get('Cache-Control'), 'no-store');
});

test('unknown merchant or destination falls back to the guides index (never an open redirect)', () => {
  for (const [path, m] of [
    ['/go/evil?to=size-search', 'evil'],
    ['/go/tirerack?to=https://evil.example', 'tirerack'],
    ['/go/tirerack', 'tirerack'],
  ] as const) {
    const res = call(path, m);
    assert.equal(res.status, 302);
    assert.equal(res.headers.get('Location'), '/guides/');
  }
});

test('a malformed source cookie is ignored', () => {
  const res = call('/go/tirerack?to=size-search', 'tirerack', 'ct_src=<script>');
  assert.equal(res.status, 302);
});
