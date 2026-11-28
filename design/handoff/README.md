# Design handoffs

Every visual and interaction design for Zim Life comes from **Claude Design** and lands here unchanged, one folder per
feature and version: `design/handoff/<feature>-v<N>/` (for example `first-session-v1/`).

Each handoff holds:
- `README.md`: what is in scope. **It wins over the drawings.**
- The screens at 360×720 (plus a 320×640 check), with every state: empty, loading, error, offline.
- Assets: SVG, PNG and sprite sheets.
- The copy, as a file the code imports verbatim (e.g. `copy.ts`).

Rules (docs/PLAN.md, "How design reaches code"):
- **Never edit a handoff to match the code.** A new design is a new folder (`-v2`); the old one stays as the record.
- Adding a new handoff folder is free. Changing or deleting anything already here fails CI's design-freeze check
  unless `docs/DESIGN-DEVIATIONS.md` changes in the same PR.
