// Image maker check: renders every frame, downloads PNG + PDF, checks layout on a phone.
import puppeteer from "puppeteer-core";
import fs from "node:fs";
import path from "node:path";
const [base, out] = process.argv.slice(2);
const dl = path.resolve(out, "downloads");
fs.rmSync(dl, { recursive: true, force: true });
fs.mkdirSync(dl, { recursive: true });
const browser = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", userDataDir: "/tmp/chr-pptr" });
const page = await browser.newPage();
const errors = []; page.on("pageerror", (e) => errors.push(e.message));
const cdp = await page.createCDPSession();
await cdp.send("Browser.setDownloadBehavior", { behavior: "allow", downloadPath: dl });
await page.setViewport({ width: 1280, height: 900 });
await page.goto(`${base}/create/name/`, { waitUntil: "networkidle0" });
await page.evaluate(() => document.fonts.ready);
const clickText = (t) => page.evaluate((t) => [...document.querySelectorAll("button")].find((b) => b.textContent.trim().endsWith(t) || b.textContent.trim() === t)?.click(), t);
const frames = await page.$$eval("fieldset button[aria-pressed] span", (s) => s.map((e) => e.textContent));
for (const f of frames) {
  await clickText(f);
  await new Promise((r) => setTimeout(r, 150));
  const data = await page.$eval('canvas[role="img"]', (c) => c.toDataURL("image/png"));
  fs.writeFileSync(path.join(out, `frame-${f.replace(/\W+/g, "-").toLowerCase()}.png`), Buffer.from(data.split(",")[1], "base64"));
}
await clickText("Gold on black");
const waitIdle = () => page.waitForFunction(() => ![...document.querySelectorAll("button")].some((b) => b.textContent.includes("Saving")));
await clickText("Download PNG");
await waitIdle();
await clickText("Download PDF");
await waitIdle();
await new Promise((r) => setTimeout(r, 1500));
console.log("downloads:", fs.readdirSync(dl).map((f) => `${f} (${fs.statSync(path.join(dl, f)).size} bytes)`));
// Text mode, A4
await page.goto(`${base}/create/`, { waitUntil: "networkidle0" });
await page.evaluate(() => document.fonts.ready);
await page.$eval("#poster-input", (el) => {
  const set = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value").set;
  set.call(el, "yā kundendutuṣārahāradhavalā yā śubhravastrāvṛtā\nyā vīṇāvaradaṇḍamaṇḍitakarā yā śvetapadmāsanā");
  el.dispatchEvent(new Event("input", { bubbles: true }));
});
await clickText("Manuscript");
await clickText("A4 print");
await new Promise((r) => setTimeout(r, 300));
const a4 = await page.$eval('canvas[role="img"]', (c) => c.toDataURL("image/jpeg", 0.8));
fs.writeFileSync(path.join(out, "a4-verse.jpg"), Buffer.from(a4.split(",")[1], "base64"));
// Phone layout
await page.setViewport({ width: 360, height: 800, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
for (const p of ["create/", "create/name/"]) {
  await page.goto(`${base}/${p}`, { waitUntil: "networkidle0" });
  const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  await page.screenshot({ path: path.join(out, `${p.replace(/\W+/g, "_")}phone.png`), fullPage: true });
  console.log(p, "overflow at 360:", over);
}
console.log("errors:", errors);
await browser.close();
