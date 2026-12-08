"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { canvasFonts, loadCanvasFonts } from "@/lib/canvasFonts";
import { convertAll, detectScript, type Script } from "@/lib/transliterate";

const DIACRITICS = ["ā", "ī", "ū", "ṛ", "ṝ", "ḷ", "ṅ", "ñ", "ṭ", "ḍ", "ṇ", "ś", "ṣ", "ṃ", "ḥ"];

const SAMPLES = [
  { label: "śāradā", text: "śāradā" },
  { label: "namaskāra", text: "namaskāra" },
  { label: "kaśmīra", text: "kaśmīra" },
  { label: "ॐ नमः शिवाय", text: "ॐ नमः शिवाय" },
];

const SCRIPT_LABELS: Record<Script, string> = {
  iast: "Roman (IAST)",
  devanagari: "Devanagari",
  sharada: "Sharada",
};

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      disabled={!text}
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className="rounded-md border border-border px-3 py-1 text-sm hover:bg-accent-soft disabled:opacity-40"
    >
      {copied ? "Copied ✓" : "Copy"}
    </button>
  );
}

/** Renders Sharada text to a PNG with the Satisar font, so it looks right anywhere it's shared. */
async function downloadImage(text: string, dark: boolean) {
  const family = canvasFonts().sharadaFont;
  const size = 96;
  await loadCanvasFonts();
  const lines = text.split("\n");
  const measure = document.createElement("canvas").getContext("2d")!;
  measure.font = `${size}px ${family}`;
  const width = Math.max(...lines.map((l) => measure.measureText(l).width), 200);
  const lineHeight = size * 1.6;
  const pad = size * 0.6;
  const canvas = document.createElement("canvas");
  const scale = 2;
  canvas.width = (width + pad * 2) * scale;
  canvas.height = (lines.length * lineHeight + pad * 2) * scale;
  const ctx = canvas.getContext("2d")!;
  ctx.scale(scale, scale);
  ctx.fillStyle = dark ? "#16120e" : "#faf6ee";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = dark ? "#efe6d8" : "#2b2118";
  ctx.font = `${size}px ${family}`;
  ctx.textBaseline = "middle";
  lines.forEach((l, i) => ctx.fillText(l, pad, pad + lineHeight * (i + 0.5)));
  const a = document.createElement("a");
  a.download = "sharada.png";
  a.href = canvas.toDataURL("image/png");
  a.click();
}

export function Transliterator() {
  const [text, setText] = useState("śāradā");
  const input = useRef<HTMLTextAreaElement>(null);
  const from = detectScript(text);
  const out = convertAll(text);

  const insert = (s: string) => {
    const el = input.current;
    if (!el) return setText((t) => t + s);
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const next = text.slice(0, start) + s + text.slice(end);
    setText(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + s.length, start + s.length);
    });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <label htmlFor="translit-input" className="flex items-baseline justify-between text-sm font-medium uppercase tracking-wide text-muted">
          <span>Type here</span>
          <span className="normal-case tracking-normal">Detected: {SCRIPT_LABELS[from]}</span>
        </label>
        <textarea
          id="translit-input"
          ref={input}
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          className={`w-full rounded-xl border border-border bg-card p-4 text-2xl outline-none focus:border-accent ${from === "sharada" ? "sharada" : ""}`}
          placeholder="Type IAST (śāradā), Devanagari (शारदा) or Sharada"
        />
        <div className="flex flex-wrap gap-1.5">
          {DIACRITICS.map((d) => (
            <button key={d} type="button" onClick={() => insert(d)} className="min-h-11 min-w-11 rounded-md border border-border bg-card px-2 py-1 text-lg hover:border-accent">
              {d}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
          Try:
          {SAMPLES.map((s) => (
            <button key={s.label} type="button" onClick={() => setText(s.text)} className="rounded-full border border-border px-3 py-0.5 hover:bg-accent-soft">
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border-2 border-accent/40 bg-card p-6">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-medium uppercase tracking-wide text-muted">Sharada</h2>
          <div className="flex gap-2">
            <CopyButton text={out.sharada} />
            <button
              type="button"
              disabled={!out.sharada.trim()}
              onClick={() => downloadImage(out.sharada, window.matchMedia("(prefers-color-scheme: dark)").matches)}
              className="rounded-md border border-border px-3 py-1 text-sm hover:bg-accent-soft disabled:opacity-40"
            >
              Save as image
            </button>
          </div>
        </div>
        <p className="sharada min-h-20 whitespace-pre-wrap break-words text-5xl" lang="sa-Shrd">
          {out.sharada}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {(["devanagari", "iast"] as const).map((s) => (
          <div key={s} className="rounded-xl border border-border bg-card p-4">
            <div className="mb-1 flex items-center justify-between">
              <h2 className="text-sm font-medium uppercase tracking-wide text-muted">{SCRIPT_LABELS[s]}</h2>
              <CopyButton text={out[s]} />
            </div>
            <p className="whitespace-pre-wrap break-words text-2xl">{out[s]}</p>
          </div>
        ))}
      </div>

      <p className="text-sm text-muted">
        Copied Sharada text is real Unicode, but other apps draw it in your device&apos;s font, which
        may show some letters incorrectly. Use <em>Save as image</em> to share text that looks right
        everywhere, or{" "}
        <Link href="/create/" className="text-accent underline">
          put it on a frame
        </Link>{" "}
        (birch bark, gold on black and more) as an image or PDF.
      </p>
    </div>
  );
}
