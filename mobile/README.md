# Mobile Automation

This folder contains mobile automation tests using Appium + Mocha + WebdriverIO.

## Structure

```
mobile/
├── apps/                    # APK files for testing
│   └── ApiDemos-debug.apk   # Android API Demos sample app
├── config/
│   └── wdio.conf.ts         # WebdriverIO/Appium configuration
├── pages/                   # Page Objects
│   ├── HomePage.ts          # Home screen Page Object
│   └── ViewsPage.ts         # Views screen Page Object
└── tests/
    └── navigation.spec.ts   # Test file for app navigation
```

## Prerequisites

### 1. Java JDK (11+)
- Download from: https://www.oracle.com/java/technologies/downloads/
- Set `JAVA_HOME` environment variable

### 2. Android Studio & SDK
- Download from: https://developer.android.com/studio
- Install Android SDK, Platform-Tools, Build-Tools
- Set environment variables:
  ```
  ANDROID_HOME=C:\Users\<user>\AppData\Local\Android\Sdk
  ```
- Add to PATH:
  ```
  %ANDROID_HOME%\platform-tools
  %ANDROID_HOME%\emulator
  ```

### 3. Android Emulator
- Open Android Studio > Device Manager
- Create virtual device (e.g., Pixel 6, API 33)

### 4. Appium
- Install globally: `npm install -g appium`
- Install driver: `appium driver install uiautomator2`

### 5. Download API Demos APK
Download the APK and place it in `mobile/apps/`:
```
https://github.com/appium/appium/raw/master/packages/appium/sample-code/apps/ApiDemos-debug.apk
```

## Running Tests

1. **Start Android Emulator**
   - Open Android Studio > Device Manager > Start emulator

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Run Mobile Tests**
   ```bash
   npm run test:mobile
   ```

## Test Scenarios

### Navigation Test
- **Launch app**: App starts automatically via Appium
- **Tap element**: Taps on "Views" menu item
- **Assert transition**: Verifies Views page is displayed

## Configuration

Edit `config/wdio.conf.ts` to modify:
- `deviceName`: Your emulator/device name
- `platformVersion`: Android version
- `app`: Path to APK file

## Troubleshooting

### Appium Server Issues
```bash
# Start Appium manually for debugging
appium
```

### Emulator Not Found
- Verify emulator is running: `adb devices`
- Check device name matches config

### App Not Installing
- Verify APK path is correct
- Check APK is not corrupted
