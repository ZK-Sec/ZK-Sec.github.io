import { expect, test } from '@playwright/test';

for (const path of ['/tools/', '/tr/araclar/']) {
  test('private RFP transfer and attribution ' + path, async ({page}) => {
    await page.setViewportSize({width:320,height:680});
    await page.addInitScript(() => localStorage.setItem('zk-analytics','enabled'));
    await page.route('https://www.googletagmanager.com/**',r => r.abort());
    await page.route('**/api/project-inquiry',r => r.fulfill({json:{code:'sent'}}));
    await page.goto(path+'?private=hidden-value');
    await page.locator('#service').selectOption('ai-security-review');
    await page.locator('#kind').selectOption('rfp');
    await page.locator('.planner input').first().fill('Private project');
    await expect(page.locator('.planner textarea')).toHaveValue(/Private project/);
    await page.locator('#ai input').first().check();
    await expect(page.locator('#ai [role=status]')).toContainText('4');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    const download = page.waitForEvent('download');
    await page.locator('#save').click();
    expect((await download).suggestedFilename()).toBe('rfp.txt');
    await page.locator('#transfer').click();
    await expect(page.locator('#message')).toHaveValue(/Private project/);
    await expect(page.locator('#engagement')).toHaveValue('ai-security-review');
    expect(await page.evaluate(() => sessionStorage.getItem('zk-inquiry-draft'))).toBeNull();
    await page.locator('#company').fill('Sample');
    await page.locator('#email').fill('test@example.com');
    await page.locator('#lead-form button[type=submit]').click();
    await expect(page.locator('#message')).toHaveValue('');
    const events = await page.evaluate(() => JSON.stringify(Reflect.get(window,'dataLayer')));
    expect(events).toContain('"inquiry_source":"'+path+'"');
    expect(events).toContain('generate_lead');
    expect(events).not.toMatch(/hidden-value|Private project|test@example/);
  });
}
test('guide template and CTA preserve service', async ({page}) => {
  await page.goto('/resources/web-api-security-review-scope/');
  await page.locator('#brief-transfer').click();
  await expect(page.locator('#message')).toHaveValue(/Application or API name/);
  await expect(page.locator('#engagement')).toHaveValue('application-security-review');
});

test('contact link reports only the canonical path on opt-in', async ({page}) => {
  await page.addInitScript(() => localStorage.setItem('zk-analytics','enabled'));
  await page.route('https://www.googletagmanager.com/**',r => r.abort());
  await page.goto('/resources/web-api-security-review-scope/?private=hidden-value');
  const event = await page.locator('#compare-quotes a').evaluate(link => {
    link.addEventListener('click', e => e.preventDefault(), {once:true});
    (link as HTMLAnchorElement).click();
    return Array.from(Reflect.get(window,'dataLayer').at(-1));
  });
  expect(event).toEqual(['event','inquiry_cta_click',{engagement:'application-security-review', inquiry_source:'/resources/web-api-security-review-scope/'}]);
});
