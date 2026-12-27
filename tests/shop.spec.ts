import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('the shop shows 4 snacks', async ({ page }) => {
  await expect(page.getByRole('article')).toHaveCount(4);
});

test('a new cart is empty', async ({ page }) => {
  await expect(page.getByText('Your cart is empty.')).toBeVisible();
});

test('adding a snack updates the cart count', async ({ page }) => {
  await page.getByRole('button', { name: 'Add T-Rex Chips' }).click();
  await expect(page.getByTestId('cart-count')).toHaveText('1');
});
