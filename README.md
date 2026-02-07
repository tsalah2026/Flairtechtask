# Automation Exercise - Login, Registration & API Tests

Playwright TypeScript automation project for testing the login, registration, and API functionality on [https://www.automationexercise.com](https://www.automationexercise.com).

## Project Structure

```
├── api_test/
│   └── login-api.spec.ts       # Login API test specifications
├── mobile/
│   ├── apps/                   # APK files for mobile testing
│   ├── config/
│   │   └── wdio.conf.ts        # WebdriverIO/Appium configuration
│   ├── pages/
│   │   ├── HomePage.ts         # Home screen Page Object
│   │   └── ViewsPage.ts        # Views screen Page Object
│   └── tests/
│       └── navigation.spec.ts  # Mobile navigation tests
├── Web_test/
│   ├── data/
│   │   └── test-data.ts        # Centralized test data and configurations
│   ├── pages/
│   │   ├── LoginPage.ts        # Page Object Model for login functionality
│   │   └── RegistrationPage.ts # Page Object Model for registration functionality
│   └── tests/
│       ├── login.spec.ts       # Login test specifications
│       └── registration.spec.ts # Registration test specifications
├── utils/
│   └── data-generator.ts       # Dynamic data generation utilities
├── playwright.config.ts        # Playwright configuration
├── package.json                # Project dependencies
└── README.md                   # This file
```

## Prerequisites

- Node.js (v18 or higher recommended)
- npm (comes with Node.js)

## Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd Flairtechtask
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install Playwright browsers:**
   ```bash
   npx playwright install chromium
   ```

   Or install all browsers:
   ```bash
   npx playwright install
   ```

## Running Tests

### Run all tests:
```bash
npx playwright test
```

### Run tests in headed mode (visible browser):
```bash
npx playwright test --headed
```

### Run a specific test file:
```bash
npx playwright test tests/login.spec.ts
```

### Run only API tests:
```bash
npx playwright test api/
```

### Run only UI tests:
```bash
npx playwright test tests/
```

### Run tests with UI mode (interactive):
```bash
npx playwright test --ui
```

### Run tests with debug mode:
```bash
npx playwright test --debug
```

## Test Reports

### View HTML report:
```bash
npx playwright show-report
```

Reports are generated in the `playwright-report` directory after test execution.

## Test Scenarios

### Login Tests (`login.spec.ts`)

1. **Successful Login Flow**
   - Navigate to the website
   - Click "Signup / Login" link
   - Enter valid credentials
   - Click Login button
   - Assert username appears after login

2. **Login Form Elements Visibility**
   - Verify all form elements are displayed correctly

3. **Invalid Credentials Handling**
   - Test error message display for wrong credentials

### Registration Tests (`registration.spec.ts`)

1. **Successful Registration with Dynamic Data**
   - Register new user with randomly generated data
   - Verify account creation success
   - Confirm logged-in state
   - Cleanup by deleting test account

2. **Registration with Newsletter Subscription**
   - Register with newsletter and special offers enabled

3. **Female User Registration (Mrs. title)**
   - Test registration with Mrs. title selection

4. **Duplicate Email Error Handling**
   - Verify error when registering with existing email

5. **Registration Form Elements Visibility**
   - Verify all form elements are displayed correctly

6. **Navigation to Account Info Form**
   - Verify transition from signup to account info form

7. **Registration with Different Country**
   - Test registration with non-default country selection

### API Tests (`api/login-api.spec.ts`)

API Documentation: https://www.automationexercise.com/api_list

#### Positive Tests
1. **Verify Login with Valid Credentials**
   - POST to `/api/verifyLogin` with valid email and password
   - Assert responseCode is 200 and message is "User exists!"

2. **Verify Response Structure**
   - Validate response contains `responseCode` and `message` properties

#### Negative Tests
3. **Invalid Credentials**
   - Test with wrong email and password
   - Assert responseCode is 404 and message is "User not found!"

4. **Valid Email with Wrong Password**
   - Test login with correct email but incorrect password

5. **Non-existent Email**
   - Test with completely fake email address

#### Edge Cases
6. **Missing Email Parameter**
   - Test API response when email is not provided

7. **Missing Password Parameter**
   - Test API response when password is not provided

8. **Empty Credentials**
   - Test with empty email and password values

### Mobile Tests (`mobile/tests/navigation.spec.ts`)

Mobile automation tests using **Appium + WebdriverIO** for Android applications.

#### Prerequisites
- Java JDK 11+
- Android Studio with SDK
- Android Emulator (e.g., Pixel 6, API 33)
- Appium (`npm install -g appium`)
- UiAutomator2 driver (`appium driver install uiautomator2`)

#### Test Scenarios
1. **App Navigation Test**
   - Launch API Demos app via Appium
   - Tap on "Views" menu item
   - Verify Views page is displayed

#### Running Mobile Tests
```bash
# Start Android Emulator first, then:
npm run test:mobile
```

#### Mobile Project Structure
```
mobile/
├── apps/                    # APK files for testing
│   └── ApiDemos-debug.apk
├── config/
│   └── wdio.conf.ts         # WebdriverIO/Appium configuration
├── pages/                   # Page Objects
│   ├── HomePage.ts
│   └── ViewsPage.ts
└── tests/
    └── navigation.spec.ts
```

#### Configuration
Edit `mobile/config/wdio.conf.ts` to modify device settings, platform version, and APK path.

## Dynamic Data Generation

The project uses dynamic data generation to ensure test isolation and repeatability:

```typescript
import { generateRegistrationData } from '../utils/data-generator';

// Generate unique user data for each test
const testData = generateRegistrationData();

// Override specific fields if needed
const customData = generateRegistrationData({
  title: 'Mrs',
  newsletter: true
});
```

### Available Generators:
- `generateUniqueEmail()` - Creates unique email addresses
- `generateRandomName()` - Generates random full names
- `generateRandomAddress()` - Creates complete address data
- `generateRegistrationData()` - Full registration data structure
- `generateRandomPhoneNumber()` - Random phone numbers
- `generateRandomDateOfBirth()` - Valid date of birth

## Configuration

### Test Data
All test data is centralized in `data/test-data.ts`:
- Static credentials for login tests
- Configuration constants
- Interface definitions
- Error/Success messages

### Screenshot on Failure
Screenshots are automatically captured when a test fails. They are stored in the `test-results` directory.

## Project Features

- **Page Object Model (POM):** Clean separation of test logic and page interactions
- **TypeScript:** Full type safety and IntelliSense support
- **Dynamic Data Generation:** Unique test data for every test run
- **Centralized Test Data:** All test data separated from test code
- **Screenshot on Failure:** Automatic screenshot capture for debugging
- **HTML Reports:** Detailed test reports with traces
- **Configurable Timeouts:** Customizable wait and action timeouts
- **Test Isolation:** Each test is independent with automatic cleanup

## Troubleshooting

### Tests timing out?
Increase the timeout in `playwright.config.ts`:
```typescript
timeout: 120000, // 2 minutes
```

### Browser not launching?
Reinstall browsers:
```bash
npx playwright install --force
```

### Network issues?
The website may have ads that can interfere with tests. The configuration includes adequate timeouts to handle this.

## Author

Created for automation testing assessment.
