// playwright.config.js
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  // Directory where your Playwright tests are located
  testDir: './tests',
  
  // Maximum time one test can run for. 
  // Crucial for load tests so Virtual Users (VUs) don't hang indefinitely if the backend lags.
  timeout: 30 * 1000,
  
  expect: {
    // Maximum time expect() should wait for the condition to be met.
    timeout: 5000
  },
  
  // Run tests in files in parallel
  fullyParallel: true,
  
  // Fail the build on CI if you accidentally left test.only in the source code
  forbidOnly: !!process.env.CI,
  
  // Retries are generally set to 0 for load testing. 
  // You want to see the exact failure rate under stress, not mask it with retries.
  retries: 0,
  
  // BrowserStack Load handles the distribution of VUs, but this is good standard practice
  workers: process.env.CI ? 1 : undefined,
  
  // Use standard reporters (BrowserStack will also generate its own Load Test dashboard)
  reporter: 'html',

  use: {
    // Base URL to use in actions like `await page.goto('/')`.
    baseURL: 'https://bstackdemo.com',

    // Run browsers in headless mode. 
    // This is HIGHLY recommended for load testing as it consumes significantly less memory.
    headless: true,

    // Collect traces only on failure to save processing power during the load test
    trace: 'retain-on-failure',
    
    // Take screenshots on failure to help debug UI errors caused by backend stress
    screenshot: 'only-on-failure',
  },

  // Configure projects for major browsers
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // Note: For load testing, it is usually best to stick to a single browser engine (Chromium) 
    // to keep UI performance metrics (like LCP and CLS) consistent and easy to compare.
    // However, you can uncomment Firefox or WebKit if cross-browser load testing is required.
    
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],
});