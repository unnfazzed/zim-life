#!/usr/bin/env node
// Design freeze (docs/PLAN.md, "How design reaches code"): handoffs land unchanged and are never edited to match
// the code. Adding new files under design/ is allowed; modifying, deleting or renaming existing ones fails unless
// docs/DESIGN-DEVIATIONS.md changes in the same PR.
//
// Usage: node scripts/check-design-freeze.mjs [baseRef]   (default: origin/main)
import { execFileSync } from "node:child_process";

const base = process.argv[2] ?? process.env.DESIGN_FREEZE_BASE ?? "origin/main";
const out = execFileSync("git", ["diff", "--name-status", "-M", `${base}...HEAD`], { encoding: "utf8" });

const changed = [];
let ledgerTouched = false;
for (const line of out.split("\n").filter(Boolean)) {
  const [status, ...paths] = line.split("\t");
  if (paths.includes("docs/DESIGN-DEVIATIONS.md")) ledgerTouched = true;
  const touchesDesign = paths.some((p) => p.startsWith("design/"));
  if (touchesDesign && !status.startsWith("A")) changed.push(`${status}\t${paths.join(" -> ")}`);
}

if (changed.length > 0 && !ledgerTouched) {
  console.error("design-freeze: these existing design files changed without a docs/DESIGN-DEVIATIONS.md entry:");
  for (const c of changed) console.error(`  ${c}`);
  console.error("Handoffs are never edited to match the code. Add a new -v<N> folder, or log an owner-approved deviation.");
  process.exit(1);
}
console.log(`design-freeze: ok (${changed.length} existing design file(s) changed${changed.length ? ", ledger updated" : ""})`);
