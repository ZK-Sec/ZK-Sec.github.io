import { expect, test } from '@playwright/test';

test.describe('when JavaScript is unavailable', () => {
  test.use({ javaScriptEnabled: false });

  test('buyers can read the home page and open the email alternative', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'App security for SaaS teams' })).toBeVisible();
    await expect(page.locator('.hero-static-art')).toBeVisible();
    await page.getByRole('link', { name: 'Request a scoped quote' }).click();
    await expect(page.getByRole('link', { name: 'Open email draft' })).toHaveAttribute('href', /^mailto:/);
    await expect(page.locator('#lead-form')).toBeHidden();
  });
});

test('the 3D control recovers when its bundle is unavailable', async ({ page }) => {
  await page.route('**/_astro/runtime.*.js', (route) => route.abort());
  await page.goto('/');
  await expect(page.locator('#home-splash')).toHaveCount(0);
  await page.getByRole('button', { name: 'Play 3D scene' }).click();
  await expect(page.locator('#scene-status')).toHaveText('The 3D scene could not load.');
  await expect(page.getByRole('button', { name: 'Play 3D scene' })).toBeVisible();
  await expect(page.locator('.hero-static-art')).toBeVisible();
});

test.describe('the desktop animation fallback', () => {
  test.use({ viewport: { width: 1440, height: 900 }, isMobile: false, hasTouch: false });

  test('an automatic load failure leaves the artwork and main offer undisturbed', async ({ page }) => {
    await page.addInitScript(() => {
      const getContext = HTMLCanvasElement.prototype.getContext;
      Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
        value(type: string, options?: unknown) {
          if (type === 'webgl2') return { getExtension: () => null };
          return Reflect.apply(getContext, this, [type, options]);
        },
      });
    });
    await page.route('**/_astro/runtime.*.js', (route) => route.abort());
    const automatic = page.waitForRequest(/\/_astro\/runtime\./);
    await page.goto('/');
    await automatic;
    await expect(page.getByRole('button', { name: 'Play 3D scene' })).toBeVisible();
    await expect(page.locator('#scene-status')).toHaveText('');
    await expect(page.getByRole('link', { name: 'Request a scoped quote' })).toBeVisible();
    await expect(page.locator('.hero-static-art')).toBeVisible();
  });
});

test('the configured form reserves its layout while its script loads', async ({ page }) => {
  let resume = () => {};
  const waitForForm = new Promise<void>((ready) => { resume = ready; });
  await page.route('**/_astro/contact.astro*.js', async (route) => {
    await waitForForm;
    await route.continue();
  });
  const send = page.getByRole('button', { name: 'Send project inquiry' });
  const next = page.getByRole('heading', { name: 'What happens next' });
  await page.goto('/contact/?engagement=ai-security-review', { waitUntil: 'commit' });
  let before: number | undefined;
  try {
    await expect(send).toBeVisible();
    await expect(send).toBeDisabled();
    const email = page.getByRole('link', { name: 'Open a project email draft' });
    await expect(email).toBeVisible();
    await expect(email).toHaveAttribute('href', /AI%20Application%20Security%20Review/);
    before = (await next.boundingBox())?.y;
  } finally {
    resume();
  }

  await expect(send).toBeEnabled();
  expect((await next.boundingBox())?.y).toBe(before);
});

test('missing URLs show the styled recovery page with an actual 404 response', async ({ page }) => {
  const response = await page.goto('/this-offer-does-not-exist/');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex');
  await page.getByRole('link', { name: 'Browse services' }).click();
  await expect(page.getByRole('heading', { name: 'Cybersecurity services' })).toBeVisible();
});
