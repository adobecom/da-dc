import { expect, test } from '@playwright/test';
import { features } from './tools.spec.js';
import { BASE_URLS } from '../../libs/config.js';
import checkLinks from '../../libs/link-checker.js';
import ToolsMobilePage from './tools.mobile.page.js';

test.describe('Acrobat tools mobile page suite', () => {
  features.forEach((feature) => {
    test(`${feature.name} mobile page,${feature.tags} @mobile @page-only @smoke @regression`, async ({ page, baseURL, request, browserName }) => {
      const tools = new ToolsMobilePage(page);
      const toolURL = new URL(`${baseURL}${feature.path}`);

      await test.step(`Go to ${feature.path}`, async () => {
        const response = await page.goto(toolURL.href, { waitUntil: 'load' });
        expect(response.ok()).toBeTruthy();
        await expect(page).toHaveURL((url) => url.origin === toolURL.origin && url.pathname === toolURL.pathname);
        await expect(tools.main).toBeVisible();
        await tools.dismissCookieBanner();
      });

      await test.step('Verify mobile header and navigation button are visible', async () => {
        await tools.verifyNavigation();
      });
      await test.step('Verify instructions and benefits are readable on mobile', async () => {
        await tools.verifyContent();
      });
      await test.step('Expand and collapse every FAQ', async () => {
        await tools.verifyFAQ();
      });
      if (feature.data.hasVideo) {
        await test.step('Verify the instructional video plays', async (step) => {
          step.skip(browserName !== 'webkit', 'Video playback is checked only in WebKit; bundled Chromium lacks the required codec.');
          await tools.verifyVideo();
        });
      }
      await test.step('Expand and collapse related-tool groups', async () => {
        await tools.verifyRelatedTools();
      });
      await test.step('Verify footer links are visible', async () => {
        await tools.verifyFooter();
      });
      if (feature.data.hasReview) {
        await test.step('Verify the review section and five rating controls', async () => {
          await tools.verifyReviewControls();
        });
        await test.step('Submit a five-star review on stage and verify it persists after refresh', async (step) => {
          step.skip(toolURL.origin !== new URL(BASE_URLS.stage).origin, 'Live reviews are submitted only to the staging review service.');
          await tools.verifyReviewSubmission();
        });
      }
      await test.step('Verify page sections fit the mobile screen', async () => {
        await tools.verifyLayout();
      });

      if ([BASE_URLS.stage, BASE_URLS.prod].some((url) => new URL(url).origin === toolURL.origin)) {
        await test.step('Check internal and external links for HTTP 404', async () => {
          const results = await checkLinks(page, request);
          await test.info().attach('link-check-results', {
            body: JSON.stringify(results, null, 2),
            contentType: 'application/json',
          });
          expect.soft(results.filter((result) => result.status === 404), 'Links returning HTTP 404').toEqual([]);
        });
      }
    });
  });
});
