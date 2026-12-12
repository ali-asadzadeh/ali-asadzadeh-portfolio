import { chromium } from "playwright";

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await context.newPage();
await page.addInitScript(() => {
  localStorage.setItem("aa-theme", "dark");
  localStorage.setItem("aa-lang", "fa");
});
await page.goto("http://localhost:4175/", { waitUntil: "networkidle" });
await page.waitForTimeout(700);
await page.getByLabel("Menu").click();
await page.waitForTimeout(500);
await page.screenshot({ path: "qa/dark/mobile-menu-dark.png" });
await context.close();
await browser.close();