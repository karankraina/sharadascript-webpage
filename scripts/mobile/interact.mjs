import puppeteer from "puppeteer-core";
const [base, out] = process.argv.slice(2);
const browser = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", userDataDir: "/tmp/chr-pptr" });
const page = await browser.newPage();
await page.setViewport({ width: 320, height: 640, isMobile: true, hasTouch: true });
const errors = []; page.on("pageerror", (e) => errors.push(e.message));
const over = () => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
const clickText = (t) => page.evaluate((t) => [...document.querySelectorAll("button")].find((b) => b.textContent.trim().startsWith(t))?.click(), t);

await page.goto(`${base}/lessons/`, { waitUntil: "networkidle0" });
await page.click('button[aria-controls="mobile-nav"]');
await page.screenshot({ path: `${out}/menu.png` });
await page.evaluate(() => document.querySelector('#mobile-nav a[href="/practice/"]').click());
await page.waitForFunction(() => location.pathname === "/practice/");
const menuClosed = await page.evaluate(() => !document.querySelector("#mobile-nav"));
console.log("menu closes after navigation:", menuClosed);

await clickText("Look-alikes"); await clickText("Start");
await page.evaluate(() => document.querySelector(".grid button").click());
await page.screenshot({ path: `${out}/quiz.png`, fullPage: true });
console.log("practice overflow:", await over());

await page.goto(`${base}/lessons/u-forms/`, { waitUntil: "networkidle0" });
await clickText("Check yourself");
await page.screenshot({ path: `${out}/lessonquiz.png`, fullPage: true });
console.log("lesson quiz overflow:", await over());

await page.goto(`${base}/transliterate/`, { waitUntil: "networkidle0" });
await page.screenshot({ path: `${out}/translit320.png`, fullPage: true });
console.log("transliterate overflow:", await over());

for (const p of ["", "letters/", "letters/ka/", "syllables/", "lessons/reading/", "lessons/numerals/", "lessons/irregular-conjuncts/", "history/", "resources/"]) {
  await page.goto(`${base}/${p}`, { waitUntil: "networkidle0" });
  const o = await over();
  if (o > 0) console.log("OVERFLOW at 320:", p, o);
}
await page.goto(`${base}/lessons/reading/`, { waitUntil: "networkidle0" });
await page.screenshot({ path: `${out}/reading320.png`, fullPage: true });
console.log("errors:", errors);
await browser.close();
