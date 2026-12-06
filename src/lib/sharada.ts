/**
 * Sharada script data (Unicode block U+11180–U+111DF).
 *
 * Single source of truth for the site: letter pages, syllable builder, quiz and transliterator all
 * derive from this table. Romanisation is IAST; Devanagari equivalents follow the standard
 * one-to-one correspondence used by Unicode and Aksharamukha.
 */

import { KASHMIRI_NAMES, KASHMIRI_NUMBERS, PICTURE_WORDS, TIPS, type PictureWord } from "./traditions";

export type Group =
  | "vowel"
  | "consonant"
  | "vowel-sign"
  | "mark"
  | "digit"
  | "punctuation";

export type Varga =
  | "velar"
  | "palatal"
  | "retroflex"
  | "dental"
  | "labial"
  | "semivowel"
  | "sibilant";

export interface Letter {
  /** Unicode code point. */
  cp: number;
  /** The character itself. */
  char: string;
  /** URL slug, e.g. "kha". */
  slug: string;
  /** IAST romanisation (for consonants, with the inherent "a"). */
  iast: string;
  /** Devanagari equivalent. */
  deva: string;
  /** Official Unicode character name. */
  name: string;
  group: Group;
  varga?: Varga;
  /** For vowels: the matching vowel sign (matra) code point, if any. */
  signCp?: number;
  /** For vowel signs: the matching independent vowel code point. */
  vowelCp?: number;
  /** Short explanation shown on the letter page. */
  note?: string;
  /** Example words in IAST with meaning (rendered in Sharada by the transliterator). */
  examples?: { iast: string; meaning: string }[];
  /** Picture word from the beginner's guide (familiar Hindi word). */
  picture?: PictureWord;
  /** Traditional Kashmiri school name (Grierson 1916). */
  kashmiriName?: string;
  /** Learner tips; may contain Sharada characters. */
  tips?: string[];
}

const ch = (cp: number) => String.fromCodePoint(cp);

type Row = Omit<Letter, "char">;

