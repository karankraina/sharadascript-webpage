import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { PosterMaker } from "@/components/PosterMaker";
import { iastToSharada } from "@/lib/transliterate";

export const metadata: Metadata = {
  title: "Your name in Sharada",
  description: "Type your name and get it written in the Sharada script on a frame, as an image or PDF.",
};

export default function NamePage() {
  return (
    <>
      <PageHeader title="Your name in Sharada" native={iastToSharada("nāma")}>
        Type your name the way you normally spell it in English, or in Devanagari for an exact spelling. Pick a
        frame and download it. For longer text, use the{" "}
        <Link href="/create/" className="text-accent underline">
          image maker
        </Link>
        .
      </PageHeader>
      <PosterMaker mode="name" />
    </>
  );
}
