import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Transliterator } from "@/components/Transliterator";
import { iastToSharada } from "@/lib/transliterate";

export const metadata: Metadata = {
  title: "Transliterate",
  description: "Convert Roman (IAST) or Devanagari text to Sharada script, in your browser. Copy it or save it as an image.",
};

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
