import { expect, test } from '@playwright/test';

test('the original branded splash clears and the Spline viewer mounts', async ({ page }) => {
  await page.route('https://prod.spline.design/**/scene.splinecode', (route) => route.abort());
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('#home-splash')).toBeVisible();
  await expect(page.locator('#home-splash')).toHaveCount(0);
  await expect(page.locator('spline-viewer')).toHaveAttribute('url', /SAuY8WrPJDiN8qeI\/scene\.splinecode$/);
  await expect(page.getByRole('heading', { name: 'Secure Your Digital Future' })).toBeVisible();
});

test('the homepage respects the reduced-motion preference', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('#home-splash')).toBeHidden();
  await expect(page.locator('spline-viewer')).toHaveCount(0);
  await expect(page.locator('.hero-static-art')).toBeVisible();
  await expect(page.getByRole('link', { name: /Request a scoped quote/ })).toBeVisible();
});

test('on a compact screen both hero actions fit and skip navigation focuses the content', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  for (const name of [/Request a scoped quote/, /View services/]) {
    const action = page.getByRole('link', { name });
    await expect(action).toBeVisible();
    const bounds = await action.boundingBox();
    expect(bounds && bounds.y + bounds.height).toBeLessThanOrEqual(568);
  }

  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
});
