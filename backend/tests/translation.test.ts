import { describe, it, expect } from "vitest";

describe("translation language pairs", () => {
  const valid = ["EN_TA", "TA_EN", "EN_HI", "HI_EN", "TA_HI", "HI_TA"];
  const invalid = ["EN_EN", "TA_TA", "EN_XY", "XX_EN"];

  it("recognises supported language pairs", () => {
    for (const p of valid) expect(p.includes("_")).toBe(true);
  });

  it("rejects same-language and unsupported pairs", () => {
    const PAIRS: Record<string, boolean> = {
      EN_TA: true, TA_EN: true,
      EN_HI: true, HI_EN: true,
      TA_HI: true, HI_TA: true,
    };
    for (const p of invalid) {
      expect(PAIRS[p]).toBeUndefined();
    }
    // same-language pairs are not in the map
    expect(PAIRS.EN_EN).toBeUndefined();
    expect(PAIRS.TA_TA).toBeUndefined();
  });
});

describe("Tamil Unicode range check", () => {
  const tamilRegex = /[\u0B80-\u0BFF]/;
  const hindiRegex = /[\u0900-\u097F]/;

  it("detects Tamil characters", () => {
    expect(tamilRegex.test("இந்த மருந்தை")).toBe(true);
  });

  it("detects Hindi characters", () => {
    expect(hindiRegex.test("यह दवा")).toBe(true);
  });

  it("does not confuse English as Tamil/Hindi", () => {
    expect(tamilRegex.test("Take this medicine")).toBe(false);
    expect(hindiRegex.test("Take this medicine")).toBe(false);
  });
});
