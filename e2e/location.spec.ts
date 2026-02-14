import { test, expect } from '@playwright/test';

test.describe('Location Section', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display location section heading', async ({ page }) => {
    await expect(page.getByText('Melayani Area Tasikmalaya')).toBeVisible();
  });

  test('should display service areas', async ({ page }) => {
    const areas = [
      'Tasikmalaya Kota',
      'Tasikmalaya Selatan',
      'Tasikmalaya Utara',
      'Tasikmalaya Timur',
      'Tasikmalaya Barat',
      'Kab. Ciamis',
    ];

    for (const area of areas) {
      await expect(page.getByText(area)).toBeVisible();
    }
  });

  test('should display address', async ({ page }) => {
    await expect(page.getByText('Jl. Sutisna Senjaya No. 123')).toBeVisible();
    await expect(page.getByText('Tasikmalaya, Jawa Barat')).toBeVisible();
  });

  test('should display phone number', async ({ page }) => {
    await expect(page.getByText(/\+62 812-3456-7890/)).toBeVisible();
  });

  test('should display "outside service area" info box', async ({ page }) => {
    await expect(page.getByText('Di luar area layanan?')).toBeVisible();
    await expect(page.getByText('Tanyakan saja pada kami, mungkin kami bisa membantu!')).toBeVisible();
  });

  test('should have working phone link', async ({ page }) => {
    const phoneLink = page.locator('a[href^="tel:"]').first();
    await expect(phoneLink).toHaveAttribute('href', 'tel:+6281234567890');
  });
});
