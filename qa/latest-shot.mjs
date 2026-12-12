import { chromium } from "playwright";
const base = process.env.QA_BASE ?? "http://localhost:4173";
const browser = await chromium.launch();

async function context(width, height, lang = "fa", theme = "light", role) {
  const ctx = await browser.newContext({ viewport: { width, height } });
  const page = await ctx.newPage();
  await page.addInitScript(([l, t, r]) => {
    localStorage.setItem("aa-lang", l);
    localStorage.setItem("aa-theme", t);
    if (r) sessionStorage.setItem("aa-demo-session", JSON.stringify({ user: "مدیر ارشد (دمو)", role: r }));
  }, [lang, theme, role]);
  return { ctx, page };
}

{
  const { ctx, page } = await context(390, 844, "fa", "dark");
  await page.goto(`${base}/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  await page.getByLabel("Menu").click();
  await page.waitForTimeout(700);
  await page.screenshot({ path: "qa/shots/latest-mobile-menu.png" });
  await ctx.close();
}

{
  const { ctx, page } = await context(1440, 900, "fa", "light");
  await page.goto(`${base}/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(2400);
  await page.evaluate(() => window.scrollTo(0, window.innerHeight - 80));
  await page.waitForTimeout(600);
  await page.screenshot({ path: "qa/shots/latest-ribbon.png" });
  await ctx.close();
}

{
  const { ctx, page } = await context(1280, 800, "en", "light");
  await page.goto(`${base}/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(2800);
  await page.screenshot({ path: "qa/shots/latest-hero-en-1280.png" });
  await ctx.close();
}

{
  const { ctx, page } = await context(1440, 900, "fa", "dark", "super_admin");
  await page.goto(`${base}/admin/pages`, { waitUntil: "networkidle" });
  await page.waitForTimeout(900);
  await page.screenshot({ path: "qa/shots/latest-page-editor.png" });
  await ctx.close();
}

await browser.close();