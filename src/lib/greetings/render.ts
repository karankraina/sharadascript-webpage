/**
 * Lays out a greeting card: the greeting in Sharada, its reading, an ornament, and the senders'
 * names in Sharada and English, centred in the design's text band.
 */
import { LINE, background, fit, wrap } from "../poster";
import type { GreetingDesign } from "./designs";
import { divider } from "./motifs";

export interface GreetingOptions {
  design: GreetingDesign;
  /** The greeting, in Sharada. */
  greeting: string;
  /** Small line under the greeting, e.g. "हेरथ मुबारक · Herath Mubarak". */
  reading?: string;
  /** Senders' names: in Sharada (large) and as typed (small). */
  from?: { sharada: string; typed: string };
  /** Site address at the bottom. */
  mark?: string;
  w: number;
  h: number;
  sharadaFont: string;
  uiFont: string;
}

export function renderGreeting(canvas: HTMLCanvasElement, o: GreetingOptions) {
  canvas.width = o.w;
  canvas.height = o.h;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(background(o.design, o.w, o.h), 0, 0);

  const u = Math.min(o.w, o.h) / 1080;
  const [bt, bb] = typeof o.design.box === "function" ? o.design.box(o.w, o.h) : o.design.box;
  const top = o.h * bt;
  const bottom = o.h * bb;
  const boxW = o.w * (o.design.boxW ?? 0.76);
  const boxH = bottom - top;

  // Measure every block first, then centre the whole stack in the band.
  const readSize = Math.round(32 * u);
  ctx.font = `500 ${readSize}px ${o.uiFont}`;
  const readLines = o.reading ? wrap(ctx, o.reading, boxW).slice(0, 3) : [];
  const readH = readLines.length ? readLines.length * readSize * 1.4 + 18 * u : 0;

  const from = o.from && o.from.sharada.trim() ? o.from : undefined;
  const fromTyped = from ? from.typed.trim() : "";
  const nameMax = Math.round(70 * u);
  const nameFit = from ? fit(ctx, from.sharada.trim(), o.sharadaFont, boxW * 0.92, nameMax * LINE * 2, nameMax) : null;
  const typedSize = Math.round(30 * u);
  const fromH = nameFit ? 70 * u + nameFit.lines.length * nameFit.size * LINE + (fromTyped ? typedSize * 1.6 : 0) : 0;

  const greetMax = Math.round(Math.min(o.w, o.h) * 0.17);
  const greetBoxH = boxH - readH - fromH - 20 * u;
  const g = fit(ctx, o.greeting.trim() || " ", o.sharadaFont, boxW, Math.max(greetBoxH, greetMax * LINE), greetMax);
  const greetH = g.lines.length * g.size * LINE;

  let y = top + Math.max(0, (boxH - greetH - readH - fromH) / 2);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // greeting
  ctx.font = `${g.size}px ${o.sharadaFont}`;
  ctx.fillStyle = typeof o.design.ink === "string" ? o.design.ink : o.design.ink(ctx, y, y + greetH);
  if (o.design.shadow) {
    ctx.shadowColor = o.design.shadow;
    ctx.shadowBlur = g.size * 0.08;
    ctx.shadowOffsetY = g.size * 0.03;
  }
  for (const line of g.lines) {
    ctx.fillText(line, o.w / 2, y + (g.size * LINE) / 2);
    y += g.size * LINE;
  }
  ctx.shadowColor = "transparent";

  // reading
  if (readLines.length) {
    y += 18 * u;
    ctx.fillStyle = o.design.muted;
    ctx.font = `500 ${readSize}px ${o.uiFont}`;
    for (const line of readLines) {
      ctx.fillText(line, o.w / 2, y + (readSize * 1.4) / 2, boxW);
      y += readSize * 1.4;
    }
  }

  // ornament + names
  if (nameFit && from) {
    y += 34 * u;
    divider(ctx, o.w / 2, y, 140 * u, u, o.design.accent);
    y += 36 * u;
    ctx.fillStyle = o.design.accent;
    ctx.font = `${nameFit.size}px ${o.sharadaFont}`;
    for (const line of nameFit.lines) {
      ctx.fillText(line, o.w / 2, y + (nameFit.size * LINE) / 2);
      y += nameFit.size * LINE;
    }
    if (fromTyped) {
      ctx.fillStyle = o.design.muted;
      ctx.font = `500 ${typedSize}px ${o.uiFont}`;
      ctx.fillText(fromTyped, o.w / 2, y + typedSize * 0.6, boxW);
    }
  }

  if (o.mark) {
    const markSize = Math.round(24 * u);
    ctx.globalAlpha = 0.75;
    ctx.fillStyle = o.design.muted;
    ctx.font = `${markSize}px ${o.uiFont}`;
    ctx.fillText(o.mark, o.w / 2, o.design.markY ? o.design.markY(o.w, o.h, u) : o.h - 82 * u);
    ctx.globalAlpha = 1;
  }
}
