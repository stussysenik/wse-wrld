import { test, expect } from '@playwright/test';
import { AdminPage } from '../pages/AdminPage.js';

test.describe('Admin CRUD', () => {
  test('admin page loads with Products tab', async ({ page }) => {
    const admin = new AdminPage(page);
    await admin.open();
    expect(await admin.isNavVisible()).toBe(true);
    const title = await admin.getTitle();
    expect(title).toContain('Content');
  });

  test('admin shows new item form', async ({ page }) => {
    const admin = new AdminPage(page);
    await admin.open();
    await admin.clickNew();
    await expect(admin.form).toBeVisible();
  });

  test('admin cancel hides form', async ({ page }) => {
    const admin = new AdminPage(page);
    await admin.open();
    await admin.clickNew();
    await expect(admin.form).toBeVisible();
    await admin.form.locator('button:has-text("Cancel")').click();
    await expect(admin.form).not.toBeVisible();
  });
});
