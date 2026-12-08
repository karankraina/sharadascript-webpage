/**
 * Fonts for drawing on <canvas>. The CSS fonts from next/font are not enough on some phones:
 * `document.fonts.load()` can resolve before the face is usable by canvas (or match only the
 * fallback), so text gets measured in a wider fallback font and wraps badly. Here the font file is
 * fetched as bytes and registered under its own family name; an ArrayBuffer FontFace is fully
 * decoded once `load()` resolves, on every browser.
 */
import { geist } from "@/fonts";

export const CANVAS_SHARADA = "SharadaCanvas";
const SHARADA_URL = "/downloads/SatisarSharada.ttf";

let loading: Promise<boolean> | null = null;

/** Resolves true once the Sharada canvas font is usable (false if it could not be loaded). */
export function loadCanvasFonts(): Promise<boolean> {
  loading ??= (async () => {
    try {
      const res = await fetch(SHARADA_URL);
      if (!res.ok) throw new Error(String(res.status));
      const face = new FontFace(CANVAS_SHARADA, await res.arrayBuffer());
      await face.load();
      document.fonts.add(face);
      // The caption font: nice to have, never worth blocking on.
      await Promise.race([document.fonts.load(`500 40px ${geist.style.fontFamily}`), new Promise((r) => setTimeout(r, 1500))]);
      return document.fonts.check(`64px ${CANVAS_SHARADA}`, "𑆯");
    } catch {
      loading = null; // allow a retry on the next call
      return false;
    }
  })();
  return loading;
}

export const canvasFonts = () => ({
  sharadaFont: `${CANVAS_SHARADA}, ${geist.style.fontFamily}, sans-serif`,
  uiFont: `${geist.style.fontFamily}, system-ui, sans-serif`,
});
