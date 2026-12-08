import { test, expect } from '@playwright/test';

// Scenario 3
test('Scenario 3 - Input Form Submit: validation error, then successful submit', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Input Form Submit' }).click();

  const submit = page.getByRole('button', { name: 'Submit' });

  // 2. Submit empty form
  await submit.click();

  // 3. Assert the browser's required-field message on the first empty field.
  // Wording varies by browser ("fill in" / "fill out"), so both are accepted.
  const nameField = page.locator('#name');
  const validationMessage = await nameField.evaluate((el: HTMLInputElement) => el.validationMessage);
  expect(validationMessage).toMatch(/Please fill (in|out) this field\./);

  // 4-6. Fill all fields
  await nameField.fill('Test User');
  await page.locator('#inputEmail4').fill('test.user@example.com');
  await page.locator('#inputPassword4').fill(process.env.APP_SECRET || 'Passw0rd!123');
  await page.locator('#company').fill('TestMu AI');
  await page.locator('#websitename').fill('https://www.testmuai.com');
  await page.locator('select[name="country"]').selectOption({ label: 'United States' });
  await page.locator('#inputCity').fill('San Francisco');
  await page.locator('#inputAddress1').fill('123 Market Street');
  await page.locator('#inputAddress2').fill('Suite 400');
  await page.locator('#inputState').fill('California');
  await page.locator('#inputZip').fill('94105');
  await submit.click();

  // 7. Success message
  await expect(
    page.getByText('Thanks for contacting us, we will get back to you shortly.')
  ).toBeVisible();
});
