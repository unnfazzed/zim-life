# Zim Life — Decisions log

Owner decisions made after the Game Design Document's final draft (28 Nov 2026), most from a review against the LyniaGo
codebase. **This log wins on any conflict.** Every decision here is already applied to the current design,
[`docs/GDD.md`](GDD.md), where each change carries its tag (e.g. *[T1]*). The original final draft is kept unchanged in
`docs/gdd/` as the record.

**Adding a decision:** add a row here *and* apply it to `docs/GDD.md` (tagged), in the same PR as any change that
depends on it.

## Time and seasons

| # | Decision | Replaces in GDD |
|---|---|---|
| T1 | **Mixed clock.** Game clock (1 game hour = 1 real minute) drives daily life: needs, meals, shifts, rent every 5 game days played, shift payday every 5 game days, 6pm investment payouts. Real calendar drives city events: Monday inflation banner, Sunday church, race day, derby day, Rich List, Harare Gossip weeklies, seasons. | "week"/"Monday"/"Sunday" with no clock named |
| T2 | **Inflation 3% per real week**, announced every real Monday; prices rebased at each season start. | "1–3% to test" |
| T3 | **Season 1 starts the 3rd week of February 2027 and ends Easter weekend 2027** (Easter Sunday is 28 Mar 2027) with a kumusha trip. December Homecoming is a later season (Dec 2027). | Season 1 = December Homecoming |
| T4 | **Rent:** the landlord gives no warning and there is no countdown meter; Mai's message the day before is the only warning. | "no warning" vs Mai's "due Friday" |

## LyniaGo alignment

| # | Decision | Notes |
|---|---|---|
| L1 | **In-game LyniaGo copies the real price model:** the customer sets a ceiling, the offer to bikers starts lower and rises each minute, and the first biker to accept takes it. No bidding. | Real model: `docs/plans/2026-11-05-delivery-price-ceiling.md` in unnfazzed/lynia |
| L2 | **In-game LyniaGo is a simulation.** It runs kombis, taxis, luxury cars, planes, bikes, food and delivery as written in the GDD. No "coming soon" tags. | Owner decision |
| L3 | **"Biker", not "rider", in all player-facing text.** Matches LyniaGo's apps (LyniaGo ledger D-101). | GDD's "rider" |
| L4 | **LyniaGo Wallet, no fees.** Exact payments; cash keeps the change problem. | GDD: "small fee per transfer" |

## Accounts and safety

| # | Decision |
|---|---|
| A1 | **Email-only sign-in, no phone numbers**, verified by a **6-digit email code** (works in WhatsApp/TikTok in-app browsers). Separate from LyniaGo accounts. Replaces "WhatsApp one-time code". |
| A2 | **One starting life per account**, at most one new account per device per week, and a new draw only at a season start. |
| A3 | **18+:** date of birth at sign-up (under-18s blocked), plus fast action on reports. |
| A4 | **Coin gifts allowed with limits** (as in the GDD: friends only, daily limit, no request button), plus server-side detection of one-way coin flows (black-market selling). |

## Economy and monetisation

| # | Decision |
|---|---|
| E1 | **Premium (real-money) items are looks only.** They raise no Respect and give no advantage. Replaces "raise Respect up to a weekly cap". |
| E2 | **Seasons:** all assets carry over, but the Rich List, Homecoming and season rewards rank only what was **gained this season**. Property rates rise with portfolio size. |

## Content

| # | Decision |
|---|---|
| C1 | **Real names kept** (bars, car makes, ZUPCO, ZESA, UZ, clubs, artists, Econet). The owner accepts the risk. Music-rights permission stays an open item. |
| C2 | **Elections: UZ SRC only.** The Harare Mayor race is removed. City projects may come back later as a non-political vote. |
| C3 | **All 9 needs ship:** Hunger, Rent, Social ladder (Respect), Church, Rest, Family, Data, Power and water, Hygiene. |

## Build

| # | Decision |
|---|---|
| B1 | **Launch scope: the full GDD**, targeting the 3rd week of February 2027. |
| B2 | **Low-poly 3D seen from an isometric camera, in Three.js**, in the phone browser (owner, 2026-11-28; it replaces "2D top-down, Phaser"). Lagos Life looks to be this style, and the owner wants Zim Life to match it. Three.js over Babylon.js for its smaller download. The Stage 1 cheap-phone test can still overturn the engine choice, but not the look. |
| B3 | **Hosting: Zim Life's own Hetzner servers** (separate project from LyniaGo), with Cloudflare in front, the same pattern as LyniaGo. Replaces "Google Cloud africa-south1". |
| B4 | **Back-end stack from the GDD stands:** NestJS + PostgreSQL for accounts, money and the economy; a real-time room server (Colyseus, or Socket.IO + Redis); the server decides every balance. |
| B5 | **Repository: `unnfazzed/zim-life`** (the owner creates it). |

