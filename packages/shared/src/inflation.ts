/**
 * Weekly inflation (docs/DECISIONS.md T2): 3% per REAL week, applied every Monday (Harare), rebased at season start.
 *
 * Money is integer Zimcoin cents everywhere (1 ZC = 100), so a ZUPCO trip of 0.5 ZC is 50. Never use floats for
 * balances; only the price index is fractional, and prices are rounded once.
 */

export const WEEKLY_INFLATION_RATE = 0.03;

/** Price index after `weeks` Mondays since the season's rebase (1.0 at week 0). */
export function priceIndex(weeks: number, weeklyRate: number = WEEKLY_INFLATION_RATE): number {
  if (!Number.isInteger(weeks) || weeks < 0) throw new RangeError(`weeks must be a non-negative integer, got ${weeks}`);
  return (1 + weeklyRate) ** weeks;
}

/** A base price (in ZC cents) after `weeks` Mondays, rounded to the nearest cent and never below 1 cent. */
export function inflatedPriceCents(baseCents: number, weeks: number, weeklyRate?: number): number {
  if (!Number.isInteger(baseCents) || baseCents <= 0) throw new RangeError(`baseCents must be a positive integer, got ${baseCents}`);
  return Math.max(1, Math.round(baseCents * priceIndex(weeks, weeklyRate)));
}
