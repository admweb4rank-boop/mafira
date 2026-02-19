import { test, expect } from '@playwright/test';

test.describe('Auth / Cart merge', () => {
  test('guest adds item → login merges cart to server', async ({ page }) => {
    // add product to local cart as guest
    await page.goto('/joias/anel-selene');

    // wait for client hydration and product details to render
    await expect(page.getByRole('heading', { name: 'Anel Selene' })).toBeVisible({ timeout: 10000 });

    await page.click('button:has-text("Adicionar ao carrinho")');

    // local cart should show the item
    await page.goto('/carrinho');
    await expect(page.getByRole('link', { name: 'Anel Selene' })).toBeVisible({ timeout: 5000 });

    // login (seed user: cliente@teste.com / user123)
    await page.goto('/login');
    await expect(page.locator('input[name="email"]')).toBeVisible({ timeout: 10000 });
    await page.fill('input[name="email"]', 'cliente@teste.com');
    await page.fill('input[name="password"]', 'user123');
    await page.click('button:has-text("Entrar")');

    // wait for the auth callback (credentials) to respond — then continue
    await page.waitForResponse((r) => r.url().includes('/api/auth') && (r.status() === 200 || r.status() === 302), { timeout: 10000 });

    // after login the cart should be merged into the server cart
    await page.goto('/carrinho');

    // server-synced indicator + product present
    await expect(page.getByText('Carrinho sincronizado com sua conta.')).toBeVisible({ timeout: 5000 });
    await expect(page.getByRole('link', { name: 'Anel Selene' })).toBeVisible();
  });
});
