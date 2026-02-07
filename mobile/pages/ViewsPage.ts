/// <reference types="@wdio/globals/types" />
/**
 * ViewsPage Page Object
 * Represents the Views section screen of the Android API Demos app
 * This page is displayed after navigating from the Home screen
 */
class ViewsPage {
    /**
     * Element Selectors
     * Using accessibility id and Android resource-id selectors
     */

    /**
     * Gets the "Animation" menu item in Views section
     * This element is unique to the Views page
     */
    get animationMenuItem() {
        return $('~Animation');
    }

    /**
     * Gets the "Buttons" menu item in Views section
     */
    get buttonsMenuItem() {
        return $('~Buttons');
    }

    /**
     * Gets the "Date Widgets" menu item in Views section
     */
    get dateWidgetsMenuItem() {
        return $('~Date Widgets');
    }

    /**
     * Gets the "Drag and Drop" menu item
     */
    get dragAndDropMenuItem() {
        return $('~Drag and Drop');
    }

    /**
     * Gets the "Expandable Lists" menu item
     */
    get expandableListsMenuItem() {
        return $('~Expandable Lists');
    }

    /**
     * Gets the list view containing all Views menu items
     */
    get viewsList() {
        return $('android.widget.ListView');
    }

    /**
     * Gets the action bar title element
     * Used to verify we are on the Views page
     */
    get pageTitle() {
        return $('//android.widget.TextView[@text="Views"]');
    }

    // ==================
    // Action Methods
    // ==================

    /**
     * Taps on the Buttons menu item
     */
    async tapButtons(): Promise<void> {
        await this.buttonsMenuItem.waitForDisplayed({ timeout: 10000 });
        await this.buttonsMenuItem.click();
    }

    /**
     * Taps on the Date Widgets menu item
     */
    async tapDateWidgets(): Promise<void> {
        await this.dateWidgetsMenuItem.waitForDisplayed({ timeout: 10000 });
        await this.dateWidgetsMenuItem.click();
    }

    /**
     * Scrolls to find an element in the list
     * @param elementText - The text of the element to scroll to
     */
    async scrollToElement(elementText: string): Promise<void> {
        await $(`android=new UiScrollable(new UiSelector().scrollable(true)).scrollTextIntoView("${elementText}")`);
    }

    // ==================
    // Assertion Methods
    // ==================

    /**
     * Verifies that the Views page is displayed
     * Checks for unique elements that only appear on Views page
     * This is the key assertion for page transition verification
     */
    async assertViewsPageDisplayed(): Promise<void> {
        // Wait for the Buttons menu item which is unique to Views section
        await this.buttonsMenuItem.waitForDisplayed({ timeout: 10000 });
        await expect(this.buttonsMenuItem).toBeDisplayed();
    }

    /**
     * Verifies page transition completed successfully
     * Checks multiple elements to ensure page has fully loaded
     */
    async assertPageTransitionComplete(): Promise<void> {
        // Verify the list is displayed
        await expect(this.viewsList).toBeDisplayed();
        // Verify a Views-specific element is present
        await expect(this.buttonsMenuItem).toBeDisplayed();
    }

    /**
     * Checks if the Views page is currently displayed
     * @returns true if on Views page
     */
    async isViewsPageDisplayed(): Promise<boolean> {
        try {
            return await this.buttonsMenuItem.isDisplayed();
        } catch {
            return false;
        }
    }
}

export default new ViewsPage();
