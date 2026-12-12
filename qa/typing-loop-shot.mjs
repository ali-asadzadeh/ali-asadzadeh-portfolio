import { chromium } from "playwright";
const base = process.env.QA_BASE ?? "http://localhost:4173";
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
await page.addInitScript(() => { localStorage.setItem("aa-lang", "fa"); localStorage.setItem("aa-theme", "light"); });
await page.goto(`${base}/`, { waitUntil: "networkidle" });
for (const [wait, name] of [[900, "typing-early"], [4300, "typing-complete"], [2600, "typing-correction"]]) {
  await page.waitForTimeout(wait);
  await page.screenshot({ path: `qa/shots/${name}.png` });
}
console.log("typing loop states: OK");
await context.close();
await browser.close();