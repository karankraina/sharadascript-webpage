/**
 * Traditional and teaching knowledge, keyed by letter slug (see ./sharada.ts).
 *
 * Sources:
 *  - GUIDE: the handwritten Sharada beginner's guide by Karan Raina (picture words, lesson order, special forms).
 *  - GRIERSON: G. A. Grierson, "On the Śāradā Alphabet", Journal of the Royal Asiatic Society,
 *    October 1916, pp. 677–708 (public domain). Page numbers below are journal pages.
 */

/** A picture word from the guide: a familiar Hindi word for the letter, with an emoji (if one fits). */
export interface PictureWord {
  /** Word in Devanagari (rendered in Sharada via the transliterator). */
  deva: string;
  /** Simple romanisation as pronounced in Hindi. */
  roman: string;
  meaning: string;
  emoji?: string;
}

export const PICTURE_WORDS: Record<string, PictureWord> = {
  // Vowels (guide pp. 3–6)
  a: { deva: "अनार", roman: "anār", meaning: "pomegranate" },
  aa: { deva: "आम", roman: "ām", meaning: "mango", emoji: "🥭" },
  i: { deva: "इमली", roman: "imlī", meaning: "tamarind" },
  ii: { deva: "ईख", roman: "īkh", meaning: "sugarcane" },
  u: { deva: "उल्लू", roman: "ullū", meaning: "owl", emoji: "🦉" },
  uu: { deva: "ऊन", roman: "ūn", meaning: "wool", emoji: "🧶" },
  "vocalic-r": { deva: "ऋषि", roman: "ṛṣi", meaning: "sage" },
  e: { deva: "एड़ी", roman: "eṛī", meaning: "heel", emoji: "🦶" },
  ai: { deva: "ऐनक", roman: "ainak", meaning: "spectacles", emoji: "👓" },
  o: { deva: "ओखली", roman: "okhlī", meaning: "mortar" },
  au: { deva: "औरत", roman: "aurat", meaning: "woman", emoji: "👩" },
  anusvara: { deva: "अंगूर", roman: "aṅgūr", meaning: "grapes", emoji: "🍇" },
  // Consonants (guide pp. 7–15)
  ka: { deva: "कमल", roman: "kamal", meaning: "lotus", emoji: "🪷" },
  kha: { deva: "खरगोश", roman: "khargoś", meaning: "rabbit", emoji: "🐇" },
  ga: { deva: "गाय", roman: "gāy", meaning: "cow", emoji: "🐄" },
  gha: { deva: "घड़ी", roman: "ghaṛī", meaning: "clock", emoji: "🕰️" },
  ca: { deva: "चरखा", roman: "carkhā", meaning: "spinning wheel" },
  cha: { deva: "छतरी", roman: "chatrī", meaning: "umbrella", emoji: "☂️" },
  ja: { deva: "जहाज़", roman: "jahāz", meaning: "ship", emoji: "🚢" },
  jha: { deva: "झंडा", roman: "jhaṇḍā", meaning: "flag", emoji: "🚩" },
  tta: { deva: "टमाटर", roman: "ṭamāṭar", meaning: "tomato", emoji: "🍅" },
  ttha: { deva: "ठठेरा", roman: "ṭhaṭherā", meaning: "tinsmith", emoji: "🔨" },
  dda: { deva: "डमरू", roman: "ḍamrū", meaning: "hand drum", emoji: "🥁" },
  ddha: { deva: "ढपली", roman: "ḍhaplī", meaning: "tambourine", emoji: "🪘" },
  nna: { deva: "बाण", roman: "bāṇ", meaning: "arrow", emoji: "🏹" },
  ta: { deva: "तरबूज़", roman: "tarbūz", meaning: "watermelon", emoji: "🍉" },
  tha: { deva: "थन", roman: "than", meaning: "udder" },
  da: { deva: "दवात", roman: "davāt", meaning: "inkpot" },
  dha: { deva: "धनुष", roman: "dhanuṣ", meaning: "bow", emoji: "🏹" },
  na: { deva: "नल", roman: "nal", meaning: "tap", emoji: "🚰" },
  pa: { deva: "पतंग", roman: "pataṅg", meaning: "kite", emoji: "🪁" },
  pha: { deva: "फल", roman: "phal", meaning: "fruit", emoji: "🍎" },
  ba: { deva: "बतख", roman: "batakh", meaning: "duck", emoji: "🦆" },
  bha: { deva: "भवन", roman: "bhavan", meaning: "building", emoji: "🏛️" },
  ma: { deva: "मछली", roman: "machlī", meaning: "fish", emoji: "🐟" },
  ya: { deva: "यज्ञ", roman: "yajña", meaning: "fire ritual", emoji: "🔥" },
  ra: { deva: "रथ", roman: "rath", meaning: "chariot" },
  la: { deva: "लट्टू", roman: "laṭṭū", meaning: "spinning top" },
  va: { deva: "वर्षा", roman: "varṣā", meaning: "rain", emoji: "🌧️" },
  sha: { deva: "शारदा", roman: "śāradā", meaning: "the goddess Sharada" },
  ssa: { deva: "षट्कोण", roman: "ṣaṭkoṇ", meaning: "hexagon" },
  sa: { deva: "सपेरा", roman: "saperā", meaning: "snake charmer", emoji: "🐍" },
  ha: { deva: "हिरन", roman: "hiran", meaning: "deer", emoji: "🦌" },
};

