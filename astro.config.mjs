import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.zeroknowledges.com',
  trailingSlash: 'always',
  vite: { envPrefix: 'VITE_EMAILJS_' },
});