const rows: Row[] = [
  // ---------------------------------------------------------------- independent vowels
  { cp: 0x11183, slug: "a", iast: "a", deva: "अ", name: "SHARADA LETTER A", group: "vowel", examples: [{ iast: "agni", meaning: "fire" }] },
  { cp: 0x11184, slug: "aa", iast: "ā", deva: "आ", name: "SHARADA LETTER AA", group: "vowel", signCp: 0x111b3, examples: [{ iast: "ākāśa", meaning: "sky" }] },
  { cp: 0x11185, slug: "i", iast: "i", deva: "इ", name: "SHARADA LETTER I", group: "vowel", signCp: 0x111b4, examples: [{ iast: "indu", meaning: "moon" }] },
  { cp: 0x11186, slug: "ii", iast: "ī", deva: "ई", name: "SHARADA LETTER II", group: "vowel", signCp: 0x111b5, examples: [{ iast: "īśa", meaning: "lord" }] },
  { cp: 0x11187, slug: "u", iast: "u", deva: "उ", name: "SHARADA LETTER U", group: "vowel", signCp: 0x111b6, examples: [{ iast: "uṣas", meaning: "dawn" }] },
  { cp: 0x11188, slug: "uu", iast: "ū", deva: "ऊ", name: "SHARADA LETTER UU", group: "vowel", signCp: 0x111b7, examples: [{ iast: "ūrmi", meaning: "wave" }] },
  { cp: 0x11189, slug: "vocalic-r", iast: "ṛ", deva: "ऋ", name: "SHARADA LETTER VOCALIC R", group: "vowel", signCp: 0x111b8, examples: [{ iast: "ṛṣi", meaning: "sage" }] },
  { cp: 0x1118a, slug: "vocalic-rr", iast: "ṝ", deva: "ॠ", name: "SHARADA LETTER VOCALIC RR", group: "vowel", signCp: 0x111b9, note: "Long vocalic r. Rare; found mainly in grammatical texts." },
  { cp: 0x1118b, slug: "vocalic-l", iast: "ḷ", deva: "ऌ", name: "SHARADA LETTER VOCALIC L", group: "vowel", signCp: 0x111ba, note: "Vocalic l. Rare in ordinary words." },
  { cp: 0x1118c, slug: "vocalic-ll", iast: "ḹ", deva: "ॡ", name: "SHARADA LETTER VOCALIC LL", group: "vowel", signCp: 0x111bb, note: "Long vocalic l. Very rare." },
  { cp: 0x1118d, slug: "e", iast: "e", deva: "ए", name: "SHARADA LETTER E", group: "vowel", signCp: 0x111bc, examples: [{ iast: "eka", meaning: "one" }] },
  { cp: 0x1118e, slug: "ai", iast: "ai", deva: "ऐ", name: "SHARADA LETTER AI", group: "vowel", signCp: 0x111bd, examples: [{ iast: "airāvata", meaning: "Indra's elephant" }] },
  { cp: 0x1118f, slug: "o", iast: "o", deva: "ओ", name: "SHARADA LETTER O", group: "vowel", signCp: 0x111be, examples: [{ iast: "oṣadhi", meaning: "herb" }] },
  { cp: 0x11190, slug: "au", iast: "au", deva: "औ", name: "SHARADA LETTER AU", group: "vowel", signCp: 0x111bf, examples: [{ iast: "auṣadha", meaning: "medicine" }] },

  // ---------------------------------------------------------------- consonants
  { cp: 0x11191, slug: "ka", iast: "ka", deva: "क", name: "SHARADA LETTER KA", group: "consonant", varga: "velar", examples: [{ iast: "kamala", meaning: "lotus" }] },
  { cp: 0x11192, slug: "kha", iast: "kha", deva: "ख", name: "SHARADA LETTER KHA", group: "consonant", varga: "velar", examples: [{ iast: "khaga", meaning: "bird" }] },
  { cp: 0x11193, slug: "ga", iast: "ga", deva: "ग", name: "SHARADA LETTER GA", group: "consonant", varga: "velar", examples: [{ iast: "gaja", meaning: "elephant" }] },
  { cp: 0x11194, slug: "gha", iast: "gha", deva: "घ", name: "SHARADA LETTER GHA", group: "consonant", varga: "velar", examples: [{ iast: "ghaṭa", meaning: "pot" }] },
  { cp: 0x11195, slug: "nga", iast: "ṅa", deva: "ङ", name: "SHARADA LETTER NGA", group: "consonant", varga: "velar", examples: [{ iast: "aṅga", meaning: "limb" }] },
  { cp: 0x11196, slug: "ca", iast: "ca", deva: "च", name: "SHARADA LETTER CA", group: "consonant", varga: "palatal", examples: [{ iast: "candra", meaning: "moon" }] },
  { cp: 0x11197, slug: "cha", iast: "cha", deva: "छ", name: "SHARADA LETTER CHA", group: "consonant", varga: "palatal", examples: [{ iast: "chāyā", meaning: "shadow" }] },
  { cp: 0x11198, slug: "ja", iast: "ja", deva: "ज", name: "SHARADA LETTER JA", group: "consonant", varga: "palatal", examples: [{ iast: "jala", meaning: "water" }] },
  { cp: 0x11199, slug: "jha", iast: "jha", deva: "झ", name: "SHARADA LETTER JHA", group: "consonant", varga: "palatal", examples: [{ iast: "jhaṣa", meaning: "fish" }] },
  { cp: 0x1119a, slug: "nya", iast: "ña", deva: "ञ", name: "SHARADA LETTER NYA", group: "consonant", varga: "palatal", examples: [{ iast: "pañca", meaning: "five" }] },
  { cp: 0x1119b, slug: "tta", iast: "ṭa", deva: "ट", name: "SHARADA LETTER TTA", group: "consonant", varga: "retroflex", examples: [{ iast: "ṭīkā", meaning: "commentary" }] },
  { cp: 0x1119c, slug: "ttha", iast: "ṭha", deva: "ठ", name: "SHARADA LETTER TTHA", group: "consonant", varga: "retroflex", examples: [{ iast: "kaṇṭha", meaning: "throat" }] },
  { cp: 0x1119d, slug: "dda", iast: "ḍa", deva: "ड", name: "SHARADA LETTER DDA", group: "consonant", varga: "retroflex", examples: [{ iast: "ḍamaru", meaning: "hand drum" }] },
  { cp: 0x1119e, slug: "ddha", iast: "ḍha", deva: "ढ", name: "SHARADA LETTER DDHA", group: "consonant", varga: "retroflex", examples: [{ iast: "dṛḍha", meaning: "firm" }] },
  { cp: 0x1119f, slug: "nna", iast: "ṇa", deva: "ण", name: "SHARADA LETTER NNA", group: "consonant", varga: "retroflex", examples: [{ iast: "guṇa", meaning: "quality" }] },
  { cp: 0x111a0, slug: "ta", iast: "ta", deva: "त", name: "SHARADA LETTER TA", group: "consonant", varga: "dental", examples: [{ iast: "taru", meaning: "tree" }] },
  { cp: 0x111a1, slug: "tha", iast: "tha", deva: "थ", name: "SHARADA LETTER THA", group: "consonant", varga: "dental", examples: [{ iast: "ratha", meaning: "chariot" }] },
  { cp: 0x111a2, slug: "da", iast: "da", deva: "द", name: "SHARADA LETTER DA", group: "consonant", varga: "dental", examples: [{ iast: "dīpa", meaning: "lamp" }] },
  { cp: 0x111a3, slug: "dha", iast: "dha", deva: "ध", name: "SHARADA LETTER DHA", group: "consonant", varga: "dental", examples: [{ iast: "dhana", meaning: "wealth" }] },
  { cp: 0x111a4, slug: "na", iast: "na", deva: "न", name: "SHARADA LETTER NA", group: "consonant", varga: "dental", examples: [{ iast: "nadī", meaning: "river" }] },
  { cp: 0x111a5, slug: "pa", iast: "pa", deva: "प", name: "SHARADA LETTER PA", group: "consonant", varga: "labial", examples: [{ iast: "padma", meaning: "lotus" }] },
  { cp: 0x111a6, slug: "pha", iast: "pha", deva: "फ", name: "SHARADA LETTER PHA", group: "consonant", varga: "labial", examples: [{ iast: "phala", meaning: "fruit" }] },
  { cp: 0x111a7, slug: "ba", iast: "ba", deva: "ब", name: "SHARADA LETTER BA", group: "consonant", varga: "labial", examples: [{ iast: "bala", meaning: "strength" }] },
  { cp: 0x111a8, slug: "bha", iast: "bha", deva: "भ", name: "SHARADA LETTER BHA", group: "consonant", varga: "labial", examples: [{ iast: "bhūmi", meaning: "earth" }] },
  { cp: 0x111a9, slug: "ma", iast: "ma", deva: "म", name: "SHARADA LETTER MA", group: "consonant", varga: "labial", examples: [{ iast: "madhu", meaning: "honey" }] },
  { cp: 0x111aa, slug: "ya", iast: "ya", deva: "य", name: "SHARADA LETTER YA", group: "consonant", varga: "semivowel", examples: [{ iast: "yoga", meaning: "union" }] },
  { cp: 0x111ab, slug: "ra", iast: "ra", deva: "र", name: "SHARADA LETTER RA", group: "consonant", varga: "semivowel", examples: [{ iast: "rāja", meaning: "king" }] },
  { cp: 0x111ac, slug: "la", iast: "la", deva: "ल", name: "SHARADA LETTER LA", group: "consonant", varga: "semivowel", examples: [{ iast: "latā", meaning: "creeper" }] },
  { cp: 0x111ad, slug: "lla", iast: "ḻa", deva: "ळ", name: "SHARADA LETTER LLA", group: "consonant", varga: "semivowel", note: "Retroflex la. Rare; mostly in Vedic texts. Written ḻ (or ḷ) in romanisation." },
  { cp: 0x111ae, slug: "va", iast: "va", deva: "व", name: "SHARADA LETTER VA", group: "consonant", varga: "semivowel", examples: [{ iast: "vana", meaning: "forest" }] },
  { cp: 0x111af, slug: "sha", iast: "śa", deva: "श", name: "SHARADA LETTER SHA", group: "consonant", varga: "sibilant", examples: [{ iast: "śānti", meaning: "peace" }] },
  { cp: 0x111b0, slug: "ssa", iast: "ṣa", deva: "ष", name: "SHARADA LETTER SSA", group: "consonant", varga: "sibilant", examples: [{ iast: "ṣaṭ", meaning: "six" }] },
  { cp: 0x111b1, slug: "sa", iast: "sa", deva: "स", name: "SHARADA LETTER SA", group: "consonant", varga: "sibilant", examples: [{ iast: "sūrya", meaning: "sun" }] },
  { cp: 0x111b2, slug: "ha", iast: "ha", deva: "ह", name: "SHARADA LETTER HA", group: "consonant", varga: "sibilant", examples: [{ iast: "hasta", meaning: "hand" }] },

  // ---------------------------------------------------------------- vowel signs (matras)
  { cp: 0x111b3, slug: "sign-aa", iast: "ā", deva: "ा", name: "SHARADA VOWEL SIGN AA", group: "vowel-sign", vowelCp: 0x11184 },
  { cp: 0x111b4, slug: "sign-i", iast: "i", deva: "ि", name: "SHARADA VOWEL SIGN I", group: "vowel-sign", vowelCp: 0x11185 },
  { cp: 0x111b5, slug: "sign-ii", iast: "ī", deva: "ी", name: "SHARADA VOWEL SIGN II", group: "vowel-sign", vowelCp: 0x11186 },
  { cp: 0x111b6, slug: "sign-u", iast: "u", deva: "ु", name: "SHARADA VOWEL SIGN U", group: "vowel-sign", vowelCp: 0x11187 },
  { cp: 0x111b7, slug: "sign-uu", iast: "ū", deva: "ू", name: "SHARADA VOWEL SIGN UU", group: "vowel-sign", vowelCp: 0x11188 },
  { cp: 0x111b8, slug: "sign-vocalic-r", iast: "ṛ", deva: "ृ", name: "SHARADA VOWEL SIGN VOCALIC R", group: "vowel-sign", vowelCp: 0x11189 },
  { cp: 0x111b9, slug: "sign-vocalic-rr", iast: "ṝ", deva: "ॄ", name: "SHARADA VOWEL SIGN VOCALIC RR", group: "vowel-sign", vowelCp: 0x1118a },
  { cp: 0x111ba, slug: "sign-vocalic-l", iast: "ḷ", deva: "ॢ", name: "SHARADA VOWEL SIGN VOCALIC L", group: "vowel-sign", vowelCp: 0x1118b },
  { cp: 0x111bb, slug: "sign-vocalic-ll", iast: "ḹ", deva: "ॣ", name: "SHARADA VOWEL SIGN VOCALIC LL", group: "vowel-sign", vowelCp: 0x1118c },
  { cp: 0x111bc, slug: "sign-e", iast: "e", deva: "े", name: "SHARADA VOWEL SIGN E", group: "vowel-sign", vowelCp: 0x1118d },
  { cp: 0x111bd, slug: "sign-ai", iast: "ai", deva: "ै", name: "SHARADA VOWEL SIGN AI", group: "vowel-sign", vowelCp: 0x1118e },
  { cp: 0x111be, slug: "sign-o", iast: "o", deva: "ो", name: "SHARADA VOWEL SIGN O", group: "vowel-sign", vowelCp: 0x1118f },
  { cp: 0x111bf, slug: "sign-au", iast: "au", deva: "ौ", name: "SHARADA VOWEL SIGN AU", group: "vowel-sign", vowelCp: 0x11190 },

  // ---------------------------------------------------------------- marks
  { cp: 0x11180, slug: "candrabindu", iast: "m̐", deva: "ँ", name: "SHARADA SIGN CANDRABINDU", group: "mark", note: "Nasalises the vowel before it." },
  { cp: 0x11181, slug: "anusvara", iast: "ṃ", deva: "ं", name: "SHARADA SIGN ANUSVARA", group: "mark", note: "A nasal sound after the vowel (ṃ)." },
  { cp: 0x11182, slug: "visarga", iast: "ḥ", deva: "ः", name: "SHARADA SIGN VISARGA", group: "mark", note: "A breathy 'h' after the vowel (ḥ)." },
  { cp: 0x111c0, slug: "virama", iast: "", deva: "्", name: "SHARADA SIGN VIRAMA", group: "mark", note: "Removes a consonant's inherent 'a'. Placed between consonants, it joins them into a conjunct." },
  { cp: 0x111c1, slug: "avagraha", iast: "'", deva: "ऽ", name: "SHARADA SIGN AVAGRAHA", group: "mark", note: "Marks an elided 'a' (sandhi)." },
  { cp: 0x111c2, slug: "jihvamuliya", iast: "ẖ", deva: "ᳵ", name: "SHARADA SIGN JIHVAMULIYA", group: "mark", note: "Visarga variant before k / kh." },
  { cp: 0x111c3, slug: "upadhmaniya", iast: "ḫ", deva: "ᳶ", name: "SHARADA SIGN UPADHMANIYA", group: "mark", note: "Visarga variant before p / ph." },
  { cp: 0x111ca, slug: "nukta", iast: "", deva: "़", name: "SHARADA SIGN NUKTA", group: "mark", note: "Modifies a consonant to write sounds not in Sanskrit." },
  { cp: 0x111cb, slug: "vowel-modifier-mark", iast: "", deva: "", name: "SHARADA VOWEL MODIFIER MARK", group: "mark", note: "Used to write Kashmiri vowel sounds." },
  { cp: 0x111cc, slug: "extra-short-vowel-mark", iast: "", deva: "", name: "SHARADA EXTRA SHORT VOWEL MARK", group: "mark", note: "Marks extra-short vowels in Kashmiri." },
  { cp: 0x111c9, slug: "sandhi-mark", iast: "", deva: "", name: "SHARADA SANDHI MARK", group: "mark" },
  { cp: 0x111ce, slug: "prishthamatra-e", iast: "e", deva: "ॎ", name: "SHARADA VOWEL SIGN PRISHTHAMATRA E", group: "mark", note: "A variant of the vowel sign e written before the consonant, found in some manuscripts." },
  { cp: 0x111cf, slug: "inverted-candrabindu", iast: "", deva: "", name: "SHARADA SIGN INVERTED CANDRABINDU", group: "mark" },

  // ---------------------------------------------------------------- punctuation & symbols
  { cp: 0x111c4, slug: "om", iast: "oṃ", deva: "ॐ", name: "SHARADA OM", group: "punctuation", note: "The sacred syllable Om. It opens the traditional formula oṃ svasti ekaṃ siddham written before the alphabet in Kashmir." },
  { cp: 0x111c5, slug: "danda", iast: "|", deva: "।", name: "SHARADA DANDA", group: "punctuation", note: "Ends a sentence or half-verse." },
  { cp: 0x111c6, slug: "double-danda", iast: "||", deva: "॥", name: "SHARADA DOUBLE DANDA", group: "punctuation", note: "Ends a verse or paragraph." },
  { cp: 0x111c7, slug: "abbreviation-sign", iast: "", deva: "॰", name: "SHARADA ABBREVIATION SIGN", group: "punctuation" },
  { cp: 0x111c8, slug: "separator", iast: "", deva: "", name: "SHARADA SEPARATOR", group: "punctuation" },
  { cp: 0x111cd, slug: "sutra-mark", iast: "", deva: "", name: "SHARADA SUTRA MARK", group: "punctuation" },
  { cp: 0x111da, slug: "ekam", iast: "ekaṃ", deva: "", name: "SHARADA EKAM", group: "punctuation", note: "A sacred sign read ekaṃ (“one”), used in the opening formula oṃ svasti ekaṃ siddham." },
  { cp: 0x111db, slug: "siddham", iast: "", deva: "", name: "SHARADA SIGN SIDDHAM", group: "punctuation", note: "An auspicious sign used at the beginning of texts. (In the Kashmiri opening formula the word siddham is usually written out in letters.)" },
  { cp: 0x111dc, slug: "headstroke", iast: "", deva: "", name: "SHARADA HEADSTROKE", group: "punctuation" },
  { cp: 0x111dd, slug: "continuation-sign", iast: "", deva: "", name: "SHARADA CONTINUATION SIGN", group: "punctuation" },
  { cp: 0x111de, slug: "section-mark-1", iast: "", deva: "", name: "SHARADA SECTION MARK-1", group: "punctuation" },
  { cp: 0x111df, slug: "section-mark-2", iast: "", deva: "", name: "SHARADA SECTION MARK-2", group: "punctuation" },

  // ---------------------------------------------------------------- digits
  ...Array.from({ length: 10 }, (_, d): Row => ({
    cp: 0x111d0 + d,
    slug: `digit-${d}`,
    iast: String(d),
    deva: String.fromCodePoint(0x0966 + d),
    name: `SHARADA DIGIT ${["ZERO", "ONE", "TWO", "THREE", "FOUR", "FIVE", "SIX", "SEVEN", "EIGHT", "NINE"][d]}`,
    group: "digit",
  })),
];

