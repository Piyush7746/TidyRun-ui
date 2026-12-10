import { test, expect } from '@playwright/test';

test('sign-up page validates before submitting', async ({ page }) => {
    await page.goto('/signup');
    await expect(page.getByRole('heading', { name: 'Create your account' })).toBeVisible();
    await page.getByLabel('Full name').fill('Test User');
    await page.getByLabel('Email').fill('test@example.com');
    await page.getByLabel('Password', { exact: true }).fill('secret12');
    await page.getByLabel('Confirm password').fill('different');
    await page.getByRole('button', { name: 'Create account' }).click();
    await expect(page.getByText("Passwords don't match.")).toBeVisible();
});

test('sign-in and sign-up tabs link to each other', async ({ page }) => {
    await page.goto('/login');
    await page.getByRole('link', { name: 'Create account' }).click();
    await expect(page).toHaveURL(/\/signup/);
    await page.getByRole('link', { name: 'Sign in' }).first().click();
    await expect(page).toHaveURL(/\/login/);
});

test('guests in the booking flow are sent to sign-up', async ({ page }) => {
    await page.goto('/book/house-cleaning/location');
    await expect(page).toHaveURL(/\/signup\?next=%2Fbook%2Fhouse-cleaning%2Flocation/);
});

// Real account flow. Runs only when credentials are provided:
//   E2E_EMAIL=you@example.com E2E_PASSWORD=... npm run test:e2e
test.describe('signed-in profile', () => {
    test.skip(!process.env.E2E_EMAIL || !process.env.E2E_PASSWORD, 'Set E2E_EMAIL and E2E_PASSWORD to run');

    test('sign in, edit profile, save', async ({ page }) => {
        await page.goto('/login');
        await page.getByLabel('Email').fill(process.env.E2E_EMAIL);
        await page.getByLabel('Password', { exact: true }).fill(process.env.E2E_PASSWORD);
        await page.getByRole('button', { name: 'Sign in' }).click();
        await expect(page).toHaveURL(/\/dashboard/);
        await expect(page.getByRole('heading', { level: 1 })).toContainText(/Good (morning|afternoon|evening)/);

        await page.goto('/profile');
        await page.getByRole('button', { name: 'Edit profile' }).click();
        const name = page.getByLabel('Full name');
        const original = await name.inputValue();
        await name.fill(`${original} Tester`);
        await page.getByRole('button', { name: 'Save changes' }).click();
        await expect(page.getByText(`${original} Tester`)).toBeVisible();

        // Put the name back
        await page.getByRole('button', { name: 'Edit profile' }).click();
        await page.getByLabel('Full name').fill(original);
        await page.getByRole('button', { name: 'Save changes' }).click();
        await expect(page.getByText(original, { exact: true })).toBeVisible();
    });
});
