import { BasePage } from './BasePage.js';

export class AdminPage extends BasePage {
  constructor(page) {
    super(page);
    this.tabs = page.locator('.admin-tabs .pill');
    this.table = page.locator('.admin-table');
    this.newBtn = page.locator('button:has-text("+ New")');
    this.form = page.locator('.admin-form');
    this.message = page.locator('.admin-message');
  }

  async open() {
    await this.navigateTo('admin');
  }

  async switchTab(name) {
    await this.tabs.filter({ hasText: name }).click();
    await this.page.waitForTimeout(500);
  }

  async getRowCount() {
    return this.table.locator('tbody tr').count();
  }

  async clickNew() {
    await this.newBtn.click();
  }

  async fillField(name, value) {
    const field = this.form.locator(`label:has(span:has-text("${name}")) input, label:has(span:has-text("${name}")) textarea`);
    await field.fill(String(value));
  }

  async save() {
    await this.form.locator('button:has-text("Save")').click();
    await this.page.waitForTimeout(500);
  }

  async getMessage() {
    return this.message.textContent();
  }
}
