/**
 * Beginner lessons, in the order of the handwritten Sharada beginner's guide by Karan Raina,
 * with extra notes from Grierson, "On the Śāradā Alphabet" (JRAS 1916).
 *
 * Words are stored in IAST or Devanagari and converted to Sharada at build time,
 * so no Sharada is typed by hand here except single letters checked by tests.
 */
import { BY_SLUG, commonVowels, consonants, digits, syllable, syllableIast, type Letter } from "./sharada";
import { KASHMIRI_NUMBERS } from "./traditions";
import { devanagariToSharada, iastToSharada, sharadaToDevanagari, sharadaToIast } from "./transliterate";

export interface Item {
  sharada: string;
  iast: string;
  deva: string;
  meaning?: string;
}

export type Block =
  | { type: "p"; text: string }
  | { type: "tip"; text: string }
  | { type: "h"; text: string }
  /** Letter cards with picture words; links to the letter pages. */
  | { type: "letters"; slugs: string[] }
  /** Side-by-side examples. `plain` shows how it would look if the rule didn't apply. */
  | { type: "forms"; items: (Item & { plain?: string })[]; plainLabel?: string }
  /** Devanagari next to Sharada. */
  | { type: "compare"; items: Item[] }
  | { type: "words"; items: Item[] }
  | { type: "numbers"; items: (Item & { kashmiri: string })[] }
  /** Lines of text to read, with the answer hidden until opened. */
  | { type: "reading"; title: string; lines: Item[] };

export interface Lesson {
  slug: string;
  title: string;
  /** Native title, in IAST (rendered in Sharada). */
  native: string;
  summary: string;
  blocks: Block[];
  quiz: { items: Item[]; mode: "read" | "write" | "deva" };
}

/** A word given in IAST. */
export function fromIast(iast: string, meaning?: string): Item {
  const sharada = iastToSharada(iast);
  return { sharada, iast, deva: sharadaToDevanagari(sharada), meaning };
}

/** A word given in Devanagari. */
export function fromDeva(deva: string, meaning?: string): Item {
  const sharada = devanagariToSharada(deva);
  return { sharada, iast: sharadaToIast(sharada), deva, meaning };
}

const L = (slug: string): Letter => {
  const l = BY_SLUG.get(slug);
  if (!l) throw new Error(`Unknown letter ${slug}`);
  return l;
};
const letterItem = (l: Letter): Item => ({ sharada: l.char, iast: l.iast, deva: l.deva });
const syl = (c: string, v: string): Item => {
  const s = syllable(L(c), L(v));
  return { sharada: s, iast: syllableIast(L(c), L(v)), deva: sharadaToDevanagari(s) };
};

const VOWEL_SLUGS = ["a", "aa", "i", "ii", "u", "uu", "vocalic-r", "e", "ai", "o", "au"];
const KUNDALI = ["nga", "ja", "tta", "nna"];
const IRREGULAR_U = ["ka", "ga", "ta", "bha", "sha"];
const IRREGULAR_CONJUNCTS = [
  ["क्न", ""],
  ["क्ख", ""],
  ["ग्ण", ""],
  ["ष्ण", "as in कृष्ण"],
  ["प्त", "as in सप्त"],
  ["न्त", "as in अन्त"],
  ["न्थ", "as in पन्थ"],
  ["स्थ", "as in स्थान"],
  ["न्ध", "as in अन्ध"],
  ["ब्ध", "as in लब्ध"],
  ["व्य", "as in व्यास"],
  ["श्य", "as in पश्य"],
] as const;

const VANDANA = [
  "yā kundendutuṣārahāradhavalā yā śubhravastrāvṛtā",
  "yā vīṇāvaradaṇḍamaṇḍitakarā yā śvetapadmāsanā",
  "yā brahmācyutaśaṅkaraprabhṛtibhirdevaiḥ sadā vanditā",
  "sā māṃ pātu sarasvatī bhagavatī niḥśeṣajāḍyāpahā",
];

