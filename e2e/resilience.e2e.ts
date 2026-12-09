import { expect, test } from '@playwright/test';

test.describe('when JavaScript is unavailable', () => {
  test.use({ javaScriptEnabled: false });

  test('buyers can read the home page and open the email alternative', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Secure Your Digital Future' })).toBeVisible();
    await expect(page.locator('.hero-static-art')).toBeVisible();
    await page.getByRole('link', { name: 'Request a scoped quote' }).click();
    await expect(page.getByRole('link', { name: 'Open email draft' })).toHaveAttribute('href', /^mailto:/);
    await expect(page.locator('#lead-form')).toBeHidden();
  });
});

test('the 3D control recovers when its bundle is unavailable', async ({ page }) => {
  await page.route('**/_astro/spline-viewer.*.js', (route) => route.abort());
  await page.goto('/');
  await expect(page.locator('#home-splash')).toHaveCount(0);
  await page.getByRole('button', { name: 'Play 3D scene' }).click();
  await expect(page.locator('#scene-status')).toHaveText('The 3D scene could not load.');
  await expect(page.getByRole('button', { name: 'Play 3D scene' })).toBeVisible();
  await expect(page.locator('.hero-static-art')).toBeVisible();
});
