import { defineConfig, devices } from '@playwright/test';

// Injected from outside the code: locally via shell, on HyperExecute via the `env:` block in hyperexecute.yaml
const BASE_URL = process.env.BASE_URL || 'https://www.testmuai.com/selenium-playground/';

// Value comes from HyperExecute Secrets Management (never printed, only checked for presence)
console.log(`APP_SECRET provided: ${process.env.APP_SECRET ? 'yes (masked)' : 'no'}`);

export default defineConfig({
  testDir: './tests',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  retries: process.env.CI || process.env.HYPEREXECUTE ? 1 : 0,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
  ],
  outputDir: 'test-results', // videos, traces, screenshots land here -> uploaded as artifacts
  use: {
    baseURL: BASE_URL,
    headless: true,
    video: 'on',
    trace: 'on',
    screenshot: 'on',
    viewport: { width: 1366, height: 768 },
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  ],
});
