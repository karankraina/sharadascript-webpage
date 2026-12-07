import { describe, expect, it } from "vitest";
import { detectNameInput, englishToIast, nameToSharada } from "../names";

describe("names", () => {
  const cases: [string, string][] = [
    ["Karan Raina", "करन रैना"],
    ["Priya Sharma", "प्रिया शर्मा"],
    ["Deepak", "दीपक"],
    ["Aditya", "अदित्या"],
    ["Rohit Kaul", "रोहित कौल"],
    ["Anjali Dhar", "अन्जली धर"],
    ["Sonu", "सोनू"],
    ["Lakshmi", "लक्ष्मी"],
    ["Pooja", "पूजा"],
  ];
  for (const [en, deva] of cases) it(`${en} -> ${deva}`, () => expect(nameToSharada(en).deva).toBe(deva));

  it("keeps Devanagari and IAST exactly", () => {
    expect(nameToSharada("करण").deva).toBe("करण");
    expect(nameToSharada("karaṇ").deva).toBe("करण्");
    expect(detectNameInput("Karan")).toBe("english");
    expect(detectNameInput("śiva")).toBe("iast");
  });

  it("only lengthens a final a after a consonant", () => {
    expect(englishToIast("raina")).toBe("rainā");
    expect(englishToIast("ma")).toBe("ma");
  });
});

it("sample names on the name page", () => {
  expect(nameToSharada("Surbhi Tickoo").deva).toBe("सुरभि टिक्कू");
  expect(nameToSharada("Raksha Raina").deva).toBe("रक्षा रैना");
});