/**
 * Traditional Kashmiri names of letters, as taught in Kashmiri schools (Grierson 1916, pp. 681–688).
 * Transcriptions follow Grierson's romanisation approximately.
 */
export const KASHMIRI_NAMES: Record<string, string> = {
  a: "ādau a", aa: "aitav ā", i: "yĕyĕv yē", ii: "yishĕrav yī", u: "wŏpal wō", uu: "wŏpal bā ū",
  "vocalic-r": "rĕnav rĕ", "vocalic-rr": "rakhav rü", "vocalic-l": "lĕyĕv lĕ", "vocalic-ll": "līsav",
  e: "talavy yē", ai: "tōlī ai", o: "wuṭhō ō", au: "ashidī au",
  "sign-aa": "wahāy", "sign-i": "mū̃nthar", "sign-ii": "ar mū̃nthar", "sign-u": "khūrᵘ", "sign-uu": "ar khūrü",
  "sign-e": "hŏnḍü", "sign-ai": "hŏnjōr", "sign-o": "okᵘ shyūrᵘ", "sign-au": "okᵘshi wahāy",
  anusvara: "mas phĕri am", candrabindu: "aḍi tsandra phyorᵘ", visarga: "dō phĕri aḥ",
  jihvamuliya: "zihwāmūlīyĕ", upadhmaniya: "wupadhmānīyĕ", virama: "mörith", avagraha: "oḍᵘ ādau a",
  om: "ōṃkārā ōṃ", ekam: "okᵘ saṃ gōr",
  ka: "kōv ka", kha: "khŏnⁱ kha", ga: "gagar ga", gha: "gösⁱ ga", nga: "nārug na",
  ca: "tsāṭuv tsa", cha: "tshŏṭiñ tsha", ja: "zäyⁱ za", jha: "zöshiñ za", nya: "khŏna phuṭⁱ ñĕ",
  tta: "ar-mā̃ṭa", ttha: "sar-mā̃ṭha", dda: "ḍuḍ ḍa", ddha: "ḍaka ḍa", nna: "nānagurⁱ na",
  ta: "tōv ta", tha: "thöshⁱ tha", da: "dadav da", dha: "dūñ da", na: "nastuv na",
  pa: "paḍurⁱ pa", pha: "phariñ pha", ba: "bub ba", bha: "böyⁱ ba", ma: "mōv ma",
  ya: "yāwa yĕ", ra: "raka ra", la: "lāwa la", va: "washĕ wa",
  sha: "shĕkar shĕ", ssa: "phörⁱ shĕ", sa: "sus sa", ha: "hāla ha", lla: "boḍᵘ ḍuḍ ḍa",
};

/** Learner tips: look-alikes, special forms, Kashmiri pronunciation. */
export const TIPS: Record<string, string[]> = {
  ma: ["Looks almost like 𑆱 (sa). Grierson's rule: the lower-left corner of ma is round; in sa it is pointed."],
  sa: ["Looks almost like 𑆩 (ma). Grierson's rule: the lower-left corner of sa is pointed; in ma it is round."],
  ttha: ["A plain small circle, like the numeral 𑇑 (one)."],
  "digit-1": ["One is written as a small circle, like the letter 𑆜 (ṭha). Don't confuse it with zero, which is a dot."],
  "digit-0": ["Zero is a dot: 𑇑𑇐 is 10 and 𑇑𑇐𑇐 is 100."],
  virama: ["Its traditional Kashmiri name, mörith, means “having killed”: it kills the consonant's vowel."],
  nga: ["With the ā sign, ṅa merges into a hollow curve called kuṇḍali wahāy: 𑆕𑆳."],
  ja: ["With the ā sign, ja merges into a hollow curve called kuṇḍali wahāy: 𑆘𑆳.", "In Kashmiri it is pronounced z."],
  tta: ["With the ā sign, ṭa merges into a hollow curve called kuṇḍali wahāy: 𑆛𑆳."],
  nna: ["With the ā sign, ṇa merges into a hollow curve called kuṇḍali wahāy: 𑆟𑆳."],
  ka: ["Takes an irregular u and ū: 𑆑𑆶 𑆑𑆷. As the first part of a conjunct it changes shape: 𑆑𑇀𑆤."],
  ga: ["Takes an irregular u and ū: 𑆓𑆶 𑆓𑆷."],
  ta: ["Takes an irregular u and ū: 𑆠𑆶 𑆠𑆷. As the second part of a conjunct it shrinks to a small hook: 𑆥𑇀𑆠."],
  bha: ["Takes an irregular u and ū: 𑆨𑆶 𑆨𑆷."],
  sha: ["Takes an irregular u and ū: 𑆯𑆶 𑆯𑆷.", "In Kashmiri it is pronounced sh."],
  ra: ["ru and rū have their own shapes: 𑆫𑆶 𑆫𑆷."],
  ca: ["In Kashmiri it is pronounced ts."],
  cha: ["In Kashmiri it is pronounced tsh."],
  va: ["In Kashmiri it is pronounced w."],
  ya: ["As the second part of a conjunct it becomes a small hook: 𑆮𑇀𑆪, 𑆯𑇀𑆪."],
  ekam: [
    "Read ekaṃ, “one”. It stands for that word in the traditional opening formula oṃ svasti ekaṃ siddham, which is never spelled out in letters.",
  ],
};

/** Kashmiri number names (guide p. 25; Grierson 1916, p. 699). */
export const KASHMIRI_NUMBERS = ["", "akh", "zəh", "trĕ", "tsōr", "pə̃tsh", "shĕh", "sath", "aiṭh", "nav", "dah"];
