import { describe, expect, it } from "vitest";
import { formatGameTime } from "./hud.js";

describe("formatGameTime", () => {
  it("pads hours and minutes", () => {
    expect(formatGameTime({ day: 3, hour: 6, minute: 5, isNight: false })).toBe("Day 3 · 06:05");
  });
});
