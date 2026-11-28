import type { GameTime } from "@zim-life/shared";

/** The clock line shown on screen. Placeholder text until the energies-bar handoff lands (docs/PLAN.md Stage 4). */
export function formatGameTime(t: GameTime): string {
  const hh = String(t.hour).padStart(2, "0");
  const mm = String(t.minute).padStart(2, "0");
  return `Day ${t.day} · ${hh}:${mm}`;
}
