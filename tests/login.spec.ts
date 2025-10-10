import { LoginPage } from "./pages/loginPage";
import { test, expect } from "./../fixtures/test-fixture";

test.describe("Login tests", () => {
  test("should log in successfully", async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login("student", "Password123");
    const message = await loginPage.getSuccessMessage();
    await expect(message).toContain("Congratulations");
  });

  test("should show error on invalid credentials", async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login("wrong", "user");
    const error = await loginPage.getErrorMessage();
    await expect(error).toContain("Your username is invalid");
  });
});
