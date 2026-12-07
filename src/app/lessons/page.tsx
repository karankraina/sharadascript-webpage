import { absoluteUrl } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { LESSONS } from "@/lib/lessons";
import { SITE } from "@/lib/site";
import { iastToSharada } from "@/lib/transliterate";

export const metadata = pageMeta({
  title: "Lessons",
  description: "Learn to read the Sharada script (Śāradā) in nine free beginner lessons: vowels, consonants, vowel signs, conjuncts, numerals and a real verse.",
  path: "/lessons/",
  og: "lessons",
});

export default function LessonsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: "Learn to read the Sharada script",
          description:
            "Nine free beginner lessons in reading Sharada (Śāradā), the historic script of Kashmir: vowels, consonants, vowel signs, special forms, conjuncts, numerals and reading practice.",
          inLanguage: "en",
          isAccessibleForFree: true,
          educationalLevel: "Beginner",
          teaches: "Reading and writing the Sharada script",
          author: { "@type": "Person", name: SITE.guideAuthor },
          provider: { "@type": "Organization", name: SITE.name, url: absoluteUrl("/") },
          offers: { "@type": "Offer", category: "Free", price: 0, priceCurrency: "USD" },
          hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", courseWorkload: "PT2H" },
          hasPart: LESSONS.map((l, i) => ({
            "@type": "LearningResource",
            name: `Lesson ${i + 1}: ${l.title}`,
            url: absoluteUrl(`/lessons/${l.slug}/`),
          })),
        }}
      />
      <PageHeader title="Lessons" native={iastToSharada("pāṭha")}>
        Nine short lessons, from your first vowel to reading a real verse. Take them in order. Each
        one ends with a quick self-check, and nothing is saved. The lessons follow a hand-made
        beginner&apos;s guide by {SITE.guideAuthor}, which you can also{" "}
        <a className="text-accent underline" href={SITE.guidePdf} download>
          download as a PDF
        </a>
        .
      </PageHeader>
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {LESSONS.map((l, i) => (
          <li key={l.slug}>
            <Link
              href={`/lessons/${l.slug}/`}
              className="group flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition hover:border-accent hover:shadow-sm"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-sm font-medium text-accent">Lesson {i + 1}</span>
                <span className="sharada text-2xl text-muted">{iastToSharada(l.native)}</span>
              </div>
              <h2 className="mt-1 text-xl font-semibold group-hover:text-accent">{l.title}</h2>
              <p className="mt-1 text-muted">{l.summary}</p>
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
