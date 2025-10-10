import { test, expect } from "./../fixtures/test-fixture";

test.describe("Form test", () => {
  test("should fill form and submit", async ({ page, formPage }) => {
    await formPage.goto();
    await formPage.fillForm();
    await expect(page.locator("#example-modal-sizes-title-lg")).toBeVisible();
  });
});
