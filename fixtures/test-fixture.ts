import { test as base, expect, Page } from "@playwright/test";
import { LoginPage } from "../tests/pages/loginPage";
import { FormPage } from "../tests/pages/formsPage";

type Fixtures = {
  loginPage: LoginPage;
  formPage: FormPage;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
  formPage: async ({ page }, use) => {
    const formPage = new FormPage(page);
    await use(formPage);
  },
});

export { expect };