## Gameplay

| # | Decision | Changes in GDD |
|---|---|---|
| G1 | **Anyone can enrol at UZ** (owner, 2026-11-28), not only players who drew "UZ Student". The only entry rule is **paying the semester fees first**. While enrolled, any student learns skills faster; the drawn UZ Student simply starts enrolled with fees due. Enrolled players keep their job, stall or hustle (lectures take game hours, so time is the limit, and missing too many lectures still risks failing). They choose where to live: keep their home, or pay for a hostel room (Manfred, New Complex, Swinton) or an off-campus place. Lectures, the library, exams, sups, attachment, graduation, campus status and SRC voting work as for any student. | "UZ Student: learns skills faster" as a starting-life advantage; UZ campus life described only for the drawn life |

## Engagement

All owner-approved 2026-11-28. Details and Zimbabwean specifics are in `docs/GDD.md` § Engagement.

| # | Decision |
|---|---|
| R1 | **People who count on you are the spine of the game.** Mukando day is Wednesday (real calendar): the pot pays out only when everyone has paid, an absent player's share comes from their wallet or *their own* turn moves back, and nobody else loses money. Also: staff and tenants, a friend as **munyai** for roora, funeral contributions, live LyniaGo jobs. Absence costs a little standing, never someone's money or home. |
| R2 | **Every active player gets at least one Harare Gossip mention a week**, from small sections (Spotted, Best dressed at Christ is King, Mbare's sharpest bargain, Hardest-working hwindi, Fastest biker, Movers), each with a WhatsApp-status share card. Opt-out stays. |
| R3 | **A beat for every real day:** Mon prices, Tue Mbare market day and raid tip-offs, Wed mukando day, Thu kitchen parties and the weekend board, Fri night out, Sat braais, races and derby, Sun church, Best Dressed and the week in review. |
| R4 | **Mai reaches players outside the game by web push only** (home-screen install). At most two a day, none 22:00–07:00 Harare time, players choose the kinds, only about the game world, never guilt about time away. No email or WhatsApp re-engagement at launch. |
| R5 | **Five short tactile mini-games** (under a minute each): Hwindi call, Biker route, Mbare haggle, Braai master, Kombi/taxi run. Racing and golf remain the bigger skill games. |
| R6 | **Always the next rung:** Mai's checklist with today / this week / this season goals, plus near-goal nudges ("4 places from the top 50 Hwindis"). |
| R7 | **Players make the content:** "What's on tonight" posters at ranks, Mbare, UZ and townships; invites with RSVPs; Gossip covers the best events; rivalries encouraged. |
| R8 | **Welcome back, never punished:** after two or more real days away, Mai greets the player with a free plate of sadza and a "what you missed" digest, and rent that fell due gets one extra game day of grace. |
| R9 | **Friends by day 3:** the first three days are built around meeting people (bhawa, mukando prompt, Mai's "Harare is hard alone", kombi co-riders become one-tap friends). Measured from day one: return on days 1/7/30, session length, friends per player, Gossip mentions, mukando membership. |
| S1 | **Spending safeguards:** no paid randomness (loot boxes, mystery packs), no pay-to-skip timers, no "pay or lose it", no paid streak recovery, no spending prompts after a loss (eviction, collapse, E-Kreator, arrest), a weekly spending cap per player ($10 to start, to test), and Mai never guilts players for being away. |

## Process

| # | Decision |
|---|---|
| P1 | **Pull requests and CI work as in LyniaGo** (owner, 2026-11-28). Every Claude-authored PR (interactive or scheduled) is squash-merged once CI is green and there are no unresolved review comments, without waiting for a human click. Never merge on red; fix forward first. Design-built PRs still attach screenshots against the handoff. |

## Still open (owner actions, not design decisions)

- Spelling of "Hulengende" and "Jnr Spraggar"; music rights from the five artists, their labels or ZIMURA.
- A native Shona speaker to check Mai's and the landlord's lines.
- Venues for live shows and the golf club; what makes each uptown bar different.
- Validate billboard, classified and cosmetic prices with Harare businesses and players.
- Business prices and payback times, job pay ladders.
- Register domains and @zimlife handles (urgent: Lagos Life faced fake apps within days).
- Whether Paynow accepts UK and South African cards for diaspora gifting.
- Confirm or change the weekly spending cap (S1): $10 a week is a starting value to test.
