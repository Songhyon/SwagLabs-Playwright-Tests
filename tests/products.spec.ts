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

test('TS-03: Sort products by name and price', async ({ page }) => {
  const sortMenu = page.locator('.product_sort_container');
  const names = page.locator('.inventory_item_name');
  const prices = page.locator('.inventory_item_price');

  // Step 2: Name (Z to A)
  await sortMenu.selectOption('za');
  let nameList = await names.allTextContents();
  expect(nameList).toEqual([...nameList].sort((a, b) => b.localeCompare(a)));

  // Step 3: Name (A to Z)
  await sortMenu.selectOption('az');
  nameList = await names.allTextContents();
  expect(nameList).toEqual([...nameList].sort((a, b) => a.localeCompare(b)));

  // Step 4: Price (low to high)
  await sortMenu.selectOption('lohi');
  let priceList = (await prices.allTextContents()).map(p => parseFloat(p.replace('$', '')));
  expect(priceList).toEqual([...priceList].sort((a, b) => a - b));

  // Step 5: Price (high to low)
  await sortMenu.selectOption('hilo');
  priceList = (await prices.allTextContents()).map(p => parseFloat(p.replace('$', '')));
  expect(priceList).toEqual([...priceList].sort((a, b) => b - a));
});

test('TS-04: View product details and return to product list', async ({ page }) => {
  const firstItem = page.locator('.inventory_item').first();
  const name = await firstItem.locator('.inventory_item_name').textContent();
  const desc = await firstItem.locator('.inventory_item_desc').textContent();
  const price = await firstItem.locator('.inventory_item_price').textContent();

  // Step 1: Click the name of a product
  await firstItem.locator('.inventory_item_name').click();

  // Step 2: Check that the product details page opens
  await expect(page).toHaveURL(/inventory-item/);
  await expect(page.locator('.inventory_details_name')).toHaveText(name!);
  await expect(page.locator('.inventory_details_desc')).toHaveText(desc!);
  await expect(page.locator('.inventory_details_price')).toHaveText(price!);

  // Step 3: Click "Back to products"
  await page.locator('#back-to-products').click();
  await expect(page).toHaveURL(/inventory/);
});