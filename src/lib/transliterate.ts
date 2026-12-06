/**
 * Transliteration between IAST (romanised Sanskrit), Devanagari and Sharada.
 * Pure functions, no dependencies, all derived from the table in ./sharada.ts.
 */
import { BY_CP, LETTERS, NUKTA, VIRAMA, consonants, vowels } from "./sharada";

const cp = (s: string) => s.codePointAt(0)!;
const ch = (n: number) => String.fromCodePoint(n);

// ---------------------------------------------------------------- Devanagari <-> Sharada

const devaToSharada = new Map<string, string>();
const sharadaToDeva = new Map<number, string>();
for (const l of LETTERS) {
  if (!l.deva) continue;
  if (!devaToSharada.has(l.deva)) devaToSharada.set(l.deva, l.char);
  sharadaToDeva.set(l.cp, l.deva);
}
// Common Devanagari punctuation variants.
devaToSharada.set("|", ch(0x111c5));

export function devanagariToSharada(text: string): string {
  let out = "";
  for (const c of text.normalize("NFC")) out += devaToSharada.get(c) ?? c;
  return out;
}

export function sharadaToDevanagari(text: string): string {
  let out = "";
  for (const c of text) out += sharadaToDeva.get(cp(c)) ?? c;
  return out;
}

// ---------------------------------------------------------------- IAST -> Sharada

/** IAST tokens -> Sharada code points. Consonants are stored without the inherent "a". */
const IAST_CONSONANTS = new Map<string, number>(
  consonants.map((c) => [c.iast.slice(0, -1), c.cp]),
);
IAST_CONSONANTS.set("l̤", 0x111ad); // alternative spelling for retroflex la

/** IAST vowel -> [independent vowel, vowel sign (undefined for "a")]. */
const IAST_VOWELS = new Map<string, [number, number | undefined]>(
  vowels.map((v) => [v.iast, [v.cp, v.signCp]]),
);

const IAST_OTHER = new Map<string, string>([
  ["ṃ", ch(0x11181)],
  ["ṁ", ch(0x11181)],
  ["ḥ", ch(0x11182)],
  ["m̐", ch(0x11180)],
  ["'", ch(0x111c1)],
  ["’", ch(0x111c1)],
  ["||", ch(0x111c6)],
  ["|", ch(0x111c5)],
  ["।", ch(0x111c5)],
  ["॥", ch(0x111c6)],
  ...Array.from({ length: 10 }, (_, d): [string, string] => [String(d), ch(0x111d0 + d)]),
]);

/** All tokens, longest first, so "kh" wins over "k" and "ai" over "a". */
const TOKENS = [...IAST_CONSONANTS.keys(), ...IAST_VOWELS.keys(), ...IAST_OTHER.keys()].sort(
  (a, b) => b.length - a.length,
);

function matchToken(s: string, i: number): string | undefined {
  for (const t of TOKENS) if (s.startsWith(t, i)) return t;
  return undefined;
}

/**
 * Converts IAST to Sharada. Consonants followed by a vowel take its sign; a consonant followed by
 * another consonant (or the end of a word) gets a virama, which forms conjuncts.
 */
export function iastToSharada(input: string): string {
  const s = input.normalize("NFC").toLowerCase();
  let out = "";
  let i = 0;
  while (i < s.length) {
    const t = matchToken(s, i);
    if (!t) {
      out += s[i];
      i += 1;
      continue;
    }
    i += t.length;
    const consonant = IAST_CONSONANTS.get(t);
    if (consonant !== undefined) {
      out += ch(consonant);
      const next = matchToken(s, i);
      const vowel = next ? IAST_VOWELS.get(next) : undefined;
      if (vowel && next) {
        if (vowel[1] !== undefined) out += ch(vowel[1]);
        i += next.length;
      } else {
        out += ch(VIRAMA);
      }
      continue;
    }
    const vowel = IAST_VOWELS.get(t);
    if (vowel) {
      out += ch(vowel[0]);
      continue;
    }
    out += IAST_OTHER.get(t) ?? t;
  }
  return out;
}

// ---------------------------------------------------------------- Sharada -> IAST

export function sharadaToIast(text: string): string {
  const cps = [...text].map(cp);
  let out = "";
  for (let i = 0; i < cps.length; i++) {
    const c = cps[i];
    const letter = BY_CP.get(c);
    if (!letter) {
      out += ch(c);
      continue;
    }
    if (letter.group === "consonant") {
      out += letter.iast.slice(0, -1);
      let j = i + 1;
      if (cps[j] === NUKTA) j++; // nukta: no standard IAST; keep the base sound
      const next = BY_CP.get(cps[j]);
      if (cps[j] === VIRAMA) {
        i = j;
      } else if (next?.group === "vowel-sign") {
        out += next.iast;
        i = j;
      } else {
        out += "a";
        i = j - 1;
      }
      continue;
    }
    if (c === VIRAMA || c === NUKTA) continue;
    out += letter.iast;
  }
  return out;
}

// ---------------------------------------------------------------- auto-detect

export type Script = "iast" | "devanagari" | "sharada";

export function detectScript(text: string): Script {
  for (const c of text) {
    const n = cp(c);
    if (n >= 0x11180 && n <= 0x111df) return "sharada";
    if (n >= 0x0900 && n <= 0x097f) return "devanagari";
  }
  return "iast";
}

/** Converts any supported input to all three scripts. */
export function convertAll(text: string): Record<Script, string> {
  const from = detectScript(text);
  const sharada =
    from === "sharada" ? text : from === "devanagari" ? devanagariToSharada(text) : iastToSharada(text);
  return {
    sharada,
    devanagari: sharadaToDevanagari(sharada),
    iast: from === "iast" ? text : sharadaToIast(sharada),
  };
}
