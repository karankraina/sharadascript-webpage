"use client";

import { useEffect, useRef, useState } from "react";
import { canvasFonts, loadCanvasFonts } from "@/lib/canvasFonts";
import { DESIGN_BY_ID, type GreetingDesign } from "@/lib/greetings/designs";
import { OCCASION_BY_SLUG, READY_OCCASIONS, sharadaOf, type Occasion } from "@/lib/greetings/occasions";
import { renderGreeting } from "@/lib/greetings/render";
import { nameToSharada } from "@/lib/names";
import { SIZES, exportPoster } from "@/lib/poster";
import { SITE } from "@/lib/site";

const host = new URL(SITE.url).host;
/** Greeting cards: no "wide"; story first because most cards go to WhatsApp status. */
const CARD_SIZES = ["square", "story", "portrait", "a4"].map((id) => SIZES.find((s) => s.id === id)!);

/** 0 = waiting for the font, 1 = draw, 2 = font arrived late: redraw (see PosterMaker). */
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

function slugify(s: string) {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
}

interface Content {
  greeting: string;
  reading?: string;
  from?: { sharada: string; typed: string };
  mark?: string;
}

function DesignThumb({ design, content, selected, onSelect, ready }: { design: GreetingDesign; content: Content; selected: boolean; onSelect: () => void; ready: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    // Thumbnails show the greeting only: names would be unreadably small.
    if (ready && ref.current) renderGreeting(ref.current, { ...canvasFonts(), design, greeting: content.greeting, w: 240, h: 240 });
  }, [ready, design, content.greeting]);
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`shrink-0 overflow-hidden rounded-xl border-2 text-center transition ${selected ? "border-accent" : "border-transparent hover:border-border"}`}
    >
      <canvas ref={ref} className="block h-24 w-24 sm:h-28 sm:w-28" aria-hidden />
      <span className="block bg-card px-1 py-1 text-xs">{design.name}</span>
    </button>
  );
}

const GROUPS: { kind: Occasion["kind"]; label: string }[] = [
  { kind: "festival", label: "Festivals" },
  { kind: "monthly", label: "Every month" },
  { kind: "life", label: "Family occasions" },
];

