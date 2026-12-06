/**
 * What can be practised on the tracing pad (/write/), grouped in the order of the lessons.
 */
import { BY_SLUG, consonants, digits, syllable, syllableIast, type Letter } from "./sharada";
import { iastToSharada, sharadaToDevanagari } from "./transliterate";

export interface WriteItem {
  slug: string;
  sharada: string;
  iast: string;
  deva: string;
  set: WriteSetId;
  /** Letter page to link to, when the item is a single letter. */
  letterSlug?: string;
}

export type WriteSetId = "vowels" | "consonants" | "special" | "conjuncts" | "numerals";

export const WRITE_SETS: { id: WriteSetId; title: string; text: string }[] = [
  { id: "vowels", title: "Vowels", text: "The eleven everyday vowels." },
  { id: "consonants", title: "Consonants", text: "All the consonants, in alphabet order." },
  { id: "special", title: "Special forms", text: "The curled ā and the irregular u and ū (lessons 4 and 5)." },
  { id: "conjuncts", title: "Conjuncts", text: "Common joined letters (lessons 6 and 7)." },
  { id: "numerals", title: "Numerals", text: "The digits 0 to 9." },
];

const L = (slug: string): Letter => BY_SLUG.get(slug)!;
const letter = (l: Letter, set: WriteSetId): WriteItem => ({
  slug: l.slug,
  sharada: l.char,
  iast: l.iast,
  deva: l.deva,
  set,
  letterSlug: l.slug,
});
const syl = (c: string, v: string, slug: string): WriteItem => {
  const s = syllable(L(c), L(v));
  return { slug, sharada: s, iast: syllableIast(L(c), L(v)), deva: sharadaToDevanagari(s), set: "special" };
};
const word = (iast: string, slug: string): WriteItem => {
  const s = iastToSharada(iast);
  return { slug, sharada: s, iast, deva: sharadaToDevanagari(s), set: "conjuncts" };
};

export const WRITE_ITEMS: WriteItem[] = [
  ...["a", "aa", "i", "ii", "u", "uu", "vocalic-r", "e", "ai", "o", "au"].map((s) => letter(L(s), "vowels")),
  ...consonants.filter((c) => c.slug !== "lla").map((c) => letter(c, "consonants")),
  syl("nga", "aa", "nga-aa"),
  syl("ja", "aa", "ja-aa"),
  syl("tta", "aa", "tta-aa"),
  syl("nna", "aa", "nna-aa"),
  ...["ka", "ga", "ta", "bha", "sha", "ra"].flatMap((c) => [syl(c, "u", `${c.replace(/a$/, "")}u`), syl(c, "uu", `${c.replace(/a$/, "")}uu`)]),
  word("kṣa", "ksha"),
  word("jña", "jnya"),
  word("tra", "tra"),
  word("śrī", "shri"),
  word("kra", "kra"),
  word("pra", "pra"),
  word("sta", "sta"),
  word("tta", "t-ta"),
  word("dya", "dya"),
  word("rma", "rma"),
  ...digits.map((d) => letter(d, "numerals")),
];

export const WRITE_BY_SLUG = new Map(WRITE_ITEMS.map((i) => [i.slug, i]));
