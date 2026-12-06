import { Fragment } from "react";

const SHARADA_RUN = /([\u{11180}-\u{111DF}◌]+(?:[\s‌‍]*[\u{11180}-\u{111DF}]+)*)/u;

/** Renders text, putting runs of Sharada characters in the Satisar font. */
export function Mixed({ text, className = "text-[1.3em]" }: { text: string; className?: string }) {
  const parts = text.split(SHARADA_RUN);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <span key={i} className={`sharada ${className}`}>
            {p}
          </span>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}
