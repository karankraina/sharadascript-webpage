import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { PosterMaker } from "@/components/PosterMaker";
import { iastToSharada } from "@/lib/transliterate";

export const metadata = pageMeta({
  title: "Create an image",
  description: "Write any text in the Sharada script on birch bark, gold on black and other frames, and download it as a PNG image or PDF. Free, in your browser.",
  path: "/create/",
  og: "create",
});

export default function CreatePage() {
  return (
    <>
      <PageHeader title="Create" native={iastToSharada("racanā")}>
        Type a word, a mantra or a line of verse and see it in Sharada on a frame of your choice. Download
        it as an image to share, or as a PDF to print. Want your name?{" "}
        <Link href="/create/name/" className="text-accent underline">
          Make a name card
        </Link>
        , or a{" "}
        <Link href="/greetings/" className="text-accent underline">
          greeting card
        </Link>
        .
      </PageHeader>
      <PosterMaker mode="text" />
    </>
  );
}
