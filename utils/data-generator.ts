/**
 * Dynamic Data Generator
 * Utilities for generating random test data
 */

import { RegistrationData, AddressData, REGISTRATION_CONFIG, DEFAULT_ADDRESS } from '../Web_test/data/test-data';

/**
 * Generate a random string of specified length
 */
export function generateRandomString(length: number = 8): string {
  const chars = 'abcdefghijklmnopqrstuvwxyz';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Generate a random number within a range
 */
export function generateRandomNumber(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Generate a unique email address
 */
export function generateUniqueEmail(prefix: string = 'testuser'): string {
  const timestamp = Date.now();
  const randomStr = generateRandomString(5);
  return `${prefix}_${timestamp}_${randomStr}@test.com`;
}

/**
 * Generate a random name
 */
export function generateRandomName(): string {
  const firstNames = ['John', 'Jane', 'Mike', 'Sarah', 'David', 'Emily', 'Chris', 'Anna', 'James', 'Lisa'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Miller', 'Davis', 'Garcia', 'Wilson', 'Taylor'];
  
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  
  return `${firstName} ${lastName}`;
}

/**
 * Generate random first and last name separately
 */
export function generateRandomFirstName(): string {
  const firstNames = ['John', 'Jane', 'Mike', 'Sarah', 'David', 'Emily', 'Chris', 'Anna', 'James', 'Lisa'];
  return firstNames[Math.floor(Math.random() * firstNames.length)];
}

export function generateRandomLastName(): string {
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Miller', 'Davis', 'Garcia', 'Wilson', 'Taylor'];
  return lastNames[Math.floor(Math.random() * lastNames.length)];
}

/**
 * Generate a random phone number
 */
export function generateRandomPhoneNumber(): string {
  const areaCode = generateRandomNumber(200, 999);
  const exchange = generateRandomNumber(200, 999);
  const subscriber = generateRandomNumber(1000, 9999);
  return `${areaCode}${exchange}${subscriber}`;
}

/**
 * Generate a random US zip code
 */
export function generateRandomZipCode(): string {
  return generateRandomNumber(10000, 99999).toString();
}

/**
 * Generate random date of birth (18-80 years old)
 */
export function generateRandomDateOfBirth(): { day: string; month: string; year: string } {
  const currentYear = new Date().getFullYear();
  const year = generateRandomNumber(currentYear - 80, currentYear - 18).toString();
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                  'July', 'August', 'September', 'October', 'November', 'December'];
  const month = months[Math.floor(Math.random() * months.length)];
  const day = generateRandomNumber(1, 28).toString();
  
  return { day, month, year };
}

/**
 * Generate random address data
 */
export function generateRandomAddress(): AddressData {
  const states = ['California', 'Texas', 'Florida', 'New York', 'Illinois', 'Pennsylvania', 'Ohio', 'Georgia'];
  const cities = ['Los Angeles', 'Houston', 'Miami', 'New York', 'Chicago', 'Philadelphia', 'Columbus', 'Atlanta'];
  const stateIndex = Math.floor(Math.random() * states.length);
  
  return {
    firstName: generateRandomFirstName(),
    lastName: generateRandomLastName(),
    company: `${generateRandomString(6).toUpperCase()} Inc.`,
    address1: `${generateRandomNumber(100, 9999)} ${generateRandomLastName()} Street`,
    address2: `Suite ${generateRandomNumber(100, 999)}`,
    country: REGISTRATION_CONFIG.defaultCountry,
    state: states[stateIndex],
    city: cities[stateIndex],
    zipcode: generateRandomZipCode(),
    mobileNumber: generateRandomPhoneNumber()
  };
}

/**
 * Generate complete registration data with dynamic values
 */
export function generateRegistrationData(overrides?: Partial<RegistrationData>): RegistrationData {
  const name = generateRandomName();
  const address = generateRandomAddress();
  
  // Update address first/last name to match the user name
  const [firstName, lastName] = name.split(' ');
  address.firstName = firstName;
  address.lastName = lastName;
  
  const defaultData: RegistrationData = {
    name,
    email: generateUniqueEmail(),
    password: REGISTRATION_CONFIG.password,
    title: 'Mr',
    dateOfBirth: generateRandomDateOfBirth(),
    newsletter: false,
    specialOffers: false,
    address
  };

  return { ...defaultData, ...overrides };
}

/**
 * Generate registration data with specific email (for duplicate email testing)
 */
export function generateRegistrationDataWithEmail(email: string): RegistrationData {
  return generateRegistrationData({ email });
}
