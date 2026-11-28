# Zim Life — Build plan (all stages, untimed)

The stages are in order of dependency, not dates. A stage starts when the stages it depends on are done. Stages that
don't depend on each other can run side by side.

**Who does what:**

| Tool | Owns |
|---|---|
| **Claude Design** | Every visual and interaction design: art style, characters, map tiles, buildings, UI screens, the in-game phone apps, share cards, icons, motion, plus the copy drawn on those screens. |
| **Claude Code** | All code, specs, data, tests, CI, infrastructure and deploys. It also writes the non-visual words (Mai's message library, event scripts, Gossip templates) as data files. |
| **Owner** | Decisions, approvals, accounts and money (servers, Paynow, domains), partners, rights, native-speaker checks. |

---

## How design reaches code (applies to every stage)

1. **Claude Design produces a handoff** per feature: screens at the canonical phone size (360×720, plus a 320×640
   check), every state (empty, loading, error, offline), assets (SVG/PNG/sprite sheets), the exact copy, and a short
   `README.md` saying what is in scope.
2. **The handoff lands in the repo unchanged**, at `design/handoff/<feature>-v<N>/`. Design tokens (colours, type,
   spacing, radii) live in `design/tokens/`. A new version is a new folder; the old one is the record.
3. **Claude Code builds against the handoff.** Its README wins over the drawings. Copy is used verbatim, from the
   handoff's copy file. The code never edits a handoff to match the code.
4. **When the code can't match a drawing** (a performance limit, an engine limit, a missing state), the gap goes into
   `docs/DESIGN-DEVIATIONS.md` with the owner's approval, or back to Claude Design for a new version.
5. **Each design-built PR attaches screenshots** of the game next to the handoff, so the owner can approve from a phone.

Every handoff must also respect the game's limits: a small download, cheap Android phones, in-app browsers, and data use
under 5 MB an hour.

---

## Stage 0 — Foundations

**Depends on:** nothing.

**Claude Code**
- ✅ Repository layout (pnpm + Turbo monorepo): `apps/client` (Three.js + Vite; it was Phaser until B2 changed), `apps/api` (NestJS 11),
  `packages/shared` (the clock and inflation maths, with tests), `design/`, `docs/`. `apps/rooms` (the real-time room
  server) arrives in Stage 3, once the Stage 2 protocol spec has chosen Colyseus or Socket.IO + Redis.
- ✅ CI: typecheck, unit tests, build, and a design-freeze check (changing or deleting an existing file under `design/`
  needs a `docs/DESIGN-DEVIATIONS.md` entry; adding a new handoff is free). Lint comes with the first real feature code.
- ✅ `docs/DESIGN-DEVIATIONS.md`; merge on green (DECISIONS P1).

**Owner**
- ~~Decide the merge policy~~: decided, merge on green as in LyniaGo (DECISIONS P1).
- Register domains and `@zimlife` handles now. Brand protection can't wait for launch.

**Done when:** an empty app builds and tests in CI.

---

## Stage 1 — Look and design system

**Depends on:** nothing. Runs alongside Stage 0.

**Claude Design**
- Two or three low-poly 3D styles for Harare, seen from an isometric camera (DECISIONS B2). The owner
  picks one.
- The design system for the chosen style: tokens, type, icons, buttons, sheets and toasts.
- Art bible: character base (male and female bodies, skin tones, hair, outfits as layers), building and street-kit style (modular low-poly pieces, a small shared texture atlas),
  day/night and load-shedding lighting, and LyniaGo's in-game look (bikes, kombis, taxis, planes).

**Claude Code**
- A performance test of the chosen style in Three.js: a sample district plus 100 animated (skinned, instanced where
  possible) characters on a cheap Android in a WhatsApp in-app browser, including first-load size and a
  low-quality fallback (fewer shadows, lower resolution). Report the frame rate, memory and download size back to Claude Design before art is mass-produced.

**Done when:** the style is chosen, tokens are in `design/tokens/`, and the performance test passes.

---

## Stage 2 — Specs that lock the rules

**Depends on:** `docs/DECISIONS.md` (done). Runs alongside Stages 0–1.

**Claude Code** writes each spec as a document plus code in `packages/shared`:
- **Clock spec:** every recurring mechanic and which clock it runs on (DECISIONS T1), including the real-day beats (R3)
  and Mai's push quiet hours (R4); the online/offline rules and the welcome-back trigger (R8).
- **Economy spec plus simulator:** every way money enters (jobs, payouts, church, starting cash) and leaves (rent,
  rates, upkeep, fuel, fines, entry fees, depreciation; the LyniaGo Wallet has none, L4); inflation at 3% a week; asset
  growth; season rebasing and season-gains rankings (E2); the Wednesday mukando rules (R1); welcome-back sadza and rent
  grace (R8); coin-gift limits (A4). The simulator plays thousands of bots through a season, including players who stop
  for days, and must show new players can always survive, nobody is punished for being away, and no strategy runs away.
- **Data model:** accounts, characters, inventory, property, jobs, relationships, ledgers. Every Zimcoin movement is a
  ledger row decided by the server.
- **Network protocol:** rooms, the intents a client may send, what the server sends nearby players, and a data-budget
  maths check against 5 MB an hour.
- **LyniaGo-in-game spec:** the real ceiling and rising-offer model (L1), the biker job, rides, the wallet (no fees),
  copy rules ("biker").

**Owner:** approve the economy numbers once the simulator runs.

**Done when:** all five specs are approved and the simulator runs a full season without breaking the economy.

---

## Stage 3 — Technical skeleton

**Depends on:** 0, 2.

**Claude Code**
- Email sign-in with a 6-digit code (A1); date of birth with under-18s blocked (A3); a device check for new accounts
  (A2).
- The room server: one live space per area, about 100 players a copy, extra copies opened automatically, friends kept
  together, nearby-only updates, smooth reconnects.
- The API and PostgreSQL ledger; server-run money from the very first commit.
- Deploys to Zim Life's own Hetzner servers behind Cloudflare (B3); staging and production; error and analytics
  reporting.

**Owner:** Hetzner project and billing, the email-sending service, Cloudflare zone.

**Engagement:** home-screen install and web push for Mai (R4: two a day max, quiet 22:00–07:00, per-kind opt-in); analytics events for return on days 1/7/30, session length, friends, Gossip mentions and mukando membership (R9).

**Done when:** two phones sign in and see each other walk around a blank map on staging.

---

## Stage 4 — First session (the vertical slice)

**Depends on:** 1, 3.

**Claude Design:** sign-up, character creator, the life-draw cards and result share card, the first home interiors,
tuckshop, Copacabana, the energies bar, the in-game phone shell (Mai's chat, LyniaGo app, wallet), and the
load-shedding look.

**Claude Code:** the GDD's first-session storyboard end to end: draw → wake up → Mai → tuckshop and the change problem →
kombi or ZUPCO → first shift → load-shedding → a LyniaGo food order delivered by a biker → the bhawa → sleep → Day 2 and
the first inflation lesson.

**Owner:** play it with friends.

**Engagement:** friends by day 3 (R9): the bhawa scene, the mukando prompt, kombi co-riders as one-tap friends; Mai's first today/this-week goals (R6).

**Done when:** a new player gets through the first 10 minutes with no tutorial screen, and shares the draw card.

---

## Stage 5 — Core systems

**Depends on:** 4.

**Claude Design:** need warnings and collapse/clinic, rent and eviction, the housing tiers, job boards, CV and interview,
the payday screen, the wallet with its inflation meter, price tags showing last week's price, and Mai's reply choices
with the Mai Bond meter.

**Claude Code**
- All 9 needs (C3) on the game clock; collapse and clinic; no permanent death.
- Rent every 5 game days played, with Mai's warning only (T4); a 10% late penalty, then a drop of one housing tier;
  storage.
- Jobs: hustle, shift, gig and trade; skills; 5-level careers; three late arrivals and you're fired; retrenchment.
- Cash with the change problem, and the LyniaGo Wallet with no fees.
- Inflation every real Monday, shown everywhere (banner, wallet, price tags, Mai).
- The Mai message engine (triggers, starting life, replies, Mai Bond), plus random events (1–3 a day).

**Engagement:** Mai's today / this week / this season checklist and near-goal nudges (R6); welcome back after two or more real days away, with a free plate of sadza, a "what you missed" digest and one game day of rent grace (R8); the real-day beats (R3); mini-games Hwindi call, Mbare haggle and Kombi/taxi run (R5).

**Done when:** a player can live a full week on each of the 8 starting lives.

---

## Stage 6 — LyniaGo in the game

**Depends on:** 5.

**Claude Design:** the LyniaGo phone app (food, groceries, pharmacy, parcels, rides) built from LyniaGo's real design
language, with the ceiling and rising-offer screens; the biker job app (sign-up, in-game KYC, live job offers, earnings,
upgrades); kombi, taxi, luxury and air booking.

**Claude Code**
- Orders between real players and computer customers, priced with the real ceiling and rising-offer model; the first
  biker to accept takes it.
- Biker, driver, hwindi and chauffeur jobs; fuel price moves fares; traffic-camera and spot fines; mushikashika and
  ZUPCO as the non-LyniaGo options.
- Players owning and running a LyniaGo taxi service.

**Engagement:** the Biker route mini-game, with tips depending on time (R5).

**Done when:** a player orders food that another real player delivers, and pays the accepted price.

---

## Stage 7 — The whole map

**Depends on:** 4. Grows alongside 5–6.

**Claude Design:** every area: Copacabana and the other ranks, Mbare Musika, CBD/Joina City, Sam Levy's, the townships,
peri-urban stands, Avondale, Borrowdale, UZ, Charge Office, the clinic, Rufaro, the church, Lake Chivero, Donnybrook, the
braai spots, bars and Ximex.

**Claude Code:** each area as its own room, travel between them, the load-shedding schedule by area, and water cuts.

**Done when:** every GDD place can be reached and works.

---

## Stage 8 — Social and multiplayer

**Depends on:** 5.

**Claude Design:** chat by place and private messages, profiles, the friends list, the relationship meter, dating,
roora and the wedding event, mukando groups, gift flows, block and report.

**Claude Code**
- Proximity and private chat with filters (party names, slurs, scam phrases); block and report; a moderation tool.
- The relationship ladder; dating, roora and marriage (male/female only, per the GDD); breakups; family requests.
- Mukando (3–10 players, weekly real-calendar payouts).
- Coin gifts with limits (A4): friends only, a daily cap, no request button, and detection of one-way flows.
- Player-hosted events.

**Owner:** who moderates, and how reports are handled.

**Engagement:** Wednesday mukando day with its rules: the pot pays when everyone has paid, an absent player's share comes from their wallet or their turn moves back, and nobody else loses money (R1); a friend as munyai for roora; funeral contributions; "What's on tonight" posters and invites with RSVPs (R7).

**Done when:** strangers can meet, chat, date, marry and run a mukando safely.

---

## Stage 9 — Owning things

**Depends on:** 5. Economy numbers from Stage 2.

**Claude Design:** the furniture shop, lay-by, home decorating, stand buying (estate agent, sabhuku, land baron, council
check), building stages, property management screens, business dashboards, hiring, cattle and farming kumusha, the
selling and escrow flows.

**Claude Code**
- Furniture that does things; lay-by; moving and storage; depreciation.
- Stands, building in stages, council takeovers, a real-estate market, rents set by landlords, computer tenants.
- Businesses, taxi fleets, hiring players, cattle, farming, daily 6pm payouts.
- Player-to-player sales with Zimcoins held by the game (escrow); selling to Mbare or an estate agent.

**Done when:** a Ghetto Yut can buy a stand, build, let rooms and lose it to council, and an owner can hire another
player.

---

## Stage 10 — Town life

**Depends on:** 7, 8.

**Claude Design:** braai spot flow (butcher, braai master, car set-up), bars (counter, tables, VIP, dance floor, pool),
music bidding, live shows and tickets, golf, Lake Chivero activities, Donnybrook racing and the trackside bar, cars and
their running costs, church and tithe, UZ campus life, SRC elections.

**Claude Code**
- Entry fees, the 20% uptown tip, bar tabs, arrests and a night at Charge Office.
- Music bidding, weekend shows, football days.
- Mini-games: Donnybrook racing (skill plus car), golf.
- Cars: tiers, Respect gates, fuel, service, licence and insurance, breakdowns.
- Boats and private islands.
- Church: attendance pay, the 10% tithe, one capped blessing, KJV verses.
- UZ: fees, lectures, library, exams, sups, attachment, graduation, hostels, parties, assignment cheating.
- SRC elections only (C2).

**Owner:** music rights from the five artists; venues for live shows and golf; what makes each uptown bar different.

**Engagement:** the Braai master mini-game (R5); Thursday kitchen parties and the weekend board (R3).

**Done when:** every GDD town-life activity can be played.

---

## Stage 11 — Harare Gossip and the lists

**Depends on:** 8, 9, 10 (it reports on them).

**Claude Design:** the Harare Gossip app (headlines, Spotted, blind items, who's dating who, reactions), share cards,
the Rich List, the Most Wanted board, raid tip-offs, classifieds.

**Claude Code:** turning game events into headlines from templates (no player-typed text), the opt-out, the weekly Rich
List ranking what was gained this season (E2) with a fair-play check, the Wanted board, true and false tip-offs, player
classifieds.

**Engagement:** the weekly mention guarantee for every active player, from small sections, with WhatsApp-status share cards (R2).

**Done when:** a week of play produces a full, accurate Gossip feed and lists.

---

## Stage 12 — Seasons

**Depends on:** 5, 11.

**Claude Design:** the season intro, Mai's countdown, the Easter kumusha trip and village judgement, result cards,
E-Kreator's adverts and collapse.

**Claude Code**
- A season engine (start, rebase, carry-over, reset of what resets).
- Season 1 (3rd week of February 2027 to Easter weekend 2027) with its finale.
- E-Kreator: run by the server, one a season, capped deposits.
- December Homecoming as a later season.

**Done when:** a full season plays end to end on staging.

---

## Stage 13 — Words (content)

**Depends on:** 5. Runs through every later stage.

**Claude Code** writes as data files (Claude Design writes the copy drawn on screens):
- The draw-card taglines and the first-session script.
- About 100 Mai messages (by trigger and starting life, with replies and Mai Bond effects).
- The recurring characters, every random event, 30–50 Gossip templates and everyday text.
- Chat filter lists.

**Owner:** a native Shona speaker checks every phrase; confirm the spellings of "Hulengende" and "Jnr Spraggar".

**Engagement:** Mai's push messages (only about the game world, never guilt; R4) and the small-section Gossip templates (R2).

**Done when:** no screen shows placeholder text.

---

## Stage 14 — Earning money

**Depends on:** 3 (Paynow), 7 (billboard places), 11 (classifieds).

**Claude Design:** the cosmetics store and mirror try-on, the Season Pass, buying for another player and diaspora gifts,
billboard and kombi-wrap ad cards, the leaving-the-game notice, the self-serve booking page, and the advertiser's weekly
report.

**Claude Code**
- Paynow payments confirmed by the server before an item unlocks. Premium items are looks only (E1) and can't be sold
  for Zimcoins.
- Billboards: rotation, tracked tap-outs to WhatsApp or a website, link checks, report-an-ad, booking, approval,
  weekly reports.
- Classifieds.

**Owner:** the Paynow merchant account; check it takes UK and South African cards; validate prices with businesses and
players.

**Safeguards (S1):** no paid randomness, no pay-to-skip, no "pay or lose it" or paid streak recovery, no spending prompts after a loss, and a weekly spending cap per player ($10 to start).

**Done when:** a real purchase unlocks an item, and a test advertiser books, goes live and gets a report.

---

## Stage 15 — The LyniaGo bridge (real world)

**Depends on:** 6. Needs work in `unnfazzed/lynia`.

**Claude Design:** the "Ride for LyniaGo for real" card after 50 in-game deliveries; the real promo-code card.

**Claude Code**
- Zim Life side: track eligibility; show the biker sign-up link and the code.
- LyniaGo side: a way to issue and redeem first-order promo codes (LyniaGo has referrals but no promo codes today), and
  deep links into biker sign-up. These follow LyniaGo's own rules and design handoffs.

**Done when:** a code earned in the game works on a real LyniaGo first order.

---

## Stage 16 — Hardening

**Depends on:** everything that ships.

**Claude Code**
- Economy exploit tests: replayed and forged intents, race conditions on money, escrow, gifts, tithe and blessings,
  E-Kreator.
- A load test with thousands of bot players; servers adding capacity automatically; the "Harare is full, you're number
  230" waiting room.
- An in-app browser matrix (WhatsApp, TikTok, Facebook, Chrome, Samsung) on cheap Androids.
- Measured data use under 5 MB an hour; reconnects without losing actions.
- A security review; backups and restore drills.

**Done when:** every test passes at launch-scale load.

---

## Stage 17 — Before launch

**Depends on:** 14, 16.

**Claude Design:** the media kit, launch share cards, the live player counter, store and social graphics.

**Claude Code:** a launch checklist, monitoring and alerts, a runbook for outages and exploits, a kill switch per
feature.

**Owner:** founding advertisers (50% off), free months for the first 20 small businesses, LyniaGo's prime slots, the
launch moment.

**Done when:** the city's billboards are full and every checklist item is green.

---

## Stage 18 — Launch and live operations

**Depends on:** 17.

- Launch the first season.
- Watch errors, the economy (money in vs out, odd transfers, earning caps), data use and queue length every day.
- A weekly content drop (new items, events, Gossip specials).

**Engagement:** watch the R9 numbers weekly and tune the hooks; keep the S1 safeguards in place.

## Stage 19 — After launch (parked in the GDD)

Each item goes through the same design → handoff → code loop:
- The Makorokoza and Money Changer starting lives.
- Bulawayo and Ndebele.
- Home and Away diaspora cities; LyniaGo Air destinations; cross-border traders.
- The Independence and back-to-school seasons; December Homecoming.
- Sponsored events; real employers; audience insights; merchandise.
- A possible tie-up with Chengetedzo.
