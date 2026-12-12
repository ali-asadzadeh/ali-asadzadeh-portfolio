// Visual QA sweep — real screenshots across pages × theme × language × viewport.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = "http://localhost:4173";
mkdirSync("qa/shots", { recursive: true });

const shots = [
  // [path, theme, lang, viewport, name, role?]
  ["/", "light", "fa", "desktop", "home-fa-light"],
  ["/", "dark", "fa", "desktop", "home-fa-dark"],
  ["/", "dark", "en", "desktop", "home-en-dark"],
  ["/", "light", "fa", "mobile", "home-fa-light-m"],
  ["/login", "light", "fa", "desktop", "login-fa-light"],
  ["/login", "dark", "en", "desktop", "login-en-dark"],
  ["/login", "light", "fa", "mobile", "login-fa-m"],
  ["/register", "dark", "fa", "desktop", "register-fa-dark"],
  ["/forgot-password", "light", "en", "desktop", "forgot-en-light"],
  ["/account", "light", "fa", "desktop", "user-overview-fa-light", "customer"],
  ["/account", "dark", "fa", "desktop", "user-overview-fa-dark", "customer"],
  ["/account/licenses", "light", "en", "desktop", "user-licenses-en-light", "customer"],
  ["/account/orders", "light", "fa", "mobile", "user-orders-fa-m", "customer"],
  ["/admin", "light", "fa", "desktop", "admin-overview-fa-light", "super_admin"],
  ["/admin", "dark", "fa", "desktop", "admin-overview-fa-dark", "super_admin"],
  ["/admin", "dark", "en", "desktop", "admin-overview-en-dark", "super_admin"],
  ["/admin/users", "light", "fa", "desktop", "admin-users-fa-light", "super_admin"],
  ["/admin/orders", "light", "fa", "desktop", "admin-orders-fa-light", "super_admin"],
  ["/admin/orders", "dark", "en", "desktop", "admin-orders-en-dark", "super_admin"],
  ["/admin/analytics", "light", "fa", "desktop", "admin-analytics-fa", "super_admin"],
  ["/admin/security", "dark", "fa", "mobile", "admin-security-fa-m", "super_admin"],
];

const browser = await chromium.launch();
for (const [path, theme, lang, vp, name, role] of shots) {
  const size = vp === "mobile" ? { width: 390, height: 844 } : { width: 1440, height: 900 };
  const ctx = await browser.newContext({ viewport: size, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.addInitScript(
    ([t, l, r]) => {
      localStorage.setItem("aa-theme", t);
      localStorage.setItem("aa-lang", l);
      if (r) sessionStorage.setItem("aa-demo-session", JSON.stringify({ user: r === "customer" ? "کاربر مهمان (دمو)" : "مدیر ارشد (دمو)", role: r }));
    },
    [theme, lang, role],
  );
  await page.goto(`${BASE}${path}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1400);
  // scroll a bit so lazy reveals trigger, then back to top for a settled frame
  await page.evaluate(async () => {
    await new Promise((r) => {
      let y = 0;
      const id = setInterval(() => {
        y += 700;
        window.scrollTo(0, y);
        if (y >= document.body.scrollHeight) {
          clearInterval(id);
          setTimeout(() => {
            window.scrollTo(0, 0);
            r(0);
          }, 250);
        }
      }, 70);
    });
  });
  await page.waitForTimeout(700);
  await page.screenshot({ path: `qa/shots/${name}.png`, fullPage: false });
  await ctx.close();
  console.log("✓", name);
}
await browser.close();
console.log("DONE");
