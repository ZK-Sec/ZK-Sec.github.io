import { defineConfig, devices } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4397';

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.e2e.ts',
  use: { ...devices['Pixel 7'], baseURL },
  webServer: {
    command: 'npm run build -- --outDir .playwright-dist && exec python3 scripts/serve-preview.py .playwright-dist --port 4397',
    url: baseURL,
  },
});
