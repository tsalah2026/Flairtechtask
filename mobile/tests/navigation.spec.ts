/// <reference types="@wdio/globals/types" />
import HomePage from '../pages/HomePage';
import ViewsPage from '../pages/ViewsPage';

/**
 * Mobile Automation Test Suite
 * App: Android API Demos
 * Framework: Mocha + WebdriverIO + Appium
 * 
 * Test Scenario:
 * 1. Launch app (handled automatically by WebdriverIO/Appium)
 * 2. Tap an element (Views menu item)
 * 3. Assert page transition (verify Views page is displayed)
 */
describe('App Navigation', () => {

    /**
     * Test: Navigate from Home to Views
     * 
     * Steps:
     * 1. App launches to Home screen (automatic)
     * 2. Verify Home page is displayed
     * 3. Tap on "Views" menu item
     * 4. Assert that Views page is displayed (page transition successful)
     */
    it('should navigate from Home to Views page', async () => {
        // Step 1: Verify app launched and Home page is displayed
        await HomePage.assertHomePageDisplayed();
        console.log('✓ App launched - Home page displayed');

        // Step 2: Tap on the "Views" element
        await HomePage.tapViews();
        console.log('✓ Tapped on Views menu item');

        // Step 3: Assert page transition - Views page should now be displayed
        await ViewsPage.assertViewsPageDisplayed();
        console.log('✓ Page transition successful - Views page displayed');
    });

});
