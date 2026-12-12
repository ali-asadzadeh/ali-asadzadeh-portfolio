import { chromium } from "playwright";
const b = await chromium.launch();
for (const [path, theme, lang, name, vw, vh] of [
  ["/", "dark", "en", "check-en-dark", 1440, 900],
  ["/", "light", "en", "check-en-light", 1440, 900],
]) {
  const ctx = await b.newContext({ viewport: { width: vw, height: vh } });
  const p = await ctx.newPage();
  await p.addInitScript(([t, l]) => { localStorage.setItem("aa-theme", t); localStorage.setItem("aa-lang", l); }, [theme, lang]);
  await p.goto(`http://localhost:4173${path}`, { waitUntil: "networkidle" });
  await p.waitForTimeout(1600);
  await p.screenshot({ path: `qa/shots/${name}.png` });
  await ctx.close();
  console.log("ok", name);
}
await b.close();
