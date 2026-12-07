import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { PosterMaker } from "@/components/PosterMaker";
import { iastToSharada } from "@/lib/transliterate";

export const metadata = pageMeta({
  title: "Your name in Sharada",
  description: "See your name written in the Sharada script of Kashmir. Type it in English or Devanagari, pick a frame and download it as an image or PDF.",
  path: "/create/name/",
  og: "name",
});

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
