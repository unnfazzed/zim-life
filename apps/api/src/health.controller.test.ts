import { describe, expect, it } from "vitest";
import { HealthController } from "./health.controller.js";

describe("HealthController", () => {
  it("reports ok and the city clock", () => {
    const res = new HealthController().get();
    expect(res.ok).toBe(true);
    expect(res.gameTime.day).toBeGreaterThanOrEqual(1);
    expect(res.gameTime.hour).toBeGreaterThanOrEqual(0);
    expect(res.gameTime.hour).toBeLessThan(24);
  });
});
