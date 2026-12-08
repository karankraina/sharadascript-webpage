import type { Metadata } from "next";
import { ogImage } from "./og";
import { SITE } from "./site";

/**
 * Complete metadata for one page: title, description, canonical URL, Open Graph and Twitter tags,
 * and its social preview image. Every page should use this so no tags are inherited by mistake.
 */
export function pageMeta({
  title,
  description,
  path,
  og,
  absoluteTitle = false,
  keywords,
}: {
  title: string;
  description: string;
  /** Route with trailing slash, e.g. "/lessons/vowels/". */
  path: string;
  /** Key of the preview image in OG_CARDS (src/lib/og.ts). */
  og: string;
  /** Use the title as is, without " · Learn Sharada". */
  absoluteTitle?: boolean;
  /** Extra keywords for this page, added to the site-wide list. */
  keywords?: string[];
}): Metadata {
  const full = absoluteTitle ? title : `${title} · ${SITE.name}`;
  const image = { url: ogImage(og), width: 1200, height: 630, alt: full };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    ...(keywords && { keywords: [...keywords, ...SITE.keywords] }),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: "en_GB",
      url: path,
      title: full,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", creator: SITE.twitterHandle, title: full, description, images: [image] },
  };
}

const abs = (path: string) => new URL(path, SITE.url).toString();

/** schema.org BreadcrumbList for a page, e.g. [["Lessons", "/lessons/"], ["Vowels", "/lessons/vowels/"]]. */
export function breadcrumbs(items: [name: string, path: string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"] as [string, string], ...items].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: abs(path),
    })),
  };
}

export const websiteLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE.name,
  alternateName: ["Sharada script", "Śāradā", "शारदा लिपि", "Sharda script"],
  url: abs("/"),
  description: SITE.description,
  inLanguage: "en",
  isAccessibleForFree: true,
  keywords: SITE.keywords.join(", "),
  about: [
    { "@type": "Thing", name: "Sharada script", sameAs: "https://en.wikipedia.org/wiki/Sharada_script" },
    { "@type": "Thing", name: "Kashmiri Pandits", sameAs: "https://en.wikipedia.org/wiki/Kashmiri_Pandits" },
    { "@type": "Language", name: "Kashmiri", sameAs: "https://en.wikipedia.org/wiki/Kashmiri_language" },
  ],
  author: { "@type": "Person", name: SITE.guideAuthor, url: SITE.twitterUrl, sameAs: [SITE.twitterUrl] },
});

export const educationalOrgLd = () => ({
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: SITE.name,
  url: abs("/"),
  logo: abs("/icons/icon-512.png"),
});

export { abs as absoluteUrl };
