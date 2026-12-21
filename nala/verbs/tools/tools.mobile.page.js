import { expect } from '@playwright/test';
import ToolsContentPage from './tools.content.page.js';

export default class ToolsMobilePage extends ToolsContentPage {
  constructor(page) {
    super(page);
    this.menuButton = page.locator('.ah-hamburger');
    this.benefits = this.main.locator('section.benefits');
    this.relatedTools = this.main.locator('section.rt');
    this.footer = page.getByRole('contentinfo');
  }

  async verifyNavigation() {
    await expect(this.page.locator('.adobe-header')).toBeVisible();
    await expect(this.menuButton).toBeVisible();
  }

  async verifyContent() {
    await this.howTo.scrollIntoViewIfNeeded();
    await expect(this.howTo).toBeInViewport();
    await expect(this.howTo.getByRole('heading', { level: 2 })).toBeVisible();
    await expect(this.howTo.locator('li').first()).toBeVisible();
    await this.benefits.scrollIntoViewIfNeeded();
    await expect(this.benefits).toBeInViewport();
    await expect(this.benefits.getByRole('heading', { level: 2 })).toBeVisible();
  }

  async verifyFAQ() {
    await this.faq.scrollIntoViewIfNeeded();
    const questions = this.faq.locator('details');
    await expect.poll(() => questions.count()).toBeGreaterThan(0);
    for (let index = 0; index < await questions.count(); index += 1) {
      const question = questions.nth(index);
      const summary = question.locator('summary');
      const answer = question.locator('p').first();
      await summary.click();
      await expect(answer).toBeVisible();
      await summary.click();
      await expect(answer).toBeHidden();
    }
  }

  async verifyRelatedTools() {
    await this.relatedTools.scrollIntoViewIfNeeded();
    const groups = this.relatedTools.locator('details.rt-mobile-group');
    await expect.poll(() => groups.count()).toBeGreaterThan(0);
    for (let index = 0; index < await groups.count(); index += 1) {
      const group = groups.nth(index);
      const summary = group.locator('summary');
      const link = group.locator('a[href]').first();
      await summary.click();
      await expect(link).toBeVisible();
      await summary.click();
      await expect(link).toBeHidden();
    }
  }

  async verifyFooter() {
    await this.footer.scrollIntoViewIfNeeded();
    await expect(this.footer).toBeVisible();
    for (const id of [
      'right-footer-privacy-link',
      'right-footer-terms-of-use-link',
      'right-footer-cookie-preferences-link',
      'right-footer-do-not-sell-my-pi-link',
    ]) {
      await expect(this.footer.getByTestId(id)).toBeVisible();
    }
  }

  async verifyLayout() {
    const sections = this.main.locator('section.howto, section.benefits, section.faq, section.rt');
    await expect.poll(() => sections.evaluateAll((elements) => elements.every((element) => {
      const { left, right } = element.getBoundingClientRect();
      return left >= -1 && right <= window.innerWidth + 1;
    }))).toBe(true);
  }
}
