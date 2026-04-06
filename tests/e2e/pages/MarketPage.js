import { BasePage } from './BasePage.js';

export class MarketPage extends BasePage {
  constructor(page) {
    super(page);
    this.pills = page.locator('.pill');
    this.productCards = page.locator('.card');
  }

  async open() {
    await this.navigateTo('market');
  }

  async filterByCategory(category) {
    await this.page.goto(`/#market?cat=${category}`);
    await this.page.waitForTimeout(300);
  }

  async getProductCount() {
    return this.productCards.count();
  }

  async getPillCount() {
    return this.pills.count();
  }
}
