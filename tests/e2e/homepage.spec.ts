import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('displays the main heading', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('TestShop');
  });

  test('shows product grid', async ({ page }) => {
    await expect(page.getByTestId('products-grid')).toBeVisible();
    
    // Check that products are loaded
    const products = page.locator('[data-testid^="product-"]');
    await expect(products).toHaveCount(6);
  });

  test('search functionality works', async ({ page }) => {
    const searchInput = page.getByTestId('search-input');
    
    // Search for "headphones"
    await searchInput.fill('headphones');
    
    // Check search results
    await expect(page.getByTestId('search-results-info')).toContainText('Showing 1 results for "headphones"');
    await expect(page.locator('[data-testid^="product-"]')).toHaveCount(1);
  });

  test('shows no results for invalid search', async ({ page }) => {
    const searchInput = page.getByTestId('search-input');
    
    await searchInput.fill('invalidproduct');
    
    await expect(page.getByTestId('no-products')).toBeVisible();
    await expect(page.getByTestId('no-products')).toContainText('No products found');
  });

  test('product cards display correct information', async ({ page }) => {
    const firstProduct = page.locator('[data-testid="product-1"]');
    
    await expect(firstProduct.getByTestId('product-name')).toContainText('Wireless Headphones');
    await expect(firstProduct.getByTestId('product-category')).toContainText('electronics');
    await expect(firstProduct.getByTestId('product-price')).toContainText('$99.99');
    await expect(firstProduct.getByTestId('add-to-cart-btn')).toBeVisible();
  });

  test('navigation links work correctly', async ({ page }) => {
    // Test login link
    await page.getByTestId('login-link').click();
    await expect(page).toHaveURL('/login');
    
    // Go back and test cart link
    await page.goto('/');
    await page.getByTestId('cart-link').click();
    await expect(page).toHaveURL('/cart');
  });
});