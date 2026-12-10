import { test, expect } from '@playwright/test';

test('home page renders', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: /Home & auto care/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Three services, one booking' })).toBeVisible();
});

test('guest can price a house clean', async ({ page }) => {
    await page.goto('/book/house-cleaning');
    await expect(page.getByRole('heading', { name: 'House Deep Cleaning' })).toBeVisible();
    // Default: Two-Story full deep clean, 2 baths → $249 + 15% HST
    await expect(page.getByText('$286.35').first()).toBeVisible();
});

test('protected pages redirect to sign in', async ({ page }) => {
    await page.goto('/bookings');
    await expect(page).toHaveURL(/\/login\?next=%2Fbookings/);
});
