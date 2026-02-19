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
    // capture browser console & network failures for debugging
    page.on('console', (m) => console.log('BROWSER:', m.type(), m.text()));
    page.on('requestfailed', (req) => console.log('REQ FAILED:', req.url(), req.failure()?.errorText));
    page.on('response', (res) => { if (res.status() >= 400) console.log('RESP:', res.status(), res.url()); });

    await page.goto('/');
    await expect(page.getByText('Destaques')).toBeVisible({ timeout: 5000 });

    // check direct client fetch result (debug)
    const apiRes = await page.evaluate(async () => {
      try {
        const r = await fetch('/api/products?featured=true&limit=8');
        const body = await r.text();
        return { status: r.status, body };
      } catch (err) {
        return { error: String(err) };
      }
    });
    console.log('BROWSER /api/products =>', apiRes);

    // dump Destaques section DOM for debugging
    const destaqueHtml = await page.evaluate(() => {
      const sections = Array.from(document.querySelectorAll('section'));
      const s = sections.find((el) => el.textContent && el.textContent.includes('Destaques'));
      return s ? s.innerHTML.slice(0, 500) : null;
    });
    console.log('DESTAQUES HTML (snippet):', destaqueHtml);

    const imgs = page.locator('section:has-text("Destaques") img');
    // wait for client-side hydration to populate images
    await imgs.first().waitFor({ timeout: 10000 });
    const count = await imgs.count();
    expect(count).toBeGreaterThan(0);

    const src = await imgs.nth(0).getAttribute('src');
    expect(src).toBeTruthy();
    expect(src).toMatch(/products|picsum|unsplash/);
  });
});
