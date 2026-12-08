import { test, expect } from '@playwright/test';

// Scenario 2
test('Scenario 2 - Drag & Drop Sliders: set "Default value 15" slider to 95', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Drag & Drop Sliders' }).click();

  // Slider whose default value is 15, and its value read-out
  const slider = page.locator('input[type="range"][value="15"]').first();
  const rangeValue = page.locator('#rangeSuccess');
  await expect(slider).toBeVisible();
  await expect(rangeValue).toHaveText('15');

  const box = await slider.boundingBox();
  if (!box) throw new Error('Slider has no bounding box');
  const min = Number((await slider.getAttribute('min')) ?? 0);
  const max = Number((await slider.getAttribute('max')) ?? 100);
  const xFor = (v: number) => box.x + (box.width * (v - min)) / (max - min);
  const y = box.y + box.height / 2;

  // Real drag: grab the thumb at 15, move to 95, release
  await page.mouse.move(xFor(15), y);
  await page.mouse.down();
  await page.mouse.move(xFor(95), y, { steps: 25 });
  await page.mouse.up();

  // Thumb width makes pixel math slightly off; nudge with the keyboard until exactly 95
  await slider.focus();
  for (let i = 0; i < 10 && Number(await slider.inputValue()) !== 95; i++) {
    await page.keyboard.press(Number(await slider.inputValue()) < 95 ? 'ArrowRight' : 'ArrowLeft');
  }

  await expect(rangeValue).toHaveText('95');
});
