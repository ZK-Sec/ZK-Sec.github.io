import { test, expect } from '@playwright/test';
import { offers } from '../src/lib/offers';
import { turkishOfferPath, turkishOffers } from '../src/lib/turkish-offers';

for (const lang of ['en', 'tr'] as const) {
  for (const offer of offers) {
    test(`${lang} engagement renders content and opens the right quote for ${offer.slug}`, async ({ page }) => {
      const tr = lang === 'tr';
      const localized = turkishOffers[offer.slug];
      const expected = tr ? localized : offer;
      const path = tr ? turkishOfferPath(localized) : `/engagements/${offer.slug}/`;
      await page.goto(tr ? '/tr/' : '/');
      const card = page.locator('.offer-row').filter({ hasText: offer.title });
      const heading = card.locator('h3 a');
      await expect(heading).toHaveAttribute('href', path);
      await card.locator('summary').click();
      await expect(card.locator('details a')).toHaveAttribute('href', path);
      const navigation = page.waitForResponse(r => r.request().isNavigationRequest() && new URL(r.url()).pathname === path);
      await heading.click();
      const response = await navigation;
      expect(response.status()).toBe(200);
      expect((await response.body()).byteLength, path + ' returned an empty document').toBeGreaterThan(0);
      await expect(page.locator('main h1')).toBeVisible();
      await expect(page.locator('main h1')).toHaveText(offer.title);
      await expect(page.locator('.engagement-intro .lede')).toHaveText(expected.description);
      await expect(page.locator('.deliverable-panel li')).toHaveText([...expected.deliverables]);
      await page.locator('.engagement-intro a.button').click();
      await expect(page.locator('#engagement')).toHaveValue(offer.slug);
      await expect(page.locator('#company')).toBeEditable();
    });
  }
}
