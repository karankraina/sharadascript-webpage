// Drives the tracing pad with touch input: a scribble should score low, a trace along the glyph high.
import puppeteer from "puppeteer-core";
const [base, out, slug = "ka"] = process.argv.slice(2);
const browser = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", userDataDir: "/tmp/chr-pptr" });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const errors = []; page.on("pageerror", (e) => errors.push(e.message));
await page.goto(`${base}/write/${slug}/`, { waitUntil: "networkidle0" });
await page.waitForFunction(() => !document.body.innerText.includes("Loading…"));
const box = await page.$eval('canvas[role="img"]', (c) => { const r = c.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width }; });
const clickText = (t) => page.evaluate((t) => [...document.querySelectorAll("button")].find((b) => b.textContent.includes(t)).click(), t);
const verdict = () => page.$eval('[aria-live="polite"]', (e) => e.textContent.trim());
async function stroke(points) {
  await page.touchscreen.touchStart(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) await page.touchscreen.touchMove(x, y);
  await page.touchscreen.touchEnd();
}
const scrollBefore = await page.evaluate(() => scrollY);
// 1. scribble in a corner
await stroke([[box.x + 20, box.y + 20], [box.x + 80, box.y + 40], [box.x + 30, box.y + 90], [box.x + 90, box.y + 100]]);
const scrolled = (await page.evaluate(() => scrollY)) !== scrollBefore;
await clickText("Check");
console.log("scribble:", await verdict());
await clickText("Clear");
// 2. trace: horizontal runs over the guide's glyph pixels (read from the guide canvas)
const runs = await page.$eval('canvas[aria-hidden]', (c) => {
  const ctx = c.getContext("2d"); const { width: W } = c; const d = ctx.getImageData(0, 0, W, W).data;
  const scale = c.getBoundingClientRect().width / W; const res = [];
  for (let y = 0; y < W; y += Math.round(W / 45)) {
    let start = -1;
    for (let x = 0; x <= W; x++) {
      const i = (y * W + x) * 4; const r = d[i], g = d[i + 1], a = d[i + 3];
      const on = x < W && a > 20 && r > g + 15; // accent-coloured glyph, not the grey guide lines
      if (on && start < 0) start = x;
      if (!on && start >= 0) { res.push([start * scale, x * scale, y * scale]); start = -1; }
    }
  }
  return res;
});
for (const [x0, x1, y] of runs) await stroke([[box.x + x0, box.y + y], [box.x + (x0 + x1) / 2, box.y + y], [box.x + x1, box.y + y]]);
await clickText("Check");
console.log(`trace (${runs.length} strokes):`, await verdict());
console.log("page scrolled while drawing:", scrolled, "| errors:", errors);
await page.screenshot({ path: `${out}/write-${slug}.png` });
await browser.close();
