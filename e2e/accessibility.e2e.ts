import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('key buyer pages pass automated WCAG AA checks', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });

  for (const path of ['/', '/services/', '/engagements/ai-security-review/', '/engagement-process/', '/contact/']) {
    await page.goto(path);
    if (path === '/contact/') {
      await expect(page.getByRole('button', { name: 'Send project inquiry' })).toBeVisible();
    }

    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(violations, path).toEqual([]);
  }
});

test('changing analytics preference keeps the current inquiry draft', async ({ page }) => {
  await page.route('https://www.googletagmanager.com/**', (route) => route.fulfill({ body: '' }));
  await page.goto('/contact/');
  const message = page.getByLabel('How can we help?');
  await message.fill('A pre-release AI application review.');
  await page.getByRole('button', { name: 'Enable analytics' }).click();
  await expect(page.getByRole('button', { name: 'Disable analytics' })).toBeVisible();
  await expect(message).toHaveValue('A pre-release AI application review.');
  await page.getByRole('button', { name: 'Disable analytics' }).click();
  await expect(message).toHaveValue('A pre-release AI application review.');
  expect(await page.evaluate(() => Reflect.get(window, 'ga-disable-G-N19FJ6FCL1'))).toBe(true);
});
