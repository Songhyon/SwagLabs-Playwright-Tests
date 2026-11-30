// Oona : Checkout tests 

import { test, expect } from '@playwright/test';

// Test checkout with missing first name
test('TS-08: Checkout with missing required information', async ({ page }) => {


  await page.goto('https://www.saucedemo.com/');


  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();


  await page.locator('#add-to-cart-sauce-labs-backpack').click();

  await page.locator('.shopping_cart_link').click();


  await page.locator('#checkout').click();

  // Enter checkout information without first name
const lastName = 'User';
const postalCode = '00100';

await page.locator('#last-name').fill(lastName);
await page.locator('#postal-code').fill(postalCode);

  await page.locator('#continue').click();


  await expect(page.locator('[data-test="error"]'))
    .toHaveText('Error: First Name is required');

  await expect(page).toHaveURL(/checkout-step-one\.html/);

});
