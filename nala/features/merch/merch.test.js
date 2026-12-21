import { expect, test } from '@playwright/test';
import MerchCards from '../../libs/blocks/merch-card.js';
import { features } from './merch.spec.js';

test.describe('Merch cards on the plans page', () => {
  features.forEach((feature) => {
    const { path, data: { currency, country, locale, tabs } } = feature;

    test.describe(feature.name, () => {
      test.use({ locale });

      Object.entries(tabs).forEach(([tabId, cards]) => {
        test(`${feature.name}-${tabId}, ${feature.tags}`, async ({ page, baseURL }) => {
          await test.step('Go to the plans page with a fixed country', async () => {
            await page.context().addCookies([{ name: 'country', value: country, url: baseURL }]);
            const response = await page.goto(`${baseURL}${path}`, { waitUntil: 'domcontentloaded' });
            expect(response.ok(), `Plans page response: ${response.status()} ${response.url()}`).toBeTruthy();
          });

          await test.step(`Select ${tabId}`, async () => {
            const tab = page.locator(`button#tab-${tabId}`);
            await expect(tab).toBeVisible({ timeout: 60000 });
            await tab.click();
            await expect(tab).toHaveAttribute('aria-selected', 'true');
            await expect(page.locator(`#tab-panel-${tabId}`)).toBeVisible();
          });

          await test.step('Verify locale-specific cards, prices, and offers', async () => {
            const merchCards = new MerchCards(page, page.locator(`#tab-panel-${tabId}`));
            await merchCards.verifyExpectedCards(cards, { currency });
          });
        });
      });
    });
  });
});
