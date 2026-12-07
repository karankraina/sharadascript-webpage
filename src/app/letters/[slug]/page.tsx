import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BY_CP,
  BY_SLUG,
  GROUP_LABELS,
  LETTERS,
  VARGA_LABELS,
  type Letter,
  commonVowels,
  consonants,
  display,
  hex,
  syllable,
  syllableIast,
} from "@/lib/sharada";
import { devanagariToSharada, iastToSharada } from "@/lib/transliterate";
import { Mixed } from "@/components/Mixed";
import { WRITE_BY_SLUG } from "@/lib/writing";

export const dynamicParams = false;

export function generateStaticParams() {
  return LETTERS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata(props: PageProps<"/letters/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const l = BY_SLUG.get(slug);
  if (!l) return {};
  const kind = { vowel: "vowel", consonant: "letter", "vowel-sign": "vowel sign", mark: "sign", digit: "numeral", punctuation: "sign" }[l.group];
  const title = l.iast
    ? `Sharada ${kind} ${l.iast}${l.deva ? ` (${l.deva})` : ""}`
    : `Sharada ${l.name.replace("SHARADA ", "").toLowerCase()}`;
  const extra = l.kashmiriName ? ` Traditional Kashmiri name: ${l.kashmiriName}.` : "";
  return pageMeta({
    title,
    description: `How to read and write ${l.iast || l.name.replace("SHARADA ", "").toLowerCase()}${l.deva ? ` (${l.deva})` : ""} in the Sharada script: ${l.char}, its sound, forms and example words.${extra}`.slice(0, 200),
    path: `/letters/${l.slug}/`,
    og: `letter-${l.slug}`,
  });
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-card px-4 py-3">
      <dt className="text-xs uppercase tracking-wide text-muted">{label}</dt>
      <dd className="mt-0.5 text-lg">{children}</dd>
    </div>
  );
}

function Combinations({ letter }: { letter: Letter }) {
  if (letter.group === "consonant") {
    return (
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">With every vowel</h2>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-11">
          {commonVowels.map((v) => (
            <div key={v.cp} className="rounded-lg border border-border bg-card p-2 text-center">
              <div className="sharada text-3xl">{syllable(letter, v)}</div>
              <div className="text-sm text-muted">{syllableIast(letter, v)}</div>
            </div>
          ))}
        </div>
      </section>
    );
  }
  const sign = letter.group === "vowel" ? (letter.signCp ? BY_CP.get(letter.signCp) : undefined) : undefined;
  const vowel = letter.group === "vowel-sign" && letter.vowelCp ? BY_CP.get(letter.vowelCp) : undefined;
  if (sign || vowel || letter.group === "vowel-sign") {
    const signLetter = sign ?? letter;
    const ex = consonants.filter((c) => ["ka", "ga", "ta", "pa", "ma", "ra", "sa"].includes(c.slug));
    return (
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">
          {letter.group === "vowel" ? "After a consonant it becomes a sign" : "Attached to consonants"}
        </h2>
        <p className="text-muted">
          {letter.group === "vowel" ? (
            <>
              Inside a word, after a consonant, <span className="sharada text-xl text-foreground">{letter.char}</span> is
              written as the sign{" "}
              <Link className="sharada text-xl text-accent" href={`/letters/${signLetter.slug}/`}>
                {display(signLetter)}
              </Link>
              .
            </>
          ) : (
            vowel && (
              <>
                The sign form of the vowel{" "}
                <Link className="sharada text-xl text-accent" href={`/letters/${vowel.slug}/`}>
                  {vowel.char}
                </Link>{" "}
                ({vowel.iast}).
              </>
            )
          )}
        </p>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
          {ex.map((c) => (
            <div key={c.cp} className="rounded-lg border border-border bg-card p-2 text-center">
              <div className="sharada text-3xl">{c.char + signLetter.char}</div>
              <div className="text-sm text-muted">{c.iast.slice(0, -1) + signLetter.iast}</div>
            </div>
          ))}
        </div>
      </section>
    );
  }
  return null;
}

