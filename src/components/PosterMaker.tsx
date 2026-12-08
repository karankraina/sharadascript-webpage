"use client";

import { useEffect, useRef, useState } from "react";
import { canvasFonts, loadCanvasFonts } from "@/lib/canvasFonts";
import { nameToSharada } from "@/lib/names";
import { FRAMES, SIZES, exportPoster, renderPoster, type Frame } from "@/lib/poster";
import { SITE } from "@/lib/site";
import { convertAll, detectScript } from "@/lib/transliterate";

type Mode = "text" | "name";

const SAMPLES: Record<Mode, string[]> = {
  text: ["oṃ namaḥ śivāya", "śāradā", "kaśmīra", "sarasvatī", "ॐ स्वस्ति"],
  name: ["Karan Raina", "Surbhi Tickoo", "Raksha Raina"],
};

const host = new URL(SITE.url).host;
const fonts = canvasFonts;

/**
 * Number that changes whenever drawing should (re)happen: 0 = not yet, 1 = font loaded or gave up
 * waiting (draw with a fallback rather than show nothing), 2 = font arrived late, redraw.
 */
function useFontsReady() {
  const [ready, setReady] = useState(0);
  useEffect(() => {
    let alive = true;
    const timer = setTimeout(() => alive && setReady((r) => r || 1), 4000);
    loadCanvasFonts().then((ok) => {
      if (!alive) return;
      clearTimeout(timer);
      setReady((r) => (ok && r ? 2 : 1));
    });
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, []);
  return ready;
}

function FrameThumb({ frame, text, selected, onSelect, ready }: { frame: Frame; text: string; selected: boolean; onSelect: () => void; ready: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (ready && ref.current) renderPoster(ref.current, { ...fonts(), sharada: text, frame, w: 240, h: 240 });
  }, [ready, text, frame]);
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`shrink-0 overflow-hidden rounded-xl border-2 text-center transition ${selected ? "border-accent" : "border-transparent hover:border-border"}`}
    >
      <canvas ref={ref} className="block h-24 w-24 sm:h-28 sm:w-28" aria-hidden />
      <span className="block bg-card px-1 py-1 text-xs">{frame.name}</span>
    </button>
  );
}

function slugify(s: string) {
  return (
    s
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 40) || "sharada"
  );
}

