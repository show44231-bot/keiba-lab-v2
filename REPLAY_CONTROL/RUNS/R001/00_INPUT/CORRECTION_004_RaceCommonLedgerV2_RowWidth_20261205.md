# CORRECTION_004 — Race Common Input Ledger v2 row-width correction

- Replay: R001 — 2024-10-27 東京11R 第170回天皇賞（秋）
- Date: 2026-12-05 JST
- Scope: Stage 01 race-common input metadata only.
- Procedure: v1.0.0 unchanged.

## Defect found
A CSV parser check found that C019 and C020 in `R001_Race_Common_Input_Ledger_v2.csv` contain 12 fields against the 13-field header. The missing field caused the publisher, publication-time, as-of, retrieval, source-class and input-eligibility values to shift one column left. The file is preserved unchanged.

## Correction
- Created `R001_Race_Common_Input_Ledger_v3.csv` as a new version.
- Reconstructed C019 metadata from the 75-row Past Run Ledger, 75-row Pace Context Ledger, search log and Source Ledger v6. Historical event dates are pre-cutoff; publication timestamps remain unknown where not authenticated. No post-target result data was added.
- Reconstructed C020 metadata from the canonical Procedure v1.0.0 header (issued 2026-12-04 JST). It is marked as a control document, not race-performance evidence.
- The existing interpretation/gap text was retained unchanged.
- No race facts, runner assessments, source quality, or prediction inputs were upgraded by this structural correction.
- Structural validation: 20 data rows; every row has exactly 13 columns.

## Gate impact
- v2 is superseded for Stage 02 gate decisions; preserve it unchanged.
- v3 is the corrected candidate for the Stage 02 precheck, subject to GitHub readback.
- INPUT_GATE remains NOT_PASSED until the full Stage 02 conditions are checked.
- No A-H or downstream prediction stage is authorized by this correction.
