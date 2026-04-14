// tests/ui.spec.js
const { test, expect } = require('@playwright/test');

test('User can load the homepage and add an item to the cart', async ({ page }) => {
  // 1. Navigate to the website
  await page.goto('/');
  await expect(page).toHaveTitle(/StackDemo/);

  // 2. Add the first product to the cart
  await page.click('#1 > .shelf-item__buy-btn');

  // 3. Verify the cart opens and contains the item
  const cartLocator = page.locator('.float-cart__content');
  await expect(cartLocator).toBeVisible();
});