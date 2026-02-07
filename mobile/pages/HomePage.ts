/// <reference types="@wdio/globals/types" />
/**
 * HomePage Page Object
 * Represents the main/home screen of the Android API Demos app
 * Contains navigation elements to different app sections
 */
class HomePage {
    /**
     * Element Selectors
     * Using accessibility id and Android resource-id selectors
     */
    
    /**
     * Gets the "Views" menu item element
     * This is the element we will tap to navigate to the Views section
     */
    get viewsMenuItem() {
        return $('~Views');
    }

    /**
     * Gets the "Accessibility" menu item element
     */
    get accessibilityMenuItem() {
        return $('~Accessibility');
    }

    /**
     * Gets the "Animation" menu item element
     */
    get animationMenuItem() {
        return $('~Animation');
    }

    /**
     * Gets the "App" menu item element
     */
    get appMenuItem() {
        return $('~App');
    }

    /**
     * Gets the list view containing all menu items
     */
    get menuList() {
        return $('android.widget.ListView');
    }

    // ==================
    // Action Methods
    // ==================

    /**
     * Taps on the Views menu item to navigate to Views section
     * This triggers a page transition from Home to Views
     */
    async tapViews(): Promise<void> {
        await this.viewsMenuItem.waitForDisplayed({ timeout: 10000 });
        await this.viewsMenuItem.click();
    }

    /**
     * Taps on the Accessibility menu item
     */
    async tapAccessibility(): Promise<void> {
        await this.accessibilityMenuItem.waitForDisplayed({ timeout: 10000 });
        await this.accessibilityMenuItem.click();
    }

    /**
     * Taps on the App menu item
     */
    async tapApp(): Promise<void> {
        await this.appMenuItem.waitForDisplayed({ timeout: 10000 });
        await this.appMenuItem.click();
    }

    // ==================
    // Assertion Methods
    // ==================

    /**
     * Verifies that the Home page is displayed
     * Checks if the Views menu item is visible (indicator of home screen)
     */
    async assertHomePageDisplayed(): Promise<void> {
        await expect(this.viewsMenuItem).toBeDisplayed();
    }

    /**
     * Verifies that the menu list is loaded with items
     */
    async assertMenuListLoaded(): Promise<void> {
        await expect(this.menuList).toBeDisplayed();
    }

    /**
     * Checks if the Views menu item is displayed
     * @returns true if Views menu item is displayed
     */
    async isViewsDisplayed(): Promise<boolean> {
        return await this.viewsMenuItem.isDisplayed();
    }
}

export default new HomePage();
