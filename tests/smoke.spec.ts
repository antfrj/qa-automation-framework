import { expect, test } from '@playwright/test';

test('renders a visible heading in Chromium', async ({ page }) => {
  await page.setContent('<h1>Framework ready</h1>');
  await expect(page.getByRole('heading', { name: 'Framework ready' })).toBeVisible();
});
