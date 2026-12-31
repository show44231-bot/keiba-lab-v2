# 2026 Nakayama Kimpai — profile validation preflight (updated)

Status: PRE-RACE INPUT RECOVERED FOR SEPARATE PROFILE VALIDATION; NOT A FORMAL R-SERIES REPLAY
Race: 2026-01-04 Nakayama 11R, 75th Nikkan Sports Sho Nakayama Kimpai, turf 2000m right, B course, good, 14 runners.
Profile target: nakayama_kimpai (provisional).

## App master audit

The V2.3 embedded master (source version v6.218) does not contain a 2026-01-04 Nakayama Kimpai race-ledger row or complete target field. An earlier exact-name scan found standalone prior rows for only a subset of runners. The formal app master was not silently modified or backfilled.

For this validation only, a separate 14-runner input was reconstructed from public pre-off sources:
- Complete pre-off racecard with each runner's five recent runs, weights, jockeys, and position/closing information.
- All-runner training review published 2026-01-03 with final and one-week-out work and movement notes.
- Three scenario descriptions and W/S/T role arrays.
- A-H manual relative scores and third-place survival scores for all 14 runners.

This source recovery permits a code/profile comparison, but it does not turn the exercise into a formal Replay. No R number was assigned; formal Replay registry and series state were left unchanged.

## Remaining evidence gaps

- Full stable/trainer comment coverage was not verified for all 14 runners.
- Full video-level assessment of traffic resistance, being boxed in, gap-finding, contact response, and re-acceleration was not completed for all runners.
- Workout details are drawn from a secondary all-runner review; JRA primary workout imagery was not independently frame-audited for every horse.
- A-H and TPS values are manual relative assessments authored for this validation, not calibrated probabilities. Each remains provisional.
- W/S/T third-place lists were intentionally broad (all 14 runners in each scenario), so the third-place role was not sufficiently discriminative. This is recorded as an input weakness, not corrected after seeing the result.

## Pre-off sources

1. Netkeiba pre-race historical card and five-run form: https://race.netkeiba.com/race/shutuba.html?race_id=202606010111
2. Umasiru full-field workout review published 2026-01-03: https://umasiru.com/archives/17976
3. Umanity pre-race course/pace analysis published 2026-01-03: https://umanity.jp/racedata/race_newsdet.php?nid=11885501
4. Keibagrant racecard PDF: https://keibagrant.jp/pdf/2026/20260104/0611.pdf

## Results boundary

JRA official result and payout page: https://jra.jp/datafile/seiseki/replay/2026/001.html

The result was kept out of the A-H input and profile comparison. It is only used in the separate post-forecast settlement diagnostic in profile_validation_report.md.

## Decision

The profile validation is complete as a comparative code/input diagnostic, but it is not a completed Historical Replay. Do not report it as a formal R-series completion, calibrated ROI estimate, or proof of durable profile lift.