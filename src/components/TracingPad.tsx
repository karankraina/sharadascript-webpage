"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { canvasFonts, loadCanvasFonts } from "@/lib/canvasFonts";

/** A point in pad coordinates (0..1 on both axes), with pen pressure. */
interface Pt {
  x: number;
  y: number;
  p: number;
}
type Stroke = Pt[];

const FILL = 0.66; // the glyph's ink fills this share of the pad
const NIB = 0.05; // nib width relative to the pad
const HAIR = 0.005; // nib thickness (thinnest line) relative to the pad

function cssVar(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

/** Draws the glyph centred in a size×size area, using its real ink bounds. */
function drawGlyph(ctx: CanvasRenderingContext2D, glyph: string, size: number) {
  // Measure once at a reference size, then scale so the ink (not the font box) fills the pad.
  const ref = 100;
  ctx.font = `${ref}px ${canvasFonts().sharadaFont}`;
  const r = ctx.measureText(glyph);
  const inkW = r.actualBoundingBoxLeft + r.actualBoundingBoxRight || ref;
  const inkH = r.actualBoundingBoxAscent + r.actualBoundingBoxDescent || ref;
  const fontSize = (ref * size * FILL) / Math.max(inkW, inkH);
  ctx.font = `${fontSize}px ${canvasFonts().sharadaFont}`;
  const m = ctx.measureText(glyph);
  const w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
  const h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
  ctx.textBaseline = "alphabetic";
  ctx.fillText(glyph, (size - w) / 2 + m.actualBoundingBoxLeft, (size - h) / 2 + m.actualBoundingBoxAscent);
}

/**
 * Broad-nib reed pen (qalam), held at 135°: the nib's flat edge falls to the right, so strokes
 * moving down-right (\) are hairlines, strokes moving up-right (/) are full width, and
 * horizontals and verticals sit in between.
 */
function nibSweep(ctx: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, half: number) {
  const nx = half * Math.SQRT1_2;
  const ny = half * Math.SQRT1_2;
  ctx.beginPath();
  ctx.moveTo(x0 + nx, y0 + ny);
  ctx.lineTo(x1 + nx, y1 + ny);
  ctx.lineTo(x1 - nx, y1 - ny);
  ctx.lineTo(x0 - nx, y0 - ny);
  ctx.closePath();
  ctx.fill();
  ctx.stroke(); // the nib's own thickness, so hairlines never vanish
}

function prepareInk(ctx: CanvasRenderingContext2D, size: number) {
  ctx.lineWidth = Math.max(1, size * HAIR);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
}

const half = (p: number, size: number) => (size * NIB * (0.6 + p * 0.8)) / 2;

/**
 * Draws piece i of a stroke: a quadratic curve through point i, from the midpoint before it to the
 * midpoint after it (or to the stroke's ends), swept by the nib in small steps.
 */
function drawPiece(ctx: CanvasRenderingContext2D, s: Stroke, i: number, size: number) {
  const a = s[i - 1];
  const b = s[i];
  const c = s[i + 1];
  const start = i === 1 ? a : { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, p: (a.p + b.p) / 2 };
  const end = c ? { x: (b.x + c.x) / 2, y: (b.y + c.y) / 2, p: (b.p + c.p) / 2 } : b;
  const len = (Math.hypot(b.x - start.x, b.y - start.y) + Math.hypot(end.x - b.x, end.y - b.y)) * size;
  const steps = Math.max(1, Math.ceil(len / 1.5));
  let px = start.x * size;
  let py = start.y * size;
  for (let k = 1; k <= steps; k++) {
    const t = k / steps;
    const u = 1 - t;
    const x = (u * u * start.x + 2 * u * t * b.x + t * t * end.x) * size;
    const y = (u * u * start.y + 2 * u * t * b.y + t * t * end.y) * size;
    nibSweep(ctx, px, py, x, y, half(start.p + (end.p - start.p) * t, size));
    px = x;
    py = y;
  }
}

function drawStroke(ctx: CanvasRenderingContext2D, s: Stroke, size: number) {
  if (s.length === 1) {
    const { x, y, p } = s[0];
    nibSweep(ctx, x * size, y * size, x * size, y * size, half(p, size)); // a tap leaves one nib mark
    return;
  }
  for (let i = 1; i < s.length; i++) drawPiece(ctx, s, i, size);
}

function drawStrokes(ctx: CanvasRenderingContext2D, strokes: Stroke[], size: number) {
  prepareInk(ctx, size);
  for (const s of strokes) drawStroke(ctx, s, size);
}

/** Alpha mask of what `draw` paints, at a fixed small resolution. */
function mask(n: number, draw: (ctx: CanvasRenderingContext2D) => void): Uint8Array {
  const c = document.createElement("canvas");
  c.width = c.height = n;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = ctx.strokeStyle = "#000";
  draw(ctx);
  const data = ctx.getImageData(0, 0, n, n).data;
  const out = new Uint8Array(n * n);
  for (let i = 0; i < out.length; i++) out[i] = data[i * 4 + 3] > 80 ? 1 : 0;
  return out;
}

/** Grows a mask by r pixels (square neighbourhood, separable). */
function dilate(m: Uint8Array, n: number, r: number): Uint8Array {
  const tmp = new Uint8Array(m.length);
  const out = new Uint8Array(m.length);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      let v = 0;
      for (let k = Math.max(0, x - r); k <= Math.min(n - 1, x + r) && !v; k++) v = m[y * n + k];
      tmp[y * n + x] = v;
    }
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      let v = 0;
      for (let k = Math.max(0, y - r); k <= Math.min(n - 1, y + r) && !v; k++) v = tmp[k * n + x];
      out[y * n + x] = v;
    }
  return out;
}

