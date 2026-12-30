const { test, expect } = require('@playwright/test');

test('A1: apply SAVE10 to two notebooks and one pen', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#cart')).toContainText('Your cart is empty.');

  await page.getByRole('button', { name: 'Add Notebook', exact: true }).click();
  await page.getByRole('button', { name: 'Increase Notebook', exact: true }).click();
  await page.getByRole('button', { name: 'Add Pen', exact: true }).click();

  await expect(page.locator('#cart')).toContainText('Notebook × 2');
  await expect(page.locator('#cart')).toContainText('Pen × 1');
  await page.getByRole('textbox', { name: 'Discount code', exact: true }).fill('  save10  ');
  await page.getByRole('button', { name: 'Apply', exact: true }).click();

  await expect(page.getByRole('textbox', { name: 'Discount code', exact: true })).toHaveValue('SAVE10');
  await expect(page.locator('#subtotal')).toHaveText('$27.00');
  await expect(page.locator('#savings')).toHaveText('$2.70');
  await expect(page.locator('#total')).toHaveText('$24.30');
});

test('A2: apply SAVE10 to two pen trays and three pens', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#cart')).toContainText('Your cart is empty.');

  await page.getByRole('button', { name: 'Add Pen tray', exact: true }).click();
  await page.getByRole('button', { name: 'Increase Pen tray', exact: true }).click();
  await page.getByRole('button', { name: 'Add Pen', exact: true }).click();
  await page.getByRole('button', { name: 'Increase Pen', exact: true }).click();
  await page.getByRole('button', { name: 'Increase Pen', exact: true }).click();

  await expect(page.locator('#cart')).toContainText('Pen tray × 2');
  await expect(page.locator('#cart')).toContainText('Pen × 3');
  await page.getByRole('textbox', { name: 'Discount code', exact: true }).fill('SAVE10');
  await page.getByRole('button', { name: 'Apply', exact: true }).click();

  await expect(page.getByRole('textbox', { name: 'Discount code', exact: true })).toHaveValue('SAVE10');
  await expect(page.locator('#subtotal')).toHaveText('$25.00');
  await expect(page.locator('#savings')).toHaveText('$2.50');
  await expect(page.locator('#total')).toHaveText('$22.50');
});
