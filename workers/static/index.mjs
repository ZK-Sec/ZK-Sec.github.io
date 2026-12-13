const release = 'https://raw.githubusercontent.com/ZK-Sec/ZK-Sec.github.io/gh-pages';
const types = {
  html: 'text/html; charset=utf-8', js: 'application/javascript; charset=utf-8',
  css: 'text/css; charset=utf-8', md: 'text/markdown; charset=utf-8',
  txt: 'text/plain; charset=utf-8', json: 'application/json', xml: 'application/xml',
  svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', ico: 'image/x-icon',
  pdf: 'application/pdf', csv: 'text/csv; charset=utf-8', woff2: 'font/woff2',
  wasm: 'application/wasm', splinecode: 'application/octet-stream',
};

export default {
  async fetch(request) {
    const { origin, pathname } = new URL(request.url);
    const file = pathname.endsWith('/') ? pathname + 'index.html' : pathname;
    const license = file === '/scenes/draco/LICENSE';
    const ext = license ? 'txt' : file.split('.').pop();
    if (origin !== 'https://www.zeroknowledges.com' || request.method !== 'GET' ||
        pathname.startsWith('/api/') || request.headers.has('range') ||
        (!license && !/^\/(?:[\w-]+\/)*[\w-][\w.-]*\.[a-z0-9]+$/.test(file)) ||
        !Object.hasOwn(types, ext)) return fetch(request);

    // A cached zero-byte page can share Last-Modified with the correct document.
    if (ext === 'html' || request.headers.get('if-none-match')?.includes('-0"')) {
      request = new Request(request);
      request.headers.delete('if-modified-since');
      request.headers.delete('if-none-match');
    }
    const upstream = await fetch(request);
    if (upstream.status !== 200 || upstream.headers.has('cf-mitigated')) return upstream;
    const data = await upstream.arrayBuffer();
    const headers = new Headers(upstream.headers);
    for (const key of ['content-length', 'content-encoding', 'transfer-encoding']) headers.delete(key);
    if (data.byteLength) {
      if (ext === 'html') headers.set('Cache-Control', 'no-cache');
      return new Response(data, { headers });
    }

    // Only public paths from the same release. Never forward cookies, query or request headers.
    try {
      const backup = await fetch(release + file, { redirect: 'manual' });
      if (backup.status === 200) {
        const bytes = await backup.arrayBuffer();
        if (bytes.byteLength && (ext !== 'html' ||
            new TextDecoder().decode(bytes.slice(0, 100)).toLowerCase().startsWith('<!doctype html>'))) {
          for (const key of ['etag', 'last-modified', 'age', 'expires']) headers.delete(key);
          headers.set('Content-Type', types[ext]);
          headers.set('Cache-Control', 'no-store');
          headers.set('X-ZK-Recovery', 'gh-pages');
          return new Response(bytes, { headers });
        }
      }
    } catch { /* Do not cache a blank document on a double failure. */ }
    return new Response('Temporarily unavailable. Please reload. / Lütfen sayfayı yenileyin.', {
      status: 503, headers: { 'Retry-After': '5', 'Cache-Control': 'no-store' },
    });
  },
};
