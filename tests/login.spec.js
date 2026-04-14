// tests/login.spec.js
const { test, expect } = require('@playwright/test');

test('User can navigate to the sign-in page', async ({ page }) => {
  await page.goto('/');
  
  // Click the Sign In link
  await page.click('#signin');
  
  // Verify the login wrapper appears
  const loginForm = page.locator('.login-wrapper');
  await expect(loginForm).toBeVisible();
});