import { expect, test } from '@playwright/test';
import path from 'path';
import { features } from './tools.spec.js';
import ToolsPage from './tools.page.js';
import { BASE_URLS } from '../../libs/config.js';
import checkLinks from '../../libs/link-checker.js';

const rewritePDF = path.resolve(__dirname, '../../assets/tools-rewrite.pdf');
const conversionJPG = path.resolve(__dirname, '../../assets/tools-conversion.jpg');

test.describe('Acrobat tools test suite', () => {
  features.forEach((feature) => {
    const inputTypes = feature.data.type === 'writing' ? ['text', 'pdf'] : ['image'];
    inputTypes.forEach((inputType) => {
      const scenarioTags = inputType === 'pdf'
        ? '@regression @rewrite @pdf-input'
        : `@smoke @regression${inputType === 'text' ? ' @rewrite @text-input' : ''}`;
      test(`${feature.name} ${inputType} scenario,${feature.tags} ${scenarioTags}`, async ({ page, baseURL, request, browserName }) => {
        const tools = new ToolsPage(page);
        const toolURL = new URL(`${baseURL}${feature.path}`);

        await test.step(`Go to ${feature.path}`, async () => {
          const response = await page.goto(toolURL.href, { waitUntil: 'domcontentloaded' });
          expect(response.ok()).toBeTruthy();
          await expect(page).toHaveURL((url) => url.origin === toolURL.origin && url.pathname === toolURL.pathname);
          await expect(tools.heading).toBeVisible();
        });

        if (inputType !== 'pdf') {
          await tools.dismissCookieBanner();
          await test.step('Verify header and footer are visible', async () => {
            await tools.verifyPageChrome();
          });
          if (feature.data.hasVideo) {
            await test.step('Verify the instructional video plays', async (step) => {
              step.skip(browserName !== 'webkit', 'Video playback is checked only in WebKit; bundled Chromium lacks the required codec.');
              await tools.verifyVideo();
            });
          }
          if ([BASE_URLS.stage, BASE_URLS.prod].some((url) => new URL(url).origin === toolURL.origin)) {
            await test.step('Check internal and external links', async () => {
              const results = await checkLinks(page, request);
              await test.info().attach('link-check-results', {
                body: JSON.stringify(results, null, 2),
                contentType: 'application/json',
              });
              expect.soft(results.filter((result) => result.status === 404), 'Links returning HTTP 404').toEqual([]);
            });
          }
          await test.step('Verify tool controls', async () => {
            if (inputType === 'text') {
              await tools.verifyWritingControls();
            } else {
              await expect(tools.main.getByTestId('verb-content')).toBeVisible();
              await expect(tools.selectFile).toBeVisible();
              await expect(tools.selectFile).toBeEnabled();
            }
          });

          await test.step('Expand and collapse a frequently asked question', async () => {
            await tools.verifyFAQ();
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
          if (inputType === 'text') {
            await test.step('Open and close writing settings menus', async () => {
              await tools.verifyWritingMenus();
            });
            await test.step('Try sample text and clear it', async () => {
              await tools.verifySampleText();
            });
          }
        }

        if (inputType === 'image') {
          await test.step('Open and cancel the image file picker', async () => {
            await tools.verifyImagePicker();
            await expect(page).toHaveURL((url) => url.origin === toolURL.origin && url.pathname === toolURL.pathname);
          });
          await test.step('Convert a JPG and verify the downloaded PDF', async () => {
            await tools.verifyImageConversion(conversionJPG);
          });
        } else {
          await test.step(`Provide ${inputType} input`, async () => {
            if (inputType === 'text') {
              await tools.verifyTextEditing('The team planned a short meeting to discuss the project and agree on the next steps.');
            } else {
              await tools.uploadWritingFile(rewritePDF);
            }
          });

          await tools.verifyRewriteResults();
        }
      });
    });
  });
});