export default async function LetterPage(props: PageProps<"/letters/[slug]">) {
  const { slug } = await props.params;
  const letter = BY_SLUG.get(slug);
  if (!letter) notFound();

  const index = LETTERS.indexOf(letter);
  const prev = LETTERS[index - 1];
  const next = LETTERS[index + 1];

  return (
    <article className="space-y-10">
      <JsonLd
        data={breadcrumbs([
          ["Letters", "/letters/"],
          [letter.iast || letter.name.replace("SHARADA ", "").toLowerCase(), `/letters/${letter.slug}/`],
        ])}
      />
      <nav className="text-sm text-muted">
        <Link href="/letters/" className="hover:text-foreground">
          ← All letters
        </Link>
      </nav>

      <header className="flex flex-col items-center gap-8 sm:flex-row sm:items-center">
        <div className="flex h-48 w-48 shrink-0 items-center justify-center rounded-3xl border border-border bg-card">
          <span className="sharada text-[7.5rem] leading-none" lang="sa-Shrd">
            {display(letter)}
          </span>
        </div>
        <div className="space-y-2 text-center sm:text-left">
          <p className="text-sm uppercase tracking-wide text-accent">
            {GROUP_LABELS[letter.group]}
            {letter.varga && ` · ${VARGA_LABELS[letter.varga]}`}
          </p>
          <h1 className="text-4xl font-bold">{letter.iast || letter.name.replace("SHARADA ", "").toLowerCase()}</h1>
          {letter.note && <p className="max-w-xl text-lg text-muted">{letter.note}</p>}
        </div>
      </header>

      {letter.tips && (
        <aside className="space-y-2 rounded-xl border-l-4 border-accent bg-accent-soft px-5 py-4">
          {letter.tips.map((t) => (
            <p key={t}>
              💡 <Mixed text={t} />
            </p>
          ))}
        </aside>
      )}

      <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <Fact label="Romanised (IAST)">{letter.iast || "–"}</Fact>
        <Fact label="Devanagari">{letter.deva || "–"}</Fact>
        {letter.kashmiriName && (
          <Fact label="Traditional Kashmiri name">
            <span className="italic">{letter.kashmiriName}</span>
          </Fact>
        )}
        <Fact label="Unicode">{hex(letter.cp)}</Fact>
        <Fact label="Name">
          <span className="text-sm">{letter.name}</span>
        </Fact>
      </dl>

      {WRITE_BY_SLUG.has(letter.slug) && (
        <Link
          href={`/write/${letter.slug}/`}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-card px-4 font-medium hover:border-accent"
        >
          ✍︎ Practise writing <span className="sharada text-2xl">{letter.char}</span>
        </Link>
      )}

      <Combinations letter={letter} />

      {(letter.picture || (letter.examples && letter.examples.length > 0)) && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Example words</h2>
          <div className="flex flex-wrap gap-3">
            {letter.picture && (
              <div className="flex items-center gap-4 rounded-xl border border-border bg-card px-5 py-3">
                {letter.picture.emoji && <span className="text-5xl" aria-hidden>{letter.picture.emoji}</span>}
                <div>
                  <div className="sharada text-4xl">{devanagariToSharada(letter.picture.deva)}</div>
                  <div className="mt-1">
                    <span className="font-medium">{letter.picture.roman}</span>{" "}
                    <span className="text-muted">
                      ({letter.picture.deva}) · {letter.picture.meaning}
                    </span>
                  </div>
                </div>
              </div>
            )}
            {(letter.examples ?? []).map((e) => (
              <div key={e.iast} className="rounded-xl border border-border bg-card px-5 py-3">
                <div className="sharada text-4xl">{iastToSharada(e.iast)}</div>
                <div className="mt-1">
                  <span className="font-medium">{e.iast}</span> <span className="text-muted">· {e.meaning}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <nav className="flex justify-between border-t border-border pt-6 text-sm">
        {prev ? (
          <Link href={`/letters/${prev.slug}/`} className="flex items-center gap-2 hover:text-accent">
            ← <span className="sharada text-2xl">{display(prev)}</span> {prev.iast}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/letters/${next.slug}/`} className="flex items-center gap-2 hover:text-accent">
            {next.iast} <span className="sharada text-2xl">{display(next)}</span> →
          </Link>
        )}
      </nav>
    </article>
  );
}
