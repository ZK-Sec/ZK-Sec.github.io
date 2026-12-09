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
  site: 'https://www.zeroknowledges.com',
  trailingSlash: 'always',
  markdown: { syntaxHighlight: false },
  security: {
    csp: {
      directives: [
        "default-src 'none'",
        "base-uri 'none'",
        "form-action 'self'",
        "worker-src 'self' blob:",
        "img-src 'self' data: blob: https://www.googletagmanager.com https://*.google-analytics.com",
        "connect-src 'self' blob: https://api.emailjs.com https://www.googletagmanager.com https://*.google-analytics.com https://*.google.com",
      ],
      scriptDirective: {
        // Draco compiles its local WebAssembly decoder. Analytics loads only after opt-in.
        resources: ["'self'", "'wasm-unsafe-eval'", 'https://www.googletagmanager.com'],
      },
    },
  },
  vite: {
    envPrefix: 'VITE_EMAILJS_',
    optimizeDeps: { exclude: ['@splinetool/runtime'] },
    plugins: [localSplineRuntime],
  },
});
