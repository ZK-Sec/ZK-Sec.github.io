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
