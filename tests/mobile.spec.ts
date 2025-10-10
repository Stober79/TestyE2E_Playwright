import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/loginPage';

test.use({ viewport: { width: 375, height: 667 } });

test('Mobile view login test', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('student', 'Password123');
  await expect(page.locator('.post-content')).toContainText('Congratulations');
});
