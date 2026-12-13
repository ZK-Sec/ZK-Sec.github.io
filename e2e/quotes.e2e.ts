import { expect, test } from '@playwright/test';

for (const tr of [false, true]) {
  test(`quote comparison and inquiry in ${tr ? 'Turkish' : 'English'}`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await page.route('https://www.googletagmanager.com/**', route => route.abort());
    if (tr) await page.addInitScript(() => localStorage.setItem('zk-analytics', 'enabled'));
    await page.goto(tr ? '/tr/web-api-guvenlik-incelemesi/' : '/resources/web-api-security-review-scope/');
    const section = page.locator('#compare-quotes');
    const inputs = section.getByRole('spinbutton');
    const status = section.getByRole('status');
    for (const [i, value] of [4000, 800, 500, 0, 5000, 0, 0, 0].entries()) {
      await inputs.nth(i).fill(String(value));
    }
    await expect(status).toContainText(tr ? 'Teklif B, 300' : 'Quote B costs 300');
    await inputs.last().fill('-1');
    await expect(status).not.toContainText('300');
    await inputs.last().fill('300');
    await expect(status).toHaveText(tr ? 'Toplamlar eşit.' : 'The totals are equal.');
    const events = await page.evaluate(() => (Reflect.get(window, 'dataLayer') ?? [])
      .map((item: ArrayLike<unknown>) => Array.from(item)).filter((item: unknown[]) => item[0] === 'event'));
    expect(events).toEqual(tr ? [['event', 'quote_comparison_complete', { engagement: 'application-security-review' }]] : []);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    await section.getByRole('button').click();
    await expect(inputs.first()).toHaveValue('');
    await section.getByRole('link').click();
    await expect(page.locator('#engagement')).toHaveValue('application-security-review');
  });
}
