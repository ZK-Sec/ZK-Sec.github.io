import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('key buyer pages pass automated WCAG AA checks', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });

  for (const path of ['/', '/engagements/', '/tr/hizmetler/', '/tools/', '/tr/araclar/', '/resources/web-api-security-review-scope/', '/tr/web-api-guvenlik-incelemesi/', '/services/', '/engagements/ai-security-review/', '/engagement-process/', '/about/', '/resources/sample-security-review-summary/', '/contact/',
    '/tr/', '/tr/hakkimizda/', '/tr/hizmetler/yapay-zeka-guvenlik-testi/', '/tr/calisma-sureci/',
    '/tr/ornek-guvenlik-inceleme-raporu/', '/tr/iletisim/']) {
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

test('inquiry analytics requires opt-in and excludes contact form content', async ({ page }) => {
  await page.route('https://www.googletagmanager.com/**', (route) => route.fulfill({ body: '' }));
  await page.route('**/api/project-inquiry', (route) => route.fulfill({ json: { code: 'sent' } }));
  await page.goto('/contact/?engagement=ai-security-review');
  await page.getByLabel('Name or company').fill('Example Organization');
  expect(await page.evaluate(() => Reflect.get(window, 'dataLayer'))).toBeUndefined();

  await page.getByRole('button', { name: 'Enable analytics' }).click();
  expect(await page.evaluate(() => JSON.stringify(Reflect.get(window, 'dataLayer')))).not.toContain('inquiry_form_start');
  await page.getByLabel('Work email').fill('security@example.com');
  await page.getByLabel('How can we help?').fill('Fictional launch engagement.');
  await page.getByRole('button', { name: 'Send project inquiry' }).click();
  await expect(page.getByRole('status')).toHaveText('Your project inquiry was sent.');

  const events = await page.evaluate(() => {
    const layer: ArrayLike<unknown>[] = Reflect.get(window, 'dataLayer');
    return layer.map((entry) => Array.from(entry)).filter(([command]) => command === 'event');
  });
  expect(events).toEqual([
    ['event', 'inquiry_form_start', { engagement: 'ai-security-review' }],
    ['event', 'generate_lead', { engagement: 'ai-security-review' }],
  ]);
});

test('direct email intent records the selected offer only after opt-in', async ({ page }) => {
  await page.route('https://www.googletagmanager.com/**', (route) => route.fulfill({ body: '' }));
  await page.goto('/engagements/ai-security-review/');
  const email = page.locator('.footer-email');
  await email.evaluate((link) => link.addEventListener('click', (event) => event.preventDefault()));
  await email.click();
  expect(await page.evaluate(() => Reflect.get(window, 'dataLayer'))).toBeUndefined();

  await page.getByRole('button', { name: 'Enable analytics' }).click();
  await email.click();
  const events = await page.evaluate(() => {
    const layer: ArrayLike<unknown>[] = Reflect.get(window, 'dataLayer');
    return layer.map((entry) => Array.from(entry)).filter(([command]) => command === 'event');
  });
  expect(events).toEqual([['event', 'inquiry_email_open', { engagement: 'ai-security-review' }]]);
});

test('phone links measure intent only after opt-in', async ({ page }) => {
  await page.route('https://www.googletagmanager.com/**', (route) => route.fulfill({ body: '' }));
  await page.goto('/contact/?engagement=ai-security-review');
  const phone = page.locator('[data-inquiry-phone]');
  const footerPhone = page.locator('.footer-phone');
  for (const link of [phone, footerPhone]) {
    await expect(link).toHaveAttribute('href', 'tel:+15645448505');
    await link.evaluate((element) => element.addEventListener('click', (event) => event.preventDefault()));
  }
  await phone.click();
  await footerPhone.click();
  expect(await page.evaluate(() => Reflect.get(window, 'dataLayer'))).toBeUndefined();

  await page.getByRole('button', { name: 'Enable analytics' }).click();
  await phone.click();
  await footerPhone.click();
  const events = await page.evaluate(() => {
    const layer: ArrayLike<unknown>[] = Reflect.get(window, 'dataLayer');
    return layer.map((entry) => Array.from(entry)).filter(([command]) => command === 'event');
  });
  expect(events).toEqual([
    ['event', 'inquiry_phone_click', { engagement: 'ai-security-review' }],
    ['event', 'inquiry_phone_click', { engagement: 'general' }],
  ]);
});

test('consented analytics recognizes a tagged ChatGPT visit without sending the URL query', async ({ page }) => {
  await page.route('https://www.googletagmanager.com/**', (route) => route.fulfill({ body: '' }));
  await page.goto('/?utm_source=chatgpt.com&utm_content=example&note=private');
  expect(await page.evaluate(() => Reflect.get(window, 'dataLayer'))).toBeUndefined();

  await page.getByRole('button', { name: 'Enable analytics' }).click();
  const options = await page.evaluate(() => {
    const layer: ArrayLike<unknown>[] = Reflect.get(window, 'dataLayer');
    return layer.map((entry) => Array.from(entry)).find(([command]) => command === 'config')?.[2];
  });
  expect(options).toEqual({
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: new URL('/', page.url()).href,
    page_referrer: '',
    campaign_source: 'chatgpt.com',
    campaign_medium: 'ai-assistant',
    campaign_name: '(ai-assistant)',
  });
});

test('consented analytics recognizes the Turkish LinkedIn campaign without sending the URL query', async ({ page }) => {
  await page.route('https://www.googletagmanager.com/**', (route) => route.fulfill({ body: '' }));
  await page.goto('/tr/?utm_source=linkedin&utm_medium=organic_social&utm_campaign=turkish_consulting&note=private');
  expect(await page.evaluate(() => Reflect.get(window, 'dataLayer'))).toBeUndefined();

  await page.getByRole('button', { name: 'Analitiği etkinleştir' }).click();
  await expect(page.getByRole('button', { name: 'Analitiği kapat' })).toBeVisible();
  const options = await page.evaluate(() => {
    const layer: ArrayLike<unknown>[] = Reflect.get(window, 'dataLayer');
    return layer.map((entry) => Array.from(entry)).find(([command]) => command === 'config')?.[2];
  });
  expect(options).toEqual({
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: new URL('/tr/', page.url()).href,
    page_referrer: '',
    campaign_source: 'linkedin',
    campaign_medium: 'organic_social',
    campaign_name: 'turkish_consulting',
  });
});

test('analytics strips query details and respects a preference changed in another tab', async ({ context, page }) => {
  await context.route('https://www.googletagmanager.com/**', (route) => route.fulfill({ body: '' }));
  await page.goto('/contact/?engagement=ai-security-review');
  await page.getByRole('button', { name: 'Enable analytics' }).click();
  const options = await page.evaluate(() => {
    const layer: ArrayLike<unknown>[] = Reflect.get(window, 'dataLayer');
    return layer.map((entry) => Array.from(entry)).find(([command]) => command === 'config')?.[2];
  });
  expect(options).toEqual({
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: new URL('/contact/', page.url()).href,
    page_referrer: '',
  });

  const otherTab = await context.newPage();
  await otherTab.goto('/privacy/');
  await otherTab.getByRole('button', { name: 'Disable analytics' }).click();
  await expect(page.getByRole('button', { name: 'Enable analytics' })).toBeVisible();
  expect(await page.evaluate(() => Reflect.get(window, 'ga-disable-G-N19FJ6FCL1'))).toBe(true);
});

test('restoring a page refreshes its analytics preference', async ({ context, page }) => {
  await context.route('https://www.googletagmanager.com/**', (route) => route.fulfill({ body: '' }));
  await page.goto('/contact/');
  await page.getByRole('button', { name: 'Enable analytics' }).click();
  await page.getByLabel('How can we help?').fill('Current inquiry draft');
  await page.evaluate(() => {
    localStorage.setItem('zk-analytics', 'disabled');
    window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }));
  });
  await expect(page.getByRole('button', { name: 'Enable analytics' })).toBeVisible();
  expect(await page.evaluate(() => Reflect.get(window, 'ga-disable-G-N19FJ6FCL1'))).toBe(true);
  await expect(page.getByLabel('How can we help?')).toHaveValue('Current inquiry draft');
});

test('the high-contrast home keeps decorative artwork out of the reading area', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' });
  await page.goto('/');
  await expect(page.locator('.hero-static-art')).toBeHidden();
  await expect(page.getByRole('heading', { name: 'Product security for SaaS teams' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Request a scoped quote' })).toBeVisible();
});
