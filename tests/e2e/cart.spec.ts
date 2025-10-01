import { test, expect } from '@playwright/test';

test.describe('Shopping Cart', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('can add products to cart', async ({ page }) => {
    // Add first product to cart
    await page.locator('[data-testid="product-1"] [data-testid="add-to-cart-btn"]').click();
    
    // Check cart count is updated
    await expect(page.getByTestId('cart-count')).toContainText('1');
    
    // Add another product
    await page.locator('[data-testid="product-2"] [data-testid="add-to-cart-btn"]').click();
    await expect(page.getByTestId('cart-count')).toContainText('2');
  });

  test('cart page displays correct items and total', async ({ page }) => {
    // Add products to cart
    await page.locator('[data-testid="product-1"] [data-testid="add-to-cart-btn"]').click();
    await page.locator('[data-testid="product-2"] [data-testid="add-to-cart-btn"]').click();
    
    // Navigate to cart
    await page.getByTestId('cart-link').click();
    
    // Check items are displayed
    await expect(page.getByTestId('cart-item-1')).toBeVisible();
    await expect(page.getByTestId('cart-item-2')).toBeVisible();
    
    // Check total calculation
    await expect(page.getByTestId('cart-total')).toContainText('$349.98');
  });

  test('can update item quantity', async ({ page }) => {
    // Add product to cart
    await page.locator('[data-testid="product-1"] [data-testid="add-to-cart-btn"]').click();
    await page.getByTestId('cart-link').click();
    
    // Increase quantity
    await page.getByTestId('increase-qty-1').click();
    await expect(page.getByTestId('quantity-1')).toContainText('2');
    
    // Check updated total
    await expect(page.getByTestId('cart-total')).toContainText('$199.98');
    
    // Decrease quantity
    await page.getByTestId('decrease-qty-1').click();
    await expect(page.getByTestId('quantity-1')).toContainText('1');
  });

  test('can remove items from cart', async ({ page }) => {
    // Add product to cart
    await page.locator('[data-testid="product-1"] [data-testid="add-to-cart-btn"]').click();
    await page.getByTestId('cart-link').click();
    
    // Remove item
    await page.getByTestId('remove-item-1').click();
    
    // Check empty cart message
    await expect(page.getByTestId('empty-cart')).toBeVisible();
  });

  test('can clear entire cart', async ({ page }) => {
    // Add multiple products
    await page.locator('[data-testid="product-1"] [data-testid="add-to-cart-btn"]').click();
    await page.locator('[data-testid="product-2"] [data-testid="add-to-cart-btn"]').click();
    await page.getByTestId('cart-link').click();
    
    // Clear cart
    await page.getByTestId('clear-cart-btn').click();
    
    // Check empty cart message
    await expect(page.getByTestId('empty-cart')).toBeVisible();
  });

  test('checkout button navigates to checkout page', async ({ page }) => {
    // Add product and go to cart
    await page.locator('[data-testid="product-1"] [data-testid="add-to-cart-btn"]').click();
    await page.getByTestId('cart-link').click();
    
    // Click checkout
    await page.getByTestId('checkout-btn').click();
    
    // Should navigate to checkout
    await expect(page).toHaveURL('/checkout');
  });
});