import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { WRITE_ITEMS, WRITE_SETS } from "@/lib/writing";
import { iastToSharada } from "@/lib/transliterate";

export const metadata = pageMeta({
  title: "Write",
  description: "Practise writing the Sharada script by hand: trace each letter with your finger, a stylus or the mouse, then write it from memory.",
  path: "/write/",
  og: "write",
});

export default function WritePage() {
  return (
    <>
      <PageHeader title="Write" native={iastToSharada("lekhana")}>
        Learn the shapes by hand. Pick a letter and trace over it with your finger, a stylus or the
        mouse. Then hide the guide and write it from memory. Nothing you draw leaves your device.
      </PageHeader>
      <div className="space-y-10">
        {WRITE_SETS.map((set) => (
          <section key={set.id} className="space-y-3">
            <div>
              <h2 className="text-xl font-semibold">{set.title}</h2>
              <p className="text-muted">{set.text}</p>
            </div>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10">
              {WRITE_ITEMS.filter((i) => i.set === set.id).map((i) => (
                <Link
                  key={i.slug}
                  href={`/write/${i.slug}/`}
                  className="group flex flex-col items-center rounded-xl border border-border bg-card px-1 pb-2 pt-3 transition hover:border-accent"
                >
                  <span className="sharada text-4xl leading-tight group-hover:text-accent">{i.sharada}</span>
                  <span className="mt-1 text-sm">{i.iast}</span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
