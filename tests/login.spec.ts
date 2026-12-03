// Joachim: Authentication tests

import {test, expect } from '@playwright/test';

const url = 'https://www.saucedemo.com/';
const mainpage = 'https://www.saucedemo.com/inventory.html';
const username = 'standard_user';
const lockeduser = 'locked_out_user';
const incorrectuser = 'käyttäjä';
const incorrectpass = 'salasana';
const password = 'secret_sauce';

test('Test case(1): Successful login', async ({ page }) => {
await page.goto(url);
await page.getByPlaceholder('Username').fill(username);
await page.getByPlaceholder('Password').fill(password);
await page.locator('#login-button').click();

// Login check
await expect(page).toHaveURL(mainpage);
await expect(page.getByText('Products')).toBeVisible();
await page.waitForTimeout(5000);
await page.close();
});

// Test logins user as "standard_user"


test('Test case(2): Unsuccessful login', async ({ page }) => {
await page.goto(url);
await page.locator('#user-name').fill(incorrectuser);
await page.locator('#password').fill(incorrectpass);
await page.locator('#login-button').click();

// Automation checks login attempt and closes browser
await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');
await expect(page).toHaveURL(url);
await page.waitForTimeout(5000);
await page.close();
});

// Test case tries to login with incorrect credentials, user gets an error message explaining that credentials are incorrect


test('Test case(3): Locked account login attempt', async ({ page }) => {
await page.goto(url);
await page.locator('#user-name').fill(lockeduser);
await page.getByPlaceholder('Password').fill(password);
await page.locator('#login-button').click();

// Automation checks login attempt and closes browser
await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Sorry, this user has been locked out.');
await expect(page).toHaveURL(url);
await page.waitForTimeout(5000);
await page.close();
});

// Test case tries to login with a locked account, gets an error message "Epic sadface: Sorry, this user has been locked out."