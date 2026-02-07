import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { LOGIN_CREDENTIALS, INVALID_CREDENTIALS, ERROR_MESSAGES } from '../data/test-data';

test.describe('User Login Flow', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
  });

  test('should login successfully with valid credentials', async ({ page }) => {
    // Step 1: Navigate to the website
    await loginPage.goto();
    
    // Step 2: Click on "Signup / Login" link
    await loginPage.clickSignupLogin();
    
    // Verify we're on the login page
    await expect(page).toHaveURL(/.*login/);
    await expect(loginPage.loginFormHeader).toBeVisible();
    
    // Step 3: Enter valid login credentials
    await loginPage.fillLoginCredentials(LOGIN_CREDENTIALS.email, LOGIN_CREDENTIALS.password);
    
    // Step 4: Click Login button
    await loginPage.clickLoginButton();
    
    // Step 5: Assert successful login by confirming the username appears
    await loginPage.assertLoggedInAs(LOGIN_CREDENTIALS.username);
    
    // Additional assertion: Verify we're redirected to home page
    await expect(page).toHaveURL('https://www.automationexercise.com/');
  });

  test('should show error for invalid credentials', async ({ page }) => {
    await loginPage.goto();
    await loginPage.clickSignupLogin();
    
    // Try to login with invalid credentials
    await loginPage.fillLoginCredentials(INVALID_CREDENTIALS.email, INVALID_CREDENTIALS.password);
    await loginPage.clickLoginButton();
    
    // Assert error message is displayed
    const errorMessage = page.getByText(ERROR_MESSAGES.invalidLogin);
    await expect(errorMessage).toBeVisible();
  });
});
