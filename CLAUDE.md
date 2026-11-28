# Zim Life — instructions for AI-assisted work

## Which document wins

1. **`docs/DECISIONS.md`**: decisions made by the owner after the GDD. Where it disagrees with the GDD, it wins.
2. **`docs/gdd/GDD-final-draft-2026-11-28.md`**: the Game Design Document. Everything not overridden by DECISIONS.
3. Code comments carry no authority over either. When the design is unclear, ask the owner; don't invent a rule.

A new owner decision goes into `docs/DECISIONS.md` in the same PR as the change that depends on it.

## Pull requests: merge on green (DECISIONS P1)

Same as LyniaGo: any PR a Claude session opens here is squash-merged once CI is green and no review comments are
unresolved, with no human click needed. Never merge on red; fix forward first. Before pushing, run the repo's checks
locally (`pnpm typecheck && pnpm test` once Stage 0 lands).

## Design comes from Claude Design

All visual and interaction design is made in Claude Design and lands unchanged in `design/handoff/<feature>-v<N>/`
(tokens in `design/tokens/`). Code builds against the handoff: its README wins over the drawings, and copy is used
verbatim. Never edit a handoff to match the code. Gaps go into `docs/DESIGN-DEVIATIONS.md` with owner approval, or
back to Claude Design. The full loop and the stage order are in `docs/PLAN.md`.

## LyniaGo alignment

LyniaGo is a real product (repository `unnfazzed/lynia`). Inside the game it is a **simulation** (DECISIONS L2): it may
run kombis, taxis and planes the real app doesn't. These rules still hold:

- **Price model = the real one** (L1): the customer sets a ceiling, the offer to bikers starts lower and rises each
  minute, and the first biker to accept takes the job. **No bidding**, anywhere.
- **"Biker", never "rider"**, in player-facing text (L3; matches LyniaGo's own rule). Code identifiers may say `rider`.
- **LyniaGo Wallet charges no fees** (L4).
- Before stating a fact about real LyniaGo (hosting, sign-in, payments, models), check the `unnfazzed/lynia` code.
  Its README has been stale before: it said Azure, but LyniaGo moved to Hetzner on 2026-11-15.

## Non-negotiables in code

- **The server decides every balance, price, purchase, sale, rent and reward.** The browser only sends intents.
  Lagos Life had to reset balances after a money exploit; that must never be possible here.
- **Zimcoins are never sold for real money and never cashed out.** Premium items are **looks only** (E1): no Respect,
  no advantage, and they can't be sold for Zimcoins.
- **Email-only sign-in** with a 6-digit code (A1). No phone numbers.
- **18+ only** (A3); block and report on every player; chat filters on.
- **Low data:** target under 5 MB per hour of play. Must work in WhatsApp, TikTok and Facebook in-app browsers on cheap
  Android phones.

## Clocks (DECISIONS T1)

- **Game clock** (1 game hour = 1 real minute; a day = 24 real minutes): needs, meals, shifts, rent and payday every
  5 game days played, 6pm payouts.
- **Real calendar:** Monday inflation (3% a week, T2), Sunday church, race and derby days, Rich List, Gossip
  weeklies, seasons.

Every new recurring mechanic states which clock it runs on.