export function GreetingMaker({ initial }: { initial: string }) {
  const [slug, setSlug] = useState(initial);
  const occasion = OCCASION_BY_SLUG.get(slug)!;
  const designs = occasion.designs.map((id) => DESIGN_BY_ID.get(id)!);
  const [wordingId, setWordingId] = useState(occasion.wordings[0].id);
  const [from, setFrom] = useState("");
  const [designId, setDesignId] = useState(designs[0].id);

  /** Switch occasion: its first wording and design, keeping the names typed so far. */
  const pick = (o: Occasion) => {
    setSlug(o.slug);
    setWordingId(o.wordings[0].id);
    setDesignId(o.designs[0]);
  };
  const [sizeId, setSizeId] = useState("square");
  const [showReading, setShowReading] = useState(true);
  const [showTyped, setShowTyped] = useState(true);
  const [showMark, setShowMark] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const ready = useFontsReady();

  const wording = occasion.wordings.find((w) => w.id === wordingId)!;
  const design = DESIGN_BY_ID.get(designId)!;
  const size = CARD_SIZES.find((s) => s.id === sizeId)!;
  const fromName = from.trim() ? nameToSharada(from) : null;

  const content: Content = {
    greeting: sharadaOf(wording),
    reading: showReading ? `${wording.deva} · ${wording.roman}` : undefined,
    from: fromName ? { sharada: fromName.sharada, typed: showTyped ? from.trim() : "" } : undefined,
    mark: showMark ? host : undefined,
  };

  useEffect(() => {
    if (!ready || !canvas.current) return;
    renderGreeting(canvas.current, { ...canvasFonts(), design, w: size.w, h: size.h, ...content });
    // content is rebuilt every render; its parts are the real dependencies
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, design, size, content.greeting, content.reading, content.from?.sharada, content.from?.typed, content.mark]);

  const fileName = (ext: string) => [slugify(wording.roman), from.trim() && slugify(from)].filter(Boolean).join("-") + `.${ext}`;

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
      await navigator.share({ files: [new File([blob], fileName("png"), { type: "image/png" })], title: wording.roman });
    } catch {
      // cancelled by the user
    } finally {
      setBusy(null);
    }
  };

  const chip = (on: boolean) =>
    `min-h-11 rounded-full border px-4 py-1.5 text-sm ${on ? "border-accent bg-accent-soft text-accent" : "border-border bg-card hover:border-accent"}`;
  const primary = "min-h-11 rounded-lg bg-accent px-5 py-2 font-medium text-white hover:opacity-90 disabled:opacity-50 dark:text-black";
  const label = "mb-2 text-sm font-medium uppercase tracking-wide text-muted";

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="space-y-6">
        <fieldset className="min-w-0 space-y-3">
          <legend className={label}>Occasion</legend>
          {GROUPS.map((g) => (
            <div key={g.kind}>
              <p className="mb-1.5 text-xs text-muted">{g.label}</p>
              <div className="flex flex-wrap gap-2">
                {READY_OCCASIONS.filter((o) => o.kind === g.kind).map((o) => (
                  <button key={o.slug} type="button" aria-pressed={o.slug === slug} onClick={() => pick(o)} className={chip(o.slug === slug)}>
                    {o.name}
                    {o.aka && <span className="ml-1 text-xs opacity-75">· {o.aka}</span>}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </fieldset>

        <fieldset className="min-w-0">
          <legend className={label}>Greeting</legend>
          <div className="flex flex-col gap-2">
            {occasion.wordings.map((w) => (
              <button
                key={w.id}
                type="button"
                aria-pressed={w.id === wordingId}
                onClick={() => setWordingId(w.id)}
                className={`rounded-xl border px-4 py-3 text-left ${w.id === wordingId ? "border-accent bg-accent-soft" : "border-border bg-card hover:border-accent"}`}
              >
                <span className="text-xs font-medium uppercase tracking-wide text-muted">{w.label}</span>
                <span className="sharada block text-2xl" lang="sa-Shrd">
                  {sharadaOf(w)}
                </span>
                <span className="block text-sm text-muted">
                  {w.deva} · {w.roman}
                </span>
              </button>
            ))}
          </div>
        </fieldset>

        <div className="space-y-2">
          <label htmlFor="greeting-from" className={label}>
            From (optional)
          </label>
          <input
            id="greeting-from"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            autoComplete="off"
            autoCapitalize="words"
            spellCheck={false}
            placeholder="e.g. Karan & Surbhi Raina"
            className="w-full rounded-xl border border-border bg-card p-4 text-xl outline-none focus:border-accent"
          />
          {fromName && (
            <p className="rounded-lg bg-accent-soft px-4 py-3 text-sm">
              Written as <span className="sharada text-lg">{fromName.sharada}</span>, read as{" "}
              <strong>{fromName.deva}</strong>. Not quite right? Type the names in Devanagari for an exact spelling.
            </p>
          )}
        </div>

        <fieldset className="min-w-0 space-y-2">
          <legend className={label}>Design</legend>
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
            {designs.map((d) => (
              <DesignThumb key={d.id} design={d} content={content} ready={ready} selected={d.id === designId} onSelect={() => setDesignId(d.id)} />
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className={label}>Size</legend>
          <div className="flex flex-wrap gap-2">
            {CARD_SIZES.map((s) => (
              <button key={s.id} type="button" aria-pressed={s.id === sizeId} onClick={() => setSizeId(s.id)} className={chip(s.id === sizeId)}>
                {s.id === "story" ? "Story / status" : s.name}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="flex flex-wrap gap-2">
          <legend className={label}>Show</legend>
          <button type="button" aria-pressed={showReading} onClick={() => setShowReading((v) => !v)} className={chip(showReading)}>
            {showReading ? "✓ " : ""}Reading
          </button>
          <button type="button" aria-pressed={showTyped} onClick={() => setShowTyped((v) => !v)} className={chip(showTyped)}>
            {showTyped ? "✓ " : ""}Names in English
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
            aria-label={`Preview: ${wording.roman}${from.trim() ? ` from ${from.trim()}` : ""}, ${design.name} design`}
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
