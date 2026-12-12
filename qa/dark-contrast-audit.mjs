import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const pages = [
  { path: "/", name: "home-dark", lang: "fa" },
  { path: "/services", name: "services-dark", lang: "fa" },
  { path: "/trading", name: "trading-dark", lang: "en" },
  { path: "/articles", name: "articles-dark", lang: "fa" },
  { path: "/contact", name: "contact-dark", lang: "en" },
  { path: "/login", name: "login-dark", lang: "fa" },
  { path: "/account", name: "account-dark", lang: "fa", role: "customer" },
  { path: "/admin", name: "admin-dark", lang: "fa", role: "super_admin" },
  { path: "/admin/orders", name: "admin-orders-dark", lang: "en", role: "super_admin" },
];
const base = process.env.QA_BASE ?? "http://localhost:4173";

mkdirSync("qa/dark", { recursive: true });
const browser = await chromium.launch();

for (const item of pages) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.addInitScript(
    ([lang, role]) => {
      localStorage.setItem("aa-theme", "dark");
      localStorage.setItem("aa-lang", lang);
      if (role) sessionStorage.setItem("aa-demo-session", JSON.stringify({ user: role === "customer" ? "کاربر مهمان (دمو)" : "مدیر ارشد (دمو)", role }));
    },
    [item.lang, item.role],
  );
  await page.goto(`${base}${item.path}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(900);
  await page.screenshot({ path: `qa/dark/${item.name}.png` });

  const failures = await page.evaluate(() => {
    const parse = (value) => {
      const m = value.match(/rgba?\(([^)]+)\)/);
      if (!m) return [0, 0, 0, 0];
      const p = m[1].split(/[ ,/]+/).map(Number);
      return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1];
    };
    const over = (fg, bg) => {
      const a = fg[3] + bg[3] * (1 - fg[3]);
      if (!a) return [0, 0, 0, 0];
      return [
        (fg[0] * fg[3] + bg[0] * bg[3] * (1 - fg[3])) / a,
        (fg[1] * fg[3] + bg[1] * bg[3] * (1 - fg[3])) / a,
        (fg[2] * fg[3] + bg[2] * bg[3] * (1 - fg[3])) / a,
        a,
      ];
    };
    const lum = (c) => {
      const v = c.slice(0, 3).map((x) => {
        const s = x / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
    };
    const ratio = (a, b) => {
      const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
      return (l1 + 0.05) / (l2 + 0.05);
    };
    const bgFor = (el) => {
      const chain = [];
      let n = el;
      while (n) {
        chain.push(n);
        n = n.parentElement;
      }
      let bg = [7, 23, 19, 1];
      chain.reverse().forEach((node) => {
        const c = parse(getComputedStyle(node).backgroundColor);
        if (c[3]) bg = over(c, bg);
      });
      return bg;
    };

    return [...document.querySelectorAll("body *")]
      .filter((el) => {
        const r = el.getBoundingClientRect();
        const s = getComputedStyle(el);
        const directText = [...el.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim());
        return directText && r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight && s.visibility !== "hidden" && s.display !== "none";
      })
      .map((el) => {
        const s = getComputedStyle(el);
        const bg = bgFor(el);
        const fg = over(parse(s.color), bg);
        const cr = ratio(fg, bg);
        const size = parseFloat(s.fontSize);
        const bold = Number(s.fontWeight) >= 700;
        const threshold = size >= 24 || (bold && size >= 18.66) ? 3 : 4.5;
        return { text: el.textContent.trim().replace(/\s+/g, " ").slice(0, 80), ratio: +cr.toFixed(2), threshold, tag: el.tagName, className: String(el.className).slice(0, 100) };
      })
      .filter((x) => x.ratio < x.threshold && x.text.length > 0)
      .slice(0, 30);
  });

  console.log(`\n${item.name}: ${failures.length} visible contrast warning(s)`);
  failures.slice(0, 8).forEach((f) => console.log(`  ${f.ratio}: ${f.text}`));
  await context.close();
}

await browser.close();