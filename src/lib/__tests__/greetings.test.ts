import { describe, expect, it } from "vitest";
import { DESIGN_BY_ID } from "../greetings/designs";
import { OCCASIONS, READY_OCCASIONS, sharadaOf } from "../greetings/occasions";

const DEVANAGARI = /[ऀ-ॿ]/;
const SHARADA = /[\u{11180}-\u{111DF}]/u;

describe("greeting occasions", () => {
  it("has unique slugs", () => {
    expect(new Set(OCCASIONS.map((o) => o.slug)).size).toBe(OCCASIONS.length);
  });

  it.each(OCCASIONS.flatMap((o) => o.wordings.map((w) => [o.slug, w.id, w] as const)))("%s/%s converts fully to Sharada", (_, __, w) => {
    const s = sharadaOf(w);
    expect(s).toMatch(SHARADA);
    expect(s).not.toMatch(DEVANAGARI);
    expect(w.roman.trim()).not.toBe("");
  });

  it("only refers to designs that exist", () => {
    for (const o of OCCASIONS) for (const d of o.designs) expect(DESIGN_BY_ID.has(d), `${o.slug}: ${d}`).toBe(true);
  });

  it("gives every ready occasion page text that fits search results", () => {
    expect(READY_OCCASIONS.length).toBeGreaterThan(0);
    for (const o of READY_OCCASIONS) {
      expect(o.description.length, o.slug).toBeLessThanOrEqual(200);
      expect(o.about.length, o.slug).toBeGreaterThan(0);
      expect(o.glyph).toMatch(SHARADA);
    }
  });
});
