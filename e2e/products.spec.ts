import { test, expect } from '@playwright/test';

test.describe('Products / Featured images', () => {
  test('GET /api/products returns products with images', async ({ request }) => {
    const res = await request.get('/api/products?limit=8');
    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    expect(Array.isArray(body.products)).toBe(true);
    expect(body.products.length).toBeGreaterThan(0);
    const hasImage = body.products.some((p: any) => Array.isArray(p.images) && p.images.length > 0);
    expect(hasImage).toBe(true);
  });

  test('Homepage displays images in Destaques', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('Destaques')).toBeVisible({ timeout: 5000 });

    // wait for the client-side products request to complete
    await page.waitForResponse((r) => r.url().includes('/api/products') && r.status() === 200, { timeout: 10000 });

    const imgs = page.locator('section:has-text("Destaques") img');
    await imgs.first().waitFor({ timeout: 10000 });
    const count = await imgs.count();
    expect(count).toBeGreaterThan(0);

    const src = await imgs.nth(0).getAttribute('src');
    expect(src).toBeTruthy();
    expect(src).toMatch(/products|picsum|unsplash/);
  });
});
