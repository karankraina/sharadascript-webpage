import { PlayButton } from "@/components/PlayButton";
import { SITE } from "@/lib/site";

const FEATURES = [
  { glyph: "𑆃", title: "Works offline", text: "Every lesson, letter and tool is built in. No signal, no problem." },
  { glyph: "𑆑", title: "Write with your finger", text: "Trace each letter with a traditional reed-nib brush." },
  { glyph: "𑆤", title: "Your name in Sharada", text: "Save it as an image or PDF, or share it straight to WhatsApp." },
  { glyph: "𑆯", title: "Free, no ads", text: "No sign-up, nothing to buy. Just learning." },
];

/** "Get the app" band for the Learn Sharada Android app. Hidden inside the app (see layout.tsx). */
export function AppPromo() {
  return (
    <section
      aria-labelledby="app-promo"
      className="hide-in-app relative overflow-hidden rounded-3xl border border-accent/40 bg-gradient-to-br from-accent-soft via-card to-accent-soft p-6 sm:p-10"
    >
      {/* Large faint letters in the background. */}
      <div aria-hidden className="sharada pointer-events-none absolute -right-6 -top-10 select-none text-[12rem] leading-none text-accent opacity-[0.07] sm:text-[16rem]">
        𑆯𑆳
      </div>

      <div className="relative grid items-center gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, a 64px icon */}
            <img src="/icons/icon-192.png" alt="" width={56} height={56} className="h-14 w-14 rounded-2xl shadow-md" />
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white dark:text-black">
              New · Android app
            </span>
          </div>
          <div className="space-y-3">
            <h2 id="app-promo" className="text-3xl font-bold tracking-tight sm:text-4xl">
              Carry Sharada in your pocket
            </h2>
            <p className="max-w-xl text-lg text-muted">
              Everything on this site, in an app that works even without internet. Learn a letter on the bus, trace it
              in a waiting room, or make a name card for someone you love, wherever you are.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <li key={f.title} className="flex gap-3">
                <span aria-hidden className="sharada flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-card text-2xl text-accent shadow-sm">
                  {f.glyph}
                </span>
                <span>
                  <strong className="block">{f.title}</strong>
                  <span className="text-sm text-muted">{f.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <PlayButton href={SITE.appUrl} large />
            <span className="text-sm text-muted">Free · Android 8 or newer · about 7 MB</span>
          </div>
        </div>

        {/* A phone showing the tracing pad. */}
        <div aria-hidden className="mx-auto w-52 sm:w-60">
          <div className="relative rotate-3 rounded-[2.2rem] border-[7px] border-foreground/85 bg-background p-3 shadow-2xl transition hover:rotate-0">
            <div className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-foreground/20" />
            <div className="flex items-center gap-1.5 px-1 text-[11px] font-semibold">
              <span className="sharada text-accent">𑆯𑆳𑆫𑆢𑆳</span> Learn Sharada
            </div>
            <div className="mt-3 text-center text-xs text-muted">
              <span className="text-base font-bold text-foreground">ka</span> क
            </div>
            <div className="relative mt-2 aspect-square rounded-2xl border border-border bg-card">
              <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-border" />
              <div className="absolute inset-y-0 left-1/2 border-l border-dashed border-border" />
              <div className="sharada absolute inset-0 flex items-center justify-center text-[6.5rem] leading-none text-accent/25">𑆑</div>
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
                <path d="M24 30 L76 30 M50 30 L50 74" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" className="text-foreground/80" />
              </svg>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-1.5 text-center text-[10px]">
              <span className="rounded-md border border-border py-1">Undo</span>
              <span className="rounded-md border border-border py-1">Clear</span>
              <span className="rounded-md bg-accent py-1 font-semibold text-white dark:text-black">Check</span>
            </div>
          </div>
          <div className="relative -mt-6 ml-auto w-fit -rotate-2 rounded-full bg-foreground px-3 py-1.5 text-xs font-semibold text-background shadow-lg">
            ✓ Works offline
          </div>
        </div>
      </div>
    </section>
  );
}