export function PosterMaker({ mode }: { mode: Mode }) {
  const [input, setInput] = useState(SAMPLES[mode][0]);
  const [frameId, setFrameId] = useState(mode === "name" ? "gold" : "birch");
  const [sizeId, setSizeId] = useState("square");
  const [showCaption, setShowCaption] = useState(true);
  const [showMark, setShowMark] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  // What to draw.
  let sharada: string;
  let caption: string;
  let reading: string;
  let romanForFile: string;
  if (mode === "name") {
    const n = nameToSharada(input);
    sharada = n.sharada;
    caption = input.trim();
    reading = n.deva;
    romanForFile = n.input === "english" ? input : convertAll(n.sharada).iast;
  } else {
    const all = convertAll(input);
    sharada = all.sharada;
    caption = detectScript(input) === "iast" ? input.trim() : all.iast;
    reading = all.devanagari;
    romanForFile = all.iast;
  }

  const ready = useFontsReady();
  const frame = FRAMES.find((f) => f.id === frameId)!;
  const size = SIZES.find((s) => s.id === sizeId)!;

  useEffect(() => {
    if (!ready || !canvas.current) return;
    renderPoster(canvas.current, {
      ...fonts(),
      sharada,
      caption: showCaption ? caption : undefined,
      mark: showMark ? host : undefined,
      frame,
      w: size.w,
      h: size.h,
    });
  }, [ready, sharada, caption, showCaption, showMark, frame, size]);

  const fileName = (ext: string) => `sharada-${slugify(romanForFile)}.${ext}`;

  const download = async (format: "png" | "pdf") => {
    if (!canvas.current) return;
    setBusy(format);
    try {
      const blob = await exportPoster(canvas.current, format, size.page);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName(format);
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
    } finally {
      setBusy(null);
    }
  };

  const [canShare, setCanShare] = useState(false);
  useEffect(() => {
    const probe = new File([""], "x.png", { type: "image/png" });
    // Feature detection must run in the browser, after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCanShare(!!navigator.canShare?.({ files: [probe] }));
  }, []);

  const share = async () => {
    if (!canvas.current) return;
    setBusy("share");
    try {
      const blob = await exportPoster(canvas.current, "png");
      await navigator.share({ files: [new File([blob], fileName("png"), { type: "image/png" })], title: caption });
    } catch {
      // cancelled by the user
    } finally {
      setBusy(null);
    }
  };

  const chip = (on: boolean) =>
    `min-h-11 rounded-full border px-4 py-1.5 text-sm ${on ? "border-accent bg-accent-soft text-accent" : "border-border bg-card hover:border-accent"}`;
  const primary = "min-h-11 rounded-lg bg-accent px-5 py-2 font-medium text-white hover:opacity-90 disabled:opacity-50 dark:text-black";

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="space-y-6">
        <div className="space-y-2">
          <label htmlFor="poster-input" className="text-sm font-medium uppercase tracking-wide text-muted">
            {mode === "name" ? "Your name" : "Your text"}
          </label>
          {mode === "name" ? (
            <input
              id="poster-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              autoComplete="off"
              autoCapitalize="words"
              spellCheck={false}
              placeholder="e.g. Karan Raina"
              className="w-full rounded-xl border border-border bg-card p-4 text-2xl outline-none focus:border-accent"
            />
          ) : (
            <textarea
              id="poster-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={3}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              placeholder="Type in Roman (IAST), Devanagari or Sharada"
              className="w-full rounded-xl border border-border bg-card p-4 text-2xl outline-none focus:border-accent"
            />
          )}
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="text-muted">Try:</span>
            {SAMPLES[mode].map((s) => (
              <button key={s} type="button" onClick={() => setInput(s)} className="rounded-full border border-border px-3 py-1 hover:border-accent">
                {s}
              </button>
            ))}
          </div>
          {mode === "name" ? (
            <p className="rounded-lg bg-accent-soft px-4 py-3 text-sm">
              Read as <strong className="text-base">{reading || "…"}</strong>. Not quite right? English spelling is
              ambiguous, so type your name in Devanagari (e.g. करण) for an exact spelling.
            </p>
          ) : (
            <p className="text-sm text-muted">
              Devanagari: <span className="text-foreground">{reading}</span>
            </p>
          )}
        </div>

        <fieldset className="min-w-0 space-y-2">
          <legend className="mb-2 text-sm font-medium uppercase tracking-wide text-muted">Frame</legend>
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
            {FRAMES.map((f) => (
              <FrameThumb key={f.id} frame={f} text={sharada} ready={ready} selected={f.id === frameId} onSelect={() => setFrameId(f.id)} />
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-2 text-sm font-medium uppercase tracking-wide text-muted">Size</legend>
          <div className="flex flex-wrap gap-2">
            {SIZES.map((s) => (
              <button key={s.id} type="button" aria-pressed={s.id === sizeId} onClick={() => setSizeId(s.id)} className={chip(s.id === sizeId)}>
                {s.name}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="flex flex-wrap gap-2">
          <legend className="mb-2 text-sm font-medium uppercase tracking-wide text-muted">Show</legend>
          <button type="button" aria-pressed={showCaption} onClick={() => setShowCaption((v) => !v)} className={chip(showCaption)}>
            {showCaption ? "✓ " : ""}
            {mode === "name" ? "Name in English" : "Reading"}
          </button>
          <button type="button" aria-pressed={showMark} onClick={() => setShowMark((v) => !v)} className={chip(showMark)}>
            {showMark ? "✓ " : ""}
            {host}
          </button>
        </fieldset>
      </div>

      <div className="space-y-4 lg:sticky lg:top-20 lg:self-start">
        <div className="flex justify-center rounded-2xl border border-border bg-card p-3">
          <canvas
            ref={canvas}
            role="img"
            aria-label={`Preview: ${caption} in Sharada on the ${frame.name} frame`}
            className="h-auto max-h-[70svh] w-auto max-w-full rounded-lg shadow-md"
            style={{ aspectRatio: `${size.w} / ${size.h}` }}
          />
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          <button type="button" className={primary} disabled={!ready || !!busy} onClick={() => download("png")}>
            {busy === "png" ? "Saving…" : "Download PNG"}
          </button>
          <button type="button" className={primary} disabled={!ready || !!busy} onClick={() => download("pdf")}>
            {busy === "pdf" ? "Saving…" : "Download PDF"}
          </button>
          {canShare && (
            <button
              type="button"
              className="min-h-11 rounded-lg border border-border bg-card px-5 py-2 font-medium hover:border-accent disabled:opacity-50"
              disabled={!ready || !!busy}
              onClick={share}
            >
              Share
            </button>
          )}
        </div>
        <p className="text-center text-xs text-muted">
          {size.w} × {size.h} px{size.page ? " · PDF is A4" : ""}. Made in your browser; nothing is uploaded.
        </p>
      </div>
    </div>
  );
}
