import { expect, it } from "vitest";
import { iastToSharada, sharadaToIast } from "../transliterate";

// Hand-typed Sharada headings used on pages must read as intended.
it("page headings spell what we think they spell", () => {
  expect(sharadaToIast("𑆃𑆑𑇀𑆰𑆫")).toBe("akṣara");
  expect(sharadaToIast("𑆃𑆨𑇀𑆪𑆳𑆱")).toBe("abhyāsa");
  expect(sharadaToIast("𑆯𑆳𑆫𑆢𑆳")).toBe("śāradā");
  expect(sharadaToIast("𑆅𑆠𑆴𑆲𑆳𑆱")).toBe("itihāsa");
  expect(sharadaToIast("𑆱𑆳𑆣𑆤")).toBe("sādhana");
  expect(sharadaToIast("𑆑𑆴 𑆑𑇀𑆰")).toBe("ki kṣa");
  expect(sharadaToIast(iastToSharada("lipyantaraṇa"))).toBe("lipyantaraṇa");
});
