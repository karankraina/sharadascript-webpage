import type { MetadataRoute } from "next";
import { READY_OCCASIONS } from "@/lib/greetings/occasions";
import { LESSONS } from "@/lib/lessons";
import { LETTERS } from "@/lib/sharada";
import { SITE } from "@/lib/site";
import { WRITE_ITEMS } from "@/lib/writing";

export const dynamic = "force-static";

/** Build date: the whole site is regenerated on every deploy. */
const lastModified = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: new URL(path, SITE.url).toString(),
    lastModified,
    changeFrequency: "monthly",
    priority,
  });
  return [
    entry("/", 1),
    entry("/lessons/", 0.9),
    ...LESSONS.map((l) => entry(`/lessons/${l.slug}/`, 0.8)),
    entry("/letters/", 0.8),
    entry("/create/name/", 0.8),
    entry("/greetings/", 0.9),
    ...READY_OCCASIONS.map((o) => entry(`/greetings/${o.slug}/`, 0.8)),
    entry("/create/", 0.7),
    entry("/transliterate/", 0.7),
    entry("/write/", 0.7),
    entry("/practice/", 0.6),
    entry("/syllables/", 0.6),
    entry("/history/", 0.6),
    entry("/resources/", 0.5),
    entry("/privacy/", 0.2),
    entry("/terms/", 0.2),
    ...LETTERS.map((l) => entry(`/letters/${l.slug}/`, 0.5)),
    ...WRITE_ITEMS.map((i) => entry(`/write/${i.slug}/`, 0.3)),
  ];
}
