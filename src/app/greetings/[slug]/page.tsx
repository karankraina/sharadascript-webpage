import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GreetingMaker } from "@/components/GreetingMaker";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { OCCASION_BY_SLUG, READY_OCCASIONS } from "@/lib/greetings/occasions";
import { breadcrumbs, pageMeta } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return READY_OCCASIONS.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata(props: PageProps<"/greetings/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const o = OCCASION_BY_SLUG.get(slug);
  if (!o) return {};
  return pageMeta({
    title: o.title,
    description: o.description,
    path: `/greetings/${o.slug}/`,
    og: `greet-${o.slug}`,
    keywords: [`${o.name} Mubarak`, `${o.name} wishes`, `${o.name} greeting card`, `${o.name} images`, ...(o.aka ? [`${o.aka} wishes`] : []), "Kashmiri Pandit festival", "Sharada greeting card"],
  });
}

export default async function GreetingPage(props: PageProps<"/greetings/[slug]">) {
  const { slug } = await props.params;
  const o = OCCASION_BY_SLUG.get(slug);
  if (!o || !o.designs.length) notFound();
  return (
    <div className="space-y-10">
      <JsonLd data={breadcrumbs([["Greeting cards", "/greetings/"], [o.name, `/greetings/${o.slug}/`]])} />
      <PageHeader title={`${o.name} cards in Sharada`} native={o.glyph}>
        Pick a greeting, add your family&apos;s names and download a {o.name}
        {o.aka ? ` (${o.aka})` : ""} card written in Sharada, the script of Kashmir. Share it straight to WhatsApp.
      </PageHeader>
      <GreetingMaker initial={o.slug} />
      {o.about.length > 0 && (
        <section className="max-w-3xl space-y-3 rounded-2xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold">About {o.name}</h2>
          {o.about.map((p) => (
            <p key={p} className="text-muted">
              {p}
            </p>
          ))}
          <p className="text-muted">
            New to the script?{" "}
            <Link href="/lessons/" className="text-accent underline">
              Learn to read Sharada
            </Link>{" "}
            in nine short lessons.
          </p>
        </section>
      )}
    </div>
  );
}
