import { test, expect } from '@playwright/test';
import { BasePage } from '../pages/BasePage.js';
import { HomePage } from '../pages/HomePage.js';
import { MarketPage } from '../pages/MarketPage.js';

test.describe('Public Site — All Pages', () => {
  test('home page renders hero, marquee, stats, products', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    expect(await home.isNavVisible()).toBe(true);
    expect(await home.isMarqueeVisible()).toBe(true);
    expect(await home.getStatCount()).toBe(4);
    expect(await home.getProductCardCount()).toBeGreaterThan(0);
    expect(await home.isFooterVisible()).toBe(true);
  });

  test('about page renders manifesto', async ({ page }) => {
    const bp = new BasePage(page);
    await bp.navigateTo('about');
    const title = await bp.getTitle();
    expect(title).toContain('WHOLESOME');
  });

  test('market page renders all 27 products', async ({ page }) => {
    const market = new MarketPage(page);
    await market.open();
    expect(await market.getProductCount()).toBe(27);
    expect(await market.getPillCount()).toBe(6);
  });

  test('market filters by category', async ({ page }) => {
    const market = new MarketPage(page);
    await market.filterByCategory('prints');
    const count = await market.getProductCount();
    expect(count).toBeGreaterThan(0);
    expect(count).toBeLessThan(27);
  });

  test('product detail page loads', async ({ page }) => {
    const bp = new BasePage(page);
    await bp.page.goto('http://localhost:5173/#product?id=from-hart-st');
    await bp.main.waitFor({ state: 'visible' });
    const h1 = await bp.page.locator('.product-info h1').textContent();
    expect(h1).toContain('From Hart St');
  });

  test('roster page renders 8 artists', async ({ page }) => {
    const bp = new BasePage(page);
    await bp.navigateTo('roster');
    const cards = await bp.page.locator('.card').count();
    expect(cards).toBe(8);
  });

  test('gallery page renders images', async ({ page }) => {
    const bp = new BasePage(page);
    await bp.navigateTo('gallery');
    const images = await bp.page.locator('img').count();
    expect(images).toBeGreaterThan(0);
  });

  test('community page renders', async ({ page }) => {
    const bp = new BasePage(page);
    await bp.navigateTo('community');
    const title = await bp.getTitle();
    expect(title).toBeTruthy();
  });

  test('events page renders timeline', async ({ page }) => {
    const bp = new BasePage(page);
    await bp.navigateTo('events');
    const items = await bp.page.locator('.timeline-item').count();
    expect(items).toBe(7);
  });

  test('faq page renders all 7 FAQs', async ({ page }) => {
    const bp = new BasePage(page);
    await bp.navigateTo('faq');
    const items = await bp.page.locator('.faq-item').count();
    expect(items).toBe(7);
  });

  test('navigation works across all routes', async ({ page }) => {
    const routes = ['home', 'about', 'market', 'roster', 'gallery', 'community', 'events', 'faq', 'admin'];
    const bp = new BasePage(page);
    for (const route of routes) {
      await bp.navigateTo(route);
      expect(await bp.isNavVisible()).toBe(true);
      expect(await bp.isFooterVisible()).toBe(true);
    }
  });
});
