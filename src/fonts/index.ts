import localFont from "next/font/local";
import { Geist } from "next/font/google";

/**
 * Satisar Sharada (SIL OFL 1.1) by Vinodh Rajan & Sunil Mahnoori.
 * `display: "block"` avoids briefly showing Sharada in a fallback font whose glyphs may be wrong.
 */
export const satisar = localFont({
  src: "./satisar.ttf",
  variable: "--font-satisar",
  display: "block",
});

/** UI font. Downloaded at build time and self-hosted: visitors never contact Google. */
export const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});
