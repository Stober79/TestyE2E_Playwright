import { chromium } from '@playwright/test';

async function globalSetup() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://practicetestautomation.com/practice-test-login/');
  console.log('Global setup executed – browser ready');
  await browser.close();
}

export default globalSetup;
