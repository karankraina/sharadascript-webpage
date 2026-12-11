/**
 * Greeting-card occasions: festivals, monthly days and life events of the Kashmiri Pandit
 * calendar. Wordings are written in Devanagari here and converted to Sharada for the card, so
 * correcting a spelling is a one-line change.
 *
 * All wordings are drafts until checked by a Kashmiri speaker; DRAFT marks the least certain ones.
 */
import { devanagariToSharada } from "../transliterate";

export interface Wording {
  id: string;
  /** Shown on the chip: "Kashmiri", "Sanskrit", "Hindi". */
  label: string;
  /** The greeting in Devanagari (converted to Sharada for the card). */
  deva: string;
  /** Roman reading printed under the greeting. */
  roman: string;
}

/** Extra details a card can ask for. Only "from" is used by the festival cards. */
export type Field = "from";

export interface Occasion {
  slug: string;
  /** English name, e.g. "Herath". */
  name: string;
  /** Short explanation after the name, e.g. "Shivratri". */
  aka?: string;
  kind: "festival" | "monthly" | "life";
  wordings: Wording[];
  fields: Field[];
  /** Design ids from designs.ts, first is the default. Empty = not built yet (no page). */
  designs: string[];
  /** Page title and meta description. */
  title: string;
  description: string;
  /** A few sentences about the occasion, shown under the card maker. */
  about: string[];
  /** Big Sharada glyphs for the page header and link previews. */
  glyph: string;
}

const KASHMIRI = "Kashmiri";
const SANSKRIT = "Sanskrit";
const HINDI = "Hindi";