export const LETTERS: Letter[] = rows.map((r) => {
  const digit = r.group === "digit" ? r.cp - 0x111d0 : -1;
  return {
    ...r,
    char: ch(r.cp),
    picture: PICTURE_WORDS[r.slug],
    kashmiriName: KASHMIRI_NAMES[r.slug] ?? (digit > 0 ? KASHMIRI_NUMBERS[digit] : undefined),
    tips: TIPS[r.slug],
  };
});

export const BY_CP = new Map(LETTERS.map((l) => [l.cp, l]));
export const BY_SLUG = new Map(LETTERS.map((l) => [l.slug, l]));

export const VIRAMA = 0x111c0;
export const NUKTA = 0x111ca;
export const DOTTED_CIRCLE = "◌";

export const vowels = LETTERS.filter((l) => l.group === "vowel");
export const consonants = LETTERS.filter((l) => l.group === "consonant");
export const vowelSigns = LETTERS.filter((l) => l.group === "vowel-sign");
export const marks = LETTERS.filter((l) => l.group === "mark");
export const punctuation = LETTERS.filter((l) => l.group === "punctuation");
export const digits = LETTERS.filter((l) => l.group === "digit");

export const VARGA_LABELS: Record<Varga, string> = {
  velar: "Velar (throat)",
  palatal: "Palatal",
  retroflex: "Retroflex",
  dental: "Dental",
  labial: "Labial (lips)",
  semivowel: "Semivowels",
  sibilant: "Sibilants & h",
};

