import { test, expect } from '@playwright/test';

test.describe('Checkout Process', () => {
  test.beforeEach(async ({ page }) => {
    // Add items to cart first
    await page.goto('/');
    await page.locator('[data-testid="product-1"] [data-testid="add-to-cart-btn"]').click();
    await page.locator('[data-testid="product-2"] [data-testid="add-to-cart-btn"]').click();
    await page.getByTestId('cart-link').click();
    await page.getByTestId('checkout-btn').click();
  });

  test('displays checkout form correctly', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Checkout');
    
    // Check all form fields are present
    await expect(page.getByTestId('email-input')).toBeVisible();
    await expect(page.getByTestId('first-name-input')).toBeVisible();
    await expect(page.getByTestId('last-name-input')).toBeVisible();
    await expect(page.getByTestId('address-input')).toBeVisible();
    await expect(page.getByTestId('city-input')).toBeVisible();
    await expect(page.getByTestId('zip-code-input')).toBeVisible();
    await expect(page.getByTestId('card-number-input')).toBeVisible();
    await expect(page.getByTestId('expiry-date-input')).toBeVisible();
    await expect(page.getByTestId('cvv-input')).toBeVisible();
  });

  test('displays order summary correctly', async ({ page }) => {
    await expect(page.getByTestId('order-summary')).toBeVisible();
    await expect(page.getByTestId('checkout-total')).toContainText('$349.98');
  });

  test('can fill out and submit checkout form', async ({ page }) => {
    // Fill out form
    await page.getByTestId('email-input').fill('customer@example.com');
    await page.getByTestId('first-name-input').fill('John');
    await page.getByTestId('last-name-input').fill('Doe');
    await page.getByTestId('address-input').fill('123 Main St');
    await page.getByTestId('city-input').fill('Anytown');
    await page.getByTestId('zip-code-input').fill('12345');
    await page.getByTestId('card-number-input').fill('4111111111111111');
    await page.getByTestId('expiry-date-input').fill('12/25');
    await page.getByTestId('cvv-input').fill('123');
    
    // Submit form
    await page.getByTestId('complete-order-btn').click();
    
    // Check loading state
    await expect(page.getByTestId('complete-order-btn')).toContainText('Processing...');
  });

  test('redirects to empty cart when no items', async ({ page }) => {
    // Go directly to checkout with empty cart
    await page.goto('/checkout');
    
    // Should redirect to cart page
    await expect(page).toHaveURL('/cart');
    await expect(page.getByTestId('empty-cart')).toBeVisible();
  });

  test('form validation works correctly', async ({ page }) => {
    // Try to submit empty form
    await page.getByTestId('complete-order-btn').click();
    
    // Check that required field validation prevents submission
    await expect(page.getByTestId('email-input')).toBeVisible();
    await expect(page).toHaveURL('/checkout'); // Should stay on checkout page
  });
});