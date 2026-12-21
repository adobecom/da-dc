import { expect, test } from '@playwright/test';
import path from 'path';
import { features } from './heic-to-pdf.spec.js';
import HeicToPdfPage from './heic-to-pdf.page.js';

const conversionHEIC = path.resolve(__dirname, '../../assets/heic-conversion.heic');

test.describe('HEIC to PDF test suite', () => {
  features.forEach((feature) => {
    test(`${feature.name} image scenario, ${feature.tags}`, async ({ page, baseURL }) => {
      const heic = new HeicToPdfPage(page);
      const toolURL = new URL(`${baseURL}${feature.path}`);

      await test.step(`Go to ${feature.path}`, async () => {
        const response = await page.goto(toolURL.href, { waitUntil: 'domcontentloaded' });
        expect(response.ok()).toBeTruthy();
        await expect(page).toHaveURL(toolURL.href);
        await expect(heic.heading).toBeVisible();
        await expect(heic.main.getByRole('heading', { level: 2 }).first()).toBeVisible();
      });

      await test.step('Open and cancel the HEIC file picker', async () => {
        await heic.verifyFilePicker();
        await expect(page).toHaveURL(toolURL.href);
      });

      await test.step('Expand and collapse a frequently asked question', async () => {
        await heic.verifyFAQ();
      });

      await test.step('Convert a HEIC and verify the downloaded PDF', async () => {
        await heic.verifyImageConversion(conversionHEIC);
      });
    });
  });
});
