import Link from "next/link";
import { GreetingMaker } from "@/components/GreetingMaker";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { READY_OCCASIONS } from "@/lib/greetings/occasions";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { devanagariToSharada } from "@/lib/transliterate";

export const metadata = pageMeta({
  title: "Greeting cards in Sharada",
  description:
    "Make greeting cards written in the Sharada script of Kashmir: Herath, Navreh, Gor Punim, Ashtami, Purnima, Vohrvodh, Kahnethar, weddings and Mekhal. Add your names, download or share to WhatsApp.",
  path: "/greetings/",
  og: "greetings",
  keywords: ["Herath Mubarak", "Navreh Mubarak", "Kashmiri Pandit greetings", "Kashmiri greeting cards", "Vohrvodh Mubarak", "Gor Punim", "Sharada greeting card"],
});

export default function GreetingsPage() {
  return (
    <div className="space-y-12">
      <JsonLd data={breadcrumbs([["Greeting cards", "/greetings/"]])} />
      <PageHeader title="Greeting cards" native={devanagariToSharada("शुभाशयाः")}>
        Pick an occasion and a greeting, add your names, and download a card written in Sharada, the script of
        Kashmir. Share it straight to WhatsApp.
      </PageHeader>
      <GreetingMaker initial="herath" />
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Cards for every occasion</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {READY_OCCASIONS.map((o) => (
            <Link key={o.slug} href={`/greetings/${o.slug}/`} className="group rounded-2xl border border-border bg-card p-5 hover:border-accent">
              <div className="sharada text-3xl text-accent" lang="sa-Shrd">
                {o.glyph}
              </div>
              <h3 className="mt-2 font-semibold group-hover:text-accent">
                {o.name}
                {o.aka && <span className="font-normal text-muted"> · {o.aka}</span>}
              </h3>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
