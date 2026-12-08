# Learn Sharada (website)

A free, anonymous, stateless website for learning the **Sharada (𑆯𑆳𑆫𑆢𑆳) script**:
letters, syllables and conjuncts, quizzes, a transliterator, and the script's history.

- **Next.js 16.5** (App Router, TypeScript, Tailwind CSS 4), exported as a **fully static site**
- **No server, accounts, cookies, ads or localStorage.** Quiz scores live only in page memory. The only script beyond the site's own is Vercel Web Analytics (cookieless, anonymous page-view counts; enable it under the project's Analytics tab in Vercel). It reports page URLs only, so never put user input in a URL.
- All Sharada text uses the bundled **Satisar Sharada** font (SIL OFL 1.1), so it renders correctly regardless of the visitor's system font.

## Pages

| Route | What it is |
|---|---|
| `/` | Introduction, section cards, Devanagari comparison |
| `/lessons/` | Nine beginner lessons in the order of the hand-made guide: vowels, consonants, vowel signs, curled ā, special u/ū, conjuncts, irregular conjuncts, numerals, reading practice |
| `/lessons/[slug]/` | One lesson: explanations, picture words, examples, and a self-check quiz at the end |
| `/create/` | Image maker: any text (IAST, Devanagari or Sharada) on a frame (birch bark, gold on black, manuscript, saffron, indigo & gold, slate & chalk, plain paper), in square, portrait, story, wide or A4 sizes; download PNG or PDF, or share on phones |
| `/create/name/` | The same for names: type a name in everyday English spelling (or Devanagari for an exact spelling), with a Devanagari check of how it was read |
| `/write/` | Tracing practice: pick a letter, vowel form, conjunct or numeral |
| `/write/[slug]/` | Drawing pad with the letter as a faint guide; trace with finger, stylus (pressure-sensitive) or mouse, using a broad reed nib held at 135° like a traditional qalam; hide the guide to write from memory; Check compares your ink with the letter's shape (nothing leaves the device) |
| `/letters/` | Every character in the Unicode block, grouped (vowels, consonants by varga, matras, signs, numerals, punctuation) |
| `/letters/[slug]/` | One static page per character (96 total): sound, Devanagari, Unicode, all vowel forms, example word |
| `/syllables/` | Interactive consonant + vowel builder, conjunct builder, full syllable chart |
| `/practice/` | Quiz: read Sharada / find the letter / from Devanagari; vowels, consonants, syllables, numerals, look-alikes |
| `/transliterate/` | IAST, Devanagari or Sharada input → all three; copy, or save as PNG (drawn with Satisar) |
| `/history/` | Timeline, Bakhshali manuscript, Sharada Peeth, further reading |
| `/resources/` | Keyboard app, font download, privacy, other tools |

## Code layout

```
src/
  lib/sharada.ts          the script data: every code point with IAST, Devanagari, Unicode name, group, examples
  lib/transliterate.ts    IAST ↔ Sharada ↔ Devanagari (pure functions)
  lib/lessons.ts          lesson content (words stored as IAST/Devanagari, converted to Sharada at build)
  lib/traditions.ts       picture words, traditional Kashmiri letter names, tips (sources noted in the file)
  lib/poster.ts           frames (drawn in code, seeded, no image files), text fitting, PNG/PDF export
  lib/pdf.ts              tiny PDF writer: one page, one JPEG (no library)
  lib/names.ts            English-spelled names -> Sharada (Hindi conventions: sh, ee, aa, long final a/i/u)
  lib/writing.ts          what can be traced on /write/, grouped like the lessons
  lib/seo.ts              pageMeta() for every page; JSON-LD helpers
  lib/og.ts               link-preview card titles and glyphs (rendered by scripts/mobile/og.ts)
  lib/site.ts             site name, nav, keyboard Play Store URL
  lib/__tests__/          Vitest unit tests (data completeness, transliteration, heading spellings)
  fonts/                  Satisar (next/font/local) + Geist UI font (self-hosted at build)
  components/             SyllableBuilder, Quiz, Transliterator (client); header/footer/tiles (server)
  app/                    one folder per route
public/downloads/         font + licence offered for download
```

