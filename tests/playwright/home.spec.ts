import { test, expect } from '@playwright/test';

test.describe('Home Page Compatibility', () => {
  test('should load and display main UI elements', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: /netstream/i })).toBeVisible();

    // Check for a navigation bar
    await expect(page.getByRole('navigation')).toBeVisible();

    // Check for a main content area
    await expect(page.getByRole('main')).toBeVisible();

    // Simulate clicking a navigation link if it exists
    const navLink = page.getByRole('link', { name: /about/i });
    if (await navLink.count() > 0) {
      await navLink.first().click();
      // Optionally check that the URL or content changes
      await expect(page).toHaveURL(/about/i);
    }
  });
});
