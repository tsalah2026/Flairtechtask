import { test, expect } from '@playwright/test';
import { RegistrationPage } from '../pages/RegistrationPage';
import { generateRegistrationData, generateUniqueEmail } from '../../utils/data-generator';
import { 
  LOGIN_CREDENTIALS, 
  SUCCESS_MESSAGES, 
  ERROR_MESSAGES,
  RegistrationData 
} from '../data/test-data';

test.describe('User Registration Flow', () => {
  let registrationPage: RegistrationPage;
  let testData: RegistrationData;

  test.beforeEach(async ({ page }) => {
    registrationPage = new RegistrationPage(page);
    // Generate fresh dynamic data for each test
    testData = generateRegistrationData();
  });

  test('should register a new user successfully with dynamic data', async ({ page }) => {
    // Log the generated test data for debugging
    console.log('Test Data:', JSON.stringify({
      name: testData.name,
      email: testData.email,
      address: testData.address
    }, null, 2));

    // Perform registration
    await registrationPage.register(testData);

    // Assert account was created
    await registrationPage.assertAccountCreated();

    // Click continue to go to home page
    await registrationPage.clickContinue();

    // Assert user is logged in with correct username
    await registrationPage.assertLoggedInAs(testData.name);

    // Cleanup: Delete the test account
    await registrationPage.deleteAccount();
  });

  test('should register user with newsletter subscription enabled', async ({ page }) => {
    // Generate data with newsletter enabled
    testData = generateRegistrationData({
      newsletter: true,
      specialOffers: true
    });

    await registrationPage.register(testData);
    await registrationPage.assertAccountCreated();
    await registrationPage.clickContinue();
    await registrationPage.assertLoggedInAs(testData.name);

    // Cleanup
    await registrationPage.deleteAccount();
  });

  test('should register female user (Mrs. title)', async ({ page }) => {
    // Generate data with Mrs. title
    testData = generateRegistrationData({
      title: 'Mrs'
    });

    await registrationPage.register(testData);
    await registrationPage.assertAccountCreated();
    await registrationPage.clickContinue();
    await registrationPage.assertLoggedInAs(testData.name);

    // Cleanup
    await registrationPage.deleteAccount();
  });

  test('should show error for already registered email', async ({ page }) => {
    // Use existing test user email
    testData = generateRegistrationData({
      email: LOGIN_CREDENTIALS.email
    });

    // Navigate to signup page
    await registrationPage.goto();
    await registrationPage.clickSignupLogin();

    // Fill signup form with existing email
    await registrationPage.fillSignupForm(testData.name, testData.email);
    await registrationPage.clickSignup();

    // Assert error message is displayed
    await registrationPage.assertEmailExistsError();
  });

  test('should navigate to account info form after initial signup', async ({ page }) => {
    await registrationPage.goto();
    await registrationPage.clickSignupLogin();

    // Fill and submit initial signup form
    await registrationPage.fillSignupForm(testData.name, testData.email);
    await registrationPage.clickSignup();

    // Verify account information form is displayed
    await expect(registrationPage.accountInfoHeader).toBeVisible();
    await expect(registrationPage.nameInput).toHaveValue(testData.name);
    await expect(registrationPage.passwordInput).toBeVisible();
    await expect(registrationPage.firstNameInput).toBeVisible();
    await expect(registrationPage.lastNameInput).toBeVisible();
    await expect(registrationPage.createAccountButton).toBeVisible();
  });

  test('should register with different country selection', async ({ page }) => {
    // Generate data with Canada as country
    testData = generateRegistrationData();
    testData.address.country = 'Canada';
    testData.address.state = 'Ontario';
    testData.address.city = 'Toronto';

    await registrationPage.register(testData);
    await registrationPage.assertAccountCreated();
    await registrationPage.clickContinue();
    await registrationPage.assertLoggedInAs(testData.name);

    // Cleanup
    await registrationPage.deleteAccount();
  });
});
