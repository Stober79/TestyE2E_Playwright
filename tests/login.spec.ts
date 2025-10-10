import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/loginPage';

test.describe('Login tests', () => {
  test('should log in successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('student', 'Password123');
    const message = await loginPage.getSuccessMessage();
    await expect(message).toContain('Congratulations');
  });

  test('should show error on invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('wrong', 'user');
    const error = await loginPage.getErrorMessage();
    await expect(error).toContain('Your username is invalid');
  });
});
