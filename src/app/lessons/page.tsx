import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { LESSONS } from "@/lib/lessons";
import { SITE } from "@/lib/site";
import { iastToSharada } from "@/lib/transliterate";

export const metadata: Metadata = {
  title: "Lessons",
  description: "Nine short beginner lessons in reading Sharada, from the vowels to reading a real verse.",
};

export default function LessonsPage() {
  return (
    <>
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
