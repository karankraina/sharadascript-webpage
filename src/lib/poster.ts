/**
 * Draws Sharada text on decorative frames (canvas 2D). Every frame is generated in code from a
 * seeded random generator, so the preview and the downloaded file are identical and no image
 * files are needed.
 */

export interface Frame {
  id: string;
  name: string;
  /** Paints the background (and any border) on a w×h canvas. */
  paint: (ctx: CanvasRenderingContext2D, w: number, h: number, rand: () => number) => void;
  /** Ink for the Sharada text: a colour, or a function returning a gradient for the text box. */
  ink: string | ((ctx: CanvasRenderingContext2D, top: number, bottom: number) => CanvasGradient);
  /** Colour of the small caption and site mark. */
  caption: string;
  shadow?: string;
}

export interface Size {
  id: string;
  name: string;
  w: number;
  h: number;
  /** PDF page in points; defaults to the image at 96 dpi. */
  page?: [number, number];
}

export const SIZES: Size[] = [
  { id: "square", name: "Square", w: 1080, h: 1080 },
  { id: "portrait", name: "Portrait", w: 1080, h: 1350 },
  { id: "story", name: "Story", w: 1080, h: 1920 },
  { id: "wide", name: "Wide", w: 1920, h: 1080 },
  { id: "a4", name: "A4 print", w: 2480, h: 3508, page: [595.28, 841.89] },
];

/** Small, fast seeded PRNG (mulberry32). */
export function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function speckle(ctx: CanvasRenderingContext2D, w: number, h: number, rand: () => number, n: number, light: string, dark: string, alpha: number) {
  const s = Math.max(1, Math.round(Math.min(w, h) / 540));
  for (let i = 0; i < n; i++) {
    ctx.globalAlpha = alpha * rand();
    ctx.fillStyle = rand() < 0.5 ? light : dark;
    ctx.fillRect(rand() * w, rand() * h, s, s);
  }
  ctx.globalAlpha = 1;
}

export function vignette(ctx: CanvasRenderingContext2D, w: number, h: number, color: string, strength: number) {
  const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.hypot(w, h) * 0.6);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(1, color);
  ctx.globalAlpha = strength;
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.globalAlpha = 1;
}

/** A soft, fading blot (stains, chalk dust), drawn as a stretched radial gradient. */
export function softBlob(ctx: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, angle: number, color: string, alpha: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(1, ry / rx);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
  g.addColorStop(0, color);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function ruledBorder(ctx: CanvasRenderingContext2D, w: number, h: number, color: string, inset: number, gap: number, width: number) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  for (const d of [inset, inset + gap]) ctx.strokeRect(d, d, w - 2 * d, h - 2 * d);
}

export function diamond(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.lineTo(x + r, y);
  ctx.lineTo(x, y + r);
  ctx.lineTo(x - r, y);
  ctx.closePath();
  ctx.fill();
}

export const goldGradient = (ctx: CanvasRenderingContext2D, top: number, bottom: number) => {
  const g = ctx.createLinearGradient(0, top, 0, bottom);
  g.addColorStop(0, "#fbe9a6");
  g.addColorStop(0.45, "#d9a93f");
  g.addColorStop(0.55, "#b98426");
  g.addColorStop(1, "#f3d37c");
  return g;
};

