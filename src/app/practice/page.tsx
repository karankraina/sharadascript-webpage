import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Quiz } from "@/components/Quiz";

export const metadata: Metadata = {
  title: "Practice",
  description: "Quick, anonymous Sharada quizzes: read letters, find letters, match Devanagari.",
};

export default function PracticePage() {
  return (
    <>
      <PageHeader title="Practice" native="𑆃𑆨𑇀𑆪𑆳𑆱">
        Short quizzes to help the letters stick. Nothing is saved: your score lasts only until you
        leave the page.
      </PageHeader>
      <Quiz />
    </>
  );
}
