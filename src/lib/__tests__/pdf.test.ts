import { expect, it } from "vitest";
import { jpegToPdf } from "../pdf";

it("writes a well-formed single-image PDF", () => {
  const fakeJpeg = new Uint8Array([0xff, 0xd8, 1, 2, 3, 0xff, 0xd9]);
  const pdf = jpegToPdf(fakeJpeg, 100, 50, 595.28, 841.89);
  const text = new TextDecoder("latin1").decode(pdf);
  expect(text.startsWith("%PDF-1.4")).toBe(true);
  expect(text.trimEnd().endsWith("%%EOF")).toBe(true);
  // every xref offset points at "n 0 obj"
  const xrefAt = Number(text.match(/startxref\n(\d+)/)![1]);
  expect(text.slice(xrefAt, xrefAt + 4)).toBe("xref");
  const offsets = [...text.slice(xrefAt).matchAll(/(\d{10}) 00000 n/g)].map((m) => Number(m[1]));
  expect(offsets).toHaveLength(6);
  offsets.forEach((o, i) => expect(text.slice(o, o + 7)).toBe(`${i + 1} 0 obj`));
  // the image bytes are embedded unchanged with the right length
  expect(text).toContain("/Width 100 /Height 50");
  expect(text).toContain(`/Length ${fakeJpeg.length}`);
  expect(text).toContain("/MediaBox [0 0 595.28 841.89]");
});
