import { chromium } from "playwright";

const base = process.env.QA_BASE ?? "http://localhost:4173";
const browser = await chromium.launch();

async function shot(name, path, { lang = "fa", theme = "light", width = 1440, height = 900, scroll = 0 } = {}) {
  const context = await browser.newContext({ viewport: { width, height } });
  const page = await context.newPage();
  await page.addInitScript(([t, l]) => {
    localStorage.setItem("aa-theme", t);
    localStorage.setItem("aa-lang", l);
  }, [theme, lang]);
  await page.goto(`${base}${path}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(900);
  if (scroll) {
    await page.evaluate((value) => window.scrollTo(0, value), scroll);
    await page.waitForTimeout(700);
  }
  await page.screenshot({ path: `qa/shots/${name}.png` });
  await context.close();
}

await shot("revision-home", "/");
await shot("revision-about-portrait", "/about", { scroll: 440 });
await shot("revision-article-progress", "/articles/evaluating-trading-strategies", { scroll: 1750 });
await shot("revision-footer", "/contact", { scroll: 99999 });
await shot("revision-mobile-menu", "/", { theme: "dark", width: 390, height: 844 });

await browser.close();