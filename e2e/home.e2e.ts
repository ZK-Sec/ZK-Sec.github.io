import { expect, test } from '@playwright/test';

test('mobile can start and release the original Spline scene', async ({ page }) => {
  const rendererRequests: string[] = [];
  page.on('request', (request) => {
    if (request.url().includes('/_astro/runtime.')) rendererRequests.push(request.url());
  });
  await page.route('**/_astro/runtime.*.js', (route) => route.fulfill({
    contentType: 'text/javascript',
    body: 'export class Application { async load(url, variables, options) { await fetch(url, options); } dispose() { window.sceneDisposed = true; } }',
  }));
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('#home-splash')).toHaveCount(0);
  await expect(page.locator('#home-scene canvas')).toHaveCount(0);
  expect(rendererRequests).toEqual([]);

  const sceneResponse = page.waitForResponse('**/scenes/home.splinecode');
  await page.getByRole('button', { name: 'Play 3D scene' }).click();
  expect((await sceneResponse).ok()).toBe(true);
  await expect(page.locator('#home-scene canvas')).toBeVisible();
  expect(rendererRequests).toHaveLength(1);
  await page.getByRole('button', { name: 'Stop 3D scene' }).click();
  await expect(page.locator('#home-scene canvas')).toHaveCount(0);
  expect(await page.evaluate(() => Reflect.get(window, 'sceneDisposed'))).toBe(true);
});

test('the homepage respects the reduced-motion preference', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('#home-scene canvas')).toHaveCount(0);
  await expect(page.locator('.hero-static-art')).toBeVisible();
  await expect(page.getByRole('link', { name: /Request a scoped quote/ })).toBeVisible();
});

test.describe('desktop scene', () => {
  test.use({ viewport: { width: 1440, height: 900 }, isMobile: false, hasTouch: false });

  test('the desktop scene loads on demand and pauses when scrolled away', async ({ page }) => {
    await page.route('**/_astro/runtime.*.js', (route) => route.fulfill({
      contentType: 'text/javascript',
      body: `
        export class Application {
          isStopped = false;
          constructor(canvas) { this.canvas = canvas; }
          async load() {}
          stop() { this.isStopped = true; this.canvas.dataset.paused = 'true'; }
          play() { this.isStopped = false; this.canvas.dataset.paused = 'false'; }
          dispose() {}
        }
      `,
    }));
    await page.goto('/');
    await expect(page.getByRole('link', { name: 'Request a scoped quote' })).toBeVisible();
    await expect(page.locator('#home-scene canvas')).toHaveCount(0);
    await page.getByRole('button', { name: 'Play 3D scene' }).click();
    const canvas = page.locator('#home-scene canvas[data-ready="true"]');
    await expect(canvas).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await expect(canvas).toHaveAttribute('data-paused', 'true');
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(canvas).toHaveAttribute('data-paused', 'false');
  });
});

test('on a compact screen both hero actions fit and skip navigation focuses the content', async ({ page, browserName }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  for (const name of [/Request a scoped quote/, /View services/]) {
    const action = page.getByRole('link', { name });
    await expect(action).toBeVisible();
    const bounds = await action.boundingBox();
    expect(bounds && bounds.y + bounds.height).toBeLessThanOrEqual(568);
  }

  // WebKit's default keyboard preference requires Option+Tab to reach links.
  await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
});

test('the scoped quote fits in the first landscape view', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const { path, width, height } of [
    { path: '/', width: 568, height: 320 },
    { path: '/', width: 844, height: 390 },
    { path: '/engagements/external-attack-surface-management/', width: 844, height: 390 },
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto(path);
    const quote = page.getByRole('main').getByRole('link', { name: /Request a scoped quote/ }).first();
    const bounds = await quote.boundingBox();
    expect(bounds && bounds.y + bounds.height, path).toBeLessThanOrEqual(height);
  }
});

