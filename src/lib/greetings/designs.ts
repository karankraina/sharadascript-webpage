/**
 * Card designs. Each paints a background with its motifs and says where the text goes and in
 * which colours. Backgrounds are seeded, so preview and download are identical.
 */
import { goldGradient, softBlob, speckle, vignette } from "../poster";
import { almondBranch, belLeaf, blossom, chinarLeaf, crescent, fullMoon, paisley, paisleyCorners, paisleyRow, stars, trishul, vatuk, vyug, walnut } from "./motifs";

export interface GreetingDesign {
  id: string;
  name: string;
  paint: (ctx: CanvasRenderingContext2D, w: number, h: number, rand: () => number) => void;
  /** Colour (or gradient over the text block) of the Sharada greeting. */
  ink: string | ((ctx: CanvasRenderingContext2D, top: number, bottom: number) => CanvasGradient);
  /** Names and ornaments. */
  accent: string;
  /** Small reading line and site mark. */
  muted: string;
  shadow?: string;
  /** Vertical band for the text, as fractions of the height (or per card shape). */
  box: [top: number, bottom: number] | ((w: number, h: number) => [top: number, bottom: number]);
  /** Width of the text, as a fraction of the card width (default 0.76). */
  boxW?: number;
  /** Vertical centre of the site address in pixels (default: near the bottom edge). */
  markY?: (w: number, h: number, u: number) => number;
}

const silver = (ctx: CanvasRenderingContext2D, top: number, bottom: number) => {
  const g = ctx.createLinearGradient(0, top, 0, bottom);
  g.addColorStop(0, "#ffffff");
  g.addColorStop(0.6, "#dfe5f5");
  g.addColorStop(1, "#b9c3e0");
  return g;
};

