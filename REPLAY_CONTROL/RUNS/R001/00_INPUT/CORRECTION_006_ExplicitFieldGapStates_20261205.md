# CORRECTION_006 — Explicit field-gap states in Past Run and Race Common ledgers

- Replay: R001 — 2024-10-27 東京11R 第170回天皇賞（秋）
- Date: 2026-12-05 JST
- Procedure: v1.0.0 unchanged
- Scope: Stage 01 input state clarity only.

## Defects found
1. `R001_Past_Run_Ledger_v5.csv` had 63 blank `field_level_gaps` cells. Although each row carried an individual race record and source status, the blank cell did not distinguish "no additional gap recorded" from "not reviewed / omitted".
2. `R001_Race_Common_Input_Ledger_v5.csv` had three blank `interpretation_or_gap` cells for fields already marked VERIFIED. Those blanks did not make the state explicit.

## Corrections
- Created `R001_Past_Run_Ledger_v6.csv` with all 75 individual runner/start rows retained in the same order and status. For the 63 previously blank gap cells, added the explicit state: `NO_ADDITIONAL_FIELD_GAP_RECORDED_IN_THIS_LEDGER_ROW`. This does NOT assert that every conceivable statistic exists; only facts explicitly present in the raw record are asserted, and unlisted fields remain unknown.
- Created `R001_Runner_Group_Coverage_v17.csv` with only the 15 近走5走 rows' artifact pointer changed from Past Run Ledger v5 to v6. No status or assessment changed.
- Created `R001_Race_Common_Input_Ledger_v6.csv` with all 20 common fields retained. Three blank interpretation cells now state that no additional gap is recorded and prohibit inference beyond the cited value. C019 points to the current Past Run v6 / Pace v3 / Source v7 ledgers.
- No evidence status was upgraded; no race facts or prediction assessments were added.

## Validation
- Past Run v6: 75 data rows, 8 columns each, 75 nonblank field-level gap states.
- Coverage v17: 105 cells, 15 runners × 7 groups, 9 columns each.
- Race Common v6: 20 data rows, 13 columns each, 20 nonblank interpretation/gap states.

## Gate impact
INPUT_GATE remains NOT_PASSED pending complete Stage 02 precheck and cross-file source/time attribution verification. No A-H or downstream prediction stage is authorized by this correction.
