import type { Options } from '@wdio/types';
import path from 'path';

/**
 * WebdriverIO Configuration for Appium Mobile Testing
 * Framework: Mocha
 * App: Android API Demos (ApiDemos-debug.apk)
 */
export const config: Options.Testrunner = {
    //
    // ====================
    // Runner Configuration
    // ====================
    runner: 'local',
    autoCompileOpts: {
        autoCompile: true,
        tsNodeOpts: {
            project: './tsconfig.json',
            transpileOnly: true
        }
    },

    //
    // ==================
    // Specify Test Files
    // ==================
    specs: [
        path.join(__dirname, '../tests/**/*.spec.ts')
    ],
    exclude: [],

    //
    // ============
    // Capabilities
    // ============
    maxInstances: 1,
    capabilities: [{
        // Appium capabilities for Android
        platformName: 'Android',
        'appium:deviceName': 'emulator-5554',
        'appium:automationName': 'UiAutomator2',
        'appium:app': path.resolve('./mobile/apps/ApiDemos-debug.apk'),
        'appium:appPackage': 'io.appium.android.apis',
        'appium:appActivity': '.ApiDemos',
        'appium:noReset': true,
        'appium:fullReset': false,
        'appium:newCommandTimeout': 240,
        'appium:uiautomator2ServerLaunchTimeout': 60000,
        'appium:adbExecTimeout': 60000
    }],

    //
    // ===================
    // Test Configurations
    // ===================
    logLevel: 'info',
    bail: 0,
    baseUrl: '',
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    //
    // =================
    // Service: Appium
    // =================
    services: [
        ['appium', {
            args: {
                allowInsecure: ['chromedriver_autodownload']
            },
            command: 'appium'
        }]
    ],
    port: 4723,

    //
    // =================
    // Framework: Mocha
    // =================
    framework: 'mocha',
    reporters: ['spec'],
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    }
};
