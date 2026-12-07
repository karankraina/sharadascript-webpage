import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { Quiz } from "@/components/Quiz";

export const metadata = pageMeta({
  title: "Practice",
  description: "Free Sharada script quizzes: read letters, find letters, match Devanagari, tricky look-alikes. Anonymous, nothing saved.",
  path: "/practice/",
  og: "practice",
});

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
