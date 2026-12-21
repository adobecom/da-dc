import { errors, expect } from '@playwright/test';
import BasePage from '../../libs/basepage.js';
import { BASE_URLS } from '../../libs/config.js';

export default class ToolsContentPage extends BasePage {
  constructor(page) {
    super(page);
    this.main = page.getByRole('main');
    this.faq = this.main.locator('section.faq');
    this.howTo = this.main.locator('section.howto');
    this.review = this.main.locator('section.rnr-section');
  }

  async dismissCookieBanner() {
    const cookieAccept = this.page.locator('#onetrust-accept-btn-handler');
    // Consent is regional and must be dismissed before interacting with the page.
    await cookieAccept.waitFor({ state: 'visible', timeout: 10000 }).catch((error) => {
      if (!(error instanceof errors.TimeoutError)) throw error;
    });
    if (await cookieAccept.isVisible()) {
      await cookieAccept.click();
      await expect(this.page.locator('#onetrust-banner-sdk')).toBeHidden();
    }
  }

  async verifyPageChrome() {
    await expect(this.page.locator('.adobe-header')).toBeVisible();
    await expect(this.page.getByRole('contentinfo')).toBeVisible();
  }

  async verifyVideo() {
    const trigger = this.howTo.locator('[data-howto-video]');
    const dialog = this.howTo.locator('.howto-dialog');
    const video = dialog.locator('video');
    const close = dialog.locator('.howto-dialog-close');
    await trigger.click();
    await expect(dialog).toBeVisible();
    await expect(video).toBeVisible();
    await expect.poll(() => video.evaluate((element) => !element.paused && element.currentTime > 0.25), {
      message: 'The instructional video playback should advance',
      timeout: 30000,
    }).toBe(true);
    await close.click();
    await expect(dialog).toBeHidden();
    await expect(video).toHaveJSProperty('paused', true);
  }

  async verifyReviewControls() {
    await this.review.scrollIntoViewIfNeeded();
    await expect(this.review).toBeVisible();
    await expect(this.review.getByRole('heading', { level: 3 })).toBeVisible();
    const stars = this.review.getByRole('radio');
    await expect(stars).toHaveCount(5);
    for (let index = 0; index < 5; index += 1) {
      await expect(stars.nth(index)).toBeVisible();
      await expect(stars.nth(index)).toBeEnabled();
    }
  }

  async verifyReviewSubmission() {
    expect(new URL(this.page.url()).origin, 'Reviews may only be submitted on stage').toBe(new URL(BASE_URLS.stage).origin);
    const service = 'https://rnr-stage.adobe.io/v1';
    await expect(this.review, 'The review service must be the staging service').toHaveAttribute('data-rnr-uri', service);
    await this.page.route('https://rnr.adobe.io/**', (route) => (
      route.request().method() === 'POST' ? route.abort('blockedbyclient') : route.continue()
    ));

    const fiveStars = this.review.getByTestId('star-rating-5');
    const comments = this.review.getByTestId('review-rating-comments');
    const submit = this.review.getByTestId('send-review-btn');
    await fiveStars.check();
    await expect(fiveStars).toBeChecked();
    await comments.fill('nice product');
    await expect(submit).toBeEnabled();
    const [response] = await Promise.all([
      this.page.waitForResponse((result) => (
        result.url() === `${service}/reviews` && result.request().method() === 'POST'
      ), { timeout: 30000 }),
      submit.click(),
    ]);
    expect(response.ok(), `Staging review submission returned HTTP ${response.status()}`).toBeTruthy();
    expect(response.request().postDataJSON()).toMatchObject({ rating: 5, text: 'nice product' });
    await expect(this.review.getByTestId('review-submit-response')).toBeVisible();

    const refreshed = await this.page.reload({ waitUntil: 'load' });
    expect(refreshed.ok()).toBeTruthy();
    await this.review.scrollIntoViewIfNeeded();
    await expect(this.review).toHaveAttribute('data-rnr-ready', 'true');
    await expect(fiveStars).toBeChecked();
    await expect(this.review.locator('.rnr-star.is-active')).toHaveCount(5);
    const stars = this.review.getByRole('radio');
    await expect(stars).toHaveCount(5);
    for (let index = 0; index < 5; index += 1) {
      await expect(stars.nth(index)).toBeDisabled();
    }
    await expect(comments).toBeHidden();
    await expect(submit).toBeHidden();
  }
}
