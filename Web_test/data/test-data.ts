/**
 * Test Data Configuration
 * Centralized location for all test data used across test suites
 */

// Static test credentials for login tests (existing user)
export const LOGIN_CREDENTIALS = {
  email: 'testuser_playwright@test.com',
  password: 'Test@123',
  username: 'TestUser'
};

// Invalid credentials for negative testing
export const INVALID_CREDENTIALS = {
  email: 'invalid@email.com',
  password: 'wrongpassword'
};

// Registration form field configurations
export const REGISTRATION_CONFIG = {
  password: 'Test@123',
  titles: ['Mr', 'Mrs'] as const,
  countries: ['India', 'United States', 'Canada', 'Australia', 'New Zealand', 'Singapore'] as const,
  defaultCountry: 'United States'
};

// Address data template
export interface AddressData {
  firstName: string;
  lastName: string;
  company?: string;
  address1: string;
  address2?: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
}

// User registration data interface
export interface RegistrationData {
  name: string;
  email: string;
  password: string;
  title: 'Mr' | 'Mrs';
  dateOfBirth?: {
    day: string;
    month: string;
    year: string;
  };
  newsletter?: boolean;
  specialOffers?: boolean;
  address: AddressData;
}

// Default address data
export const DEFAULT_ADDRESS: AddressData = {
  firstName: 'Test',
  lastName: 'User',
  company: 'Test Company',
  address1: '123 Test Street',
  address2: 'Suite 100',
  country: 'United States',
  state: 'California',
  city: 'Los Angeles',
  zipcode: '90001',
  mobileNumber: '1234567890'
};

// Error messages
export const ERROR_MESSAGES = {
  invalidLogin: 'Your email or password is incorrect!',
  emailAlreadyExists: 'Email Address already exist!'
};

// Success messages
export const SUCCESS_MESSAGES = {
  accountCreated: 'ACCOUNT CREATED!',
  accountDeleted: 'ACCOUNT DELETED!'
};

// API Endpoints
export const API_ENDPOINTS = {
  verifyLogin: '/api/verifyLogin'
};

// API Response Messages
export const API_RESPONSE_MESSAGES = {
  userExists: 'User exists!',
  userNotFound: 'User not found!'
};

// API Response Codes
export const API_RESPONSE_CODES = {
  success: 200,
  notFound: 404,
  badRequest: 400
};
