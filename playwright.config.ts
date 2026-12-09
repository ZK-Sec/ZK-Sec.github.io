import { defineConfig, devices } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4397';

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.e2e.ts',
  use: { ...devices['Pixel 7'], baseURL },
  webServer: {
    command: 'npm run build -- --outDir .playwright-dist && exec python3 -m http.server 4397 --bind 127.0.0.1 --directory .playwright-dist',
    url: baseURL,
    env: {
      VITE_EMAILJS_PUBLIC_KEY: 'test_public_key',
      VITE_EMAILJS_SERVICE_ID: 'test_service',
      VITE_EMAILJS_TEMPLATE_ID: 'test_template',
    },
  },
});
