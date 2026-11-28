import { describe, expect, it } from "vitest";
import { WEEKLY_INFLATION_RATE, inflatedPriceCents, priceIndex } from "./inflation.js";

describe("weekly inflation", () => {
  it("is 3% a real week (DECISIONS T2)", () => {
    expect(WEEKLY_INFLATION_RATE).toBe(0.03);
  });

  it("compounds from 1.0 at the season rebase", () => {
    expect(priceIndex(0)).toBe(1);
    expect(priceIndex(1)).toBeCloseTo(1.03, 10);
    expect(priceIndex(6)).toBeCloseTo(1.194052, 6); // a Feb–Easter season is ~6 Mondays
  });

  it("rounds prices to whole Zimcoin cents", () => {
    expect(inflatedPriceCents(100, 1)).toBe(103); // bread 1.00 → 1.03
    expect(inflatedPriceCents(50, 6)).toBe(60); // ZUPCO 0.50 → 0.60
  });

  it("rejects bad input", () => {
    expect(() => priceIndex(-1)).toThrow(RangeError);
    expect(() => priceIndex(1.5)).toThrow(RangeError);
    expect(() => inflatedPriceCents(0, 1)).toThrow(RangeError);
    expect(() => inflatedPriceCents(1.5, 1)).toThrow(RangeError);
  });
});
