// tests/filter.spec.js
const { test, expect } = require('@playwright/test');

test('User can filter products by Apple brand', async ({ page }) => {
  await page.goto('/');
  
  // Click the Apple vendor filter
  await page.click('span:has-text("Apple")');
  
  // Verify that the product count updates and products are visible
  const productCount = page.locator('.shelf-item');
  await expect(productCount).toHaveCount(9); // BStackDemo has 9 Apple products
});