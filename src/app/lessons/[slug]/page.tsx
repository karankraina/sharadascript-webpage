import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, breadcrumbs, pageMeta } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Mixed } from "@/components/Mixed";
import { LessonQuiz } from "@/components/Quiz";
import { WRITE_ITEMS, type WriteSetId } from "@/lib/writing";
import { LESSONS, LESSON_BY_SLUG, type Block, type Item } from "@/lib/lessons";
import { BY_SLUG, display } from "@/lib/sharada";
import { devanagariToSharada, iastToSharada } from "@/lib/transliterate";

export const dynamicParams = false;

/** Which tracing set goes with which lesson. */
const LESSON_WRITE_SET: Record<string, WriteSetId> = {
  vowels: "vowels",
  consonants: "consonants",
  "kundali-wahay": "special",
  "u-forms": "special",
  conjuncts: "conjuncts",
  "irregular-conjuncts": "conjuncts",
  numerals: "numerals",
};

export function generateStaticParams() {
  return LESSONS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata(props: PageProps<"/lessons/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const lesson = LESSON_BY_SLUG.get(slug);
  if (!lesson) return {};
  return pageMeta({
    title: `Sharada lesson ${LESSONS.indexOf(lesson) + 1}: ${lesson.title}`,
    description: `${lesson.summary} A free beginner lesson in reading the Sharada script, with a quick self-check.`,
    path: `/lessons/${lesson.slug}/`,
    og: `lesson-${lesson.slug}`,
  });
}

function Card({ item, big = "text-4xl" }: { item: Item; big?: string }) {
  return (
    <div className="rounded-xl border border-border bg-card px-4 py-3 text-center">
      <div className={`sharada ${big} leading-snug`}>{item.sharada}</div>
      <div className="mt-1 font-medium">{item.iast}</div>
      <div className="text-sm text-muted">
        {item.deva}
        {item.meaning && <> · {item.meaning}</>}
      </div>
    </div>
  );
}

function LetterCard({ slug }: { slug: string }) {
  const l = BY_SLUG.get(slug)!;
  const p = l.picture;
  return (
    <Link
      href={`/letters/${l.slug}/`}
      className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition hover:border-accent"
    >
      <span className="sharada w-16 shrink-0 text-center text-6xl leading-none group-hover:text-accent">{display(l)}</span>
      <span className="min-w-0">
        <span className="block text-lg font-semibold">
          {l.iast} <span className="font-normal text-muted">{l.deva}</span>
        </span>
        {p && (
          <span className="block text-sm text-muted">
            {p.emoji && <span aria-hidden>{p.emoji} </span>}
            <span className="sharada text-xl text-foreground">{devanagariToSharada(p.deva)}</span> {p.roman} · {p.meaning}
          </span>
        )}
      </span>
    </Link>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return (
        <p className="max-w-3xl text-lg leading-relaxed">
          <Mixed text={block.text} />
        </p>
      );
    case "h":
      return <h2 className="pt-4 text-2xl font-semibold">{block.text}</h2>;
    case "tip":
      return (
        <aside className="max-w-3xl rounded-xl border-l-4 border-accent bg-accent-soft px-5 py-4">
          💡 <Mixed text={block.text} />
        </aside>
      );
    case "letters":
      return (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {block.slugs.map((s) => (
            <LetterCard key={s} slug={s} />
          ))}
        </div>
      );
    case "forms":
      return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {block.items.map((it) => (
            <div key={it.iast} className="rounded-xl border border-border bg-card px-4 py-3 text-center">
              <div className="sharada text-5xl leading-snug">{it.sharada}</div>
              <div className="mt-1 font-medium">{it.iast}</div>
              <div className="text-sm text-muted">{it.deva}</div>
              {it.plain && (
                <div className="mt-2 border-t border-border pt-1 text-xs text-muted">
                  {block.plainLabel}: <span className="sharada text-xl">{it.plain}</span>
                </div>
              )}
              {it.meaning && (
                <div className="mt-1 text-xs text-muted">
                  <Mixed text={it.meaning} />
                </div>
              )}
            </div>
          ))}
        </div>
      );
    case "compare":
      return (
        <div className="space-y-2">
          <p className="text-sm text-muted">Devanagari above, Sharada below.</p>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-11">
            {block.items.map((it) => (
              <div key={it.iast} className="overflow-hidden rounded-xl border border-border bg-card text-center">
                <div className="border-b border-border py-1.5 text-xl text-muted">{it.deva}</div>
                <div className="sharada py-2 text-4xl leading-snug">{it.sharada}</div>
                <div className="pb-2 text-sm font-medium">{it.iast}</div>
              </div>
            ))}
          </div>
        </div>
      );
    case "words":
      return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {block.items.map((it) => (
            <Card key={it.iast} item={it} />
          ))}
        </div>
      );
    case "numbers":
      return (
        <div className="grid grid-cols-5 gap-3">
          {block.items.map((it) => (
            <div key={it.iast} className="rounded-xl border border-border bg-card px-2 py-3 text-center">
              <div className="sharada text-5xl leading-snug">{it.sharada}</div>
              <div className="font-medium">{it.iast}</div>
              <div className="text-sm italic text-muted">{it.kashmiri}</div>
            </div>
          ))}
        </div>
      );
    case "reading":
      return (
        <section className="space-y-3 rounded-2xl border border-border bg-card p-5 sm:p-6">
          <h3 className="text-sm font-medium uppercase tracking-wide text-muted">{block.title}</h3>
          {block.lines.map((line) => (
            <details key={line.iast} className="group rounded-lg px-2 py-2 open:bg-accent-soft">
              <summary className="cursor-pointer list-none">
                <span className="sharada block break-words text-[1.7rem] leading-relaxed sm:text-4xl" lang="sa-Shrd">
                  {line.sharada}
                </span>
                <span className="text-sm text-accent underline group-open:hidden">Show reading</span>
              </summary>
              <p className="mt-1 break-words text-lg">{line.iast}</p>
              <p className="break-words text-muted">{line.deva}</p>
            </details>
          ))}
        </section>
      );
  }
}

