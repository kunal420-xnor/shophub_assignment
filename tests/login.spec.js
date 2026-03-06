

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test.describe('ShopHub Pro - Login Tests', () => {

  
  test('Valid user can log in successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('user@example.com', 'user123');
    await expect(loginPage.logoutButton).toBeVisible();
  });

  
  test('Admin can log in successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('admin@shophub.com', 'admin123');
    await expect(loginPage.logoutButton).toBeVisible();
  });

  
  test('Wrong password does not log in', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('user@example.com', 'wrongpass');
    await expect(loginPage.loginButton).toBeVisible();
  });


  
  test('User can log out', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('user@example.com', 'user123');
    await expect(loginPage.logoutButton).toBeVisible();
    await loginPage.logout();
    await expect(loginPage.loginButton).toBeVisible();
  });

});