export const LESSONS: Lesson[] = [
  {
    slug: "vowels",
    title: "Vowels",
    native: "svara",
    summary: "The eleven everyday vowels, each with a picture word to remember it by.",
    blocks: [
      {
        type: "p",
        text: "Sharada is written left to right, like Devanagari, and every sound has its own letter. Start with the vowels. Each card shows a familiar word that begins with the letter.",
      },
      { type: "letters", slugs: VOWEL_SLUGS },
      { type: "h", text: "Two marks that ride on top" },
      {
        type: "p",
        text: "The anusvāra 𑆁 adds a nasal (ṃ), as in 𑆃𑆁𑆓𑆷𑆫 (aṅgūr, grapes). The visarga 𑆂 adds a breathy h (ḥ). They are not vowels but appear in every vowel chart.",
      },
      { type: "letters", slugs: ["anusvara", "visarga"] },
      {
        type: "tip",
        text: "In old Kashmiri schools every letter had a name, and children chanted the alphabet by name: 𑆃 was “ādau a”, 𑆄 was “aitav ā”. You can find each name on the letter pages.",
      },
    ],
    quiz: { items: VOWEL_SLUGS.map((s) => letterItem(L(s))), mode: "read" },
  },
  {
    slug: "consonants",
    title: "Consonants",
    native: "vyañjana",
    summary: "The consonants in the same order as Devanagari, five rows of five and then the rest.",
    blocks: [
      {
        type: "p",
        text: "Every consonant carries a built-in “a”: 𑆑 is ka, not just k. The first 25 come in five rows, from the back of the mouth to the lips. If you know the Devanagari order you already know the Sharada one.",
      },
      { type: "h", text: "From the throat: ka-varga" },
      { type: "letters", slugs: ["ka", "kha", "ga", "gha", "nga"] },
      { type: "h", text: "From the palate: ca-varga" },
      { type: "letters", slugs: ["ca", "cha", "ja", "jha", "nya"] },
      { type: "h", text: "Tongue curled back: ṭa-varga" },
      { type: "letters", slugs: ["tta", "ttha", "dda", "ddha", "nna"] },
      { type: "h", text: "At the teeth: ta-varga" },
      { type: "letters", slugs: ["ta", "tha", "da", "dha", "na"] },
      { type: "h", text: "At the lips: pa-varga" },
      { type: "letters", slugs: ["pa", "pha", "ba", "bha", "ma"] },
      { type: "h", text: "The rest" },
      { type: "letters", slugs: ["ya", "ra", "la", "va", "sha", "ssa", "sa", "ha"] },
      {
        type: "tip",
        text: "Watch out for 𑆩 (ma) and 𑆱 (sa). Grierson's rule of thumb: the lower-left corner of ma is round, in sa it is pointed.",
      },
      {
        type: "tip",
        text: "𑆜 (ṭha) is just a small circle. The numeral one 𑇑 looks the same, so let the context decide.",
      },
    ],
    quiz: { items: consonants.filter((c) => c.slug !== "lla").map(letterItem), mode: "read" },
  },
  {
    slug: "vowel-signs",
    title: "Vowel signs",
    native: "mātrā",
    summary: "After a consonant a vowel is written as a sign. Compare them with the Devanagari mātrās.",
    blocks: [
      {
        type: "p",
        text: "To write ki or ko you don't use the full vowel letter. You add a small sign to the consonant, exactly as in Devanagari. Most signs sit in the same place as their Devanagari cousins.",
      },
      { type: "compare", items: commonVowels.map((v) => syl("ka", v.slug)) },
      {
        type: "tip",
        text: "The e sign is a stroke above the letter (𑆑𑆼), and o has its own sign (𑆑𑆾). In very old manuscripts you may also see e written as a stroke before the letter, called pṛṣṭhamātrā.",
      },
      { type: "h", text: "Same signs, other consonants" },
      {
        type: "compare",
        items: [syl("ma", "aa"), syl("na", "i"), syl("pa", "ii"), syl("da", "e"), syl("la", "ai"), syl("va", "o"), syl("ha", "au")],
      },
    ],
    quiz: {
      items: ["ka", "ga", "ma", "pa", "na", "da"].flatMap((c) => ["aa", "i", "ii", "e", "ai", "o", "au"].map((v) => syl(c, v))),
      mode: "read",
    },
  },
  {
    slug: "kundali-wahay",
    title: "The curled ā",
    native: "kuṇḍalī",
    summary: "With four consonants the ā sign curls into the letter. The Kashmiris called this kuṇḍali wahāy.",
    blocks: [
      {
        type: "p",
        text: "Usually ā is a plain stroke after the consonant: 𑆑𑆳 kā, 𑆩𑆳 mā. With ṅa, ja, ṭa and ṇa the stroke instead joins the letter as a hollow curve. The traditional name, kuṇḍali wahāy, means “the curled ā sign”.",
      },
      {
        type: "forms",
        items: KUNDALI.map((c) => ({ ...syl(c, "aa"), plain: L(c).char })),
        plainLabel: "Without ā",
      },
      {
        type: "tip",
        text: "If you see a letter with an open curl on its right, read it with ā.",
      },
    ],
    quiz: { items: [...KUNDALI.map((c) => syl(c, "aa")), ...KUNDALI.map((c) => letterItem(L(c))), syl("ka", "aa"), syl("ma", "aa")], mode: "read" },
  },
  {
    slug: "u-forms",
    title: "Special u and ū",
    native: "ukāra",
    summary: "Some consonants take a different u or ū sign, and ra has its own forms.",
    blocks: [
      {
        type: "p",
        text: "The normal u sign hangs below the letter: 𑆥𑆶 pu, 𑆩𑆶 mu, 𑆤𑆶 nu. A few common consonants bend it into a different shape. Learn these by sight.",
      },
      { type: "forms", items: IRREGULAR_U.flatMap((c) => [syl(c, "u"), syl(c, "uu")]) },
      { type: "h", text: "ru and rū" },
      {
        type: "p",
        text: "ra changes shape with u and ū, and the same happens when ra is the second letter of a cluster, as in kru.",
      },
      { type: "forms", items: [syl("ra", "u"), syl("ra", "uu"), fromIast("kru"), fromIast("khru"), fromIast("gru")] },
      {
        type: "tip",
        text: "Compare with a regular consonant: 𑆥𑆶 pu and 𑆥𑆷 pū. The irregular ones are some of the most frequent letters, so you will meet them often.",
      },
    ],
    quiz: {
      items: [
        ...IRREGULAR_U.flatMap((c) => [syl(c, "u"), syl(c, "uu")]),
        syl("ra", "u"),
        syl("ra", "uu"),
        syl("pa", "u"),
        syl("ma", "uu"),
        fromIast("kru"),
      ],
      mode: "read",
    },
  },
  {
    slug: "conjuncts",
    title: "Joining consonants",
    native: "saṃyukta",
    summary: "Stack consonants to drop the vowel between them. ya and ra get special half-forms.",
    blocks: [
      {
        type: "p",
        text: "To write two consonants with no vowel between them, Sharada stacks the second one under the first (in the guide this is called “tal”, below). The virama 𑇀 is how you type it, but in print you only see the stack.",
      },
      { type: "compare", items: [fromIast("kka"), fromIast("tta"), fromIast("sta"), fromIast("śva"), fromIast("kṣa"), fromIast("jña")] },
      { type: "h", text: "Words to read" },
      {
        type: "words",
        items: [fromIast("kaśmīra", "Kashmir"), fromIast("sarasvatī", "goddess of learning"), fromIast("namaste", "greetings"), fromIast("puraskāra", "prize")],
      },
      { type: "h", text: "ya and ra as the second letter" },
      {
        type: "p",
        text: "When ya or ra come second they shrink to a small mark under the first letter. Grierson recorded their Kashmiri names: the ya-mark was called “shutarikh”, the ra-mark “dutarikh”.",
      },
      { type: "compare", items: [fromIast("vya"), fromIast("śya"), fromIast("tya"), fromIast("pra"), fromIast("kra"), fromIast("tra")] },
      { type: "h", text: "ra as the first letter" },
      {
        type: "p",
        text: "A ra before another consonant becomes a small hook on top (repha), as in 𑆣𑆫𑇀𑆩 (dharma).",
      },
      { type: "words", items: [fromIast("dharma", "duty"), fromIast("sarva", "all"), fromIast("varṣā", "rain")] },
      {
        type: "tip",
        text: "If you know the word in Devanagari, try it in the transliterator to see how it is stacked.",
      },
    ],
    quiz: {
      items: [
        fromIast("kṣa"),
        fromIast("jña"),
        fromIast("sta"),
        fromIast("pra"),
        fromIast("vya"),
        fromIast("rma"),
        fromIast("kaśmīra"),
        fromIast("namaste"),
        fromIast("sarasvatī"),
        fromIast("dharma"),
      ],
      mode: "read",
    },
  },
  {
    slug: "irregular-conjuncts",
    title: "Irregular conjuncts",
    native: "viśeṣa",
    summary: "A handful of clusters don't simply stack. Their parts change shape or merge.",
    blocks: [
      {
        type: "p",
        text: "In most clusters you can see both letters. In these the first letter takes a half-form, or the two merge into a new shape. The guide lists them on their own page because they cannot be worked out from the letters.",
      },
      {
        type: "forms",
        items: IRREGULAR_CONJUNCTS.map(([d, m]) => ({ ...fromDeva(d), meaning: m || undefined })),
      },
      {
        type: "tip",
        text: "ka as the first letter often turns into a smaller hooked form (𑆑𑇀𑆤). ta as the second letter shrinks to a small hook (𑆥𑇀𑆠).",
      },
      { type: "h", text: "In words" },
      {
        type: "words",
        items: [fromIast("kṛṣṇa", "Krishna"), fromIast("sapta", "seven"), fromIast("sthāna", "place"), fromIast("vyāsa", "Vyasa"), fromIast("buddha", "the awakened one")],
      },
    ],
    quiz: { items: IRREGULAR_CONJUNCTS.map(([d]) => fromDeva(d)), mode: "deva" },
  },
  {
    slug: "numerals",
    title: "Numerals",
    native: "saṅkhyā",
    summary: "Sharada digits, with their Kashmiri names. Careful: one is a circle and zero is a dot.",
    blocks: [
      {
        type: "p",
        text: "Numbers are written with place value, just like 0–9. Two digits catch everyone out: one is a small circle 𑇑, and zero is a dot 𑇐.",
      },
      {
        type: "numbers",
        items: digits.map((d, i) => ({ ...letterItem(d), kashmiri: KASHMIRI_NUMBERS[i] || "sifar" })),
      },
      { type: "h", text: "Bigger numbers" },
      {
        type: "words",
        items: [
          { sharada: "𑇑𑇐", iast: "10", deva: "१०", meaning: "dah" },
          { sharada: "𑇑𑇐𑇐", iast: "100", deva: "१००", meaning: "hath" },
          { sharada: "𑇑𑇙𑇑𑇖", iast: "1916", deva: "१९१६", meaning: "the year Grierson described the script" },
        ],
      },
      {
        type: "tip",
        text: "Don't confuse 𑇑 (one) with the letter 𑆜 (ṭha). Inside a row of digits it is a number.",
      },
    ],
    quiz: { items: digits.map(letterItem), mode: "read" },
  },
  {
    slug: "reading",
    title: "Reading practice",
    native: "paṭhana",
    summary: "Put it all together: the traditional opening formula and the Sarasvatī Vandanā.",
    blocks: [
      {
        type: "p",
        text: "Old Sharada documents open with a blessing: oṃ svasti ekaṃ siddham. The word ekaṃ (“one”) is not spelled out but written with a special sign, 𑇚.",
      },
      {
        type: "reading",
        title: "The opening formula",
        lines: [{ sharada: "𑇄 𑆱𑇀𑆮𑆱𑇀𑆠𑆴 𑇚 𑆱𑆴𑆢𑇀𑆣𑆁", iast: "oṃ svasti ekaṃ siddhaṃ", deva: "ॐ स्वस्ति एकं सिद्धं" }],
      },
      {
        type: "p",
        text: "Now a verse many Kashmiri Pandits know by heart. Read each line, then open it to check yourself.",
      },
      { type: "reading", title: "Sarasvatī Vandanā", lines: VANDANA.map((l) => fromIast(l)) },
      {
        type: "tip",
        text: "Stuck on a word? Paste it into the transliterator, or go back to the letters.",
      },
    ],
    quiz: {
      items: [
        fromIast("yā", "who"),
        fromIast("sarasvatī"),
        fromIast("bhagavatī"),
        fromIast("vīṇā"),
        fromIast("padma"),
        fromIast("deva"),
        fromIast("sadā"),
        fromIast("pātu"),
        fromIast("svasti"),
        fromIast("siddham"),
      ],
      mode: "read",
    },
  },
];

export const LESSON_BY_SLUG = new Map(LESSONS.map((l) => [l.slug, l]));
