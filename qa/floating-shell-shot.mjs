import { chromium } from "playwright";

const browser = await chromium.launch();
const base = process.env.QA_BASE ?? "http://localhost:4173";
const frames = [
  { name: "floating-header-light", theme: "light", lang: "fa", width: 1440, height: 900, footer: false },
  { name: "floating-header-dark-en", theme: "dark", lang: "en", width: 1440, height: 900, footer: false },
  { name: "floating-header-mobile", theme: "light", lang: "fa", width: 390, height: 844, footer: false },
  { name: "floating-footer-light", theme: "light", lang: "fa", width: 1440, height: 900, footer: true },
  { name: "floating-footer-dark-en", theme: "dark", lang: "en", width: 1440, height: 900, footer: true },
  { name: "floating-footer-mobile", theme: "light", lang: "fa", width: 390, height: 844, footer: true },
];

for (const frame of frames) {
  const context = await browser.newContext({ viewport: { width: frame.width, height: frame.height } });
  const page = await context.newPage();
  await page.addInitScript(
    ([theme, lang]) => {
      localStorage.setItem("aa-theme", theme);
      localStorage.setItem("aa-lang", lang);
    },
    [frame.theme, frame.lang],
  );
  await page.goto(`${base}/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  if (frame.footer) {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(900);
  }
  await page.screenshot({ path: `qa/shots/${frame.name}.png` });
  await context.close();
  console.log("shot", frame.name);
}

await browser.close();