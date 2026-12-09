import { expect, test } from '@playwright/test';

test('the original branded splash clears and the mobile visitor can play the Spline scene', async ({ page }) => {
  const viewerRequests: string[] = [];
  page.on('request', (request) => {
    if (request.url().includes('/_astro/spline-viewer')) viewerRequests.push(request.url());
  });
  await page.route('https://prod.spline.design/**/scene.splinecode', (route) => route.abort());
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('#home-splash')).toBeVisible();
  await expect(page.locator('#home-splash')).toHaveCount(0);
  await expect(page.locator('spline-viewer')).toHaveCount(0);
  expect(viewerRequests).toEqual([]);
  await page.getByRole('button', { name: 'Play 3D scene' }).click();
  await expect(page.locator('spline-viewer')).toHaveAttribute('url', /SAuY8WrPJDiN8qeI\/scene\.splinecode$/);
  expect(viewerRequests).toHaveLength(1);
  await expect(page.getByRole('heading', { name: 'Secure Your Digital Future' })).toBeVisible();
  await page.getByRole('button', { name: 'Stop 3D scene' }).click();
  await expect(page.locator('spline-viewer')).toHaveCount(0);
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

test('the compact navigation stays in the viewport and supports keyboard dismissal', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/services/');

  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  const contact = await nav.getByRole('link', { name: 'Contact' }).boundingBox();
  expect(contact && contact.x + contact.width).toBeLessThanOrEqual(320);
  const disclosure = nav.locator('summary');
  await disclosure.focus();
  await page.keyboard.press('Enter');
  await expect(nav.getByRole('link', { name: 'Guides' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(nav.getByRole('link', { name: 'Guides' })).toBeHidden();
  await expect(disclosure).toBeFocused();
});

test('the opening animation plays once per browser tab', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('#home-splash')).toBeVisible();
  await page.goto('/services/');
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('#home-splash')).toBeHidden();
  await expect(page.getByRole('link', { name: 'Request a scoped quote' })).toBeVisible();
});

test('the header keeps service content visible when text is doubled', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto('/services/');
  await page.evaluate(() => { document.documentElement.style.fontSize = '32px'; });
  const result = await page.evaluate(() => {
    const header = document.querySelector('.header-inner')?.getBoundingClientRect();
    const heading = document.querySelector('h1')?.getBoundingClientRect();
    const nav = document.querySelector('.header-inner nav')?.getBoundingClientRect();
    return !!header && !!heading && !!nav && header.bottom <= heading.top && nav.right <= innerWidth;
  });
  expect(result).toBe(true);
  await page.getByRole('link', { name: 'Defined engagements' }).click();
  const anchorReveal = await page.evaluate(() => {
    const header = document.querySelector('.header-inner')?.getBoundingClientRect();
    const target = document.querySelector('#defined-engagements')?.getBoundingClientRect();
    return !!header && !!target && target.top >= header.bottom;
  });
  expect(anchorReveal).toBe(true);
});
