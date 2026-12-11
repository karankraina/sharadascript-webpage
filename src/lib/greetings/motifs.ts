/**
 * Kashmiri and festival motifs drawn with canvas paths, so they stay sharp at any size:
 * paisley (buta, from Kashmiri shawls), bel leaves, the crescent moon, trishul, vatuk pots and
 * walnuts. Each takes a centre/anchor and a size in pixels.
 */
type Ctx = CanvasRenderingContext2D;
type Fill = string | CanvasGradient;

/** Crescent moon (cut from a disc), optionally with a soft glow. */
export function crescent(ctx: Ctx, x: number, y: number, r: number, fill: Fill, glow?: string) {
  if (glow) {
    const g = ctx.createRadialGradient(x, y, r * 0.5, x, y, r * 3.2);
    g.addColorStop(0, glow);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x - r * 3.2, y - r * 3.2, r * 6.4, r * 6.4);
  }
  const size = Math.ceil(r * 2.4);
  const off = document.createElement("canvas");
  off.width = off.height = size;
  const o = off.getContext("2d")!;
  o.translate(size / 2, size / 2);
  o.fillStyle = fill;
  o.beginPath();
  o.arc(0, 0, r, 0, Math.PI * 2);
  o.fill();
  o.globalCompositeOperation = "destination-out";
  o.beginPath();
  o.arc(r * 0.42, -r * 0.18, r * 0.86, 0, Math.PI * 2);
  o.fill();
  ctx.drawImage(off, x - size / 2, y - size / 2);
}

/** Four-pointed sparkle. */
export function sparkle(ctx: Ctx, x: number, y: number, r: number, fill: Fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.quadraticCurveTo(x, y, x, y + r);
  ctx.quadraticCurveTo(x, y, x - r, y);
  ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.fill();
}

