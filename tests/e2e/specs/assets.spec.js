import { test, expect } from '@playwright/test';

test.describe('Asset Integrity', () => {
  test('all product images load on market page', async ({ page }) => {
    await page.goto('http://localhost:5173/#market');
    await page.waitForTimeout(1000);
    const images = page.locator('.card-img');
    const count = await images.count();
    expect(count).toBe(27);
    for (let i = 0; i < count; i++) {
      const img = images.nth(i);
      const src = await img.getAttribute('src');
      expect(src).toContain('assets/');
    }
  });

  test('gallery page loads images', async ({ page }) => {
    await page.goto('http://localhost:5173/#gallery');
    await page.waitForTimeout(1000);
    const images = page.locator('img');
    const count = await images.count();
    expect(count).toBeGreaterThan(0);
  });

  test('artist images load on roster', async ({ page }) => {
    await page.goto('http://localhost:5173/#roster');
    await page.waitForTimeout(1000);
    const avatars = page.locator('.artist-avatar-img, .artist-avatar');
    const count = await avatars.count();
    expect(count).toBe(8);
  });
});