export const GROUP_LABELS: Record<Group, string> = {
  vowel: "Vowel",
  consonant: "Consonant",
  "vowel-sign": "Vowel sign (matra)",
  mark: "Sign",
  digit: "Digit",
  punctuation: "Punctuation & symbol",
};

/** Combining characters need a base to display; show them on a dotted circle. */
const COMBINING = new Set<number>([
  0x11180, 0x11181, 0x11182, 0x111c0, 0x111c9, 0x111ca, 0x111cb, 0x111cc, 0x111ce, 0x111cf,
  ...vowelSigns.map((v) => v.cp),
]);

export const isCombining = (cp: number) => COMBINING.has(cp);

/** Display form of a single character (combining marks on a dotted circle). */
export function display(l: Letter): string {
  return isCombining(l.cp) ? DOTTED_CIRCLE + l.char : l.char;
}

/** Consonant + vowel (the "a" vowel means the bare consonant). */
export function syllable(consonant: Letter, vowel: Letter): string {
  if (vowel.cp === 0x11183) return consonant.char;
  return consonant.char + (vowel.signCp ? ch(vowel.signCp) : "");
}

/** Romanisation of consonant + vowel, e.g. ka + ī → kī. */
export function syllableIast(consonant: Letter, vowel: Letter): string {
  return consonant.iast.slice(0, -1) + vowel.iast;
}

/** Consonant + virama + consonant. */
export function conjunct(c1: Letter, c2: Letter): string {
  return c1.char + ch(VIRAMA) + c2.char;
}

export const hex = (cp: number) => "U+" + cp.toString(16).toUpperCase().padStart(4, "0");

/** The vowels most learners need (no rare vocalic l / long vocalic r). */
export const commonVowels = vowels.filter(
  (v) => !["vocalic-rr", "vocalic-l", "vocalic-ll"].includes(v.slug),
);
