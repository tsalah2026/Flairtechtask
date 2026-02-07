import { Page, Locator, expect } from '@playwright/test';
import { RegistrationData } from '../data/test-data';

/**
 * RegistrationPage - Page Object Model for the registration functionality
 * Website: https://www.automationexercise.com
 */
export class RegistrationPage {
  readonly page: Page;
  
  // Navigation elements
  readonly signupLoginLink: Locator;
  
  // Signup form elements (initial form)
  readonly signupHeader: Locator;
  readonly signupNameInput: Locator;
  readonly signupEmailInput: Locator;
  readonly signupButton: Locator;
  
  // Account information form elements
  readonly accountInfoHeader: Locator;
  readonly titleMrRadio: Locator;
  readonly titleMrsRadio: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly dayDropdown: Locator;
  readonly monthDropdown: Locator;
  readonly yearDropdown: Locator;
  readonly newsletterCheckbox: Locator;
  readonly specialOffersCheckbox: Locator;
  
  // Address information form elements
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly companyInput: Locator;
  readonly address1Input: Locator;
  readonly address2Input: Locator;
  readonly countryDropdown: Locator;
  readonly stateInput: Locator;
  readonly cityInput: Locator;
  readonly zipcodeInput: Locator;
  readonly mobileNumberInput: Locator;
  readonly createAccountButton: Locator;
  
  // Success/Error elements
  readonly accountCreatedHeader: Locator;
  readonly continueButton: Locator;
  readonly emailExistsError: Locator;
  readonly loggedInAsText: Locator;
  readonly deleteAccountLink: Locator;
  readonly accountDeletedHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    
    // Navigation
    this.signupLoginLink = page.getByRole('link', { name: /Signup \/ Login/i });
    
    // Signup form
    this.signupHeader = page.getByRole('heading', { name: 'New User Signup!' });
    this.signupNameInput = page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Name');
    this.signupEmailInput = page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address');
    this.signupButton = page.getByRole('button', { name: 'Signup' });
    
    // Account information
    this.accountInfoHeader = page.getByRole('heading', { name: 'ENTER ACCOUNT INFORMATION' });
    this.titleMrRadio = page.getByLabel('Mr.');
    this.titleMrsRadio = page.getByLabel('Mrs.');
    this.nameInput = page.locator('#name');
    this.emailInput = page.locator('#email');
    this.passwordInput = page.locator('#password');
    this.dayDropdown = page.locator('#days');
    this.monthDropdown = page.locator('#months');
    this.yearDropdown = page.locator('#years');
    this.newsletterCheckbox = page.locator('#newsletter');
    this.specialOffersCheckbox = page.locator('#optin');
    
    // Address information
    this.firstNameInput = page.locator('#first_name');
    this.lastNameInput = page.locator('#last_name');
    this.companyInput = page.locator('#company');
    this.address1Input = page.locator('#address1');
    this.address2Input = page.locator('#address2');
    this.countryDropdown = page.locator('#country');
    this.stateInput = page.locator('#state');
    this.cityInput = page.locator('#city');
    this.zipcodeInput = page.locator('#zipcode');
    this.mobileNumberInput = page.locator('#mobile_number');
    this.createAccountButton = page.getByRole('button', { name: 'Create Account' });
    
