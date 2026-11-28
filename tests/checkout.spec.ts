// Oona : Checkout tests 

import { test, expect } from '@playwright/test';

test('TS-08: Checkout with missing required information', async ({ page }) => {

  // Open Swag Labs
  await page.goto('https://www.saucedemo.com/');

  // Log in
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  // Add a product to the shopping cart
  await page.locator('#add-to-cart-sauce-labs-backpack').click();

  // Open the shopping cart
  await page.locator('.shopping_cart_link').click();

  // Start checkout
  await page.locator('#checkout').click();

  // Enter checkout information without first name
const lastName = 'User';
const postalCode = '00100';

  // Continue checkout
  await page.locator('#continue').click();

  // Verify error message
  await expect(page.locator('[data-test="error"]'))
    .toHaveText('Error: First Name is required');

  // Verify that checkout cannot continue
  await expect(page).toHaveURL(/checkout-step-one\.html/);

});
