/**
 * Names typed in everyday English spelling ("Karan Raina", "Priya Sharma") -> Sharada.
 *
 * English spellings of Indian names are ambiguous, so this follows the common Hindi conventions
 * (sh = ś, ee = ī, aa = ā, a final "a" is long: Raina -> रैना) and shows the Devanagari reading so the
 * user can check it. Anything typed in Devanagari, IAST or Sharada is used exactly as typed.
 */
import { VIRAMA } from "./sharada";
import { detectScript, devanagariToSharada, iastToSharada, sharadaToDevanagari } from "./transliterate";

/** Plain-ASCII spelling -> IAST tokens, longest first. */
const RULES: [string, string][] = (
  [
    // vowels
    ["aa", "ā"], ["ee", "ī"], ["ii", "ī"], ["oo", "ū"], ["uu", "ū"], ["ai", "ai"], ["ay", "ai"],
    ["au", "au"], ["ou", "au"], ["aw", "au"], ["a", "a"], ["i", "i"], ["u", "u"], ["e", "e"], ["o", "o"],
    // consonants
    ["chh", "ch"], ["ksh", "kṣ"], ["sh", "ś"], ["ch", "c"], ["kh", "kh"], ["gh", "gh"], ["jh", "jh"],
    ["th", "th"], ["dh", "dh"], ["ph", "ph"], ["bh", "bh"], ["ck", "kk"], ["gy", "jñ"],
    ["k", "k"], ["g", "g"], ["j", "j"], ["t", "t"], ["d", "d"], ["n", "n"], ["p", "p"], ["b", "b"],
    ["m", "m"], ["y", "y"], ["r", "r"], ["l", "l"], ["v", "v"], ["w", "v"], ["s", "s"], ["h", "h"],
    ["f", "ph"], ["z", "j"], ["q", "k"], ["x", "kṣ"], ["c", "k"],
  ] as [string, string][]
).sort((a, b) => b[0].length - a[0].length);

const VOWEL_TOKENS = new Set(["a", "ā", "i", "ī", "u", "ū", "e", "ai", "o", "au"]);

/** "karan raina" -> "karan rainā" */
export function englishToIast(name: string): string {
  return name
    .toLowerCase()
    .split(/(\s+)/)
    .map((word) => {
      if (/^\s*$/.test(word)) return word;
      const tokens: string[] = [];
      let i = 0;
      while (i < word.length) {
        const rule = RULES.find(([from]) => word.startsWith(from, i));
        if (rule) {
          tokens.push(rule[1]);
          i += rule[0].length;
        } else {
          tokens.push(word[i]); // punctuation, digits: keep
          i += 1;
        }
      }
      // A word-final short "a" after a consonant is long in Indian names: Raina, Sharma, Priya.
      const last = tokens.length - 1;
      // Likewise a final i or u is long: Lakshmi, Anjali, Raju.
      const LONG: Record<string, string> = { a: "ā", i: "ī", u: "ū" };
      if (tokens.length > 2 && LONG[tokens[last]] && !VOWEL_TOKENS.has(tokens[last - 1])) tokens[last] = LONG[tokens[last]];
      return tokens.join("");
    })
    .join("");
}

/**
 * Names whose usual spelling can't be worked out from English letters (retroflex ṭ, doubled
 * consonants, a dropped vowel). Mostly common Kashmiri Pandit surnames. Keys are lowercase.
 */
export const KNOWN_NAMES: Record<string, string> = {
  tickoo: "टिक्कू",
  tikoo: "टिक्कू",
  tikku: "टिक्कू",
  bhat: "भट",
  mattoo: "मट्टू",
  mattu: "मट्टू",
  pandit: "पण्डित",
  pandita: "पण्डिता",
  koul: "कौल",
  handoo: "हण्डू",
  surbhi: "सुरभि",
};

const IAST_MARKS = /[āīūṛṝḷḹṅñṭḍṇśṣṃḥ]/i;

export type NameInput = "english" | "iast" | "devanagari" | "sharada";

export function detectNameInput(text: string): NameInput {
  const script = detectScript(text);
  if (script !== "iast") return script;
  return IAST_MARKS.test(text) ? "iast" : "english";
}

/** A name in any spelling -> Sharada, plus its Devanagari reading for checking. */
export function nameToSharada(text: string): { sharada: string; deva: string; input: NameInput } {
  const input = detectNameInput(text);
  let sharada: string;
  if (input === "sharada") sharada = text;
  else if (input === "devanagari") sharada = devanagariToSharada(text);
  else {
    if (input === "iast") sharada = iastToSharada(text);
    else {
      const finalVirama = new RegExp(`${String.fromCodePoint(VIRAMA)}$`, "u");
      sharada = text
        .split(/(\s+)/)
        .map((word) => {
          if (/^\s*$/.test(word)) return word;
          const known = KNOWN_NAMES[word.toLowerCase()];
          if (known) return devanagariToSharada(known);
          // Names are written without a virama on the last letter (Karan = करन, not करन्).
          return iastToSharada(englishToIast(word)).replace(finalVirama, "");
        })
        .join("");
    }
  }
  return { sharada, deva: sharadaToDevanagari(sharada), input };
}
