import { expect, test } from '@playwright/test';

test('a Turkish buyer can submit a localized project inquiry', async ({ page }) => {
  await page.route('**/api/project-inquiry', async (route) => {
    const params = route.request().postDataJSON();
    expect(params.email).toBe('security@example.com');
    expect(params.message).toContain('Hizmet: AI Application Security Review');
    expect(params.message).toContain('Yayına hazırlanan bir ürünümüz var.');
    await route.fulfill({ status: 200, json: { code: 'sent' } });
  });

  await page.goto('/tr/');
  await page.getByRole('main').getByRole('link', { name: 'AI Application Security Review', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'AI Application Security Review', exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Kapsam görüşmesi isteyin' }).click();
  await expect(page).toHaveURL(/\/tr\/iletisim\/\?engagement=ai-security-review$/);
  await expect(page.getByLabel('Hizmet', { exact: true })).toHaveValue('ai-security-review');
  await expect(page.locator('#contact-context-link')).toHaveText('AI Application Security Review');
  await expect(page.locator('#inquiry-brief')).toContainText('bağlı araçları');
  await page.getByLabel('Adınız veya şirketiniz').fill('Örnek Şirket');
  await page.getByLabel('İş e-posta adresiniz').fill('security@example.com');
  await page.getByLabel('Nasıl yardımcı olabiliriz?').fill('Yayına hazırlanan bir ürünümüz var.');
  await page.getByRole('button', { name: 'Proje talebini gönder' }).click();
  await expect(page.getByRole('status')).toHaveText('Proje talebiniz gönderildi.');
});

test('visitor can read a service and send a project inquiry', async ({ page }) => {
  await page.route('**/api/project-inquiry', async (route) => {
    const payload = route.request().postDataJSON();
    expect(payload.email).toBe('security@example.com');
    expect(payload.message).toContain('Engagement: Web & API Security Review');
    await route.fulfill({ status: 200, json: { code: 'sent' } });
  });

  await page.goto('/');
  await page.getByRole('main').getByRole('link', { name: 'Web & API Security Review', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Web & API Security Review', exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Request a scoped quote' }).first().click();
  await expect(page.getByLabel('Engagement')).toHaveValue('application-security-review');
  await page.getByLabel('Name or company').fill('Example Organization');
  await page.getByLabel('Work email').fill('security@example.com');
  await page.getByLabel('How can we help?').fill('We are preparing for a cloud security assessment.');
  await page.getByRole('button', { name: 'Send project inquiry' }).click();

  await expect(page.getByRole('status')).toHaveText('Your project inquiry was sent.');
  await expect(page.getByLabel('Work email')).toHaveValue('');
});

test('visitor can retry or copy their inquiry after a provider failure', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async (text: string) => { Reflect.set(window, 'copiedInquiry', text); } },
    });
  });
  let release = () => {};
  const providerDelay = new Promise<void>((ready) => { release = ready; });
  let requests = 0;
  await page.route('**/api/project-inquiry', async (route) => {
    requests++;
    await providerDelay;
    await route.fulfill({ status: 500, body: 'Unavailable' });
  });
  await page.goto('/contact/?engagement=compliance-audit');
  await page.getByLabel('Name or company').fill('Example Organization');
  await page.getByLabel('Work email').fill('security@example.com');
  await page.getByLabel('How can we help?').fill('We need help preparing for an audit.');
  const send = page.getByRole('button', { name: 'Send project inquiry' });
  await send.click();
  try {
    await expect(page.getByRole('status')).toHaveText('Sending…');
    await expect(page.getByLabel('How can we help?')).toBeDisabled();
    await page.locator('#lead-form').evaluate((form: HTMLFormElement) => form.requestSubmit());
  } finally {
    release();
  }

  await expect(page.getByRole('status')).toContainText('The message could not be sent.');
  expect(requests).toBe(1);
  await expect(send).toBeEnabled();
  await expect(page.getByLabel('How can we help?')).toBeEnabled();
  await expect(page.getByLabel('Work email')).toHaveValue('security@example.com');
  await page.getByRole('button', { name: 'Copy inquiry details' }).click();
  await expect(page.getByRole('status')).toContainText('Inquiry copied.');
  expect(await page.evaluate(() => Reflect.get(window, 'copiedInquiry')))
    .toContain('Engagement: Compliance & Audit Readiness\n\nWe need help preparing for an audit.');
  const email = await page.getByRole('link', { name: 'Open a project email draft' }).getAttribute('href');
  expect(new URL(email!).searchParams.get('body')).not.toContain('We need help preparing for an audit.');
});

