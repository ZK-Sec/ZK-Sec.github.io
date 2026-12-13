import { afterEach, expect, test, vi } from 'vitest';
import worker from './index.mjs';

const origin = 'https://www.zeroknowledges.com';
afterEach(() => vi.unstubAllGlobals());

test('an empty 200 recovers only the public file and preserves response policy', async () => {
  const mock = vi.fn().mockResolvedValueOnce(new Response('', { headers: {
    'content-length': '0', etag: '"empty"', 'content-security-policy': "frame-ancestors 'none'",
  } })).mockResolvedValueOnce(new Response('<!DOCTYPE html><h1>Review</h1>'));
  vi.stubGlobal('fetch', mock);
  const response = await worker.fetch(new Request(origin + '/engagements/application-security-review/?draft=private', {
    headers: { cookie: 'private' },
  }));
  expect(mock.mock.calls[1]).toEqual(['https://raw.githubusercontent.com/ZK-Sec/ZK-Sec.github.io/gh-pages/engagements/application-security-review/index.html', { redirect: 'manual' }]);
  expect(response.headers.get('content-security-policy')).toBe("frame-ancestors 'none'");
  expect(response.headers.has('etag')).toBe(false);
  expect(await response.text()).toContain('Review');
});

test('a healthy document is revalidated and does not request backup', async () => {
  const mock = vi.fn().mockResolvedValueOnce(new Response('content'));
  vi.stubGlobal('fetch', mock);
  const response = await worker.fetch(new Request(origin + '/tr/'));
  expect(await response.text()).toBe('content');
  expect(response.headers.get('cache-control')).toBe('no-cache');
  expect(mock).toHaveBeenCalledTimes(1);
});

test.each([['/api/project-inquiry','POST',200],['/api/test.js','GET',200],['/missing/','GET',404],['/','HEAD',200]])('pass through %s', async (path, method, status) => {
  const res = new Response(null, {status});
  const mock = vi.fn().mockResolvedValue(res);
  vi.stubGlobal('fetch', mock);
  expect(await worker.fetch(new Request(origin + path, { method }))).toBe(res);
  expect(mock).toHaveBeenCalledTimes(1);
});

test('do not cache a blank page when both sources fail', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValueOnce(new Response('')).mockResolvedValueOnce(new Response('bad response')));
  const res = await worker.fetch(new Request(origin + '/'));
  expect(res.status).toBe(503);
  expect(res.headers.get('cache-control')).toBe('no-store');
});

test('a previously blank HTML document is fetched again despite stale validators', async () => {
  const mock = vi.fn().mockResolvedValueOnce(new Response('fresh'));
  vi.stubGlobal('fetch', mock);
  const headers = { 'if-modified-since': 'Sun, 13 Dec 2026 18:33:03 GMT', 'if-none-match': '"abc-0"' };
  await worker.fetch(new Request(origin + '/tr/', { headers }));
  const sent = mock.mock.calls[0][0].headers;
  expect(sent.has('if-modified-since')).toBe(false);
  expect(sent.has('if-none-match')).toBe(false);
});

test('restore the public decoder license without allowing arbitrary extensionless files', async () => {
  const mock = vi.fn().mockResolvedValueOnce(new Response('')).mockResolvedValueOnce(new Response('license text'));
  vi.stubGlobal('fetch', mock);
  expect(await (await worker.fetch(new Request(origin + '/scenes/draco/LICENSE'))).text()).toBe('license text');
});
