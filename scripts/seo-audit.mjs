// Checks the static build (out/) for SEO basics on every page. Usage: node scripts/seo-audit.mjs
import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve("out");
const SITE = "https://shardascript.com";
const pages = [];
(function walk(dir) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) walk(p);
    else if (f.name === "index.html" && !/\/(404|_not-found)$/.test(dir)) pages.push(p); // 404s are noindex
  }
})(OUT);

const attr = (html, re) => (html.match(re) || [])[1];
const decode = (s) => s?.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const problems = [];
const titles = new Map();
const descs = new Map();
for (const file of pages) {
  const html = fs.readFileSync(file, "utf8");
  const route = "/" + path.relative(OUT, path.dirname(file)).split(path.sep).join("/") + "/";
  const r = route.replace("//", "/");
  const bad = (m) => problems.push(`${r}: ${m}`);
  const title = decode(attr(html, /<title>([^<]*)<\/title>/));
  const desc = decode(attr(html, /<meta name="description" content="([^"]*)"/));
  const canonical = attr(html, /<link rel="canonical" href="([^"]*)"/);
  const ogUrl = attr(html, /<meta property="og:url" content="([^"]*)"/);
  const ogImage = attr(html, /<meta property="og:image" content="([^"]*)"/);
  const twCard = attr(html, /<meta name="twitter:card" content="([^"]*)"/);
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (!title) bad("no <title>");
  else if (title.length > 70) bad(`title is ${title.length} chars: "${title}"`);
  if (!desc) bad("no meta description");
  else if (desc.length < 50 || desc.length > 200) bad(`description is ${desc.length} chars`);
  if (canonical !== SITE + r) bad(`canonical is ${canonical}`);
  if (ogUrl !== canonical) bad(`og:url ${ogUrl} differs from canonical`);
  if (!ogImage) bad("no og:image");
  else if (!fs.existsSync(path.join(OUT, new URL(ogImage).pathname))) bad(`og:image missing: ${ogImage}`);
  if (twCard !== "summary_large_image") bad(`twitter:card is ${twCard}`);
  if (h1s !== 1) bad(`${h1s} <h1> elements`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { bad("invalid JSON-LD"); }
  }
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt=/.test(m[0])) bad("<img> without alt");
  titles.set(title, [...(titles.get(title) || []), r]);
  descs.set(desc, [...(descs.get(desc) || []), r]);
}
for (const [t, rs] of titles) if (rs.length > 1) problems.push(`duplicate title "${t}": ${rs.join(", ")}`);
for (const [, rs] of descs) if (rs.length > 1) problems.push(`duplicate description on ${rs.join(", ")}`);

const has = (f) => fs.existsSync(path.join(OUT, f));
for (const f of ["robots.txt", "sitemap.xml", "manifest.webmanifest", "favicon.ico", "icon.png", "apple-icon.png", "404.html"]) if (!has(f)) problems.push(`missing /${f}`);
const sitemapUrls = (fs.readFileSync(path.join(OUT, "sitemap.xml"), "utf8").match(/<loc>/g) || []).length;
const home = fs.readFileSync(path.join(OUT, "index.html"), "utf8");
for (const tag of ['rel="icon"', 'rel="apple-touch-icon"', 'rel="manifest"', 'name="theme-color"']) if (!home.includes(tag)) problems.push(`home: no ${tag}`);
if (!fs.readFileSync(path.join(OUT, "404.html"), "utf8").includes('name="robots" content="noindex')) problems.push("404 is indexable");

console.log(`${pages.length} pages, ${sitemapUrls} sitemap URLs, ${problems.length} problems`);
for (const p of problems.slice(0, 60)) console.log(" - " + p);
process.exitCode = problems.length ? 1 : 0;
