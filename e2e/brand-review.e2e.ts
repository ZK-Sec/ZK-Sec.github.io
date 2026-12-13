import { expect, test } from '@playwright/test';
import { readdirSync } from 'node:fs';
import { brand, companyProfiles, legalName } from '../src/lib/identity';
import { offers } from '../src/lib/offers';

test('company identity and engagement names stay consistent in both languages', async ({ page }) => {
  for (const home of ['/', '/tr/']) {
    await page.goto(home);
    const footer = page.getByRole('contentinfo');
    await expect(footer).toContainText(legalName);
    await expect(footer.locator('.brand')).toHaveText(brand);
    await expect(page.locator('.hero-brand')).toBeVisible();
    for (const { title } of offers) {
      const card = page.locator('.offer-cards').getByRole('link', { name: title, exact: true });
      const link = footer.getByRole('link', { name: title, exact: true });
      await expect(card).toBeVisible();
      await expect(link).toHaveAttribute('href', (await card.getAttribute('href'))!);
    }
    await footer.getByRole('link', { name: home === '/' ? 'About' : 'Hakkımızda', exact: true }).click();
    const details = page.locator('.company-details');
    await expect(details).toContainText(legalName);
    for (const href of Object.values(companyProfiles)) {
      await expect(details.locator(`a[href="${href}"]`)).toBeVisible();
    }
  }
});

test('public pages fit mobile and desktop screens', async ({ page }) => {
  test.setTimeout(120000);
  const routes = readdirSync('.playwright-dist', { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith('index.html') || file === '404.html')
    .map((file) => '/' + file.replace(/index\.html$/, ''));
  expect(routes).toContain('/tr/');
  for (const width of [1440, 375, 320]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      const layout = await page.evaluate(() => ({
        width: document.documentElement.scrollWidth,
        navRight: document.querySelector('.header-inner nav')!.getBoundingClientRect().right,
      }));
      expect.soft(Math.max(layout.width, layout.navRight), `${route} at ${width}px`).toBeLessThanOrEqual(width);
    }
  }
});

for (const home of ['/', '/tr/']) {
  test(`drawing and report controls on ${home}`, async ({ page }) => {
    await page.goto(home);
    for (const [step, suffix] of [[1, '-finding'], [1, '-retest'], [1, ''], [-1, '-retest']] as const) {
      await page.locator(`[data-step="${step}"]`).click();
      const drawing = page.locator('.hero-static-art');
      await expect(drawing).toHaveAttribute('src', `/hero-security${suffix}.svg`);
      await drawing.evaluate((img: HTMLImageElement) => img.decode());
    }
    const views = page.locator('#sample-review button');
    for (const index of [1, 0]) {
      await views.nth(index).click();
      await expect(views.nth(index)).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator(`#report-view-${index}`)).toBeVisible();
      await expect(page.locator(`#report-view-${1 - index}`)).toBeHidden();
    }
  });

  test(`report is readable without scripts on ${home}`, async ({ browser }) => {
    const page = await browser.newPage({ javaScriptEnabled: false });
    try {
      await page.goto(home);
      await expect(page.locator('.report-view:visible')).toHaveCount(2);
      await expect(page.locator('.frame-buttons')).toBeHidden();
    } finally {
      await page.close();
    }
  });
}
