const { test, expect } = require('@playwright/test');

async function startWithOffer(page) {
  await page.goto('/');
  await expect(page.locator('#cart')).toContainText('Your cart is empty.');

  await page.getByRole('button', { name: 'Add Notebook', exact: true }).click();
  await page.getByRole('button', { name: 'Increase Notebook', exact: true }).click();
  await page.getByRole('button', { name: 'Add Pen', exact: true }).click();
  await page.getByRole('textbox', { name: 'Discount code', exact: true }).fill('SAVE10');
  await page.getByRole('button', { name: 'Apply', exact: true }).click();

  await expect(page.getByRole('textbox', { name: 'Discount code', exact: true })).toHaveValue('SAVE10');
  await expect(page.locator('#subtotal')).toHaveText('$27.00');
  await expect(page.locator('#savings')).toHaveText('$2.70');
  await expect(page.locator('#total')).toHaveText('$24.30');
}

test('B1: rejecting OLD10 preserves the current SAVE10 offer', async ({ page }) => {
  await startWithOffer(page);

  await page.getByRole('textbox', { name: 'Discount code', exact: true }).fill('OLD10');
  await page.getByRole('button', { name: 'Apply', exact: true }).click();

  await expect(page.getByRole('status')).toContainText(/expired/i);
  await expect(page.getByRole('textbox', { name: 'Discount code', exact: true })).toHaveValue('SAVE10');
  await expect(page.locator('#cart')).toContainText('Notebook × 2 = $24.00');
  await expect(page.locator('#cart')).toContainText('Pen × 1 = $3.00');
  await expect(page.locator('#subtotal')).toHaveText('$27.00');
  await expect(page.locator('#savings')).toHaveText('$2.70');
  await expect(page.locator('#total')).toHaveText('$24.30');
});

test('B2: rejecting a third notebook preserves the current SAVE10 cart', async ({ page }) => {
  await startWithOffer(page);

  await page.getByRole('button', { name: 'Increase Notebook', exact: true }).click();

  await expect(page.getByRole('status')).toContainText(/stock/i);
  await expect(page.getByRole('textbox', { name: 'Discount code', exact: true })).toHaveValue('SAVE10');
  await expect(page.locator('#cart')).toContainText('Notebook × 2 = $24.00');
  await expect(page.locator('#cart')).toContainText('Pen × 1 = $3.00');
  await expect(page.locator('#subtotal')).toHaveText('$27.00');
  await expect(page.locator('#savings')).toHaveText('$2.70');
  await expect(page.locator('#total')).toHaveText('$24.30');
});