test('the compact navigation stays in the viewport and supports keyboard dismissal', async ({ page, browserName }) => {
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

  await page.setViewportSize({ width: 272, height: 568 });
  await expect(disclosure).toHaveText(/Menu/);
  await expect(nav.getByRole('link', { name: 'Services' })).toBeHidden();
  await page.keyboard.press('Enter');
  await expect(nav.getByRole('link', { name: 'Services' })).toBeVisible();
  await nav.getByRole('link', { name: 'About' }).focus();
  const tabKey = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
  await page.keyboard.press(tabKey);
  const turkishLink = nav.getByRole('link', { name: 'Türkçe' });
  await expect(turkishLink).toBeFocused();
  await expect(turkishLink).toHaveAttribute('href', '/tr/');
  await page.keyboard.press(tabKey);
  await expect(nav.getByRole('link', { name: 'Contact' })).toBeFocused();
  await expect(nav.getByRole('link', { name: 'Services' })).toBeHidden();
});

test('buyers can open the report and procurement paths from the homepage', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Read the sample report' }).click();
  await page.locator('#report-6 summary').click();
  await expect(page.locator('#report-6 .chapter')).toBeVisible();
  await expect(page.locator('#report-6 .chapter')).toContainText('APP-01');
  await expect(page.locator('#report-6 .chapter')).toContainText('PENDING INDEPENDENT VERIFICATION');
  await page.goto('/');
  const paths = page.getByRole('navigation', { name: 'Common security objectives' });
  await paths.getByRole('link', { name: /Approve a security supplier/ }).click();
  await expect(page.getByRole('heading', { name: 'From scope to closeout' })).toBeVisible();
});

test('a direct service section link opens at the service catalog', async ({ page }) => {
  await page.goto('/#services');
  await expect(page.getByRole('heading', { name: 'Start with a defined engagement' })).toBeInViewport();
});

test('the header keeps service content visible when text is doubled', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto('/services/');
  await page.evaluate(() => { document.documentElement.style.fontSize = '32px'; });
  await expect.poll(() => page.evaluate(() => {
    const header = document.querySelector('.header-inner')?.getBoundingClientRect();
    const heading = document.querySelector('h1')?.getBoundingClientRect();
    const nav = document.querySelector('.header-inner nav')?.getBoundingClientRect();
    return !!header && !!heading && !!nav && header.bottom <= heading.top && nav.right <= innerWidth;
  })).toBe(true);
  await page.getByRole('link', { name: 'Defined engagements' }).click();
  const anchorReveal = await page.evaluate(() => {
    const header = document.querySelector('.header-inner')?.getBoundingClientRect();
    const target = document.querySelector('#defined-engagements')?.getBoundingClientRect();
    return !!header && !!target && target.top >= header.bottom;
  });
  expect(anchorReveal).toBe(true);
});

test('buyer pages reflow when text is doubled on a compact screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const path of ['/services/', '/engagements/ai-security-review/', '/resources/cloud-security-review-checklist/', '/contact/']) {
    await page.goto(path);
    await page.evaluate(() => { document.documentElement.style.fontSize = '32px'; });
    await expect.poll(() => page.evaluate(() => {
      const header = document.querySelector('.header-inner')?.getBoundingClientRect();
      const content = document.querySelector('main .breadcrumbs, main h1')?.getBoundingClientRect();
      return !!header && !!content && header.bottom <= content.top
        && document.documentElement.scrollWidth <= innerWidth;
    }), { message: path }).toBe(true);
  }
});

test('language switch is visible without opening the mobile menu and uses the matching page', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/engagements/ai-security-review/');
  const header = page.locator('.site-header');
  await header.getByRole('link', { name: 'Türkçe', exact: true }).click();
  await expect(page).toHaveURL(/\/tr\/hizmetler\/yapay-zeka-guvenlik-testi\/$/);
  await header.getByRole('link', { name: 'English', exact: true }).click();
  await expect(page).toHaveURL(/\/engagements\/ai-security-review\/$/);
});

test.describe('with Turkish as the preferred browser language', () => {
  test.use({ locale: 'tr-TR' });

  test('the language suggestion is optional and its dismissal lasts for the tab session', async ({ page }) => {
    await page.goto('/');
    const hint = page.getByRole('complementary', { name: 'Dil önerisi' });
    await expect(hint.getByRole('link', { name: 'Türkçe devam et' })).toHaveAttribute('href', '/tr/');
    await expect(page).toHaveURL(/\/$/);
    await hint.getByRole('button', { name: 'Dil önerisini kapat' }).click();
    await expect(hint).toBeHidden();
    await page.reload();
    await expect(hint).toBeHidden();
  });
});
