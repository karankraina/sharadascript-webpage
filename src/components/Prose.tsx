/** Readable long-form text (policies). */
export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-3xl space-y-4 text-lg leading-relaxed [&_a]:text-accent [&_a]:underline [&_h2]:pt-6 [&_h2]:text-2xl [&_h2]:font-semibold [&_h3]:pt-2 [&_h3]:text-lg [&_h3]:font-semibold [&_li]:ml-6 [&_li]:list-disc [&_ul]:space-y-1">
      {children}
    </div>
  );
}