/** How well the ink matches the glyph: coverage of the letter, and how much ink stayed on it. */
function score(glyph: string, strokes: Stroke[]) {
  const n = 160;
  const g = mask(n, (ctx) => drawGlyph(ctx, glyph, n));
  const ink = mask(n, (ctx) => drawStrokes(ctx, strokes, n));
  const tolerance = Math.round(n * 0.035);
  const gWide = dilate(g, n, tolerance);
  const inkWide = dilate(ink, n, tolerance);
  let gTotal = 0, covered = 0, inkTotal = 0, onShape = 0;
  for (let i = 0; i < n * n; i++) {
    if (g[i]) {
      gTotal++;
      if (inkWide[i]) covered++;
    }
    if (ink[i]) {
      inkTotal++;
      if (gWide[i]) onShape++;
    }
  }
  const coverage = gTotal ? covered / gTotal : 0;
  const accuracy = inkTotal ? onShape / inkTotal : 0;
  return { coverage, accuracy, total: coverage + accuracy ? (2 * coverage * accuracy) / (coverage + accuracy) : 0 };
}

const VERDICTS = [
  { min: 0.85, stars: 3, text: "Beautiful! That's the shape." },
  { min: 0.7, stars: 2, text: "Good. Try once more for a closer match." },
  { min: 0.5, stars: 1, text: "Getting there. Follow the shape a little more closely." },
  { min: 0, stars: 0, text: "Not quite. Clear it and trace slowly over the letter." },
];

