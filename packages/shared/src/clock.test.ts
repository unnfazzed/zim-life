import { describe, expect, it } from "vitest";
import {
  CITY_CLOCK_EPOCH_MS,
  MS_PER_GAME_DAY,
  MS_PER_GAME_MINUTE,
  gameTimeAt,
  msUntilGameHour,
  realWeekStartMs,
  realWeeksBetween,
} from "./clock.js";

describe("game clock", () => {
  it("is 24 real minutes per game day, one real second per game minute", () => {
    expect(MS_PER_GAME_DAY).toBe(24 * 60 * 1000);
    expect(MS_PER_GAME_MINUTE).toBe(1000);
  });

  it("reads Day 1 00:00 at the epoch and clamps before it", () => {
    expect(gameTimeAt(CITY_CLOCK_EPOCH_MS)).toEqual({ day: 1, hour: 0, minute: 0, isNight: true });
    expect(gameTimeAt(CITY_CLOCK_EPOCH_MS - 5_000)).toEqual({ day: 1, hour: 0, minute: 0, isNight: true });
  });

  it("advances one game hour per real minute", () => {
    const t = gameTimeAt(CITY_CLOCK_EPOCH_MS + 6 * 60_000 + 30_000); // 6 real min 30 s
    expect(t).toEqual({ day: 1, hour: 6, minute: 30, isNight: false });
  });

  it("rolls into the next day after 24 real minutes", () => {
    expect(gameTimeAt(CITY_CLOCK_EPOCH_MS + MS_PER_GAME_DAY + 19 * 60_000)).toEqual({ day: 2, hour: 19, minute: 0, isNight: true });
  });

  it("counts down to the next 6pm payout", () => {
    expect(msUntilGameHour(CITY_CLOCK_EPOCH_MS, 18)).toBe(18 * 60_000);
    expect(msUntilGameHour(CITY_CLOCK_EPOCH_MS + 18 * 60_000, 18)).toBe(MS_PER_GAME_DAY);
    expect(() => msUntilGameHour(0, 24)).toThrow(RangeError);
  });
});

describe("real calendar (Harare, UTC+2)", () => {
  it("starts weeks on Monday 00:00 Harare time", () => {
    // Wednesday 2026-12-02 10:00 Harare → Monday 2026-11-30 00:00 Harare = 2026-11-29 22:00 UTC
    expect(realWeekStartMs(Date.UTC(2026, 11, 2, 8, 0))).toBe(Date.UTC(2026, 10, 29, 22, 0));
  });

  it("treats Sunday 23:30 Harare as the end of the week, not the next one", () => {
    // Sunday 2026-12-06 23:30 Harare = 21:30 UTC
    expect(realWeekStartMs(Date.UTC(2026, 11, 6, 21, 30))).toBe(Date.UTC(2026, 10, 29, 22, 0));
  });

  it("counts Mondays crossed", () => {
    const sun = Date.UTC(2026, 11, 6, 21, 30); // Sun 23:30 Harare
    const mon = Date.UTC(2026, 11, 6, 22, 30); // Mon 00:30 Harare
    expect(realWeeksBetween(sun, mon)).toBe(1);
    expect(realWeeksBetween(mon, mon + 6 * 86_400_000)).toBe(0);
    expect(realWeeksBetween(mon, sun)).toBe(0);
  });
});