test('the mobile header preserves the selected offer and identifies invalid fields', async ({ page }) => {
  await page.goto('/engagements/ai-security-review/');
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Contact' }).click();
  await expect(page.getByLabel('Engagement')).toHaveValue('ai-security-review');

  const company = page.getByLabel('Name or company');
  await company.fill('   ');
  await page.getByLabel('Work email').fill('security@example.com');
  await page.getByLabel('How can we help?').fill('We are preparing for launch.');
  await page.getByRole('button', { name: 'Send project inquiry' }).click();
  await expect(company).toBeFocused();
  await expect(company).toHaveAttribute('aria-invalid', 'true');
  await expect(page.getByRole('status')).toContainText('Please enter your name or company.');
});

test('a consulting service is selected when a buyer opens the inquiry', async ({ page }) => {
  await page.goto('/services/cloud-security/');
  await page.getByRole('main').getByRole('link', { name: 'Discuss your project' }).click();
  await expect(page.getByLabel('Engagement')).toHaveValue('cloud-security');
});

test('a recruitment inquiry preserves the hiring context', async ({ page }) => {
  await page.goto('/services/');
  await page.getByRole('link', { name: 'Cybersecurity Recruitment Support' }).click();
  await expect(page.getByRole('heading', { name: 'Cybersecurity Recruitment Support' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Scope', exact: true })).toBeVisible();
  await page.getByRole('main').getByRole('link', { name: 'Discuss your hiring needs' }).first().click();
  await expect(page.getByLabel('Engagement')).toHaveValue('cybersecurity-recruitment');
  await expect(page.getByRole('link', { name: 'Open a project email draft' }))
    .toHaveAttribute('href', /Cybersecurity%20Recruitment%20Support/);
});

test('the email alternative tracks the selected engagement without copying form data', async ({ page }) => {
  await page.goto('/contact/');
  await page.getByLabel('Engagement').selectOption('ai-security-review');
  await expect(page.locator('#inquiry-brief')).toContainText('kinds of data it handles');
  await page.getByLabel('How can we help?').fill('Contact draft kept out of the email URL');

  const draft = await page.getByRole('link', { name: 'Open a project email draft' }).getAttribute('href');
  expect(draft).toBeTruthy();
  const url = new URL(draft!);
  expect(url.searchParams.get('subject')).toBe('Project inquiry: AI Application Security Review');
  expect(url.searchParams.get('body')).toContain('Target date (if known):');
  expect(url.searchParams.get('body')).not.toContain('Contact draft kept out of the email URL');
});

test('the monitoring offer carries coverage into the inquiry', async ({ page }) => {
  await page.goto('/engagements/external-attack-surface-management/');
  await page.getByRole('link', { name: 'Discuss managed monitoring' }).click();
  await expect(page.getByLabel('Engagement')).toHaveValue('external-attack-surface-management');
  await expect(page.getByLabel('Exposure coverage')).toHaveValue('monitoring');
  const href = await page.getByRole('link', { name: 'Open a project email draft' }).getAttribute('href');
  expect(new URL(href!).searchParams.get('subject')).toContain('Baseline plus managed monitoring');
  await page.getByLabel('Engagement').selectOption('ai-security-review');
  await expect(page.getByLabel('Exposure coverage')).toBeHidden();
  const updated = await page.getByRole('link', { name: 'Open a project email draft' }).getAttribute('href');
  expect(new URL(updated!).searchParams.get('subject')).toBe('Project inquiry: AI Application Security Review');
});

test('the exposure baseline has its own quote path', async ({ page }) => {
  await page.goto('/engagements/external-attack-surface-management/');
  await page.getByRole('link', { name: 'Request a baseline quote' }).click();
  await expect(page.getByLabel('Engagement')).toHaveValue('external-attack-surface-management');
  await expect(page.getByLabel('Exposure coverage')).toHaveValue('baseline');
});

test('switching contact language keeps the selected offer and monitoring scope', async ({ page }) => {
  await page.goto('/contact/');
  await page.locator('#engagement').selectOption('external-attack-surface-management');
  await page.locator('#exposure-scope').selectOption('monitoring');
  const turkish = page.locator('[data-contact-language][lang="tr"]').filter({ visible: true }).last();
  await turkish.click();
  await expect(page).toHaveURL(/\/tr\/iletisim\/\?engagement=external-attack-surface-management&scope=monitoring$/);
  await expect(page.locator('#engagement')).toHaveValue('external-attack-surface-management');
  await expect(page.locator('#exposure-scope')).toHaveValue('monitoring');

  await page.locator('#engagement').selectOption('ai-security-review');
  const english = page.locator('[data-contact-language][lang="en"]').filter({ visible: true }).last();
  await english.click();
  await expect(page).toHaveURL(/\/contact\/\?engagement=ai-security-review$/);
  await expect(page.locator('#engagement')).toHaveValue('ai-security-review');
});
