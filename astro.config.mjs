import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

// The pinned Spline runtime embeds this Draco CDN URL and has no decoder-path option.
const dracoCdn = 'https://www.gstatic.com/draco/versioned/decoders/1.5.2/';
const recordCompiler = 'if(e.count++>2){let i=n.read=new Function';
const globalFallback = 'Function("return this")()';
const localSplineRuntime = {
  name: 'local-spline-runtime',
  enforce: 'pre',
  transform(code, id) {
    if (!id.endsWith('/@splinetool/runtime/build/runtime.js')) return;
    if (![dracoCdn, recordCompiler, globalFallback].every((marker) => code.includes(marker))) {
      this.error('Review local Draco loading and CSP compatibility for this Spline runtime.');
    }
    // Use the bundled MessagePack reader’s interpreted path under a CSP without unsafe-eval.
    const patched = code
      .replace(dracoCdn, '/scenes/draco/')
      .replace(recordCompiler, 'if(false){let i=n.read=new Function')
      .replace(globalFallback, 'globalThis');
    return { code: patched, map: null };
  },
};

export default defineConfig({
  integrations: [{
    name: 'public-content-exports',
    hooks: {
      'astro:build:done': ({ dir }) => {
        execFileSync('python3', ['scripts/export-content.py', fileURLToPath(dir)], { stdio: 'inherit' });
      },
    },
  }],
  site: 'https://www.zeroknowledges.com',
  trailingSlash: 'always',
  markdown: { syntaxHighlight: false },
  security: {
    csp: {
      directives: [
        "default-src 'none'",
        "base-uri 'none'",
        "form-action 'self'",
        "img-src 'self' data: blob: https://www.googletagmanager.com https://*.google-analytics.com",
        "connect-src 'self' blob: https://www.googletagmanager.com https://*.google-analytics.com https://*.google.com",
      ],
      scriptDirective: {
        // Analytics loads only after opt-in.
        resources: ["'self'", 'https://www.googletagmanager.com'],
      },
    },
  },
  vite: {
    optimizeDeps: { exclude: ['@splinetool/runtime'] },
    plugins: [localSplineRuntime],
  },
});