/** Starry sky: small dots and a few sparkles. */
export function stars(ctx: Ctx, w: number, h: number, rand: () => number, density: number, color: string, top = 0, bottom = h) {
  const u = Math.min(w, h) / 1080;
  const n = Math.round(((w * (bottom - top)) / 1e6) * density);
  ctx.fillStyle = color;
  for (let i = 0; i < n; i++) {
    const x = rand() * w;
    const y = top + Math.pow(rand(), 1.4) * (bottom - top);
    ctx.globalAlpha = 0.25 + rand() * 0.75;
    if (rand() < 0.05) sparkle(ctx, x, y, (4 + rand() * 7) * u, color);
    else {
      ctx.beginPath();
      ctx.arc(x, y, (0.8 + rand() * 1.8) * u, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
}

/** Shiva's trishul with a damru, centred on x, from `top` down `h` pixels. */
export function trishul(ctx: Ctx, x: number, top: number, h: number, color: Fill) {
  const w = h * 0.4;
  ctx.save();
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineCap = "round";
  // shaft
  ctx.fillRect(x - h * 0.016, top + h * 0.26, h * 0.032, h * 0.74);
  // centre prong: a spear
  ctx.beginPath();
  ctx.moveTo(x, top);
  ctx.quadraticCurveTo(x + w * 0.12, top + h * 0.14, x + w * 0.05, top + h * 0.28);
  ctx.lineTo(x - w * 0.05, top + h * 0.28);
  ctx.quadraticCurveTo(x - w * 0.12, top + h * 0.14, x, top);
  ctx.fill();
  // side prongs: curving out and up, ending in points
  ctx.lineWidth = h * 0.03;
  for (const d of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(x, top + h * 0.29);
    ctx.quadraticCurveTo(x + d * w * 0.5, top + h * 0.3, x + d * w * 0.42, top + h * 0.06);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + d * w * 0.42, top + h * 0.0);
    ctx.lineTo(x + d * w * 0.49, top + h * 0.09);
    ctx.lineTo(x + d * w * 0.35, top + h * 0.09);
    ctx.closePath();
    ctx.fill();
  }
  // crossbar
  ctx.beginPath();
  ctx.ellipse(x, top + h * 0.3, w * 0.16, h * 0.018, 0, 0, Math.PI * 2);
  ctx.fill();
  // damru: an hourglass tied to the shaft
  const dy = top + h * 0.43, dw = w * 0.17, dh = h * 0.07;
  ctx.beginPath();
  ctx.moveTo(x - dw, dy - dh);
  ctx.lineTo(x + dw, dy - dh);
  ctx.lineTo(x + dw * 0.15, dy);
  ctx.lineTo(x + dw, dy + dh);
  ctx.lineTo(x - dw, dy + dh);
  ctx.lineTo(x - dw * 0.15, dy);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function leaflet(ctx: Ctx, len: number, width: number) {
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(width, -len * 0.25, width * 0.6, -len * 0.8, 0, -len);
  ctx.bezierCurveTo(-width * 0.6, -len * 0.8, -width, -len * 0.25, 0, 0);
}

/** Bel (bilva) leaf: three leaflets on a short stem, sacred to Shiva. Anchored at the stem's base. */
export function belLeaf(ctx: Ctx, x: number, y: number, s: number, angle: number, fill: Fill, vein?: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = fill;
  ctx.strokeStyle = fill;
  ctx.lineWidth = s * 0.05;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -s * 0.28);
  ctx.stroke();
  ctx.translate(0, -s * 0.28);
  for (const [a, k] of [[-0.95, 0.78], [0.95, 0.78], [0, 1]] as const) {
    ctx.save();
    ctx.rotate(a);
    leaflet(ctx, s * 0.72 * k, s * 0.3 * k);
    ctx.fill();
    if (vein) {
      ctx.strokeStyle = vein;
      ctx.lineWidth = s * 0.018;
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.05);
      ctx.lineTo(0, -s * 0.62 * k);
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}

function paisleyPath(ctx: Ctx, s: number) {
  // Unit teardrop with the tip curling to the right, ~1 tall, centred on 0,0.
  const p = (x: number, y: number): [number, number] => [x * s, y * s];
  ctx.beginPath();
  ctx.moveTo(...p(0, 0.5));
  ctx.bezierCurveTo(...p(-0.42, 0.5), ...p(-0.46, 0.02), ...p(-0.24, -0.22));
  ctx.bezierCurveTo(...p(-0.08, -0.4), ...p(0.16, -0.5), ...p(0.34, -0.52));
  ctx.bezierCurveTo(...p(0.22, -0.42), ...p(0.16, -0.32), ...p(0.22, -0.2));
  ctx.bezierCurveTo(...p(0.44, 0.02), ...p(0.38, 0.42), ...p(0, 0.5));
  ctx.closePath();
}

/** Paisley (buta): the teardrop motif of Kashmiri shawls, with an inner outline and dots. */
export function paisley(ctx: Ctx, x: number, y: number, s: number, angle: number, fill: Fill, detail?: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = fill;
  paisleyPath(ctx, s);
  ctx.fill();
  if (detail) {
    ctx.save();
    ctx.translate(-s * 0.02, s * 0.08);
    ctx.strokeStyle = detail;
    ctx.lineWidth = Math.max(1, s * 0.035);
    paisleyPath(ctx, s * 0.62);
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = detail;
    for (const [dx, dy, r] of [[-0.02, 0.2, 0.07], [-0.12, 0.02, 0.035], [0.06, -0.02, 0.035], [0.02, -0.18, 0.03]]) {
      ctx.beginPath();
      ctx.arc(dx * s, dy * s, r * s, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

/** A chain of small paisleys along a horizontal line, alternating direction. */
export function paisleyRow(ctx: Ctx, x0: number, x1: number, y: number, s: number, fill: Fill, detail?: string) {
  const n = Math.max(2, Math.floor((x1 - x0) / (s * 0.9)));
  const step = (x1 - x0) / n;
  for (let i = 0; i < n; i++) {
    const flip = i % 2 === 0;
    paisley(ctx, x0 + step * (i + 0.5), y, s, flip ? Math.PI / 2 : -Math.PI / 2, fill, detail);
  }
}

/** Large paisleys tucked into the four corners, tips pointing inwards. */
export function paisleyCorners(ctx: Ctx, w: number, h: number, inset: number, s: number, fill: Fill, detail?: string) {
  const q = Math.PI / 4;
  paisley(ctx, inset, inset, s, q * 3, fill, detail);
  paisley(ctx, w - inset, inset, s, q * 5, fill, detail);
  paisley(ctx, inset, h - inset, s, q, fill, detail);
  paisley(ctx, w - inset, h - inset, s, -q, fill, detail);
}

/** A walnut seen from the side: ridged shell with a seam. */
export function walnut(ctx: Ctx, x: number, y: number, s: number, angle: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  const g = ctx.createRadialGradient(-s * 0.15, -s * 0.15, s * 0.05, 0, 0, s * 0.55);
  g.addColorStop(0, "#c99a62");
  g.addColorStop(1, "#6e4420");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(0, 0, s * 0.5, s * 0.42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(60,32,12,0.65)";
  ctx.lineWidth = Math.max(1, s * 0.04);
  ctx.beginPath();
  ctx.moveTo(-s * 0.5, 0);
  ctx.bezierCurveTo(-s * 0.2, -s * 0.06, s * 0.2, s * 0.06, s * 0.5, 0);
  ctx.stroke();
  ctx.lineWidth = Math.max(1, s * 0.025);
  for (const d of [-1, 1]) {
    for (const k of [0.22, 0.4]) {
      ctx.beginPath();
      ctx.moveTo(-s * 0.3, d * s * k * 0.5);
      ctx.bezierCurveTo(-s * 0.1, d * s * (k * 0.5 + 0.08), s * 0.1, d * s * (k * 0.5 - 0.05), s * 0.3, d * s * k * 0.5);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/** Vatuk / kalash pot standing on `baseY`, `s` pixels tall, with walnuts peeking from the mouth. */
export function vatuk(ctx: Ctx, x: number, baseY: number, s: number, metal: "brass" | "copper" = "brass") {
  const top = baseY - s;
  const g = ctx.createLinearGradient(x - s * 0.5, 0, x + s * 0.5, 0);
  if (metal === "brass") {
    g.addColorStop(0, "#8a5a17");
    g.addColorStop(0.35, "#f0c766");
    g.addColorStop(0.55, "#d9a443");
    g.addColorStop(1, "#7a4e12");
  } else {
    g.addColorStop(0, "#6e2a12");
    g.addColorStop(0.35, "#e0895a");
    g.addColorStop(0.55, "#c0623a");
    g.addColorStop(1, "#5e2410");
  }
  // walnuts in the mouth (drawn first, the rim covers their lower half)
  for (const [dx, dy, a] of [[-0.12, 0.04, 0.4], [0.12, 0.05, -0.3], [0, -0.02, 0.1]]) walnut(ctx, x + dx * s, top + dy * s, s * 0.2, a);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x - s * 0.22, baseY);
  ctx.bezierCurveTo(x - s * 0.56, baseY - s * 0.06, x - s * 0.6, baseY - s * 0.62, x - s * 0.17, top + s * 0.24);
  ctx.lineTo(x - s * 0.15, top + s * 0.12);
  ctx.lineTo(x - s * 0.26, top + s * 0.06);
  ctx.lineTo(x + s * 0.26, top + s * 0.06);
  ctx.lineTo(x + s * 0.15, top + s * 0.12);
  ctx.lineTo(x + s * 0.17, top + s * 0.24);
  ctx.bezierCurveTo(x + s * 0.6, baseY - s * 0.62, x + s * 0.56, baseY - s * 0.06, x + s * 0.22, baseY);
  ctx.closePath();
  ctx.fill();
  // decorative bands
  ctx.strokeStyle = metal === "brass" ? "rgba(110,62,10,0.55)" : "rgba(70,20,5,0.55)";
  ctx.lineWidth = Math.max(1, s * 0.018);
  for (const k of [0.5, 0.56]) {
    ctx.beginPath();
    ctx.ellipse(x, baseY - s * k, s * 0.4, s * 0.05, 0, 0, Math.PI);
    ctx.stroke();
  }
  // highlight
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.beginPath();
  ctx.ellipse(x - s * 0.2, baseY - s * 0.45, s * 0.05, s * 0.16, 0.2, 0, Math.PI * 2);
  ctx.fill();
}

/** Ornamental divider: two tapering lines and a diamond. */
export function divider(ctx: Ctx, cx: number, y: number, halfWidth: number, u: number, color: Fill) {
  ctx.fillStyle = color;
  for (const d of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(cx + d * 22 * u, y - 2 * u);
    ctx.lineTo(cx + d * halfWidth, y);
    ctx.lineTo(cx + d * 22 * u, y + 2 * u);
    ctx.closePath();
    ctx.fill();
  }
  ctx.beginPath();
  ctx.moveTo(cx, y - 11 * u);
  ctx.lineTo(cx + 11 * u, y);
  ctx.lineTo(cx, y + 11 * u);
  ctx.lineTo(cx - 11 * u, y);
  ctx.closePath();
  ctx.fill();
}

/** Chinar (plane-tree) leaf: five pointed lobes on a stem. Anchored at the leaf's centre. */
export function chinarLeaf(ctx: Ctx, x: number, y: number, s: number, angle: number, fill: Fill, vein?: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = fill;
  // lobes at -90° (top), ±45°, ±100°; the radius dips between lobes
  const lobes = [-Math.PI / 2, -Math.PI / 2 - 0.85, -Math.PI / 2 + 0.85, -Math.PI / 2 - 1.75, -Math.PI / 2 + 1.75];
  const lens = [0.55, 0.48, 0.48, 0.34, 0.34];
  const pts: [number, number][] = [];
  const N = 160;
  for (let i = 0; i <= N; i++) {
    const a = -Math.PI / 2 + (i / N) * Math.PI * 2;
    let r = 0.16;
    lobes.forEach((la, k) => {
      const d = Math.abs(Math.atan2(Math.sin(a - la), Math.cos(a - la)));
      r = Math.max(r, lens[k] * Math.max(0, 1 - d / 0.42) ** 1.6 + 0.16 * Math.max(0, 1 - d / 0.9));
    });
    // the base, where the stem joins, is rounder and shorter
    if (Math.sin(a) > 0.6) r = Math.min(r, 0.22);
    pts.push([Math.cos(a) * r * s, Math.sin(a) * r * s]);
  }
  ctx.beginPath();
  pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = vein ?? fill;
  ctx.lineCap = "round";
  ctx.lineWidth = s * 0.025;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.36);
  ctx.lineTo(0, s * 0.12);
  ctx.stroke();
  if (vein) {
    ctx.lineWidth = s * 0.012;
    for (let k = 0; k < 5; k++) {
      ctx.beginPath();
      ctx.moveTo(0, s * 0.1);
      ctx.lineTo(Math.cos(lobes[k]) * lens[k] * s * 0.85, Math.sin(lobes[k]) * lens[k] * s * 0.85);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/** Almond blossom: five round petals with a dark centre and stamens. */
export function blossom(ctx: Ctx, x: number, y: number, r: number, angle: number, petal = "#fdf3f4", blush = "#f2b8c6") {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  for (let i = 0; i < 5; i++) {
    ctx.save();
    ctx.rotate((i / 5) * Math.PI * 2);
    const g = ctx.createRadialGradient(0, -r * 0.2, r * 0.05, 0, -r * 0.55, r * 0.6);
    g.addColorStop(0, blush);
    g.addColorStop(1, petal);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.55, r * 0.4, r * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = "#9c2f4a";
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#e3b04b";
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * r * 0.26, Math.sin(a) * r * 0.26, r * 0.045, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/** A blossoming almond branch growing from (x, y) towards `angle`, `len` pixels long. */
export function almondBranch(ctx: Ctx, x: number, y: number, len: number, angle: number, rand: () => number, u: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.strokeStyle = "#5b3a2a";
  ctx.lineCap = "round";
  const twig = (x0: number, y0: number, l: number, a: number, width: number, depth: number) => {
    const x1 = x0 + Math.cos(a) * l, y1 = y0 + Math.sin(a) * l;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo((x0 + x1) / 2 + Math.sin(a) * l * 0.08, (y0 + y1) / 2 - Math.cos(a) * l * 0.08, x1, y1);
    ctx.stroke();
    // blossoms and buds along the twig
    const n = Math.round(l / (34 * u));
    for (let i = 1; i <= n; i++) {
      const t = i / (n + 1);
      const bx = x0 + (x1 - x0) * t + (rand() - 0.5) * 18 * u;
      const by = y0 + (y1 - y0) * t + (rand() - 0.5) * 18 * u;
      if (rand() < 0.75) blossom(ctx, bx, by, (12 + rand() * 10) * u, rand() * 6);
      else {
        ctx.fillStyle = "#e88aa3";
        ctx.beginPath();
        ctx.ellipse(bx, by, 5 * u, 7 * u, rand() * 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    if (depth > 0) {
      twig(x0 + (x1 - x0) * 0.45, y0 + (y1 - y0) * 0.45, l * 0.55, a - 0.6, width * 0.6, depth - 1);
      twig(x0 + (x1 - x0) * 0.7, y0 + (y1 - y0) * 0.7, l * 0.45, a + 0.55, width * 0.55, depth - 1);
    }
  };
  twig(0, 0, len, 0, 9 * u, 2);
  ctx.restore();
}

/** Full moon with a glow and faint markings. */
export function fullMoon(ctx: Ctx, x: number, y: number, r: number) {
  const glow = ctx.createRadialGradient(x, y, r * 0.8, x, y, r * 3.4);
  glow.addColorStop(0, "rgba(255,244,214,0.38)");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(x - r * 3.4, y - r * 3.4, r * 6.8, r * 6.8);
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
  g.addColorStop(0, "#fffaf0");
  g.addColorStop(1, "#ead9b0");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(170,150,110,0.22)";
  for (const [dx, dy, rr] of [[-0.3, -0.2, 0.22], [0.25, 0.1, 0.18], [-0.05, 0.35, 0.14], [0.35, -0.35, 0.1]]) {
    ctx.beginPath();
    ctx.arc(x + dx * r, y + dy * r, rr * r, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** Vyug: the Kashmiri Pandit ceremonial floor pattern, as concentric rings of petals and dots. */
export function vyug(ctx: Ctx, x: number, y: number, r: number, colors: string[]) {
  ctx.save();
  ctx.translate(x, y);
  const rings = [
    { n: 8, rad: 0.2, len: 0.2, wid: 0.09 },
    { n: 16, rad: 0.45, len: 0.2, wid: 0.07 },
    { n: 24, rad: 0.72, len: 0.18, wid: 0.05 },
  ];
  rings.forEach((ring, k) => {
    ctx.fillStyle = colors[k % colors.length];
    for (let i = 0; i < ring.n; i++) {
      ctx.save();
      ctx.rotate((i / ring.n) * Math.PI * 2 + (k % 2 ? Math.PI / ring.n : 0));
      ctx.beginPath();
      ctx.ellipse(0, -ring.rad * r, ring.wid * r, ring.len * r, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  });
  ctx.fillStyle = colors[colors.length - 1];
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95, r * 0.03, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = colors[0];
  ctx.lineWidth = r * 0.015;
  for (const k of [0.33, 0.6, 0.86]) {
    ctx.beginPath();
    ctx.arc(0, 0, r * k, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}
