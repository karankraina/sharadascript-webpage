import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TracingPad } from "@/components/TracingPad";
import { WRITE_BY_SLUG, WRITE_ITEMS, WRITE_SETS } from "@/lib/writing";

export const dynamicParams = false;

export function generateStaticParams() {
  return WRITE_ITEMS.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata(props: PageProps<"/write/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const item = WRITE_BY_SLUG.get(slug);
  if (!item) return {};
  return pageMeta({
    title: `Write ${item.iast} (${item.deva}) in Sharada`,
    description: `Practise writing ${item.iast} (${item.deva}) in the Sharada script: trace ${item.sharada} with your finger, a stylus or the mouse, then write it from memory.`,
    path: `/write/${item.slug}/`,
    og: item.letterSlug ? `letter-${item.letterSlug}` : "write",
  });
}

export default async function WriteItemPage(props: PageProps<"/write/[slug]">) {
  const { slug } = await props.params;
  const item = WRITE_BY_SLUG.get(slug);
  if (!item) notFound();
  const inSet = WRITE_ITEMS.filter((i) => i.set === item.set);
  const index = inSet.indexOf(item);
  const prev = inSet[index - 1];
  const next = inSet[index + 1];
  const set = WRITE_SETS.find((s) => s.id === item.set)!;

  return (
    <article className="space-y-5">
      <JsonLd
        data={breadcrumbs([
          ["Write", "/write/"],
          [item.iast, `/write/${item.slug}/`],
        ])}
      />
      <nav className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
        <Link href="/write/" className="hover:text-foreground">
          ← All letters
        </Link>
        <span>
          {set.title} · {index + 1} of {inSet.length}
        </span>
      </nav>

      <header className="flex items-baseline justify-center gap-3 text-center">
        <h1 className="text-3xl font-bold">{item.iast}</h1>
        <span className="text-2xl text-muted">{item.deva}</span>
        <span className="sharada text-3xl text-accent">{item.sharada}</span>
      </header>

      {/* key: a fresh, empty pad for every letter */}
      <TracingPad key={item.slug} glyph={item.sharada} label={item.iast} />

      <nav className="mx-auto flex max-w-lg items-center justify-between gap-3 border-t border-border pt-4">
        {prev ? (
          <Link href={`/write/${prev.slug}/`} className="flex min-h-11 items-center gap-2 hover:text-accent">
            ← <span className="sharada text-2xl">{prev.sharada}</span> {prev.iast}
          </Link>
        ) : (
          <span />
        )}
        {item.letterSlug && (
          <Link href={`/letters/${item.letterSlug}/`} className="text-sm text-muted underline hover:text-foreground">
            About this letter
          </Link>
        )}
        {next ? (
          <Link href={`/write/${next.slug}/`} className="flex min-h-11 items-center gap-2 rounded-lg bg-accent px-4 font-medium text-white hover:opacity-90 dark:text-black">
            {next.iast} <span className="sharada text-2xl">{next.sharada}</span> →
          </Link>
        ) : (
          <Link href="/write/" className="flex min-h-11 items-center rounded-lg bg-accent px-4 font-medium text-white hover:opacity-90 dark:text-black">
            Done →
          </Link>
        )}
      </nav>
    </article>
  );
}
