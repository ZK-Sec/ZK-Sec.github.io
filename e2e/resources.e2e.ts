import { expect, test } from '@playwright/test';

test('a buyer can copy the cloud brief and open the correct inquiry', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (text: string) => {
          Reflect.set(window, 'copiedBrief', text);
        },
      },
    });
  });
  await page.goto('/resources/cloud-security-review-checklist/');
  await page.getByRole('link', { name: /Jump to the project brief/ }).click();
  await page.getByRole('button', { name: 'Copy brief template' }).click();
  await expect(page.getByRole('status')).toHaveText('Brief template copied.');
  expect(await page.evaluate(() => Reflect.get(window, 'copiedBrief')))
    .toContain('Cloud platforms and business units in scope');
  await page.getByRole('link', { name: 'Request a scoped quote' }).click();
  await expect(page.getByLabel('Engagement')).toHaveValue('cloud-security');
});

test('the sample is printable with its scope and without site controls', async ({ page }) => {
  await page.goto('/resources/sample-security-review-summary/');
  await expect(page.getByRole('button', { name: 'Print sample' })).toBeVisible();
  await page.emulateMedia({ media: 'print' });
  await expect(page.getByRole('heading', { name: 'Sample security review executive summary' })).toBeVisible();
  await expect(page.getByText('Reviewed scope', { exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Request a scoped quote' })).toBeHidden();
  await expect(page.getByRole('button', { name: 'Print sample' })).toBeHidden();
});

for (const lang of ['en', 'tr']) {
  test('sample portfolio is accessible without JavaScript ' + lang, async ({browser}) => {
    const page = await browser.newPage({ javaScriptEnabled:false, viewport:{ width:320, height:760 } });
    try {
      await page.goto(lang === 'tr' ? '/tr/ornek-guvenlik-inceleme-raporu/' : '/resources/sample-security-review-summary/');
      const library = page.locator('#portfolio');
      await expect(library.locator('details')).toHaveCount(14);
      for (const section of await library.locator('details').all()) {
        if (await section.getAttribute('open') === null) await section.locator('summary').click();
        await expect(section.locator('table')).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
      }
      await expect(library.locator('#report-6')).toContainText('RC 2.4.1');
      await expect(library.locator('#report-10')).not.toContainText('APP-01');
      for (const prefix of ['sample-report-', 'customer-summary-', 'action-register-']) {
        const link = library.locator('a[download][href^="/'+prefix+'"]');
        const href = await link.getAttribute('href');
        expect(href).toContain(prefix + lang);
        const response = await page.request.get(href!);
        expect(response.ok()).toBeTruthy();
        expect((await response.body()).toString().startsWith(prefix === 'action-register-' ? '\ufeffZero Knowledge' : '%PDF')).toBeTruthy();
      }
    } finally { await page.close(); }
  });
}
