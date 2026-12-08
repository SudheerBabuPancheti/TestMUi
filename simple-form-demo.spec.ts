import { test, expect } from '@playwright/test';

// Scenario 1
test('Scenario 1 - Simple Form Demo: message is echoed in "Your Message"', async ({ page }) => {
  // 1. Open Selenium Playground
  await page.goto('/');

  // 2. Click "Simple Form Demo"
  await page.getByRole('link', { name: 'Simple Form Demo' }).click();

  // 3. URL contains "simple-form-demo"
  await expect(page).toHaveURL(/simple-form-demo/);

  // 4. Variable holding the message
  const message = 'Welcome to TestMu AI';

  // 5. Enter the message
  await page.locator('#user-message').fill(message);

  // 6. Click "Get Checked Value"
  await page.getByRole('button', { name: 'Get Checked Value' }).click();

  // 7. Same text shown under "Your Message:"
  await expect(page.locator('#message')).toHaveText(message);
});