export const FRAMES: Frame[] = [
  {
    id: "birch",
    name: "Birch bark",
    ink: "#3b2312",
    caption: "#5b3b22",
    paint(ctx, w, h, rand) {
      const u = Math.min(w, h) / 1080;
      const g = ctx.createLinearGradient(0, 0, w * 0.3, h);
      g.addColorStop(0, "#efe0c0");
      g.addColorStop(0.5, "#e6d1a8");
      g.addColorStop(1, "#dcc195");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      // pale peeling bands
      for (let i = 0; i < 10; i++) {
        ctx.globalAlpha = 0.12 + rand() * 0.12;
        ctx.fillStyle = rand() < 0.6 ? "#f7ecd4" : "#cfae7f";
        const y = rand() * h;
        ctx.fillRect(0, y, w, (8 + rand() * 50) * u);
      }
      ctx.globalAlpha = 1;
      // horizontal fibres
      ctx.strokeStyle = "#8a6440";
      for (let i = 0; i < (h / u) * 0.18; i++) {
        ctx.globalAlpha = 0.04 + rand() * 0.07;
        ctx.lineWidth = (0.6 + rand() * 1.4) * u;
        const y = rand() * h;
        const x = rand() * w * 0.6 - w * 0.1;
        const len = (200 + rand() * 700) * u;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.bezierCurveTo(x + len / 3, y + (rand() - 0.5) * 6 * u, x + (2 * len) / 3, y + (rand() - 0.5) * 6 * u, x + len, y);
        ctx.stroke();
      }
      // lenticels: the dark horizontal dashes typical of birch bark
      const count = Math.round(((w * h) / (u * u)) / 8500);
      for (let i = 0; i < count; i++) {
        const x = rand() * w;
        const y = rand() * h;
        const len = (12 + rand() * rand() * 110) * u;
        const th = (1.5 + rand() * 3.5) * u;
        ctx.globalAlpha = 0.25 + rand() * 0.5;
        ctx.fillStyle = "#4a2e18";
        ctx.beginPath();
        ctx.ellipse(x, y, len / 2, th / 2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha *= 0.5;
        ctx.fillStyle = "#fbf2dc";
        ctx.fillRect(x - len / 2, y + th * 0.7, len, Math.max(1, th * 0.35));
      }
      ctx.globalAlpha = 1;
      speckle(ctx, w, h, rand, (w * h) / 60, "#fff7e6", "#6b4a2c", 0.18);
      vignette(ctx, w, h, "#5a3a1c", 0.5);
    },
  },
  {
    id: "gold",
    name: "Gold on black",
    ink: goldGradient,
    caption: "#c9a24a",
    shadow: "rgba(0,0,0,0.65)",
    paint(ctx, w, h, rand) {
      const u = Math.min(w, h) / 1080;
      const g = ctx.createRadialGradient(w / 2, h * 0.45, 0, w / 2, h / 2, Math.hypot(w, h) / 1.6);
      g.addColorStop(0, "#1d1a16");
      g.addColorStop(1, "#050505");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      speckle(ctx, w, h, rand, (w * h) / 300, "#d4a84a", "#000", 0.12);
      ctx.strokeStyle = goldGradient(ctx, 0, h);
      ctx.lineWidth = 3 * u;
      ctx.strokeRect(40 * u, 40 * u, w - 80 * u, h - 80 * u);
      ctx.lineWidth = 1.5 * u;
      ctx.strokeRect(54 * u, 54 * u, w - 108 * u, h - 108 * u);
      ctx.fillStyle = goldGradient(ctx, 0, h);
      const d = 47 * u;
      for (const [x, y] of [[d, d], [w - d, d], [d, h - d], [w - d, h - d], [w / 2, d], [w / 2, h - d]]) diamond(ctx, x, y, 11 * u);
    },
  },
  {
    id: "manuscript",
    name: "Manuscript",
    ink: "#1f150c",
    caption: "#8e2a1c",
    paint(ctx, w, h, rand) {
      const u = Math.min(w, h) / 1080;
      ctx.fillStyle = "#f2e3bf";
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 14; i++) {
        const rx = (80 + rand() * 280) * u;
        softBlob(ctx, rand() * w, rand() * h, rx, rx * (0.5 + rand() * 0.5), rand() * Math.PI, "#b0844a", 0.1 + rand() * 0.12);
      }
      speckle(ctx, w, h, rand, (w * h) / 80, "#fff8e4", "#7a5a32", 0.15);
      vignette(ctx, w, h, "#7a5022", 0.45);
      // red double margins, as on Sharada manuscript pages
      ctx.strokeStyle = "#a3261b";
      ctx.lineWidth = 3 * u;
      const m = 70 * u;
      const gap = 12 * u;
      for (const x of [m, m + gap, w - m, w - m - gap]) {
        ctx.beginPath();
        ctx.moveTo(x, m * 0.6);
        ctx.lineTo(x, h - m * 0.6);
        ctx.stroke();
      }
      for (const y of [m * 0.6, h - m * 0.6]) {
        ctx.beginPath();
        ctx.moveTo(m, y);
        ctx.lineTo(w - m, y);
        ctx.stroke();
      }
    },
  },
  {
    id: "saffron",
    name: "Saffron",
    ink: "#fffaf0",
    caption: "#fff1dc",
    shadow: "rgba(120,40,0,0.35)",
    paint(ctx, w, h, rand) {
      const u = Math.min(w, h) / 1080;
      const g = ctx.createRadialGradient(w / 2, h * 0.42, 0, w / 2, h / 2, Math.hypot(w, h) / 1.7);
      g.addColorStop(0, "#ffad4d");
      g.addColorStop(0.6, "#f07a22");
      g.addColorStop(1, "#c94a12");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      speckle(ctx, w, h, rand, (w * h) / 400, "#ffe2b0", "#a33a08", 0.1);
      ctx.globalAlpha = 0.8;
      ruledBorder(ctx, w, h, "#fff4e0", 36 * u, 10 * u, 2 * u);
      ctx.globalAlpha = 1;
    },
  },
  {
    id: "indigo",
    name: "Indigo & gold",
    ink: goldGradient,
    caption: "#d9b866",
    shadow: "rgba(0,0,20,0.5)",
    paint(ctx, w, h, rand) {
      const u = Math.min(w, h) / 1080;
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#1b2f5e");
      g.addColorStop(1, "#0b1530");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      // faint stars
      for (let i = 0; i < (w * h) / 9000; i++) {
        ctx.globalAlpha = 0.15 + rand() * 0.4;
        ctx.fillStyle = "#f6e7b8";
        ctx.beginPath();
        ctx.arc(rand() * w, rand() * h, (0.6 + rand() * 1.6) * u, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.strokeStyle = goldGradient(ctx, 0, h);
      ctx.lineWidth = 2.5 * u;
      ctx.strokeRect(44 * u, 44 * u, w - 88 * u, h - 88 * u);
    },
  },
  {
    id: "slate",
    name: "Slate & chalk",
    ink: "rgba(248,245,236,0.94)",
    caption: "#cfd3cf",
    paint(ctx, w, h, rand) {
      const u = Math.min(w, h) / 1080;
      ctx.fillStyle = "#2d3437";
      ctx.fillRect(0, 0, w, h);
      // chalk dust smudges
      for (let i = 0; i < 22; i++) {
        const rx = (100 + rand() * 300) * u;
        softBlob(ctx, rand() * w, rand() * h, rx, rx * (0.25 + rand() * 0.3), (rand() - 0.5) * 0.6, "#e9ece6", 0.05 + rand() * 0.06);
      }
      speckle(ctx, w, h, rand, (w * h) / 70, "#f2f2ea", "#151a1c", 0.18);
      // wooden frame
      ctx.strokeStyle = "#7a5332";
      ctx.lineWidth = 34 * u;
      ctx.strokeRect(17 * u, 17 * u, w - 34 * u, h - 34 * u);
      ctx.strokeStyle = "#5a3b22";
      ctx.lineWidth = 4 * u;
      ctx.strokeRect(34 * u, 34 * u, w - 68 * u, h - 68 * u);
    },
  },
  {
    id: "paper",
    name: "Plain paper",
    ink: "#141414",
    caption: "#6b6b6b",
    paint(ctx, w, h) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, w, h);
    },
  },
];

