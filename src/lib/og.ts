/**
 * Social preview images (Open Graph / Twitter), one per page. The PNGs are rendered by
 * scripts/mobile/og.ts with headless Chrome (Sharada needs real text shaping, which next/og lacks)
 * and committed to public/og/. Re-run that script after changing titles here.
 */
import { READY_OCCASIONS } from "./greetings/occasions";
import { LESSONS } from "./lessons";
import { LETTERS, GROUP_LABELS, display } from "./sharada";
import { devanagariToSharada, iastToSharada } from "./transliterate";

export interface OgCard {
  key: string;
  /** Big Sharada text on the card. */
  glyph: string;
  title: string;
  subtitle: string;
}

export const OG_CARDS: OgCard[] = [
  { key: "home", glyph: "𑆯𑆳𑆫𑆢𑆳", title: "Learn the Sharada script", subtitle: "The historic script of Kashmir. Free lessons, letters, practice and tools." },
  { key: "lessons", glyph: iastToSharada("pāṭha"), title: "Sharada lessons", subtitle: "Nine short beginner lessons, from the vowels to reading a real verse." },
  ...LESSONS.map((l, i) => ({
    key: `lesson-${l.slug}`,
    glyph: iastToSharada(l.native),
    title: `Lesson ${i + 1}: ${l.title}`,
    subtitle: l.summary,
  })),
  { key: "letters", glyph: "𑆃 𑆑 𑆒", title: "All Sharada letters", subtitle: "Vowels, consonants, vowel signs, marks and numerals, each with its sound." },
  ...LETTERS.map((l) => ({
    key: `letter-${l.slug}`,
    glyph: display(l),
    title: l.iast ? `Sharada ${l.iast}${l.deva ? ` (${l.deva})` : ""}` : `Sharada ${l.name.replace("SHARADA ", "").toLowerCase()}`,
    subtitle: `${GROUP_LABELS[l.group]} in the Sharada script: how to read and write it.`,
  })),
  { key: "syllables", glyph: "𑆑𑆴 𑆑𑇀𑆰", title: "Syllables & conjuncts", subtitle: "Combine consonants with vowel signs and join them into conjuncts." },
  { key: "practice", glyph: iastToSharada("abhyāsa"), title: "Practise Sharada", subtitle: "Quick quizzes: read letters, find letters, match Devanagari." },
  { key: "write", glyph: "𑆑", title: "Write Sharada by hand", subtitle: "Trace letters with your finger or a stylus, then write them from memory." },
  { key: "transliterate", glyph: iastToSharada("lipyantaraṇa"), title: "Sharada transliterator", subtitle: "Type Roman or Devanagari and read it in Sharada." },
  { key: "create", glyph: iastToSharada("racanā"), title: "Make a Sharada image", subtitle: "Any text on birch bark, gold on black and more. Download PNG or PDF." },
  { key: "name", glyph: "𑆤𑆳𑆩", title: "Your name in Sharada", subtitle: "Type your name and download it written in Sharada." },
  { key: "greetings", glyph: devanagariToSharada("शुभाशयाः"), title: "Greeting cards in Sharada", subtitle: "Herath, Navreh, Vohrvodh and more: cards in the script of Kashmir." },
  ...READY_OCCASIONS.map((o) => ({
    key: `greet-${o.slug}`,
    glyph: o.glyph,
    title: `${o.name} Mubarak in Sharada`,
    subtitle: `Make a ${o.name}${o.aka ? ` (${o.aka})` : ""} greeting card in the script of Kashmiri Pandits.`,
  })),
  { key: "history", glyph: "𑆅𑆠𑆴𑆲𑆳𑆱", title: "History of Sharada", subtitle: "The script of Kashmir and the Kashmiri Pandits: a thousand years, the 1990 exodus and its revival." },
  { key: "privacy", glyph: "𑆯", title: "Privacy policy", subtitle: "No accounts, no cookies, no ads. Nothing you type is collected." },
  { key: "terms", glyph: "𑆯", title: "Terms of use", subtitle: "Free to use. The images you make are yours." },
  { key: "resources", glyph: "𑆱𑆳𑆣𑆤", title: "Sharada resources", subtitle: "Keyboard for Android, beginner's guide PDF, the Satisar font." },
];

export const ogImage = (key: string) => `/og/${key}.png`;
