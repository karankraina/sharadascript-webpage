import type { MetadataRoute } from "next";
import { LESSONS } from "@/lib/lessons";
import { NAV, SITE } from "@/lib/site";
import { LETTERS } from "@/lib/sharada";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...NAV.map((n) => n.href),
    ...LESSONS.map((l) => `/lessons/${l.slug}/`),
    ...LETTERS.map((l) => `/letters/${l.slug}/`),
  ];
  return paths.map((p) => ({ url: new URL(p, SITE.url).toString() }));
}
