# CORRECTION_001 — Ledger v4 count audit

- Audit date: 2026-12-05 JST
- Run: R001
- Procedure: v1.0.0
- Pinned procedure blob: 934cae6ee4631b11ae7fdf122254e47bda6eb3f2
- Source ledger: REPLAY_CONTROL/RUNS/R001/00_INPUT/R001_Past_Run_Ledger_v4.csv
- Source ledger blob SHA: dc657ca7dcd794526a567c3da76d0abf5c2dd82e
- Coverage source: REPLAY_CONTROL/RUNS/R001/00_INPUT/R001_Runner_Group_Coverage_v4.csv
- Coverage blob SHA: 40344aa824f08109470f8906b1da32a704ded1a4

## Reproducible count

CSV parser read the header and all data rows from the GitHub main version of Ledger v4.
- Data rows: 75
- Unique horse_no + prior_start_number keys: 75
- status counts: {"VERIFIED_PRIMARY":28,"VERIFIED_SECONDARY":47}
- primary_crosscheck_status counts: {"JRA_PRIMARY_CROSSCHECK_V1":11,"SECONDARY_PENDING_PRIMARY_CROSSCHECK":47,"JRA_PRIMARY_CROSSCHECK_RUN2":2,"JRA_OR_ORGANIZER_LATEST_ROW_CROSSCHECK":12,"JRA_OFFICIAL_RESULT":3}
- VERIFIED_PRIMARY by the authoritative `status` column: 28/75

## Correction

The previous state/manifest assertion of 32/75 is not supported by the actual Ledger v4 `status` column. The correct reproducible count is 28/75; 47 rows remain non-primary. The ledger has 75 unique rows and is not changed by this audit. Coverage v4 contains 105 data cells; its status counts are not reinterpreted here.

No evaluation, scenario, ticket, odds, result, or settlement stage was run. INPUT_GATE remains NOT_PASSED. This correction supersedes the prior 32/75 count claim, not the ledger contents.
