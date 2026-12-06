import Link from "next/link";
import { type Letter, display } from "@/lib/sharada";

export function LetterTile({ letter }: { letter: Letter }) {
  return (
    <Link
      href={`/letters/${letter.slug}/`}
      className="group flex flex-col items-center rounded-xl border border-border bg-card px-2 pb-2 pt-3 transition hover:-translate-y-0.5 hover:border-accent hover:shadow-sm"
    >
      <span className="sharada text-4xl leading-tight group-hover:text-accent">{display(letter)}</span>
      <span className="mt-1 text-sm font-medium">{letter.iast || " "}</span>
      <span className="text-xs text-muted">{letter.deva || " "}</span>
    </Link>
  );
}
