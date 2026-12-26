import { test, expect } from '@playwright/test';

test.describe('SE Lab 6 Static Site', () => {
  test('navigates across all three pages and supports direct hash reload', async ({ page }) => {
    await page.goto('/selab-lab6-pages/');
    await expect(
      page.getByRole('heading', { name: 'پروژه CI/CD آزمایشگاه مهندسی نرم‌افزار ۶' })
    ).toBeVisible();

    await page.getByRole('link', { name: 'معماری پایپ‌لاین' }).click();
    await expect(page).toHaveURL(/#\/pipeline$/);
    await expect(page.getByRole('heading', { name: 'معماری پایپ‌لاین' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'انتشار در GitHub Pages' })).toBeVisible();

    await page.getByRole('link', { name: 'درباره' }).click();
    await expect(page).toHaveURL(/#\/about$/);
    await expect(page.getByRole('heading', { name: 'درباره پروژه' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'پیوندهای مفید' })).toBeVisible();

    await page.goto('/selab-lab6-pages/#/pipeline');
    await page.reload();
    await expect(page.getByRole('heading', { name: 'معماری پایپ‌لاین' })).toBeVisible();
  });
});
