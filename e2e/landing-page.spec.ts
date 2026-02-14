import { test, expect } from '@playwright/test';

test.describe('Landing Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display the hero section', async ({ page }) => {
    await expect(page.getByText('Satu Gorden Bisa Mengubah Suasana Rumah')).toBeVisible();
  });

  test('should have a working WhatsApp CTA button', async ({ page }) => {
    const ctaButton = page.getByRole('link', { name: /Konsultasi Gratis/i });
    await expect(ctaButton).toBeVisible();
    
    // Check it has the correct href
    const href = await ctaButton.getAttribute('href');
    expect(href).toContain('wa.me');
  });

  test('should display gallery section', async ({ page }) => {
    await expect(page.getByText('Perubahan yang Bisa Kamu Lihat')).toBeVisible();
  });

  test('should have comparison sliders', async ({ page }) => {
    const sliders = page.locator('[role="slider"], input[type="range"]');
    await expect(sliders.first()).toBeVisible();
  });

  test('should be responsive on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Check that content is still visible on mobile
    await expect(page.getByText('Ruang Nyaman')).toBeVisible();
    await expect(page.getByText('Satu Gorden Bisa Mengubah Suasana Rumah')).toBeVisible();
  });
});

test.describe('Navigation', () => {
  test('should navigate to WhatsApp when clicking CTA', async ({ page }) => {
    await page.goto('/');
    
    const ctaButton = page.getByRole('link', { name: /Konsultasi Gratis via WhatsApp/i });
    await expect(ctaButton).toHaveAttribute('target', '_blank');
    await expect(ctaButton).toHaveAttribute('href', /wa\.me/);
  });
});

test.describe('Accessibility', () => {
  test('should have proper heading structure', async ({ page }) => {
    await page.goto('/');
    
    const h1 = page.locator('h1');
    await expect(h1).toHaveCount(1);
  });

  test('should have skip link', async ({ page }) => {
    await page.goto('/');
    
    const skipLink = page.getByRole('link', { name: /Langsung ke konten/i });
    await expect(skipLink).toBeVisible();
  });

  test('should have proper aria labels', async ({ page }) => {
    await page.goto('/');
    
    // Check for sliders with aria-labels
    const sliders = page.locator('[role="img"][aria-label*="Perbandingan"]');
    const count = await sliders.count();
    expect(count).toBeGreaterThan(0);
  });
});