export interface PosterOptions {
  sharada: string;
  /** Small line under the main text (reading, or the name as typed). */
  caption?: string;
  /** Small mark at the bottom, e.g. the site address. */
  mark?: string;
  frame: Frame;
  w: number;
  h: number;
  sharadaFont: string;
  uiFont: string;
}

/** Splits text into lines that fit `maxWidth` (explicit newlines kept; words never split). */
export function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const lines: string[] = [];
  for (const para of text.split("\n")) {
    const words = para.split(/\s+/).filter(Boolean);
    if (!words.length) {
      lines.push("");
      continue;
    }
    let line = words[0];
    for (const word of words.slice(1)) {
      const test = `${line} ${word}`;
      if (ctx.measureText(test).width <= maxWidth) line = test;
      else {
        lines.push(line);
        line = word;
      }
    }
    lines.push(line);
  }
  return lines;
}

export const LINE = 1.45; // line height relative to font size

/** Largest font size at which the text fits the box; returns the wrapped lines too. */
export function fit(ctx: CanvasRenderingContext2D, text: string, family: string, boxW: number, boxH: number, maxSize: number) {
  let lo = 12;
  let hi = maxSize;
  let best = { size: lo, lines: [text] };
  while (hi - lo > 1) {
    const mid = Math.floor((lo + hi) / 2);
    ctx.font = `${mid}px ${family}`;
    const lines = wrap(ctx, text, boxW);
    const widest = Math.max(...lines.map((l) => ctx.measureText(l).width));
    if (widest <= boxW && lines.length * mid * LINE <= boxH) {
      best = { size: mid, lines };
      lo = mid;
    } else hi = mid;
  }
  return best;
}

