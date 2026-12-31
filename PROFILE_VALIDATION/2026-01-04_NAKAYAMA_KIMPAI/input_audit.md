# 2026 Nakayama Kimpai — profile validation preflight

Status: BLOCKED / PREDICTION NOT RUN
Race: 2026-01-04 Nakayama 11R, 75th Nikkan Sports Sho Nakayama Kimpai, turf 2000m right, B course, good, 14 runners.
Profile target: nakayama_kimpai (provisional).

## App master audit

The current V2.3 embedded master (source version v6.218) has 84 race-ledger rows, 1,216 runner rows, 1,180 past-run rows and 706 workout rows. It does not contain a 2026-01-04 Nakayama Kimpai race-ledger row or a target 14-runner field.

Exact-name scan of the runner sheet found prior standalone runner rows for only a subset of the 14 runners:
- Keiai Sena (one target event row)
- Nishino Agent (one)
- West Now (one, later 2026 record)
- Grandia (one, later 2026 record)
- Kalamatianos (one)
- Meiner Moont (two)
- Sirius Colt (two)
- Ricancabur (two)
No target runner row was found for Angola Black, Canela Fina, Brandy Rock, Peace One Duc, Meiner Ocean, or Reframing. The existing Past Runs rows are keyed to already-registered target race IDs; they do not provide a complete pre-race history for this Gold Cup field.

Consequently, exporting a 2026 Gold Cup evaluation context from the current app would omit or mis-key runners and their past runs. It would not be a valid full-field Replay input. No R number has been assigned because the existing Replay series state must not be overwritten or renumbered.

## Public-source availability

JRA official race page confirms race conditions and all 14 finishers, corner positions, lap splits and payouts:
https://jra.jp/datafile/seiseki/replay/2026/001.html

Netkeiba's historical race card confirms the 14-runner entry list, jockeys, weights and contemporaneous scenario/position forecast:
https://race.netkeiba.com/race/shutuba.html?race_id=202606010111

A secondary all-runner workout review is available, published 2026-01-03, with final/one-week-out training figures and movement notes:
https://umasiru.com/archives/17976

The JRA result page is for settlement only. Its post-race positions, finish order, popularity and payouts must remain in a sealed results section and not enter A-H, scenarios, W/S/T, ticket generation or Freeze.

## Required before a valid profile comparison

1. Add the exact target race and all 14 runners to a separate profile-validation input package (not to the formal R001 series).
2. Attach per-runner pre-race form rows with race date, class, distance, surface, going, finishing position, pace/position, closing split, weight and source.
3. Attach final and one-week-out training rows; stable/jockey comment status; course/distance/weight assessment; evidence-gap statuses.
4. Construct A-H ratings only from pre-off information. Use null/SOURCE_GAP where source evidence cannot be retrieved.
5. Apply the same frozen input, scenarios and runner assessments to Standard and Nakayama Kimpai profiles; compare ability ranks, W/S/T order, pair/trio generation and final shortlist.
6. Only after the pre-race prediction and TicketFreeze are saved, release the JRA result page into a separate settlement section.

Until steps 1–4 are complete, do not report a hit-rate, P&L, profile lift or successful Replay. The profile regression tests only prove code-level switching; they do not prove historical predictive improvement.
