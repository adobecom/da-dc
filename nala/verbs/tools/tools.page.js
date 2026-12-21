import { expect, test } from '@playwright/test';
import ToolsContentPage from './tools.content.page.js';

export default class ToolsPage extends ToolsContentPage {
  constructor(page) {
    super(page);
    this.heading = this.main.getByRole('heading', { level: 1 });
    this.editor = this.main.getByRole('textbox');
    this.rewrite = this.main.locator('#paraphrase-btn');
    this.upload = this.main.locator('#upload-btn-desktop');
    this.clearText = this.main.locator('#demo-text-btn');
    this.selectFile = this.main.getByTestId('file-upload-button');
    this.originalPane = page.getByTestId('note-editor-original-panel');
    this.finalPane = page.getByTestId('note-editor-final-panel');
  }

  async verifyWritingControls() {
    await expect(this.editor).toBeVisible();
    await expect(this.editor).toBeEditable();
    await expect(this.rewrite).toBeVisible();
    await expect(this.upload).toBeVisible();
    await expect(this.upload).toBeEnabled();
    for (const id of ['style-picker', 'structure-picker', 'length-picker']) {
      const control = this.main.locator(`#${id}`);
      await expect(control).toBeVisible();
      await expect(control).toBeEnabled();
    }
  }

  async verifyTextEditing(text) {
    await this.editor.fill(text);
    await expect(this.editor).toHaveText(text);
    await expect(this.rewrite).toBeEnabled();
    await this.clearText.click();
    await expect(this.editor).not.toContainText(text);
    await expect(this.editor.locator('[data-slate-placeholder]')).toBeVisible();
    await expect(this.editor).toBeEditable();
    await this.editor.fill(text);
    await expect(this.editor).toHaveText(text);
  }

  async verifySampleText() {
    await this.clearText.click();
    await expect(this.editor.locator('[data-slate-string]').first()).toHaveText(/\S/);
    await this.clearText.click();
    await expect(this.editor.locator('[data-slate-placeholder]')).toBeVisible();
  }

  async verifyWritingMenus() {
    for (const id of ['style-picker', 'structure-picker', 'length-picker']) {
      const control = this.main.locator(`#${id}`);
      await control.click();
      const menu = this.page.getByRole('menu');
      await expect(menu).toBeVisible();
      await expect(menu.getByRole('menuitem').first()).toBeVisible();
      await this.page.keyboard.press('Escape');
      await expect(menu).toBeHidden();
    }
  }

  async uploadWritingFile(filePath) {
    await expect(this.editor).toBeEditable();
    const [fileChooser] = await Promise.all([
      this.page.waitForEvent('filechooser'),
      this.upload.click(),
    ]);
    await fileChooser.setFiles(filePath);
    await expect(this.editor.locator('[data-slate-string]').first()).toHaveText(/\S/, { timeout: 120000 });
    await expect(this.main.getByTestId('upload-progress')).toBeHidden();
  }

  async verifyRewriteResults() {
    await test.step('Click Rewrite', async () => {
      await this.rewrite.click();
    });
    await test.step('Verify Original panel is visible', async () => {
      await expect(this.originalPane).toBeVisible();
    });
    await test.step('Verify Final panel is visible', async () => {
      await expect(this.finalPane).toBeVisible();
    });
  }

  async verifyFAQ() {
    await expect(this.faq).toBeVisible();
    const question = this.faq.locator('details').first();
    const summary = question.locator('summary');
    await expect(summary).toBeVisible();
    await expect(question).not.toHaveAttribute('open', '');
    await summary.click();
    await expect(question).toHaveAttribute('open', '');
    await expect(question.locator('p').first()).toBeVisible();
    await summary.click();
    await expect(question).not.toHaveAttribute('open', '');
  }

  async verifyImagePicker() {
    await expect(this.selectFile).toBeEnabled();
    const [fileChooser] = await Promise.all([
      this.page.waitForEvent('filechooser'),
      this.selectFile.click(),
    ]);
    const input = this.main.locator('#file-upload');
    await expect(input).toHaveAttribute('type', 'file');
    await expect(input).toHaveAttribute('accept', /image\/jpeg|\.jpg/i);
    // Cancel the chooser without sending a local file to the live service.
    await fileChooser.setFiles([]);
    await expect(this.selectFile).toBeVisible();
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
    await test.info().attach('converted-jpg.pdf', { body: pdf, contentType: 'application/pdf' });
  }
}
