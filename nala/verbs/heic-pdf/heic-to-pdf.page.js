import { expect, test } from '@playwright/test';
import BasePage from '../../libs/basepage.js';

export default class HeicToPdfPage extends BasePage {
  constructor(page) {
    super(page);
    this.main = page.getByRole('main');
    this.heading = this.main.getByRole('heading', { level: 1 });
    this.widget = this.main.locator('.verb-widget');
    this.selectFile = this.widget.locator('button.verb-cta');
    this.fileInput = this.widget.locator('#file-upload');
    this.faqQuestion = this.main.locator('.accordion').first()
      .locator('button[aria-expanded][aria-controls]').first();
  }

  async verifyFilePicker() {
    // The prerendered button is visible before its upload handler is attached.
    await expect(this.widget).toHaveAttribute('data-block-status', 'loaded');
    await expect(this.selectFile).toBeVisible();
    await expect(this.selectFile).toBeEnabled();
    const [fileChooser] = await Promise.all([
      this.page.waitForEvent('filechooser'),
      this.selectFile.click(),
    ]);
    await expect(this.fileInput).toHaveAttribute('type', 'file');
    await expect(this.fileInput).toHaveAttribute('accept', /(?:^|,)\.heic(?:,|$)/i);
    expect(fileChooser.isMultiple()).toBeTruthy();
    await fileChooser.setFiles([]);
    await expect(this.selectFile).toBeVisible();
    await expect(this.selectFile).toBeEnabled();
  }

  async verifyFAQ() {
    await expect(this.faqQuestion).toBeVisible();
    await expect(this.faqQuestion).toHaveAttribute('aria-expanded', 'false');
    const answerId = await this.faqQuestion.getAttribute('aria-controls');
    expect(answerId).toBeTruthy();
    const answer = this.main.locator(`[id="${answerId}"]`);
    await expect(answer).toBeHidden();
    await this.faqQuestion.click();
    await expect(this.faqQuestion).toHaveAttribute('aria-expanded', 'true');
    await expect(answer).toBeVisible();
    await expect(answer).toContainText(/\S/);
    await this.faqQuestion.click();
    await expect(this.faqQuestion).toHaveAttribute('aria-expanded', 'false');
    await expect(answer).toBeHidden();
  }

  async verifyImageConversion(filePath) {
    const [fileChooser] = await Promise.all([
      this.page.waitForEvent('filechooser'),
      this.selectFile.click(),
    ]);
    await fileChooser.setFiles(filePath);
    const downloadButton = this.page.getByTestId('lifecycle-complete-5-download-button');
    await expect(downloadButton).toBeVisible({ timeout: 120000 });
    const [download] = await Promise.all([
      this.page.waitForEvent('download', { timeout: 60000 }),
      downloadButton.click(),
    ]);
    expect(await download.failure()).toBeNull();
    expect(download.suggestedFilename()).toMatch(/\.pdf$/i);
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const pdf = Buffer.concat(chunks);
    expect(pdf.subarray(0, 5).toString('ascii')).toBe('%PDF-');
    await test.info().attach('converted-heic.pdf', { body: pdf, contentType: 'application/pdf' });
  }
}