export const DESIGNS: GreetingDesign[] = [
  {
    id: "herath-night",
    name: "Shivratri night",
    ink: silver,
    accent: "#e9c46a",
    muted: "#aeb8d8",
    shadow: "rgba(0,0,0,0.6)",
    box: [0.34, 0.88],
    paint(ctx, w, h, rand) {
      const u = Math.min(w, h) / 1080;
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#1b2552");
      g.addColorStop(0.55, "#0c1230");
      g.addColorStop(1, "#05070f");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      stars(ctx, w, h, rand, 420, "#f5f1e0", 0, h * 0.75);
      const moonY = h * 0.17;
      crescent(ctx, w / 2, moonY, 78 * u, "#f8eecf", "rgba(248,232,180,0.35)");
      // faint trishul behind the text
      ctx.globalAlpha = 0.07;
      trishul(ctx, w / 2, h * 0.3, h * 0.62, "#dfe5f5");
      ctx.globalAlpha = 1;
      // silver frame with paisley corners
      ctx.strokeStyle = "rgba(220,228,248,0.55)";
      ctx.lineWidth = 2.5 * u;
      ctx.strokeRect(38 * u, 38 * u, w - 76 * u, h - 76 * u);
      ctx.lineWidth = 1.2 * u;
      ctx.strokeRect(50 * u, 50 * u, w - 100 * u, h - 100 * u);
      paisleyCorners(ctx, w, h, 92 * u, 78 * u, "#c9d3ef", "#0c1230");
      vignette(ctx, w, h, "#000", 0.45);
    },
  },
  {
    id: "herath-vatuk",
    name: "Vatuk puja",
    ink: "#6b1a12",
    accent: "#a2361c",
    muted: "#7d5a3c",
    // text between the bel leaves and the pots, whose share of the card depends on its shape
    box: (w, h) => (h / w > 1.5 ? [0.17, 0.7] : h / w > 1.1 ? [0.15, 0.6] : [0.15, 0.56]),
    boxW: 0.62,
    markY: (w, h, u) => h - 124 * u,
    paint(ctx, w, h, rand) {
      const u = Math.min(w, h) / 1080;
      ctx.fillStyle = "#f6ead3";
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 10; i++) softBlob(ctx, rand() * w, rand() * h, (120 + rand() * 260) * u, (80 + rand() * 200) * u, rand() * 3, "#e2c79a", 0.25);
      speckle(ctx, w, h, rand, (w * h) / 500, "#fff8e8", "#b48a52", 0.18);
      // paisley chains top and bottom
      paisleyRow(ctx, 60 * u, w - 60 * u, 62 * u, 46 * u, "#a2361c", "#f6ead3");
      paisleyRow(ctx, 60 * u, w - 60 * u, h - 62 * u, 46 * u, "#a2361c", "#f6ead3");
      ctx.fillStyle = "#a2361c";
      ctx.fillRect(48 * u, 100 * u, w - 96 * u, 3 * u);
      ctx.fillRect(48 * u, h - 103 * u, w - 96 * u, 3 * u);
      // bel leaves in the upper corners
      for (const [x, a] of [[110 * u, 0.5], [w - 110 * u, -0.5]] as const) {
        belLeaf(ctx, x, 230 * u, 120 * u, a, "#5b8a3a", "#3d6326");
        belLeaf(ctx, x + (a > 0 ? 70 : -70) * u, 200 * u, 80 * u, a * 2.2, "#6f9c48", "#466e2c");
      }
      // the vatuk: three pots with walnuts in front
      const base = h - 178 * u;
      const s = Math.min(w * 0.27, h * 0.21);
      vatuk(ctx, w / 2 - s * 0.95, base, s * 0.78, "copper");
      vatuk(ctx, w / 2 + s * 0.95, base, s * 0.78, "copper");
      vatuk(ctx, w / 2, base, s, "brass");
      for (let i = 0; i < 9; i++) {
        const x = w / 2 + (i - 4) * s * 0.26 + (rand() - 0.5) * 10 * u;
        walnut(ctx, x, base + 6 * u - rand() * 8 * u, s * 0.17, (rand() - 0.5) * 1.2);
      }
    },
  },
  {
    id: "herath-bel",
    name: "Bel & gold",
    ink: goldGradient,
    accent: "#e2b85a",
    muted: "#d8b98a",
    shadow: "rgba(0,0,0,0.6)",
    box: [0.3, 0.78],
    boxW: 0.56,
    paint(ctx, w, h, rand) {
      const u = Math.min(w, h) / 1080;
      const g = ctx.createRadialGradient(w / 2, h * 0.45, 0, w / 2, h / 2, Math.hypot(w, h) / 1.5);
      g.addColorStop(0, "#4a1010");
      g.addColorStop(1, "#140303");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      speckle(ctx, w, h, rand, (w * h) / 400, "#e2b85a", "#000", 0.1);
      const gold = goldGradient(ctx, 0, h);
      // garlands of bel leaves along arcs above and below the text
      const cx = w / 2, cy = h * 0.51, rx = w * 0.41, ry = h * 0.34;
      const n = 13;
      for (const side of [-1, 1]) {
        for (let i = 0; i < n; i++) {
          const t = (i / (n - 1) - 0.5) * 1.5; // spread around the top/bottom
          const x = cx + Math.sin(t) * rx;
          const y = cy + side * Math.cos(t) * ry;
          const angle = side < 0 ? t : Math.PI - t;
          belLeaf(ctx, x, y, (i % 2 ? 46 : 60) * u, angle, gold);
        }
      }
      // a paisley crowning the top garland
      paisley(ctx, cx, cy - ry - 70 * u, 64 * u, 0, gold, "#2a0707");
      ctx.strokeStyle = gold;
      ctx.lineWidth = 2 * u;
      ctx.strokeRect(36 * u, 36 * u, w - 72 * u, h - 72 * u);
      vignette(ctx, w, h, "#000", 0.4);
    },
  },
  {
    id: "gold-paisley",
    name: "Gold paisley",
    ink: goldGradient,
    accent: "#e2b85a",
    muted: "#d8b98a",
    shadow: "rgba(0,0,0,0.6)",
    box: [0.2, 0.8],
    boxW: 0.7,
    paint(ctx, w, h, rand) {
      const u = Math.min(w, h) / 1080;
      const g = ctx.createRadialGradient(w / 2, h * 0.45, 0, w / 2, h / 2, Math.hypot(w, h) / 1.5);
      g.addColorStop(0, "#5a1414");
      g.addColorStop(1, "#1a0505");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      speckle(ctx, w, h, rand, (w * h) / 400, "#e2b85a", "#000", 0.1);
      const gold = goldGradient(ctx, 0, h);
      ctx.strokeStyle = gold;
      ctx.lineWidth = 3 * u;
      ctx.strokeRect(40 * u, 40 * u, w - 80 * u, h - 80 * u);
      ctx.lineWidth = 1.5 * u;
      ctx.strokeRect(150 * u, 150 * u, w - 300 * u, h - 300 * u);
      paisleyRow(ctx, 170 * u, w - 170 * u, 95 * u, 50 * u, gold, "#3a0a0a");
      paisleyRow(ctx, 170 * u, w - 170 * u, h - 95 * u, 50 * u, gold, "#3a0a0a");
      paisleyCorners(ctx, w, h, 96 * u, 92 * u, gold, "#3a0a0a");
      vignette(ctx, w, h, "#000", 0.35);
    },
  },
  {
    id: "almond",
    name: "Almond blossom",
    ink: "#5a1f3a",
    accent: "#a8345a",
    muted: "#8a6070",
    box: [0.24, 0.78],
    boxW: 0.68,
    paint(ctx, w, h, rand) {
      const u = Math.min(w, h) / 1080;
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#fdf6f2");
      g.addColorStop(1, "#f6e2dc");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      speckle(ctx, w, h, rand, (w * h) / 600, "#fff", "#d9a8b4", 0.15);
      // branches hug the top-left and bottom-right corners, clear of the text and the address
      almondBranch(ctx, -20 * u, 30 * u, Math.min(w, h) * 0.46, 0.3, rand, u);
      almondBranch(ctx, w + 20 * u, h - 20 * u, Math.min(w, h) * 0.36, Math.PI + 0.15, rand, u);
      // a few fallen petals
      for (let i = 0; i < 9; i++) blossom(ctx, rand() * w, h * (0.25 + rand() * 0.6), (6 + rand() * 6) * u, rand() * 6, "#fdeef2", "#f5c6d2");
    },
  },
  {
    id: "chinar",
    name: "Chinar",
    ink: "#4a1d0f",
    accent: "#b5401a",
    muted: "#85604a",
    box: [0.2, 0.8],
    boxW: 0.66,
    paint(ctx, w, h, rand) {
      const u = Math.min(w, h) / 1080;
      ctx.fillStyle = "#fbf3e4";
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 8; i++) softBlob(ctx, rand() * w, rand() * h, (140 + rand() * 260) * u, (90 + rand() * 180) * u, rand() * 3, "#f1d9b0", 0.3);
      const colours = ["#c0392b", "#d35400", "#e67e22", "#b03a2e", "#e0a030", "#9c2a1c"];
      // leaves fall along the edges, leaving the middle for the text
      const n = Math.round(26 * Math.sqrt((w * h) / (1080 * 1080)));
      for (let i = 0; i < n; i++) {
        const edge = rand();
        let x: number, y: number;
        if (edge < 0.3) [x, y] = [rand() * w, rand() * h * 0.16];
        else if (edge < 0.6) {
          // bottom edge, but not behind the site address in the middle
          x = rand() * w * 0.36;
          if (rand() < 0.5) x = w - x;
          y = h - rand() * h * 0.14;
        }
        else if (edge < 0.8) [x, y] = [rand() * w * 0.13, rand() * h];
        else [x, y] = [w - rand() * w * 0.13, rand() * h];
        chinarLeaf(ctx, x, y, (70 + rand() * 90) * u, rand() * 6.28, colours[Math.floor(rand() * colours.length)], "rgba(80,20,5,0.35)");
      }
    },
  },
  {
    id: "full-moon",
    name: "Full moon",
    ink: silver,
    accent: "#e9c46a",
    muted: "#aeb8d8",
    shadow: "rgba(0,0,0,0.6)",
    box: [0.36, 0.78],
    markY: (w, h, u) => h * 0.86 - 26 * u,
    paint(ctx, w, h, rand) {
      const u = Math.min(w, h) / 1080;
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#14284a");
      g.addColorStop(0.7, "#0b1730");
      g.addColorStop(1, "#060c1a");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      stars(ctx, w, h, rand, 300, "#f5f1e0", 0, h * 0.7);
      fullMoon(ctx, w / 2, h * 0.17, 92 * u);
      // hills and a still lake at the bottom
      const lake = h * 0.86;
      ctx.fillStyle = "#08101f";
      ctx.beginPath();
      ctx.moveTo(0, lake);
      for (let x = 0; x <= w; x += 20 * u) ctx.lineTo(x, lake - (60 + 50 * Math.sin(x / (170 * u)) + 35 * Math.sin(x / (61 * u) + 1)) * u);
      ctx.lineTo(w, lake);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#0d1a33";
      ctx.fillRect(0, lake, w, h - lake);
      // moonlight on the water
      ctx.fillStyle = "rgba(255,240,200,0.5)";
      for (let i = 0; i < 9; i++) {
        const y = lake + (14 + i * 14) * u;
        const half = (60 - i * 5) * u * (0.7 + rand() * 0.6);
        ctx.fillRect(w / 2 - half, y, half * 2, 3 * u);
      }
      ctx.strokeStyle = "rgba(220,228,248,0.45)";
      ctx.lineWidth = 2 * u;
      ctx.strokeRect(38 * u, 38 * u, w - 76 * u, h - 76 * u);
    },
  },
  {
    id: "vyug",
    name: "Vyug",
    ink: goldGradient,
    accent: "#f6d27a",
    muted: "#efc9a0",
    shadow: "rgba(0,0,0,0.5)",
    box: [0.34, 0.84],
    boxW: 0.72,
    paint(ctx, w, h, rand) {
      const u = Math.min(w, h) / 1080;
      const g = ctx.createRadialGradient(w / 2, h * 0.5, 0, w / 2, h / 2, Math.hypot(w, h) / 1.5);
      g.addColorStop(0, "#9a1b1b");
      g.addColorStop(1, "#4a0808");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      speckle(ctx, w, h, rand, (w * h) / 500, "#f6d27a", "#2a0303", 0.1);
      vyug(ctx, w / 2, h * 0.17, Math.min(w, h) * 0.15, ["#f6d27a", "#fff3d6", "#6fbf73", "#f6d27a"]);
      const gold = goldGradient(ctx, 0, h);
      ctx.strokeStyle = gold;
      ctx.lineWidth = 3 * u;
      ctx.strokeRect(36 * u, 36 * u, w - 72 * u, h - 72 * u);
      // a row of small triangles along the bottom, like a festive border
      ctx.fillStyle = gold;
      const n = Math.round((w - 120 * u) / (40 * u));
      const step = (w - 120 * u) / n;
      for (let i = 0; i < n; i++) {
        const x = 60 * u + i * step;
        ctx.beginPath();
        ctx.moveTo(x, h - 120 * u);
        ctx.lineTo(x + step, h - 120 * u);
        ctx.lineTo(x + step / 2, h - 96 * u);
        ctx.closePath();
        ctx.fill();
      }
    },
  },
];

export const DESIGN_BY_ID = new Map(DESIGNS.map((d) => [d.id, d]));
