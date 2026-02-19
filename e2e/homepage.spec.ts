import { test, expect } from '@playwright/test';

test('homepage renders and hero heading present', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\//);

  // Hero heading text should be visible (less flaky than CSS background check)
  await expect(page.getByText('Mística. Elegante.')).toBeVisible({ timeout: 5000 });

  // Featured section title should exist
  await expect(page.getByText('Destaques')).toBeVisible({ timeout: 5000 });
});
