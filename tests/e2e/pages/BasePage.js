/**
 * @fileoverview Base Page Object — shared navigation and assertions.
 * @module e2e/pages/BasePage
 */
export class BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.nav = page.locator('nav');
    this.main = page.locator('main');
    this.footer = page.locator('footer');
  }

  async navigateTo(route) {
    await this.page.goto(`/#${route}`);
    await this.main.waitFor({ state: 'visible' });
  }

  async getTitle() {
    return this.main.locator('h1').first().textContent();
  }

  async isNavVisible() {
    return this.nav.isVisible();
  }

  async isFooterVisible() {
    return this.footer.isVisible();
  }
}
