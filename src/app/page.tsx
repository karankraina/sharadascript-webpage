import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { educationalOrgLd, pageMeta, websiteLd } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { BY_SLUG, consonants, syllable, commonVowels } from "@/lib/sharada";

export const metadata = pageMeta({
  title: "Learn Sharada (शारदा): the script of Kashmir",
  description: SITE.description,
  path: "/",
  og: "home",
  absoluteTitle: true,
});

const sections = [
  {
    href: "/lessons/",
    title: "Lessons",
    glyph: "𑇑 𑇒 𑇓",
    text: "Nine short lessons that follow Karan Raina's hand-made beginner's guide, each ending with a quick self-check.",
  },
  {
    href: "/letters/",
    title: "Letters",
    glyph: "𑆃 𑆑",
    text: "Every vowel, consonant, sign and numeral, each with its sound, its Devanagari twin and example words.",
  },
  {
    href: "/syllables/",
    title: "Syllables & conjuncts",
    glyph: "𑆑𑆴 𑆑𑇀𑆰",
    text: "See how a consonant combines with vowel signs, and how consonants join into conjuncts.",
  },
  {
    href: "/practice/",
    title: "Practice",
    glyph: "?",
    text: "Quick quizzes to test yourself. Nothing is saved: refresh and start fresh.",
  },
  {
    href: "/write/",
    title: "Write",
    glyph: "✍︎ 𑆑",
    text: "Trace letters with your finger or a stylus, then write them from memory and check yourself.",
  },
  {
    href: "/create/name/",
    title: "Your name in Sharada",
    glyph: "𑆤𑆳𑆩",
    text: "Type your name and download it written in Sharada on birch bark, gold on black and other frames.",
  },
  {
    href: "/transliterate/",
    title: "Transliterate",
    glyph: "a → 𑆃",
    text: "Type in Roman (IAST) or Devanagari and read it in Sharada. Copy it or save it as an image.",
  },
];

export default function Home() {
  const ka = BY_SLUG.get("ka")!;
  return (
    <div className="space-y-16">
      <JsonLd data={[websiteLd(), educationalOrgLd()]} />
      <section className="space-y-6 pt-4 text-center">
        <p className="sharada text-7xl text-accent sm:text-8xl" lang="sa-Shrd">
          𑆯𑆳𑆫𑆢𑆳
        </p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Learn the Sharada script</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted">
          For centuries Kashmir wrote its Sanskrit and Kashmiri in Sharada. Today only a handful of
          people can read it. Learn the letters here: free, with no sign-up and no tracking.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/lessons/vowels/"
            className="rounded-lg bg-accent px-5 py-2.5 font-medium text-white hover:opacity-90 dark:text-black"
          >
            Start lesson 1
          </Link>
          <Link href="/history/" className="rounded-lg border border-border px-5 py-2.5 font-medium hover:bg-accent-soft">
            About the script
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {sections.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="group rounded-2xl border border-border bg-card p-6 transition first:border-accent first:sm:col-span-2 hover:border-accent hover:shadow-sm"
          >
            <div className="sharada mb-3 text-4xl text-accent">{s.glyph}</div>
            <h2 className="text-xl font-semibold group-hover:text-accent">{s.title}</h2>
            <p className="mt-1 text-muted">{s.text}</p>
          </Link>
        ))}
      </section>

      <section className="rounded-2xl border border-border bg-card p-6 sm:p-8">
        <h2 className="text-2xl font-semibold">If you can read Devanagari, you are halfway there</h2>
        <p className="mt-2 max-w-3xl text-muted">
          Sharada and Devanagari are sisters. Both descend from Brahmi and work the same way: each
          consonant carries an inherent &ldquo;a&rdquo;, vowel signs change it, and a virama joins
          consonants. Only the shapes differ.
        </p>
        <div className="mt-6 grid grid-cols-5 gap-3 sm:grid-cols-10">
          {consonants.slice(0, 10).map((c) => (
            <Link key={c.cp} href={`/letters/${c.slug}/`} className="rounded-lg border border-border p-2 text-center hover:border-accent">
              <div className="sharada text-3xl">{c.char}</div>
              <div className="text-sm text-muted">{c.deva}</div>
            </Link>
          ))}
        </div>
        <p className="mt-6 text-muted">
          One consonant, every vowel:{" "}
          <span className="sharada text-2xl text-foreground">
            {commonVowels.map((v) => syllable(ka, v)).join(" ")}
          </span>
        </p>
      </section>

      <section className="flex flex-col gap-4 rounded-2xl border border-accent bg-accent-soft p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <h2 className="text-2xl font-semibold">Type Sharada on your phone</h2>
          <p className="mt-1 max-w-xl text-muted">
            A free Android keyboard with the correct Sharada letter shapes. Download the APK now; it
            will soon be on Google Play as well.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <a
            href={SITE.apkUrl}
            download
            className="rounded-lg bg-accent px-5 py-2.5 font-medium text-white hover:opacity-90 dark:text-black"
          >
            Download APK
          </a>
          <Link href="/resources/" className="rounded-lg border border-border bg-card px-5 py-2.5 font-medium hover:border-accent">
            How to install
          </Link>
        </div>
      </section>
    </div>
  );
}
