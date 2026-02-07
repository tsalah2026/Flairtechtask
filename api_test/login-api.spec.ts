import { test, expect } from '@playwright/test';
import {
  LOGIN_CREDENTIALS,
  INVALID_CREDENTIALS,
  API_ENDPOINTS,
  API_RESPONSE_MESSAGES,
  API_RESPONSE_CODES
} from '../Web_test/data/test-data';

/**
 * Login API Test Suite
 * Tests the verifyLogin API endpoint with valid and invalid credentials
 * API Documentation: https://www.automationexercise.com/api_list
 */
test.describe('Login API Tests', () => {
  
  test.describe('Positive Tests - Valid Credentials', () => {
    
    test('should successfully verify login with valid credentials', async ({ request }) => {
      // Arrange
      const formData = new URLSearchParams();
      formData.append('email', LOGIN_CREDENTIALS.email);
      formData.append('password', LOGIN_CREDENTIALS.password);

      // Act
      const response = await request.post(API_ENDPOINTS.verifyLogin, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        data: formData.toString()
      });

      // Assert - Verify HTTP status
      expect(response.ok()).toBeTruthy();
      expect(response.status()).toBe(200);

      // Assert - Verify response body
      const responseBody = await response.json();
      expect(responseBody.responseCode).toBe(API_RESPONSE_CODES.success);
      expect(responseBody.message).toBe(API_RESPONSE_MESSAGES.userExists);
    });

    test('should return correct response structure for valid login', async ({ request }) => {
      // Arrange
      const formData = new URLSearchParams();
      formData.append('email', LOGIN_CREDENTIALS.email);
      formData.append('password', LOGIN_CREDENTIALS.password);

      // Act
      const response = await request.post(API_ENDPOINTS.verifyLogin, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        data: formData.toString()
      });

      // Assert - Verify response structure
      const responseBody = await response.json();
      expect(responseBody).toHaveProperty('responseCode');
      expect(responseBody).toHaveProperty('message');
      expect(typeof responseBody.responseCode).toBe('number');
      expect(typeof responseBody.message).toBe('string');
    });
  });

  test.describe('Negative Tests - Invalid Credentials', () => {
    
    test('should return user not found for invalid credentials', async ({ request }) => {
      // Arrange
      const formData = new URLSearchParams();
      formData.append('email', INVALID_CREDENTIALS.email);
      formData.append('password', INVALID_CREDENTIALS.password);

      // Act
      const response = await request.post(API_ENDPOINTS.verifyLogin, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        data: formData.toString()
      });

      // Assert - HTTP status is still 200 (API returns 200 for all requests)
      expect(response.status()).toBe(200);

      // Assert - Verify response body contains error
      const responseBody = await response.json();
      expect(responseBody.responseCode).toBe(API_RESPONSE_CODES.notFound);
      expect(responseBody.message).toBe(API_RESPONSE_MESSAGES.userNotFound);
    });

    test('should return user not found for valid email with wrong password', async ({ request }) => {
      // Arrange - Use valid email but wrong password
      const formData = new URLSearchParams();
      formData.append('email', LOGIN_CREDENTIALS.email);
      formData.append('password', 'WrongPassword123!');

      // Act
      const response = await request.post(API_ENDPOINTS.verifyLogin, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        data: formData.toString()
      });

      // Assert
      const responseBody = await response.json();
      expect(responseBody.responseCode).toBe(API_RESPONSE_CODES.notFound);
      expect(responseBody.message).toBe(API_RESPONSE_MESSAGES.userNotFound);
    });

    test('should return user not found for non-existent email', async ({ request }) => {
      // Arrange - Use completely fake email
      const formData = new URLSearchParams();
      formData.append('email', 'nonexistent_user_12345@fake.com');
      formData.append('password', 'anypassword');

      // Act
      const response = await request.post(API_ENDPOINTS.verifyLogin, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        data: formData.toString()
      });

      // Assert
      const responseBody = await response.json();
      expect(responseBody.responseCode).toBe(API_RESPONSE_CODES.notFound);
      expect(responseBody.message).toBe(API_RESPONSE_MESSAGES.userNotFound);
    });
  });

  test.describe('Edge Cases - Missing Parameters', () => {
    
    test('should handle request without email parameter', async ({ request }) => {
      // Arrange - Only send password
      const formData = new URLSearchParams();
      formData.append('password', LOGIN_CREDENTIALS.password);

      // Act
      const response = await request.post(API_ENDPOINTS.verifyLogin, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        data: formData.toString()
      });

      // Assert - Should return error response
      const responseBody = await response.json();
      expect(responseBody.responseCode).toBeDefined();
      // API returns 400 for missing email parameter
      expect(responseBody.responseCode).toBe(API_RESPONSE_CODES.badRequest);
    });

    test('should handle request without password parameter', async ({ request }) => {
      // Arrange - Only send email
      const formData = new URLSearchParams();
      formData.append('email', LOGIN_CREDENTIALS.email);

      // Act
      const response = await request.post(API_ENDPOINTS.verifyLogin, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        data: formData.toString()
      });

      // Assert - Should return error response
      const responseBody = await response.json();
      expect(responseBody.responseCode).toBeDefined();
    });

    test('should handle empty credentials', async ({ request }) => {
      // Arrange - Send empty values
      const formData = new URLSearchParams();
      formData.append('email', '');
      formData.append('password', '');

      // Act
      const response = await request.post(API_ENDPOINTS.verifyLogin, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        data: formData.toString()
      });

      // Assert
      const responseBody = await response.json();
      expect(responseBody.responseCode).toBeDefined();
    });
  });
});
