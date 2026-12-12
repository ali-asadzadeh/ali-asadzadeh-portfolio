import { chromium } from "playwright";

const base = process.env.QA_BASE ?? "http://localhost:4173";
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
await page.addInitScript(() => {
  localStorage.setItem("aa-theme", "light");
  localStorage.setItem("aa-lang", "fa");
});

await page.goto(`${base}/`, { waitUntil: "networkidle" });
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(500);
await page.screenshot({ path: "qa/shots/access-footer.png" });
await page.getByRole("link", { name: "مشاهده پنل مدیریت" }).click();
await page.waitForTimeout(500);
await page.screenshot({ path: "qa/shots/access-admin-login.png" });
await page.getByRole("button", { name: "ورود به پیش‌نمایش پنل مدیریت" }).click();
await page.waitForURL("**/admin");
await page.waitForTimeout(700);
await page.screenshot({ path: "qa/shots/access-admin-success.png" });
console.log("admin preview flow: OK");

await context.close();
await browser.close();