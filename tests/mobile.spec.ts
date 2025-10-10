import { test, expect } from "./../fixtures/test-fixture";

test.use({ viewport: { width: 375, height: 667 } });

test("Mobile view login test", async ({ page, loginPage }) => {
  await loginPage.goto();
  await loginPage.login("student", "Password123");
  await expect(page.locator(".post-content")).toContainText("Congratulations");
});
