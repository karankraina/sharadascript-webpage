import { describe, expect, it } from "vitest";
import { LESSONS, type Block } from "../lessons";
import { BY_CP } from "../sharada";
import { TIPS } from "../traditions";
import { sharadaToIast } from "../transliterate";

const SHARADA = /[\u{11180}-\u{111DF}]/u;
const LATIN_OR_DEVA = /[A-Za-zऀ-ॿ]/;

function texts(b: Block): string[] {
  return b.type === "p" || b.type === "tip" || b.type === "h" ? [b.text] : [];
}
function items(b: Block) {
  switch (b.type) {
    case "forms":
    case "compare":
    case "words":
    case "numbers":
      return b.items;
    case "reading":
      return b.lines;
    default:
      return [];
  }
}

describe("lessons", () => {
  it("have unique slugs", () => {
    expect(new Set(LESSONS.map((l) => l.slug)).size).toBe(LESSONS.length);
  });

  for (const lesson of LESSONS) {
    it(`${lesson.slug}: every example is real Sharada`, () => {
      const all = [...lesson.blocks.flatMap(items), ...lesson.quiz.items];
      for (const it of all) {
        expect(it.sharada, it.iast).toMatch(SHARADA);
        expect(it.sharada, it.iast).not.toMatch(LATIN_OR_DEVA);
        for (const ch of it.sharada) if (SHARADA.test(ch)) expect(BY_CP.has(ch.codePointAt(0)!), it.iast).toBe(true);
      }
    });

    it(`${lesson.slug}: quiz has enough distinct answers`, () => {
      expect(new Set(lesson.quiz.items.map((i) => i.sharada)).size).toBeGreaterThanOrEqual(4);
    });
  }

  it("reading lines round-trip to their IAST", () => {
    const reading = LESSONS.flatMap((l) => l.blocks).filter((b) => b.type === "reading");
    for (const b of reading) for (const line of b.lines) expect(sharadaToIast(line.sharada).replace(/ṃ$/, "m")).toBe(line.iast.replace(/ṃ$/, "m").replace("ekaṃ", sharadaToIast("𑇚")));
  });
});

// Hand-typed Sharada inside prose must spell what the prose says.
it("hand-typed Sharada in lesson prose and tips", () => {
  const expected: Record<string, string> = {
    "𑆃𑆁𑆓𑆷𑆫": "aṃgūra",
    "𑆣𑆫𑇀𑆩": "dharma",
    "𑆑𑆳": "kā",
    "𑆩𑆳": "mā",
    "𑆥𑆶": "pu",
    "𑆩𑆶": "mu",
    "𑆤𑆶": "nu",
    "𑆥𑆷": "pū",
    "𑆑𑆼": "ke",
    "𑆑𑆾": "ko",
    "𑆑𑇀𑆤": "kna",
    "𑆥𑇀𑆠": "pta",
    "𑆮𑇀𑆪": "vya",
    "𑆯𑇀𑆪": "śya",
    "𑆑𑆶": "ku", "𑆑𑆷": "kū", "𑆓𑆶": "gu", "𑆓𑆷": "gū", "𑆠𑆶": "tu", "𑆠𑆷": "tū",
    "𑆨𑆶": "bhu", "𑆨𑆷": "bhū", "𑆯𑆶": "śu", "𑆯𑆷": "śū", "𑆫𑆶": "ru", "𑆫𑆷": "rū",
    "𑆕𑆳": "ṅā",
    "𑆘𑆳": "jā",
    "𑆛𑆳": "ṭā",
    "𑆟𑆳": "ṇā",
  };
  const prose = [...LESSONS.flatMap((l) => l.blocks.flatMap(texts)), ...Object.values(TIPS).flat()].join(" ");
  const runs = prose.match(/[\u{11180}-\u{111DF}]{2,}/gu) ?? [];
  for (const run of runs) {
    if (/^[\u{111D0}-\u{111D9}]+$/u.test(run)) continue; // numbers
    expect(expected, `unchecked Sharada "${run}" (${sharadaToIast(run)})`).toHaveProperty([run]);
    expect(sharadaToIast(run)).toBe(expected[run]);
  }
});

import { WRITE_ITEMS } from "../writing";
it("writing items have unique slugs and real Sharada", () => {
  expect(new Set(WRITE_ITEMS.map((i) => i.slug)).size).toBe(WRITE_ITEMS.length);
  for (const i of WRITE_ITEMS) {
    expect(i.sharada, i.slug).toMatch(/^[\u{11180}-\u{111DF}]+$/u);
    expect(i.slug).toMatch(/^[a-z0-9-]+$/);
  }
});
