import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Add Raptor Cookies' }).click();
  await page.getByRole('button', { name: 'Add T-Rex Chips' }).click();
});

test('the subtotal adds up the snacks', async ({ page }) => {
  await expect(page.getByTestId('subtotal')).toHaveText('$11');
});

test('checkout adds shipping to the total', async ({ page }) => {
  await expect(page.getByTestId('shipping')).toHaveText('$4');
  await expect(page.getByTestId('total')).toHaveText('$15');
});

test('placing an order empties the cart', async ({ page }) => {
  await page.getByRole('button', { name: 'Place order' }).click();
  await expect(page.getByRole('status')).toContainText('Order placed');
  await expect(page.getByTestId('cart-count')).toHaveText('0');
});
