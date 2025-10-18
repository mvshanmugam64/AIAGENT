import { test, expect } from '@playwright/test';

test('1800Flowers product checkout flow', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    // Set longer timeouts
    test.setTimeout(300000); // 5 minutes total test timeout
    page.setDefaultTimeout(90000); // 90 seconds for actions
    
    console.log('Starting navigation to homepage...');
    try {
        // First wait for initial page load
        await page.goto('https://www.1800flowers.com/');
        console.log('Initial page load complete');

       

    } catch (error) {
        console.log('Error during page load:', error);
        throw error;
    }
    
    try {
        // Handle cookies consent banner if present
        console.log('Checking for cookies banner');
        await page.waitForSelector('#truste-consent-title', { timeout: 10000 });
        const cookiesBanner = page.locator('truste-consent-title');
        if (await cookiesBanner.isVisible()) {
            console.log('Cookies banner found, accepting cookies');
            await page.waitForSelector('#truste-consent-button', { state: 'visible', timeout: 5000 });
            await page.click('#truste-consent-button');
        }
    } catch (e) {
        console.log('No cookies banner found or already accepted');
    }

    try {
        // Handle initial popup if present
        console.log('Checking for popup');
        const popup = page.locator('[data-testid="dialog-modal"]');
        if (await popup.isVisible()) {
            console.log('Popup found, closing it');
            await page.locator('[data-testid="dialog-modal-close"]').click();
        }
    } catch (e) {
        console.log('No popup found');
    }

    // Search for product by SKU
    await page.locator('#SearchBox_desktop').fill('179095');
    await page.locator('#btn-search').click();



    // Enter zipcode and add to bag
    await page.locator('#add-zipcode-text-field').fill('11514');
    await page.locator('#btn-full-calendar').click();



    // Wait for calendar to be visible and select first available date
    await page.locator('div[data-component="calendarModalHeader"]').waitFor({ state: 'visible' });
    const locators = page.locator('.daysRow span[role="presentation"]');
    const count = await locators.count();
    console.log(`Found ${count} elements.`);

    for (let i = 0; i < count; i++) {
        const element = locators.nth(i);
        const text = await element.textContent();
        console.log(`Element ${i + 1} text: ${text}`);
    }

    if (count > 0) {
        // You can click using .first() or .nth(0)
        await locators.first().click();
        console.log('Clicked the first element.');

        // Optional: Add an assertion to confirm the action
        // For example, checking if the element is now 'selected' or a new page has loaded.
        // await expect(locator.first()).toHaveClass(/selected/);
    } else {
        console.log('No elements found to click.');
    }

    // Handle any popup that might appear
    const secondaryPopup = page.locator('.modal-dialog');
    if (await secondaryPopup.isVisible()) {
        await page.locator('.modal-dialog button.close').click();
    }

    // Verify product on checkout page
    await expect(page.locator('.cart-item')).toBeVisible();
    await page.locator('button:has-text("Checkout")').click();

    // Shopping cart verification and proceed
    await expect(page.locator('.cart-summary')).toBeVisible();
    await page.locator('button:has-text("Proceed to Cart")').click();

    // Validate product details on delivery page
    await expect(page.locator('.delivery-details')).toBeVisible();
    
    // Additional verifications on the delivery page
    await expect(page.locator('.product-info')).toBeVisible();
    await expect(page.locator('.delivery-date')).toBeVisible();
    await expect(page.locator('.price-summary')).toBeVisible();
});