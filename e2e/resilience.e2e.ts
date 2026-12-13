import { expect, test } from '@playwright/test';

test.describe('when JavaScript is unavailable', () => {
  test.use({ javaScriptEnabled: false });

  test('buyers can read the home page and open the email alternative', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Product security for SaaS teams' })).toBeVisible();
    await expect(page.locator('.hero-static-art')).toBeVisible();
    await page.getByRole('link', { name: 'Request a scoped quote' }).click();
    await expect(page.getByRole('link', { name: 'Open email draft' })).toHaveAttribute('href', /^mailto:/);
    await expect(page.locator('#lead-form')).toBeHidden();
  });

  test('the tablet navigation fits before any layout script runs', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 900 });
    for (const path of ['/services/', '/resources/']) {
      await page.goto(path);
      const header = await page.locator('.header-inner').boundingBox();
      const heading = await page.getByRole('heading', { level: 1 }).boundingBox();
      expect(header && heading && header.y + header.height).toBeLessThanOrEqual(heading?.y ?? 0);
    }
  });
});

test('an insecure connection shows the contextual email alternative', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, 'isSecureContext', { value: false }));
  await page.goto('/contact/?engagement=ai-security-review');
  await expect(page.locator('#lead-form')).toBeHidden();
  const draft = page.getByRole('link', { name: 'Open email draft' });
  await expect(draft).toHaveAttribute('href', /AI%20Application%20Security%20Review/);
  const href = await draft.getAttribute('href');
  expect(new URL(href!).searchParams.get('body')).toContain('Reporting or procurement requirements');
});

test('the 3D control recovers when its bundle is unavailable', async ({ page }) => {
  await page.route('**/_astro/runtime.*.js', (route) => route.abort());
  await page.goto('/');
  await page.getByRole('button', { name: 'Play 3D scene' }).click();
  await expect(page.locator('#scene-status')).toHaveText('The 3D scene could not load.');
  await expect(page.getByRole('button', { name: 'Play 3D scene' })).toBeVisible();
  await expect(page.locator('.hero-static-art')).toBeVisible();
});

test('the configured form reserves its layout while its script loads', async ({ page }) => {
  let resume = () => {};
  const waitForForm = new Promise<void>((ready) => { resume = ready; });
  await page.route('**/_astro/ContactPage.astro*.js', async (route) => {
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

test('an empty form script leaves a usable email draft with the selected service', async ({ page }) => {
  await page.route('**/_astro/ContactPage.astro*.js', route =>
    route.fulfill({ status: 200, contentType: 'application/javascript', body: '' }));
  await page.goto('/contact/?engagement=ai-security-review');
  await expect(page.locator('#lead-form')).toBeHidden();
  const draft = page.getByRole('link', { name: 'Open email draft' });
  await expect(draft).toBeVisible();
  await expect(draft).toHaveAttribute('href', /^mailto:.*AI%20Application%20Security%20Review/);
});
