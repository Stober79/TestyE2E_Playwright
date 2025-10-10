import { test, expect } from '@playwright/test';
import { FormPage } from './pages/formsPage';

test.describe('Form test', () => {
  test('should fill form and submit', async ({ page }) => {
    const formPage = new FormPage(page);
    await formPage.goto();
    await formPage.fillForm();
    await expect(page.locator('#example-modal-sizes-title-lg')).toBeVisible();
  });
});
