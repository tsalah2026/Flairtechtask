import { Page, Locator, expect } from '@playwright/test';

/**
 * LoginPage - Page Object Model for the login functionality
 * Website: https://www.automationexercise.com
 */
export class LoginPage {
  readonly page: Page;
  readonly signupLoginLink: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly loggedInAsText: Locator;
  readonly loginFormHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    
    // Navigation elements
    this.signupLoginLink = page.getByRole('link', { name: /Signup \/ Login/i });
    
    // Login form elements
    this.loginFormHeader = page.getByRole('heading', { name: 'Login to your account' });
    this.emailInput = page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    
    // Logged in state element
    this.loggedInAsText = page.locator('text=Logged in as');
  }

  /**
   * Navigate to the home page
   */
  async goto(): Promise<void> {
    await this.page.goto('https://www.automationexercise.com');
  }

  /**
   * Click on Signup/Login link to navigate to login page
   */
  async clickSignupLogin(): Promise<void> {
    await this.signupLoginLink.click();
  }

  /**
   * Fill in login credentials
   * @param email - User email address
   * @param password - User password
   */
  async fillLoginCredentials(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
  }

  /**
   * Click the login button
   */
  async clickLoginButton(): Promise<void> {
    await this.loginButton.click();
  }

  /**
   * Perform complete login flow
   * @param email - User email address
   * @param password - User password
   */
  async login(email: string, password: string): Promise<void> {
    await this.goto();
    await this.clickSignupLogin();
    await expect(this.loginFormHeader).toBeVisible();
    await this.fillLoginCredentials(email, password);
    await this.clickLoginButton();
  }

  /**
   * Assert that user is logged in by checking if username appears
   * @param username - Expected username to be displayed
   */
  async assertLoggedInAs(username: string): Promise<void> {
    await expect(this.page.getByText(`Logged in as ${username}`)).toBeVisible();
  }

  /**
   * Check if the login form is visible
   */
  async isLoginFormVisible(): Promise<boolean> {
    return await this.loginFormHeader.isVisible();
  }
}
