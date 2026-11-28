/**
 * The two clocks of Zim Life (docs/DECISIONS.md T1).
 *
 * - GAME CLOCK: 1 game hour = 1 real minute, so 1 game minute = 1 real second and a game day = 24 real minutes.
 *   The whole city shares it (day/night, shop hours, the 6pm payout). Per-player counters such as "game days
 *   played" for rent are NOT this clock: they only advance while the player is online and live on the server.
 * - REAL CALENDAR: Harare time (Africa/Harare, UTC+2, no daylight saving). Weekly city events (Monday inflation,
 *   Sunday church, race day, Rich List) and seasons run on it.
 */

/** Real milliseconds per game minute. */
export const MS_PER_GAME_MINUTE = 1_000;
/** Real milliseconds per game day (24 real minutes). */
export const MS_PER_GAME_DAY = 24 * 60 * MS_PER_GAME_MINUTE;

/** Harare is UTC+2 all year. */
export const HARARE_UTC_OFFSET_MS = 2 * 60 * 60 * 1_000;

/**
 * The instant the shared city clock reads Day 1, 00:00. Any fixed instant works; it is a Monday midnight in Harare
 * so the two clocks are easy to compare in logs. Changing it moves every player's day/night at once.
 */
export const CITY_CLOCK_EPOCH_MS = Date.UTC(2026, 10, 29, 22, 0, 0); // 2026-11-30 00:00 Harare (a Monday)

export interface GameTime {
  /** 1-based game day since the epoch. */
  day: number;
  hour: number;
  minute: number;
  /** Night is 19:00–05:59, matching the GDD's day storyboard (wake 06:00, night out 19:00). */
  isNight: boolean;
}

/** The shared city clock at a real instant. Instants before the epoch clamp to Day 1, 00:00. */
export function gameTimeAt(nowMs: number): GameTime {
  const elapsed = Math.max(0, nowMs - CITY_CLOCK_EPOCH_MS);
  const day = Math.floor(elapsed / MS_PER_GAME_DAY) + 1;
  const minuteOfDay = Math.floor((elapsed % MS_PER_GAME_DAY) / MS_PER_GAME_MINUTE);
  const hour = Math.floor(minuteOfDay / 60);
  const minute = minuteOfDay % 60;
  return { day, hour, minute, isNight: hour >= 19 || hour < 6 };
}

/** Real ms until the city clock next reads `hour`:00 (e.g. 18 for the daily 6pm payout). */
export function msUntilGameHour(nowMs: number, hour: number): number {
  if (!Number.isInteger(hour) || hour < 0 || hour > 23) throw new RangeError(`hour must be 0–23, got ${hour}`);
  const elapsed = Math.max(0, nowMs - CITY_CLOCK_EPOCH_MS);
  const intoDay = elapsed % MS_PER_GAME_DAY;
  const target = hour * 60 * MS_PER_GAME_MINUTE;
  const wait = target - intoDay;
  return wait > 0 ? wait : wait + MS_PER_GAME_DAY;
}

/** Start (as a UTC instant) of the real Harare week containing `nowMs`. Weeks start Monday 00:00 Harare time. */
export function realWeekStartMs(nowMs: number): number {
  const harare = new Date(nowMs + HARARE_UTC_OFFSET_MS);
  const daysSinceMonday = (harare.getUTCDay() + 6) % 7;
  const midnightHarare = Date.UTC(harare.getUTCFullYear(), harare.getUTCMonth(), harare.getUTCDate());
  return midnightHarare - daysSinceMonday * 86_400_000 - HARARE_UTC_OFFSET_MS;
}

/** Whole real Harare weeks (Monday boundaries crossed) from `fromMs` to `toMs`. Never negative. */
export function realWeeksBetween(fromMs: number, toMs: number): number {
  if (toMs <= fromMs) return 0;
  return Math.round((realWeekStartMs(toMs) - realWeekStartMs(fromMs)) / (7 * 86_400_000));
}