export const OCCASIONS: Occasion[] = [
  {
    slug: "herath",
    name: "Herath",
    aka: "Shivratri",
    kind: "festival",
    wordings: [
      { id: "ks", label: KASHMIRI, deva: "हेरथ मुबारक", roman: "Herath Mubarak" },
      { id: "sa", label: SANSKRIT, deva: "महाशिवरात्रेः शुभाशयाः", roman: "Mahāśivarātreḥ śubhāśayāḥ" },
      { id: "hi", label: HINDI, deva: "महाशिवरात्रि की शुभकामनाएँ", roman: "Mahāśivarātri kī śubhakāmanāeṃ" },
    ],
    fields: ["from"],
    designs: ["herath-night", "herath-vatuk", "herath-bel", "gold-paisley"],
    title: "Herath Mubarak cards in Sharada",
    description:
      "Make a Herath Mubarak (Shivratri) greeting card written in the Sharada script of Kashmir, with your family's names. Free to download as an image or PDF, or share straight to WhatsApp.",
    about: [
      "Herath, the Kashmiri Pandit Shivratri, is the community's biggest festival. Families perform the Vatuk puja, in which pots filled with water and walnuts stand for Shiva, Parvati and their companions, and the soaked walnuts are later shared with relatives and friends as naveed.",
      "Send your Herath wishes the way Kashmir once wrote them: in Sharada, the script of Kashmir for a thousand years.",
    ],
    glyph: devanagariToSharada("हेरथ"),
  },
  {
    slug: "navreh",
    name: "Navreh",
    aka: "Kashmiri new year",
    kind: "festival",
    wordings: [
      { id: "ks", label: KASHMIRI, deva: "नवरेह मुबारक", roman: "Navreh Mubarak" },
      { id: "sa", label: SANSKRIT, deva: "नववर्षस्य शुभाशयाः", roman: "Navavarṣasya śubhāśayāḥ" },
      { id: "hi", label: HINDI, deva: "नव वर्ष की शुभकामनाएँ", roman: "Nava varṣa kī śubhakāmanāeṃ" },
    ],
    fields: ["from"],
    designs: ["almond", "gold-paisley", "chinar"],
    title: "Navreh Mubarak cards in Sharada",
    description: "Make a Navreh Mubarak (Kashmiri new year) greeting card in the Sharada script, with your family's names. Download or share to WhatsApp.",
    about: [
      "Navreh is the Kashmiri Pandit new year, on the first day of the bright half of Chaitra. On the night before, a thali is prepared with rice, walnuts, flowers, a mirror and the new year's jantri, and it is the first thing the family sees in the morning.",
      "Wish your family a happy new year in Sharada, the script in which Kashmir kept its calendars for centuries.",
    ],
    glyph: devanagariToSharada("नवरेह"),
  },
  {
    slug: "ashtami",
    name: "Ashtami",
    aka: "Aetham",
    kind: "monthly",
    wordings: [
      // DRAFT: Kashmiri wording to review
      { id: "sa", label: SANSKRIT, deva: "शुभ अष्टमी", roman: "Śubha Aṣṭamī" },
    ],
    fields: ["from"],
    designs: ["chinar", "gold-paisley", "almond"],
    title: "Ashtami (Aetham) greetings in Sharada",
    description: "Ashtami (Aetham) greeting cards in the Sharada script of Kashmir.",
    about: [
      "Ashtami (Aetham in Kashmiri) is the eighth day of the lunar fortnight, a day of prayer to the goddess for Kashmiri Pandits. Zyeth Atham, the Ashtami of Jyeshtha, brings devotees to Mata Kheer Bhawani at Tulmul.",
      "Share your Ashtami wishes in Sharada, the script of Kashmir.",
    ],
    glyph: devanagariToSharada("अष्टमी"),
  },
  {
    slug: "purnima",
    name: "Purnima",
    aka: "Punim",
    kind: "monthly",
    wordings: [
      // DRAFT: Kashmiri wording to review
      { id: "sa", label: SANSKRIT, deva: "शुभ पूर्णिमा", roman: "Śubha Pūrṇimā" },
    ],
    fields: ["from"],
    designs: ["full-moon", "gold-paisley", "chinar"],
    title: "Purnima (Punim) greetings in Sharada",
    description: "Purnima (Punim) greeting cards in the Sharada script of Kashmir.",
    about: [
      "Purnima (Punim in Kashmiri) is the full-moon day that ends the bright half of each lunar month, kept by many families with prayers and fasting.",
      "Share your Purnima wishes in Sharada, the script of Kashmir.",
    ],
    glyph: devanagariToSharada("पूर्णिमा"),
  },
  {
    slug: "gor-punim",
    name: "Gor Punim",
    aka: "Guru Purnima",
    kind: "festival",
    wordings: [
      { id: "ks", label: KASHMIRI, deva: "गोर पुनिम मुबारक", roman: "Gor Punim Mubarak" },
      { id: "sa", label: SANSKRIT, deva: "गुरुपूर्णिमायाः शुभाशयाः", roman: "Gurupūrṇimāyāḥ śubhāśayāḥ" },
      { id: "hi", label: HINDI, deva: "गुरु पूर्णिमा की शुभकामनाएँ", roman: "Guru pūrṇimā kī śubhakāmanāeṃ" },
    ],
    fields: ["from"],
    designs: ["full-moon", "gold-paisley", "chinar"],
    title: "Gor Punim (Guru Purnima) greetings in Sharada",
    description: "Gor Punim (Guru Purnima) greeting cards in the Sharada script of Kashmir.",
    about: [
      "Gor Punim is Guru Purnima, the full moon of Ashadha, a day to honour teachers and gurus. In Kashmiri, gor is also the family priest.",
      "Thank your teacher or guru in Sharada, the script of Kashmir.",
    ],
    glyph: devanagariToSharada("गुरु"),
  },
  {
    slug: "vohrvodh",
    name: "Vohrvodh",
    aka: "birthday",
    kind: "life",
    wordings: [
      // DRAFT: Devanagari spelling of Vohrvodh to review
      { id: "ks", label: KASHMIRI, deva: "वोहरवोद मुबारक", roman: "Vohrvodh Mubarak" },
      { id: "sa", label: SANSKRIT, deva: "जन्मदिनस्य शुभाशयाः", roman: "Janmadinasya śubhāśayāḥ" },
      { id: "hi", label: HINDI, deva: "जन्मदिन की शुभकामनाएँ", roman: "Janmadin kī śubhakāmanāeṃ" },
    ],
    fields: ["from"],
    designs: ["almond", "chinar", "gold-paisley"],
    title: "Vohrvodh (birthday) cards in Sharada",
    description: "Vohrvodh Mubarak: birthday cards in the Sharada script of Kashmir.",
    about: [
      "Vohrvodh is the Kashmiri word for a birthday. Many Kashmiri Pandit families mark it by the lunar calendar and cook tahar, yellow rice, for the occasion.",
      "Wish someone Vohrvodh Mubarak in Sharada, the script of Kashmir.",
    ],
    glyph: devanagariToSharada("वोहरवोद"),
  },
  {
    slug: "kahnethar",
    name: "Kahnethar",
    aka: "naming ceremony",
    kind: "life",
    wordings: [{ id: "sa", label: SANSKRIT, deva: "नामकरण संस्कार", roman: "Nāmakaraṇa saṃskāra" }],
    fields: ["from"],
    designs: ["almond", "vyug", "gold-paisley"],
    title: "Kahnethar (naming ceremony) cards in Sharada",
    description: "Kahnethar naming-ceremony cards with the baby's name in the Sharada script.",
    about: [
      "Kahnethar is the Kashmiri Pandit naming ceremony, held on the eleventh day after a baby is born.",
      "Welcome the newest member of the family with a card in Sharada, the script of Kashmir.",
    ],
    glyph: devanagariToSharada("नाम"),
  },
  {
    slug: "wedding",
    name: "Wedding",
    kind: "life",
    wordings: [{ id: "sa", label: SANSKRIT, deva: "शुभ विवाह", roman: "Śubha Vivāha" }],
    fields: ["from"],
    designs: ["vyug", "gold-paisley", "almond"],
    title: "Kashmiri Pandit wedding cards in Sharada",
    description: "Wedding invitations and wishes in the Sharada script of Kashmir.",
    about: [
      "A Kashmiri Pandit wedding is a series of ceremonies, from Livun and Maenzraat to Devgon and the Lagan.",
      "Send your wishes, or announce the wedding, in Sharada, the script of Kashmir.",
    ],
    glyph: devanagariToSharada("विवाह"),
  },
  {
    slug: "mekhal",
    name: "Mekhal",
    aka: "Yagnopavit",
    kind: "life",
    wordings: [{ id: "sa", label: SANSKRIT, deva: "यज्ञोपवीत संस्कार", roman: "Yajñopavīta saṃskāra" }],
    fields: ["from"],
    designs: ["vyug", "gold-paisley", "chinar"],
    title: "Mekhal (Yagnopavit) cards in Sharada",
    description: "Mekhal (Yagnopavit) invitations and wishes in the Sharada script of Kashmir.",
    about: [
      "Mekhal is the Yagnopavit, the sacred-thread ceremony, one of the most important samskaras for Kashmiri Pandit families.",
      "Celebrate the Mekhal with a card in Sharada, the script of Kashmir.",
    ],
    glyph: devanagariToSharada("मेखल"),
  },
];

/** Occasions with at least one design: these get a page. */
export const READY_OCCASIONS = OCCASIONS.filter((o) => o.designs.length > 0);
export const OCCASION_BY_SLUG = new Map(OCCASIONS.map((o) => [o.slug, o]));

export const sharadaOf = (w: Wording) => devanagariToSharada(w.deva);
