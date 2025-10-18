import { test, expect } from '@playwright/test';

test('example test', async ({ page }) => {
  // Navigate to a website
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);

  // Create a locator for the get started link
  const getStarted = page.getByRole('link', { name: 'Get started' });

  // Expect an attribute "to be strictly equal" to the value.
  await expect(getStarted).toHaveAttribute('href', '/docs/intro');

  // Click the get started link.
  await getStarted.click();

  // Expects page to have a heading with the name 'Installation'.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});