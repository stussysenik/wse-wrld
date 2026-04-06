import { BasePage } from './BasePage.js';

export class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.marquee = page.locator('.marquee');
    this.stats = page.locator('.stats');
    this.productCards = page.locator('.card');
  }

  async open() {
    await this.navigateTo('home');
  }

  async getStatCount() {
    return this.stats.locator('.stat').count();
  }

  async getProductCardCount() {
    return this.productCards.count();
  }

  async isMarqueeVisible() {
    return this.marquee.isVisible();
  }
}
