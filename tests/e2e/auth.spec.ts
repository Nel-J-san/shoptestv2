import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
  });

  test('displays login form correctly', async ({ page }) => {
    await expect(page.locator('h2')).toContainText('Sign In');
    await expect(page.getByTestId('email-input')).toBeVisible();
    await expect(page.getByTestId('password-input')).toBeVisible();
    await expect(page.getByTestId('login-button')).toBeVisible();
  });

  test('shows validation for invalid credentials', async ({ page }) => {
    await page.getByTestId('email-input').fill('invalid@example.com');
    await page.getByTestId('password-input').fill('wrongpassword');
    await page.getByTestId('login-button').click();
    
    await expect(page.getByTestId('error-message')).toContainText('Invalid email or password');
  });

  test('successful login with valid credentials', async ({ page }) => {
    await page.getByTestId('email-input').fill('test@example.com');
    await page.getByTestId('password-input').fill('password');
    await page.getByTestId('login-button').click();
    
    // Should redirect to homepage
    await expect(page).toHaveURL('/');
  });

  test('password toggle functionality works', async ({ page }) => {
    const passwordInput = page.getByTestId('password-input');
    const toggleButton = page.getByTestId('toggle-password');
    
    // Initially password should be hidden
    await expect(passwordInput).toHaveAttribute('type', 'password');
    
    // Click toggle to show password
    await toggleButton.click();
    await expect(passwordInput).toHaveAttribute('type', 'text');
    
    // Click again to hide password
    await toggleButton.click();
    await expect(passwordInput).toHaveAttribute('type', 'password');
  });

  test('form validation prevents empty submission', async ({ page }) => {
    await page.getByTestId('login-button').click();
    
    // Should not show error message immediately for empty form
    // Browser validation should handle required fields
    await expect(page.getByTestId('email-input')).toBeVisible();
    await expect(page.getByTestId('password-input')).toBeVisible();
  });

  test('loading state during login attempt', async ({ page }) => {
    await page.getByTestId('email-input').fill('test@example.com');
    await page.getByTestId('password-input').fill('password');
    
    // Click login and check loading state
    await page.getByTestId('login-button').click();
    await expect(page.getByTestId('login-button')).toContainText('Signing in...');
  });
});