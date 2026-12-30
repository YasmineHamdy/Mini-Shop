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

test('C1: SAVE10 survives reload and regains savings when the Pen returns', async ({ page }) => {
  await startWithOffer(page);

  await page.getByRole('button', { name: 'Remove Pen', exact: true }).click();
  await expect(page.locator('#total')).toHaveText('$24.00');
  await page.reload();

  await expect(page.locator('#cart')).toContainText('Notebook × 2');
  await expect(page.getByRole('textbox', { name: 'Discount code', exact: true })).toHaveValue('SAVE10');
  await expect(page.locator('#savings')).toHaveText('$0.00');
  await expect(page.locator('#total')).toHaveText('$24.00');
  await expect(page.getByRole('status')).toContainText(/\$25\.00/);

  await page.getByRole('button', { name: 'Add Pen', exact: true }).click();
  await expect(page.locator('#cart')).toContainText('Pen × 1');
  await expect(page.getByRole('textbox', { name: 'Discount code', exact: true })).toHaveValue('SAVE10');
  await expect(page.locator('#total')).toHaveText('$24.30');
});

test('C2: removing the code clears it when the cart is emptied, including after reload', async ({ page }) => {
  await startWithOffer(page);

  await page.getByRole('button', { name: 'Remove code', exact: true }).click();
  await expect(page.getByRole('textbox', { name: 'Discount code', exact: true })).toHaveValue('');
  await expect(page.locator('#total')).toHaveText('$27.00');

  await page.getByRole('textbox', { name: 'Discount code', exact: true }).fill('SAVE10');
  await page.getByRole('button', { name: 'Apply', exact: true }).click();
  await expect(page.locator('#total')).toHaveText('$24.30');

  await page.getByRole('button', { name: 'Remove Notebook', exact: true }).click();
  await page.getByRole('button', { name: 'Remove Pen', exact: true }).click();
  await expect(page.locator('#cart')).toContainText('Your cart is empty.');
  await expect(page.getByRole('textbox', { name: 'Discount code', exact: true })).toHaveValue('');
  await expect(page.locator('#total')).toHaveText('$0.00');

  await page.reload();
  await expect(page.locator('#cart')).toContainText('Your cart is empty.');
  await expect(page.getByRole('textbox', { name: 'Discount code', exact: true })).toHaveValue('');
  await expect(page.locator('#total')).toHaveText('$0.00');
});