export default async function LessonPage(props: PageProps<"/lessons/[slug]">) {
  const { slug } = await props.params;
  const lesson = LESSON_BY_SLUG.get(slug);
  if (!lesson) notFound();
  const index = LESSONS.indexOf(lesson);
  const prev = LESSONS[index - 1];
  const next = LESSONS[index + 1];
  const writeSet = LESSON_WRITE_SET[lesson.slug];
  const writeStart = writeSet && WRITE_ITEMS.find((i) => i.set === writeSet);

  return (
    <article className="space-y-6">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "LearningResource",
            name: `Lesson ${index + 1}: ${lesson.title}`,
            description: lesson.summary,
            url: absoluteUrl(`/lessons/${lesson.slug}/`),
            inLanguage: "en",
            isAccessibleForFree: true,
            educationalLevel: "Beginner",
            learningResourceType: "Lesson",
            teaches: `Sharada script: ${lesson.title.toLowerCase()}`,
            position: index + 1,
            isPartOf: { "@type": "Course", name: "Learn to read the Sharada script", url: absoluteUrl("/lessons/") },
          },
          breadcrumbs([
            ["Lessons", "/lessons/"],
            [lesson.title, `/lessons/${lesson.slug}/`],
          ]),
        ]}
      />
      <nav className="text-sm text-muted">
        <Link href="/lessons/" className="hover:text-foreground">
          ← All lessons
        </Link>
      </nav>
      <header className="space-y-2">
        <p className="text-sm font-medium uppercase tracking-wide text-accent">
          Lesson {index + 1} of {LESSONS.length}
        </p>
        <h1 className="flex flex-wrap items-baseline gap-3 text-3xl font-bold tracking-tight sm:text-4xl">
          {lesson.title}
          <span className="sharada text-3xl font-normal text-accent sm:text-4xl">{iastToSharada(lesson.native)}</span>
        </h1>
        <p className="max-w-3xl text-lg text-muted">{lesson.summary}</p>
      </header>

      {lesson.blocks.map((b, i) => (
        <BlockView key={i} block={b} />
      ))}

      {writeStart && (
        <Link
          href={`/write/${writeStart.slug}/`}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-card px-4 font-medium hover:border-accent"
        >
          ✍︎ Practise writing these <span className="sharada text-2xl">{writeStart.sharada}</span>
        </Link>
      )}

      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-2xl font-semibold">Check yourself</h2>
        <LessonQuiz items={lesson.quiz.items.map(({ sharada, iast, deva }) => ({ sharada, iast, deva }))} mode={lesson.quiz.mode} />
      </section>

      <nav className="flex justify-between gap-4 border-t border-border pt-6">
        {prev ? (
          <Link href={`/lessons/${prev.slug}/`} className="hover:text-accent">
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/lessons/${next.slug}/`} className="rounded-lg bg-accent px-5 py-2 font-medium text-white hover:opacity-90 dark:text-black">
            Next: {next.title} →
          </Link>
        ) : (
          <Link href="/practice/" className="rounded-lg bg-accent px-5 py-2 font-medium text-white hover:opacity-90 dark:text-black">
            Keep practising →
          </Link>
        )}
      </nav>
    </article>
  );
}
