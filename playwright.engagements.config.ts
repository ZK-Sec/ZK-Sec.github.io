import config from './playwright.config';

export default {
  ...config,
  testMatch: '**/engagements.e2e.ts',
  webServer: undefined,
  use: { ...config.use, baseURL: 'https://www.zeroknowledges.com' },
};
