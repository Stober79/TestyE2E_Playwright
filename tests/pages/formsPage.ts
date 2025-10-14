import { expect, Page } from "@playwright/test";

export class FormPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto("https://demoqa.com/automation-practice-form");
  }

  async fillForm() {
    await this.page.goto("https://demoqa.com/automation-practice-form", {
      waitUntil: "domcontentloaded",
    });
    await this.page.addStyleTag({
      content: "iframe, .ads { display: none !important; }",
    });

    await this.page.fill("#firstName", "Robert");
    await this.page.fill("#lastName", "Steiman");
    await this.page.fill("#userEmail", "robert@example.com");

    const genderLabel = this.page.locator('label[for="gender-radio-1"]');
    const genderInput = this.page.locator("#gender-radio-1");
    await genderLabel.scrollIntoViewIfNeeded();
    await genderInput.click({ force: true });

    await this.page.fill("#userNumber", "1234567890");
    await this.page.evaluate(() =>
      window.scrollTo(0, document.body.scrollHeight)
    );

    const submitButton = this.page.locator("#submit");
    await submitButton.scrollIntoViewIfNeeded();
    await expect(submitButton).toBeVisible();
    await submitButton.click({ delay: 200, force: true });
    await this.page.waitForTimeout(300);

    await expect(
      this.page.locator("#example-modal-sizes-title-lg")
    ).toBeVisible();
  }
}
