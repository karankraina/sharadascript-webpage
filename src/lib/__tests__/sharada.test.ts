import { describe, expect, it } from "vitest";
import { BY_SLUG, LETTERS, consonants, conjunct, display, syllable, syllableIast, vowels } from "../sharada";
import {
  convertAll,
  detectScript,
  devanagariToSharada,
  iastToSharada,
  sharadaToDevanagari,
  sharadaToIast,
} from "../transliterate";

const L = (slug: string) => BY_SLUG.get(slug)!;

describe("data table", () => {
  it("covers every code point in the Sharada block exactly once", () => {
    const cps = LETTERS.map((l) => l.cp).sort((a, b) => a - b);
    const block = Array.from({ length: 0x111df - 0x11180 + 1 }, (_, i) => 0x11180 + i);
    expect(cps).toEqual(block);
  });

  it("has unique slugs", () => {
    expect(new Set(LETTERS.map((l) => l.slug)).size).toBe(LETTERS.length);
  });

  it("has 34 consonants and 14 vowels", () => {
    expect(consonants).toHaveLength(34);
    expect(vowels).toHaveLength(14);
  });

  it("builds syllables and conjuncts", () => {
    expect(syllable(L("ka"), L("ii"))).toBe("𑆑𑆵");
    expect(syllable(L("ka"), L("a"))).toBe("𑆑");
    expect(syllableIast(L("kha"), L("au"))).toBe("khau");
    expect(conjunct(L("ka"), L("ssa"))).toBe("𑆑𑇀𑆰");
    expect(display(L("sign-aa"))).toBe("◌𑆳");
  });
});

describe("IAST → Sharada", () => {
  it("writes the script's own name", () => {
    expect(iastToSharada("śāradā")).toBe("𑆯𑆳𑆫𑆢𑆳");
  });

  it("forms conjuncts with virama", () => {
    expect(iastToSharada("kṣa")).toBe("𑆑𑇀𑆰");
    expect(iastToSharada("candra")).toBe("𑆖𑆤𑇀𑆢𑇀𑆫");
  });

  it("adds a final virama to a word-final consonant", () => {
    expect(iastToSharada("ṣaṭ")).toBe("𑆰𑆛𑇀");
  });

  it("handles aspirates, diphthongs, vocalic r and marks", () => {
    expect(iastToSharada("bhai")).toBe("𑆨𑆽");
    expect(iastToSharada("ṛṣi")).toBe("𑆉𑆰𑆴");
    expect(iastToSharada("kṛ")).toBe("𑆑𑆸");
    expect(iastToSharada("aṃ aḥ")).toBe("𑆃𑆁 𑆃𑆂");
  });

  it("keeps spaces, digits and dandas", () => {
    expect(iastToSharada("eka 12 |")).toBe("𑆍𑆑 𑇑𑇒 𑇅");
  });

  it("is case-insensitive", () => {
    expect(iastToSharada("Śāradā")).toBe("𑆯𑆳𑆫𑆢𑆳");
  });
});

describe("Sharada → IAST", () => {
  it("round-trips Sanskrit words", () => {
    for (const w of ["śāradā", "kṣetra", "candra", "ṛṣi", "auṣadha", "ṣaṭ", "saṃskṛta"]) {
      expect(sharadaToIast(iastToSharada(w))).toBe(w);
    }
  });
});

describe("Devanagari ↔ Sharada", () => {
  it("maps one to one", () => {
    expect(devanagariToSharada("शारदा")).toBe("𑆯𑆳𑆫𑆢𑆳");
    expect(devanagariToSharada("क्षेत्र")).toBe(iastToSharada("kṣetra"));
    expect(sharadaToDevanagari("𑆯𑆳𑆫𑆢𑆳")).toBe("शारदा");
    expect(devanagariToSharada("ॐ नमः")).toBe("𑇄 𑆤𑆩𑆂");
  });
});

describe("auto-detection", () => {
  it("detects scripts and converts to all three", () => {
    expect(detectScript("kamala")).toBe("iast");
    expect(detectScript("कमल")).toBe("devanagari");
    expect(detectScript("𑆑𑆩𑆬")).toBe("sharada");
    expect(convertAll("कमल")).toEqual({ sharada: "𑆑𑆩𑆬", devanagari: "कमल", iast: "kamala" });
  });
});
