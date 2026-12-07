import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { Transliterator } from "@/components/Transliterator";
import { iastToSharada } from "@/lib/transliterate";

export const metadata = pageMeta({
  title: "Transliterate",
  description: "Free Sharada transliterator: convert Roman (IAST) or Devanagari (शारदा लिपि) to the Sharada script in your browser. Copy it or save it as an image.",
  path: "/transliterate/",
  og: "transliterate",
});

export default function TransliteratePage() {
  return (
    <>
      <PageHeader title="Transliterate" native={iastToSharada("lipyantaraṇa")}>
        Type in Roman (IAST) or Devanagari and see it in Sharada. Everything happens in your browser;
        nothing you type leaves your device.
      </PageHeader>
      <Transliterator />
    </>
  );
}