/**
 * Background cache: frames are deterministic, so repaint only when frame or size changes.
 * Bounded by pixels, not entries: iOS Safari caps total canvas memory, and once it is exceeded
 * new canvases silently stay blank. Evicted canvases are shrunk to 0×0 so their memory is freed.
 */
const bgCache = new Map<string, HTMLCanvasElement>();
const BG_BUDGET = 4_000_000; // pixels kept besides the one in use (~16 MB)

export function background(frame: Pick<Frame, "id" | "paint">, w: number, h: number): HTMLCanvasElement {
  const key = `${frame.id}:${w}x${h}`;
  let c = bgCache.get(key);
  if (c) {
    bgCache.delete(key); // re-insert as most recently used
  } else {
    c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    frame.paint(c.getContext("2d")!, w, h, seeded(20251207));
  }
  let total = 0;
  for (const [k, old] of [...bgCache].reverse()) {
    total += old.width * old.height;
    if (total > BG_BUDGET) {
      old.width = old.height = 0;
      bgCache.delete(k);
    }
  }
  bgCache.set(key, c);
  return c;
}

export function renderPoster(canvas: HTMLCanvasElement, o: PosterOptions) {
  canvas.width = o.w;
  canvas.height = o.h;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(background(o.frame, o.w, o.h), 0, 0);

  const u = Math.min(o.w, o.h) / 1080;
  const captionSize = Math.round(40 * u);
  const markSize = Math.round(24 * u);
  const boxW = o.w * 0.74;
  ctx.font = `500 ${captionSize}px ${o.uiFont}`;
  const captionLines = o.caption ? wrap(ctx, o.caption.trim(), boxW).slice(0, 6) : [];
  const captionH = captionLines.length ? captionSize * (1.0 + captionLines.length * 1.35) : 0;
  const reserved = captionH + (o.mark ? markSize * 3 : 0);
  const boxH = o.h * 0.7 - reserved;
  const text = o.sharada.trim() || " ";
  const { size, lines } = fit(ctx, text, o.sharadaFont, boxW, boxH, Math.round(Math.min(o.w, o.h) * 0.42));

  const blockH = lines.length * size * LINE + captionH;
  let y = (o.h - blockH) / 2 - (o.mark ? markSize : 0);
  const top = y;
  ctx.font = `${size}px ${o.sharadaFont}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = typeof o.frame.ink === "string" ? o.frame.ink : o.frame.ink(ctx, top, top + lines.length * size * LINE);
  if (o.frame.shadow) {
    ctx.shadowColor = o.frame.shadow;
    ctx.shadowBlur = size * 0.08;
    ctx.shadowOffsetY = size * 0.03;
  }
  for (const line of lines) {
    ctx.fillText(line, o.w / 2, y + (size * LINE) / 2);
    y += size * LINE;
  }
  ctx.shadowColor = "transparent";

  if (captionLines.length) {
    ctx.fillStyle = o.frame.caption;
    ctx.font = `500 ${captionSize}px ${o.uiFont}`;
    let cy = y + captionSize * 1.3;
    for (const line of captionLines) {
      ctx.fillText(line, o.w / 2, cy, boxW);
      cy += captionSize * 1.35;
    }
  }
  if (o.mark) {
    ctx.globalAlpha = 0.75;
    ctx.fillStyle = o.frame.caption;
    ctx.font = `${markSize}px ${o.uiFont}`;
    ctx.fillText(o.mark, o.w / 2, o.h - markSize * 3.6);
    ctx.globalAlpha = 1;
  }
}

/** Canvas -> PNG or PDF blob. */
export async function exportPoster(canvas: HTMLCanvasElement, format: "png" | "pdf", page?: [number, number]): Promise<Blob> {
  if (format === "png") return new Promise((res, rej) => canvas.toBlob((b) => (b ? res(b) : rej(new Error("export failed"))), "image/png"));
  const jpeg = await new Promise<Blob>((res, rej) => canvas.toBlob((b) => (b ? res(b) : rej(new Error("export failed"))), "image/jpeg", 0.92));
  const { jpegToPdf } = await import("./pdf");
  const [pw, ph] = page ?? [canvas.width * 0.75, canvas.height * 0.75];
  const bytes = jpegToPdf(new Uint8Array(await jpeg.arrayBuffer()), canvas.width, canvas.height, pw, ph);
  return new Blob([bytes as BlobPart], { type: "application/pdf" });
}
