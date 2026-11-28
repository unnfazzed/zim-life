# Zim Life

A free, multiplayer life simulator set in Harare, played in the phone browser. Mai, your mother back home, narrates it,
and LyniaGo is the in-game transport, delivery and wallet partner.

Draw a starting life, work, pay rent, survive load-shedding and make it in Harare alongside thousands of real players.

## Status

Design is done and Stage 0 (repo, CI, placeholder client and API) is built; see `docs/PLAN.md` for the stages. Season 1
launches in the **3rd week of February 2027** and ends on **Easter weekend 2027**. The look is a low-poly 3D Harare seen
from an isometric camera.

## Documents

| Document | What it is |
|---|---|
| [`docs/GDD.md`](docs/GDD.md) | **The current Game Design Document**, with every decision applied and tagged |
| [`docs/DECISIONS.md`](docs/DECISIONS.md) | The owner's decisions after the final draft, and why. **Wins on any conflict.** |
| [`docs/PLAN.md`](docs/PLAN.md) | The build plan: every stage in dependency order (Claude Design designs, Claude Code builds) |
| [`docs/gdd/GDD-final-draft-2026-11-28.md`](docs/gdd/GDD-final-draft-2026-11-28.md) | The original final draft, as text (record only) |
| [`docs/gdd/GDD-final-draft-2026-11-28.docx`](docs/gdd/GDD-final-draft-2026-11-28.docx) | The original Word file (record only) |

## Planned stack

Three.js (low-poly 3D, isometric camera) in the phone browser · a real-time room server · NestJS + PostgreSQL for accounts and the economy ·
own Hetzner servers behind Cloudflare. See `docs/DECISIONS.md` § Build.

## Develop

Needs Node 22 and pnpm 10 (`corepack enable`).

```bash
pnpm install
```

```bash
pnpm typecheck && pnpm test && pnpm build
```

```bash
pnpm --filter @zim-life/client dev
```

| Path | What |
|---|---|
| `apps/client` | The game: Three.js in the phone browser (Vite) |
| `apps/api` | Accounts, money and the economy: NestJS 11 (PostgreSQL arrives in Stage 3) |
| `packages/shared` | Game rules both sides use: the two clocks, inflation |
| `design/` | Claude Design handoffs and tokens, never edited by code PRs |
