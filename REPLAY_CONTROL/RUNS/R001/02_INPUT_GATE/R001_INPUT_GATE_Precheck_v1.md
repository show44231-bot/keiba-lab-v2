# R001 Stage 02 — INPUT_GATE Precheck v1

- Replay: R001 — 2024-10-27 東京11R 第170回天皇賞（秋）
- Procedure: `REPLAY_CONTROL/PROCEDURE_v1.0.0.md`
- Procedure blob SHA: `934cae6ee4631b11ae7fdf122254e47bda6eb3f2`
- Pre-race cutoff: 2024-10-27 15:40 JST
- Precheck date: 2026-12-05 JST
- Decision: **PASS**
- Scope: Stage 02 completeness gate only. No A-H score, ability ranking, scenario, W/S/T, axis, pair, ticket, odds, allocation, or result analysis is contained in this report.

## 1. Index / field-size match
- Accepted Input Snapshot roster: 15 runners.
- Past Run Ledger roster: 15 runners.
- Horse number and horse name match for all 15.
- Coverage matrix: 15 runners × 7 groups = 105 unique cells.

## 2. Runner × 7 group coverage
- Current artifact: `R001_Runner_Group_Coverage_v19.csv`
- Rows: 105; unique runner/group pairs: 105.
- All rows have status, evidence/source references, publication-time status, unverified-field disclosure, and a specific gap explanation or verification statement.
- `NOT_CHECKED`: 0.
- Blank cells: 0.

## 3. Past five starts
- Current artifact: `R001_Past_Run_Ledger_v8.csv`
- Rows: 75; 15 runners × 5 starts; 75 unique runner/start keys.
- Source status: 33 `VERIFIED_PRIMARY`, 42 `VERIFIED_SECONDARY`.
- Field-level state: 66 `NO_MISSING_FIELDS_REPORTED_IN_SOURCE`; 9 rows retain explicit overseas timing/passing-order/sectional/margin `NOT_REPORTED` gaps.
- All 75 prior-race dates precede the 2024-10-27 target race.
- No target-race row or result data is present.
- All 75 rows have source attribution and explicit field-gap state; no blank cells.

## 4. Workout / training
- Current artifact: `R001_Workout_Ledger_v3.csv`
- Rows: 30; one-week-prior: 15; final workout: 15.
- All 15 runners have both records, classified `VERIFIED_SECONDARY`.
- Exact session dates and authenticated original publication timestamp are not reported in the source; these are explicitly coded as gaps. No workout video or movement quality is inferred.
- Workout grade is not used as an elimination filter.

## 5. Weight / bodyweight / rotation
- Current artifact: `R001_RaceDay_Weight_Ledger_v1.csv`
- Rows: 15; all 15 race-day weights published at 2024-10-27 14:34 JST, before the 15:40 scheduled start.
- Training-time weights, carried weight, race-day weight, and prior-race weight are kept separate.
- Prior overseas race weights for horses #10 and #12 remain explicitly unreported; no inference is made.

## 6. Source ledger and provenance
- Current artifact: `R001_Source_Ledger_v7.csv`
- Rows and unique source IDs: 54.
- Source class: 12 PRIMARY / 42 SECONDARY.
- Evidence status is a separate field: 11 `VERIFIED_PRIMARY`, 40 `VERIFIED_SECONDARY`, 1 `NOT_RELIED_ON`, 1 `SECONDARY_CROSSCHECK_ONLY`, 1 `AUDIT_ONLY_NOT_PREOFF`.
- Publication time is explicitly recorded as unknown where not authenticated.
- All 54 rows have source identity, URL, publisher, publication-time state, valid-as-of, retrieved-at, items verified, source class, and status.
- Common-input source IDs resolve against this ledger.

## 7. G — position / traffic / pack traits
- Current artifact: `R001_G_TrafficTrait_Matrix_v4.csv`
- Rows: 90; 15 runners × 6 traits.
- Evidence status: 4 `VERIFIED_PRIMARY` (JRA S017, horse #7), 4 `VERIFIED_SECONDARY` (S018/S019, horses #2/#13), 82 `NOT_AVAILABLE_AFTER_SEARCH`.
- All 90 rows have runner-specific search scope, source references, and explicit search result/gap.
- Single-event observations are not generalized into permanent positive or negative ability traits. No video inspection is claimed.

## 8. Jockey / equipment
- Current artifact: `R001_Jockey_Equipment_Matrix_v1.csv`
- Rows: 15; jockey identity verified for all 15.
- Target-day equipment: 15 `NOT_AVAILABLE_AFTER_SEARCH` after runner-specific search.
- No assumption is made that equipment was unchanged or absent.

## 9. Prior-race pace context
- Current artifact: `R001_Pace_Context_Ledger_v3.csv`
- Rows: 75; 15 runners × 5 prior starts; 75 unique runner/start keys.
- 47 distinct historical race events: 2 PRIMARY full-lap profiles, 19 SECONDARY full-lap profiles, 26 event-level `NOT_AVAILABLE_AFTER_SEARCH` gaps.
- Individual horse performance records remain separate from event-level lap context.
- All prior event dates precede the target-race cutoff.

## 10. Race-common inputs
- Current artifact: `R001_Race_Common_Input_Ledger_v7.csv`
- Rows: 20; all 13 columns populated.
- Status: 7 `VERIFIED_PRIMARY`, 11 `VERIFIED_SECONDARY`, 2 `NOT_AVAILABLE_AFTER_SEARCH`.
- C016: actual weather observation at the exact scheduled start not authenticated.
- C017: separate authenticated late-scratch / final field confirmation feed not captured.
- Both gaps have explicit reasons and are marked `PRE_RACE_INPUT_GAP`; no post-race result-page data is imported to fill them.

## 11. Global structural and isolation checks
- All 9 current CSV artifacts above passed row-width validation.
- Total blank data cells across those CSVs: 0.
- Total `NOT_CHECKED` values across those CSVs: 0.
- Required source/time attribution and gap states are populated.
- Accepted Input Snapshot contains no popularity, odds, or paddock inputs.
- Target-race result remains isolated; the only race-performance rows are the 75 starts before 2024-10-27.
- No source gap has been converted into a negative ability label.

## 12. Decision
All seven Stage 02 requirements in Procedure v1.0.0 are satisfied. SOURCE_GAP entries remain explicit and do not block the gate under the procedure.

**INPUT_GATE = PASS.**

Stage 03 is authorized: begin the same-depth A-H full-field evaluation for all 15 runners. Ability evaluation must remain independent of popularity and odds. Do not proceed to scenarios until the full-field A-H evaluation and ability ranking are complete.