    // Success/Error elements
    this.accountCreatedHeader = page.getByRole('heading', { name: 'ACCOUNT CREATED!' });
    this.continueButton = page.getByRole('link', { name: 'Continue' });
    this.emailExistsError = page.getByText('Email Address already exist!');
    this.loggedInAsText = page.locator('text=Logged in as');
    this.deleteAccountLink = page.getByRole('link', { name: /Delete Account/i });
    this.accountDeletedHeader = page.getByRole('heading', { name: 'ACCOUNT DELETED!' });
  }

  /**
   * Navigate to the home page
   */
  async goto(): Promise<void> {
    await this.page.goto('https://www.automationexercise.com');
  }

  /**
   * Click on Signup/Login link
   */
  async clickSignupLogin(): Promise<void> {
    await this.signupLoginLink.click();
  }

  /**
   * Fill initial signup form with name and email
   */
  async fillSignupForm(name: string, email: string): Promise<void> {
    await this.signupNameInput.fill(name);
    await this.signupEmailInput.fill(email);
  }

  /**
   * Click signup button
   */
  async clickSignup(): Promise<void> {
    await this.signupButton.click();
  }

  /**
   * Fill account information form
   */
  async fillAccountInformation(data: RegistrationData): Promise<void> {
    // Select title
    if (data.title === 'Mr') {
      await this.titleMrRadio.check();
    } else {
      await this.titleMrsRadio.check();
    }
    
    // Fill password
    await this.passwordInput.fill(data.password);
    
    // Select date of birth if provided
    if (data.dateOfBirth) {
      await this.dayDropdown.selectOption(data.dateOfBirth.day);
      await this.monthDropdown.selectOption(data.dateOfBirth.month);
      await this.yearDropdown.selectOption(data.dateOfBirth.year);
    }
    
    // Check newsletter and special offers if enabled
    if (data.newsletter) {
      await this.newsletterCheckbox.check();
    }
    if (data.specialOffers) {
      await this.specialOffersCheckbox.check();
    }
  }

  /**
   * Fill address information form
   */
  async fillAddressInformation(data: RegistrationData): Promise<void> {
    const { address } = data;
    
    await this.firstNameInput.fill(address.firstName);
    await this.lastNameInput.fill(address.lastName);
    
    if (address.company) {
      await this.companyInput.fill(address.company);
    }
    
    await this.address1Input.fill(address.address1);
    
    if (address.address2) {
      await this.address2Input.fill(address.address2);
    }
    
    await this.countryDropdown.selectOption(address.country);
    await this.stateInput.fill(address.state);
    await this.cityInput.fill(address.city);
    await this.zipcodeInput.fill(address.zipcode);
    await this.mobileNumberInput.fill(address.mobileNumber);
  }

  /**
   * Click Create Account button
   */
  async clickCreateAccount(): Promise<void> {
    await this.createAccountButton.click();
  }

  /**
   * Click Continue button after account creation
   */
  async clickContinue(): Promise<void> {
    await this.continueButton.click();
  }

  /**
   * Perform complete registration flow
   */
  async register(data: RegistrationData): Promise<void> {
    await this.goto();
    await this.clickSignupLogin();
    
    // Verify signup form is visible
    await expect(this.signupHeader).toBeVisible();
    
    // Fill initial signup form
    await this.fillSignupForm(data.name, data.email);
    await this.clickSignup();
    
    // Verify we're on account information page
    await expect(this.accountInfoHeader).toBeVisible();
    
    // Fill account information
    await this.fillAccountInformation(data);
    
    // Fill address information
    await this.fillAddressInformation(data);
    
    // Create account
    await this.clickCreateAccount();
  }

  /**
   * Assert account was created successfully
   */
  async assertAccountCreated(): Promise<void> {
    await expect(this.accountCreatedHeader).toBeVisible();
  }

  /**
   * Assert user is logged in with the specified username
   */
  async assertLoggedInAs(username: string): Promise<void> {
    await expect(this.page.getByText(`Logged in as ${username}`)).toBeVisible();
  }

  /**
   * Assert email already exists error is displayed
   */
  async assertEmailExistsError(): Promise<void> {
    await expect(this.emailExistsError).toBeVisible();
  }

  /**
   * Delete the account (for cleanup)
   */
  async deleteAccount(): Promise<void> {
    await this.deleteAccountLink.click();
    await expect(this.accountDeletedHeader).toBeVisible();
  }

  /**
   * Get the name displayed from "Logged in as" text
   */
  async getLoggedInUsername(): Promise<string> {
    const text = await this.page.locator('a:has-text("Logged in as")').textContent();
    return text?.replace('Logged in as ', '').trim() || '';
  }
}