**To add or correct content:**
- Letter data and example words: `src/lib/sharada.ts`
- Lessons: `src/lib/lessons.ts`. Any Sharada typed by hand in lesson prose or tips must be added to the check list in `src/lib/__tests__/lessons.test.ts`; the test fails otherwise.
- Picture words, Kashmiri names, tips: `src/lib/traditions.ts`
- History text: `src/app/history/page.tsx`
- The site address (`SITE.url`, used for canonical links, `sitemap.xml` and `robots.txt`) is `https://shardascript.com`. Change it there if the domain changes.
- Downloads in `public/downloads/`: the beginner's guide PDF and the font. The keyboard is offered only through Google Play (`SITE.keyboardUrl`). The Grierson article is linked on JSTOR, not hosted: the scan carries JSTOR's terms of use.
- Once the keyboard is on Play, set the store link in `SITE.keyboardUrl` (`src/lib/site.ts`).

## Development

Requires Node.js 20.9+ (this machine uses Node 24 via nvm).

```bash
cd sharda-webpage
npm install
export NEXT_TELEMETRY_DISABLED=1   # optional: turn off Next.js usage telemetry
npm run dev                        # http://localhost:3000
```

| Task | Command |
|---|---|
| Unit tests | `npm test` |
| Lint | `npm run lint` |
| Production build | `npm run build` → static site in `out/` |
| Mobile check (optional) | see below |
| Preview the build | `npx serve out` (or `cd out && python3 -m http.server 4321`) |

### Checking phones and tablets

The site is designed mobile-first: full nav from 1024px up, a menu button below that, and 44px touch targets. To check every page for sideways overflow and JavaScript errors with real phone emulation in your installed Chrome:

```bash
(cd scripts/mobile && npm install)   # once; drives your installed Google Chrome, downloads no browser
npm run build && (cd out && python3 -m http.server 4173 &)
mkdir -p .screenshots/m
node scripts/mobile/check.mjs http://localhost:4173 .screenshots/m 360 $(cat scripts/mobile/pages.txt)
node scripts/mobile/interact.mjs http://localhost:4173 .screenshots/m   # menu, quizzes, transliterator at 320px
node scripts/mobile/create.mjs http://localhost:4173 .screenshots/create   # every frame, PNG + PDF downloads, phone layout
node scripts/mobile/trace.mjs http://localhost:4173 .screenshots/m ka   # tracing pad with touch input: scribble scores low, trace scores high
```

Run it at 320, 360, 768 and 1024. Screenshots land in `.screenshots/m/` (also git-ignored).

### Search engines and link previews

- Every page gets its title, description, canonical URL, Open Graph and Twitter tags from `pageMeta()` in `src/lib/seo.ts`. Use it on any new page.
- **Link-preview images** (`public/og/*.png`, 1200×630, one per page) and the **icons** (`src/app/favicon.ico`, `icon.png`, `apple-icon.png`, `public/icons/*`) are rendered with Chrome, because `next/og` can't shape Sharada. They are committed, so building doesn't need Chrome. After changing a page title, a lesson or a letter, regenerate them:
  ```bash
  (cd scripts/mobile && npm install)   # once
  npx -y tsx scripts/mobile/og.ts      # titles and glyphs come from src/lib/og.ts
  ```
- Structured data (JSON-LD): WebSite and EducationalOrganization on the home page, Course on `/lessons/`, LearningResource on each lesson, BreadcrumbList on lesson, letter and tracing pages.
- `sitemap.xml`, `robots.txt` and `manifest.webmanifest` are generated at build time from `src/app/sitemap.ts`, `robots.ts` and `manifest.ts`.
- **Audit** the build: `npm run build && node scripts/seo-audit.mjs`. It checks every page for one `<h1>`, unique titles and descriptions, a canonical URL matching `og:url`, an existing preview image, valid JSON-LD, image `alt` text, and the icon, manifest and robots files.
- **After going live:** verify the domain in [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters) (a DNS TXT record works and needs no code), then submit `https://shardascript.com/sitemap.xml`.

## Deploying

`npm run build` writes plain HTML/CSS/JS to `out/`. Upload that folder to any static host:

- **Cloudflare Pages / Netlify:** build command `npm run build`, output directory `out`, root directory `sharda-webpage`.
- **GitHub Pages:** at a custom domain it works as-is. At `username.github.io/<repo>/`, set `basePath: "/<repo>"` in `next.config.ts`.

Static export can't use `cacheComponents`, `partialPrefetching`, Server Actions, rewrites/redirects/headers, or the default image optimizer. `next.config.ts` is set up accordingly.

## Notes

- This Next.js version differs from older ones. `AGENTS.md` points to the bundled docs in `node_modules/next/dist/docs/`, which are the reference for any API questions.
- **Content needs expert review** (history wording, example words, notes on rare signs) by someone who reads Sharada.
