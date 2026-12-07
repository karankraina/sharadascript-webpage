/**
 * Renders the social preview images (public/og/*.png) and the app icons with headless Chrome,
 * which shapes Sharada correctly (next/og does not). Commit the output; the build doesn't need Chrome.
 *
 *   cd scripts/mobile && npm install        # once
 *   npx -y tsx scripts/mobile/og.ts         # from sharda-webpage/
 */
import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";
import { OG_CARDS } from "../../src/lib/og";

const root = path.resolve(import.meta.dirname, "../..");
const fontUrl = (p: string) => `data:font/ttf;base64,${fs.readFileSync(path.join(root, p)).toString("base64")}`;
const SATISAR = fontUrl("src/fonts/satisar.ttf");
const GEIST = fontUrl("node_modules/next/dist/compiled/@vercel/og/Geist-Regular.ttf");

const C = { bg: "#faf6ee", card: "#fffdf8", fg: "#2b2118", muted: "#7a6a58", border: "#e7dccb", accent: "#b4410f", soft: "#fbe7d6" };

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

const fontsCss = `
@font-face { font-family: Satisar; src: url(${SATISAR}); }
@font-face { font-family: Geist; src: url(${GEIST}); }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; font-family: Geist, sans-serif; }`;

function cardHtml(c: (typeof OG_CARDS)[number]) {
  const len = [...c.glyph].length;
  const glyphSize = len <= 2 ? 250 : len <= 4 ? 150 : len <= 6 ? 112 : 88;
  return `<!doctype html><html><head><meta charset="utf-8"><style>${fontsCss}
body { background: ${C.bg}; color: ${C.fg}; display: flex; padding: 56px; gap: 48px; align-items: stretch; }
.left { flex: 1.15; display: flex; flex-direction: column; justify-content: space-between; min-width: 0; }
.brand { display: flex; align-items: baseline; gap: 14px; font-size: 30px; font-weight: 600; }
.brand .s { font-family: Satisar; color: ${C.accent}; font-size: 44px; }
h1 { font-size: ${c.title.length > 34 ? 56 : 66}px; line-height: 1.08; letter-spacing: -1.5px; font-weight: 700; }
p { margin-top: 22px; font-size: 30px; line-height: 1.35; color: ${C.muted}; }
.url { font-size: 26px; color: ${C.accent}; }
.right { flex: 1; display: flex; align-items: center; justify-content: center; background: ${C.card};
  border: 2px solid ${C.border}; border-radius: 36px; box-shadow: 0 10px 30px rgba(43,33,24,0.08); padding: 24px; }
.glyph { font-family: Satisar; font-size: ${glyphSize}px; line-height: 1.25; color: ${C.fg}; text-align: center; }
.bar { position: absolute; left: 0; top: 0; bottom: 0; width: 14px; background: ${C.accent}; }
</style></head><body><div class="bar"></div>
<div class="left">
  <div class="brand"><span class="s">𑆯𑆳𑆫𑆢𑆳</span><span>Learn Sharada</span></div>
  <div><h1>${esc(c.title)}</h1><p>${esc(c.subtitle)}</p></div>
  <div class="url">shardascript.com</div>
</div>
<div class="right"><div class="glyph">${esc(c.glyph)}</div></div>
</body></html>`;
}

/** Square icon: 𑆯 (śa, first letter of Śāradā) in cream on the accent colour, centred on its ink. */
function iconHtml(size: number, { rounded, fill }: { rounded: boolean; fill: number }) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>${fontsCss}
body { width: ${size}px; height: ${size}px; background: transparent; }
</style></head><body><canvas id="c" width="${size}" height="${size}"></canvas><span style="font-family:Satisar;position:absolute;opacity:0">𑆯</span>
<script>
window.draw = () => {
  const s = ${size}, ctx = document.getElementById("c").getContext("2d");
  ctx.fillStyle = "${C.accent}";
  ctx.beginPath();
  ctx.roundRect(0, 0, s, s, ${rounded ? "s * 0.22" : "0"});
  ctx.fill();
  ctx.font = "100px Satisar";
  let m = ctx.measureText("𑆯");
  const k = (s * ${fill}) / Math.max(m.actualBoundingBoxLeft + m.actualBoundingBoxRight, m.actualBoundingBoxAscent + m.actualBoundingBoxDescent);
  ctx.font = (100 * k) + "px Satisar";
  m = ctx.measureText("𑆯");
  const w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight, h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
  ctx.fillStyle = "#fff6ea";
  ctx.fillText("𑆯", (s - w) / 2 + m.actualBoundingBoxLeft, (s - h) / 2 + m.actualBoundingBoxAscent);
};
</script></body></html>`;
}

/** Packs PNGs into a .ico file (PNG-compressed entries, supported by every current browser). */
function ico(pngs: { size: number; data: Buffer }[]) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  const entries: Buffer[] = [];
  let offset = 6 + 16 * pngs.length;
  for (const { size, data } of pngs) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2);
    e.writeUInt8(0, 3);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    entries.push(e);
  }
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.data)]);
}

const browser = await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  userDataDir: "/tmp/chr-og",
});
const page = await browser.newPage();

async function shot(html: string, w: number, h: number, transparent = false): Promise<Buffer> {
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: "load" });
  await page.evaluate(async () => {
    await document.fonts.load("100px Satisar", "𑆯");
    await document.fonts.ready;
    (window as unknown as { draw?: () => void }).draw?.();
  });
  return Buffer.from(await page.screenshot({ type: "png", omitBackground: transparent, clip: { x: 0, y: 0, width: w, height: h } }));
}

const ogDir = path.join(root, "public/og");
fs.mkdirSync(ogDir, { recursive: true });
for (const f of fs.readdirSync(ogDir)) if (f.endsWith(".png")) fs.rmSync(path.join(ogDir, f));
for (const c of OG_CARDS) fs.writeFileSync(path.join(ogDir, `${c.key}.png`), await shot(cardHtml(c), 1200, 630));
console.log(`og: ${OG_CARDS.length} images`);

const iconsDir = path.join(root, "public/icons");
fs.mkdirSync(iconsDir, { recursive: true });
const icon = (size: number, rounded: boolean, fill = 0.62) => shot(iconHtml(size, { rounded, fill }), size, size, rounded);
fs.writeFileSync(path.join(iconsDir, "icon-192.png"), await icon(192, true));
fs.writeFileSync(path.join(iconsDir, "icon-512.png"), await icon(512, true));
fs.writeFileSync(path.join(iconsDir, "maskable-512.png"), await icon(512, false, 0.5)); // glyph well inside the 80% safe zone
fs.writeFileSync(path.join(root, "src/app/icon.png"), await icon(512, true));
fs.writeFileSync(path.join(root, "src/app/apple-icon.png"), await icon(180, false)); // iOS rounds the corners itself
fs.writeFileSync(
  path.join(root, "src/app/favicon.ico"),
  ico([
    { size: 16, data: await icon(16, true, 0.8) },
    { size: 32, data: await icon(32, true, 0.74) },
    { size: 48, data: await icon(48, true, 0.7) },
  ]),
);
console.log("icons: favicon.ico, icon.png, apple-icon.png, public/icons/*");
await browser.close();
