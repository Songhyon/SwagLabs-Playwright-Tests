import { test, expect } from '@playwright/test';

const url = 'https://www.saucedemo.com/';
const username = 'standard_user';
const password = 'secret_sauce';

test.beforeEach(async ({ page }) => {
  await page.goto(url);
  await page.locator('#user-name').fill(username);
  await page.locator('#password').fill(password);
  await page.locator('#login-button').click();
  await expect(page).toHaveURL(/inventory/);
});

test('TS-03: Sort products by price (low to high)', async ({ page }) => {
  await page.locator('.product_sort_container').selectOption('lohi');

  const priceTexts = await page.locator('.inventory_item_price').allTextContents();
  const prices = priceTexts.map(p => parseFloat(p.replace('$', '')));

  const sorted = [...prices].sort((a, b) => a - b);
  expect(prices).toEqual(sorted);
});

test('TS-03b: Sort products by name (Z to A)', async ({ page }) => {
  await page.locator('.product_sort_container').selectOption('za');

  const names = await page.locator('.inventory_item_name').allTextContents();

  const sorted = [...names].sort((a, b) => b.localeCompare(a));
  expect(names).toEqual(sorted);
});

test('TS-04: Product page shows the right product', async ({ page }) => {
  const firstItem = page.locator('.inventory_item').first();
  const name = await firstItem.locator('.inventory_item_name').textContent();
  const price = await firstItem.locator('.inventory_item_price').textContent();

  await firstItem.locator('.inventory_item_name').click();
  await expect(page).toHaveURL(/inventory-item/);

  await expect(page.locator('.inventory_details_name')).toHaveText(name!);
  await expect(page.locator('.inventory_details_price')).toHaveText(price!);

  await page.locator('#back-to-products').click();
  await expect(page).toHaveURL(/inventory/);
});