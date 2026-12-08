// Usage: node check.mjs <baseUrl> <outDir> <width> path...
import puppeteer from "puppeteer-core";
const [base, out, width, ...paths] = process.argv.slice(2);
const browser = await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  userDataDir: "/tmp/chr-pptr",
});
const page = await browser.newPage();
await page.setViewport({ width: +width, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
// Vercel Analytics' script only exists on Vercel (/_vercel/insights/...), so it 404s on a local server.
page.on("console", (m) => m.type() === "error" && !m.location()?.url?.includes("/_vercel/") && errors.push(m.text()));
for (const p of paths) {
  errors.length = 0;
  await page.goto(`${base}/${p === "home" ? "" : p}`, { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);
  const r = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const wide = [...document.querySelectorAll("body *")]
      .filter((el) => {
        const b = el.getBoundingClientRect();
        if (b.right <= vw + 1 || b.width === 0) return false;
        // ignore things inside a horizontal scroller
        for (let a = el.parentElement; a; a = a.parentElement) {
          const o = getComputedStyle(a).overflowX;
          if (o === "auto" || o === "scroll" || o === "hidden") return false;
        }
        return true;
      })
      .slice(0, 5)
      .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)} → ${Math.round(el.getBoundingClientRect().right)}`);
    const small = [...document.querySelectorAll("a, button, summary")]
      .filter((el) => { const b = el.getBoundingClientRect(); return b.width > 0 && b.height > 0 && b.height < 32 && getComputedStyle(el).display !== "inline"; })
      .length;
    return { scrollW: document.documentElement.scrollWidth, vw, wide, small };
  });
  const name = (p || "home").replace(/\/$/, "").replaceAll("/", "_");
  await page.screenshot({ path: `${out}/${name}.png`, fullPage: true });
  console.log(`${p || "/"}: ${r.scrollW > r.vw ? "OVERFLOW " + r.scrollW : "ok"}${r.wide.length ? " " + JSON.stringify(r.wide) : ""}${errors.length ? " ERRORS " + JSON.stringify(errors) : ""}`);
}
await browser.close();
