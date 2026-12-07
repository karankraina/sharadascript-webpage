import { pageMeta } from "@/lib/seo";
import { LetterTile } from "@/components/LetterTile";
import { PageHeader } from "@/components/PageHeader";
import { type Varga, VARGA_LABELS, consonants, digits, marks, punctuation, vowelSigns, vowels } from "@/lib/sharada";

export const metadata = pageMeta({
  title: "Letters",
  description: "Every letter of the Sharada script (𑆯𑆳𑆫𑆢𑆳) with its sound, Devanagari equivalent, traditional Kashmiri name and example words.",
  path: "/letters/",
  og: "letters",
});

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 space-y-4">
      <div>
        <h2 className="text-2xl font-semibold">{title}</h2>
        {intro && <p className="mt-1 max-w-3xl text-muted">{intro}</p>}
      </div>
      {children}
    </section>
  );
}

const grid = "grid grid-cols-4 gap-2 sm:grid-cols-7 md:grid-cols-10";

export default function LettersPage() {
  const vargas = Object.keys(VARGA_LABELS) as Varga[];
  return (
    <>
      <PageHeader title="Letters" native="𑆃𑆑𑇀𑆰𑆫">
        Tap any letter to see how it sounds, its Devanagari equivalent, how it combines and example
        words.
      </PageHeader>

      <nav className="mb-10 flex flex-wrap gap-2 text-sm">
        {[
          ["vowels", "Vowels"],
          ["consonants", "Consonants"],
          ["vowel-signs", "Vowel signs"],
          ["marks", "Signs"],
          ["numerals", "Numerals"],
          ["punctuation", "Punctuation & symbols"],
        ].map(([id, label]) => (
          <a key={id} href={`#${id}`} className="rounded-full border border-border px-3 py-1 hover:bg-accent-soft">
            {label}
          </a>
        ))}
      </nav>

      <div className="space-y-12">
        <Section id="vowels" title="Vowels" intro="Written on their own at the start of a word or after another vowel.">
          <div className={grid}>
            {vowels.map((l) => <LetterTile key={l.cp} letter={l} />)}
          </div>
        </Section>

        <Section
          id="consonants"
          title="Consonants"
          intro="Each consonant includes the vowel “a”: 𑆑 is ka, not k. They are arranged by where in the mouth the sound is made, just as in Devanagari."
        >
          <div className="space-y-5">
            {vargas.map((v) => (
              <div key={v}>
                <h3 className="mb-2 text-sm font-medium uppercase tracking-wide text-muted">{VARGA_LABELS[v]}</h3>
                <div className={grid}>
                  {consonants.filter((c) => c.varga === v).map((l) => <LetterTile key={l.cp} letter={l} />)}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="vowel-signs"
          title="Vowel signs (matras)"
          intro="After a consonant, a vowel is written as a sign attached to it instead of as a full letter. ◌ marks where the consonant goes."
        >
          <div className={grid}>
            {vowelSigns.map((l) => <LetterTile key={l.cp} letter={l} />)}
          </div>
        </Section>

        <Section id="marks" title="Signs" intro="Nasalisation, the virama that joins consonants, and other marks.">
          <div className={grid}>
            {marks.map((l) => <LetterTile key={l.cp} letter={l} />)}
          </div>
        </Section>

        <Section id="numerals" title="Numerals">
          <div className={grid}>
            {digits.map((l) => <LetterTile key={l.cp} letter={l} />)}
          </div>
        </Section>

        <Section id="punctuation" title="Punctuation & symbols">
          <div className={grid}>
            {punctuation.map((l) => <LetterTile key={l.cp} letter={l} />)}
          </div>
        </Section>
      </div>
    </>
  );
}