export function TracingPad({ glyph, label }: { glyph: string; label: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const guide = useRef<HTMLCanvasElement>(null);
  const ink = useRef<HTMLCanvasElement>(null);
  const strokes = useRef<Stroke[]>([]);
  const drawing = useRef<{ id: number; stroke: Stroke } | null>(null);
  const [size, setSize] = useState(0);
  const [fontReady, setFontReady] = useState(0) // 0 = waiting, 1 = draw, 2 = font arrived late: redraw;
  const [showGuide, setShowGuide] = useState(true);
  const [strokeCount, setStrokeCount] = useState(0);
  const [result, setResult] = useState<ReturnType<typeof score> | null>(null);

  // Track the pad's on-screen size (it is square and fills the available width).
  useEffect(() => {
    const el = wrap.current!;
    const ro = new ResizeObserver(([e]) => setSize(Math.floor(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    let alive = true;
    const timer = setTimeout(() => alive && setFontReady((r) => r || 1), 4000); // draw with a fallback rather than nothing
    loadCanvasFonts().then(() => {
      clearTimeout(timer);
      if (alive) setFontReady((r) => (r ? 2 : 1));
    });
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [glyph]);

  const setup = (c: HTMLCanvasElement) => {
    const dpr = window.devicePixelRatio || 1;
    c.width = c.height = Math.round(size * dpr);
    const ctx = c.getContext("2d")!;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);
    return ctx;
  };

  const redrawInk = useCallback(() => {
    if (!ink.current || !size) return;
    const ctx = setup(ink.current);
    ctx.fillStyle = ctx.strokeStyle = cssVar("--foreground");
    drawStrokes(ctx, strokes.current, size);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size]);

  /** The ink canvas, ready to draw on without clearing it. */
  const inkCtx = () => {
    const ctx = ink.current!.getContext("2d")!;
    ctx.fillStyle = ctx.strokeStyle = cssVar("--foreground");
    prepareInk(ctx, size);
    return ctx;
  };

  // Guide layer: writing lines plus the translucent letter.
  useEffect(() => {
    if (!guide.current || !size) return;
    const ctx = setup(guide.current);
    ctx.strokeStyle = cssVar("--border");
    ctx.lineWidth = 1;
    ctx.setLineDash([6, 6]);
    for (const f of [0.5]) {
      ctx.beginPath();
      ctx.moveTo(size * f, 0);
      ctx.lineTo(size * f, size);
      ctx.moveTo(0, size * f);
      ctx.lineTo(size, size * f);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    if (fontReady && (showGuide || result)) {
      ctx.globalAlpha = showGuide ? 0.2 : 0.35;
      ctx.fillStyle = cssVar("--accent");
      drawGlyph(ctx, glyph, size);
      ctx.globalAlpha = 1;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size, fontReady, showGuide, result, glyph]);

  useEffect(redrawInk, [redrawInk]);

  const toPt = (e: React.PointerEvent): Pt => {
    const r = ink.current!.getBoundingClientRect();
    const p = e.pointerType === "pen" && e.pressure > 0 ? e.pressure : 0.5;
    return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, p };
  };

  const down = (e: React.PointerEvent) => {
    if (drawing.current || (e.pointerType === "mouse" && e.button !== 0)) return;
    e.preventDefault();
    ink.current!.setPointerCapture(e.pointerId);
    const stroke = [toPt(e)];
    drawing.current = { id: e.pointerId, stroke };
    strokes.current.push(stroke);
    setResult(null);
  };

  const move = (e: React.PointerEvent) => {
    const d = drawing.current;
    if (!d || d.id !== e.pointerId) return;
    // Use coalesced events for smooth lines on fast-sampling pens.
    const events = e.nativeEvent.getCoalescedEvents?.() ?? [e.nativeEvent];
    const r = ink.current!.getBoundingClientRect();
    const ctx = inkCtx();
    for (const ev of events) {
      const p = ev.pointerType === "pen" && ev.pressure > 0 ? ev.pressure : 0.5;
      d.stroke.push({ x: (ev.clientX - r.left) / r.width, y: (ev.clientY - r.top) / r.height, p });
      // A piece can be drawn once the point after it is known; only paint what is new.
      if (d.stroke.length >= 3) drawPiece(ctx, d.stroke, d.stroke.length - 2, size);
    }
  };

  const up = (e: React.PointerEvent) => {
    const d = drawing.current;
    if (d?.id !== e.pointerId) return;
    // Finish the stroke: the last piece (to the final point), or a single nib mark for a tap.
    const ctx = inkCtx();
    if (d.stroke.length === 1) drawStroke(ctx, d.stroke, size);
    else drawPiece(ctx, d.stroke, d.stroke.length - 1, size);
    drawing.current = null;
    setStrokeCount(strokes.current.length);
  };

  const undo = () => {
    strokes.current.pop();
    setStrokeCount(strokes.current.length);
    setResult(null);
    redrawInk();
  };
  const clear = () => {
    strokes.current = [];
    setStrokeCount(0);
    setResult(null);
    redrawInk();
  };
  const check = () => setResult(score(glyph, strokes.current));

  const verdict = result && VERDICTS.find((v) => result.total >= v.min)!;
  const btn = "min-h-11 rounded-lg border border-border bg-card px-4 py-2 font-medium hover:border-accent disabled:opacity-40";

  return (
    <div className="mx-auto w-full max-w-[min(32rem,calc(100svh-14rem))] space-y-4">
      <div ref={wrap} className="relative aspect-square w-full overflow-hidden rounded-2xl border-2 border-border bg-card">
        <canvas ref={guide} className="absolute inset-0 h-full w-full" aria-hidden />
        <canvas
          ref={ink}
          role="img"
          aria-label={`Drawing area. Trace the letter ${label}.`}
          className="absolute inset-0 h-full w-full cursor-crosshair touch-none select-none"
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          onContextMenu={(e) => e.preventDefault()}
        />
        {!fontReady && <div className="absolute inset-0 flex items-center justify-center text-muted">Loading…</div>}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button type="button" className={btn} onClick={undo} disabled={!strokeCount}>
          ↶ Undo
        </button>
        <button type="button" className={btn} onClick={clear} disabled={!strokeCount}>
          Clear
        </button>
        <button
          type="button"
          className={btn}
          aria-pressed={!showGuide}
          onClick={() => {
            setShowGuide((s) => !s);
            setResult(null);
          }}
        >
          {showGuide ? "Hide guide" : "Show guide"}
        </button>
        <button
          type="button"
          className="min-h-11 rounded-lg bg-accent px-5 py-2 font-medium text-white hover:opacity-90 disabled:opacity-40 dark:text-black"
          onClick={check}
          disabled={!strokeCount}
        >
          Check
        </button>
      </div>

      <p className="min-h-12 text-center" aria-live="polite">
        {verdict ? (
          <>
            <span className="text-2xl text-accent" aria-label={`${verdict.stars} of 3 stars`}>
              {"★".repeat(verdict.stars)}
              <span className="text-border">{"★".repeat(3 - verdict.stars)}</span>
            </span>
            <br />
            {verdict.text}
            {!showGuide && " The faint letter shows the target."}
          </>
        ) : (
          <span className="text-muted">
            {showGuide ? "Trace over the faint letter with your finger, a stylus or the mouse." : "Write it from memory, then press Check."}
            <br />
            <span className="text-sm">The pen is a reed nib held at 135°, as Sharada was traditionally written: lines going ∖ are thin, lines going ⁄ are thick.</span>
          </span>
        )}
      </p>
    </div>
  );
}
