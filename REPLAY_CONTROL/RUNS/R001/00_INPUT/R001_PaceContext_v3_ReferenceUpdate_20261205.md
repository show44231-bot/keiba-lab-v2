# R001 Race Common Input — pace ledger v3 reference update

- Replay: R001 — 2024-10-27 東京11R 第170回天皇賞（秋）
- Date: 2026-12-05 JST
- Procedure: v1.0.0 unchanged

## Update
The latest primary-reconciled pace artifact is `R001_Pace_Context_Ledger_v3.csv`, with one row per each of 75 runner prior starts and 47 unique prior-race events. The event-level disposition is 2 PRIMARY profiles, 19 SECONDARY profiles, and 26 NOT_AVAILABLE_AFTER_SEARCH gaps. The 2024 Niigata Daishoten full lap sequence is supported by JRA primary source S054.

## Correction to common-input reference
Created `R001_Race_Common_Input_Ledger_v5.csv` from v4. C019 now points to Pace Context Ledger v3, Pace Context Search Log v2, and Source Ledger v7. The 21 full profiles / 26 event gaps remain unchanged; the file now explicitly states the 47 unique events and the primary/secondary split. No horse-level prior-run result or target-race result was changed or imported.

## Gate
v4 is preserved unchanged. v5 is the current candidate for Stage 02. INPUT_GATE remains NOT_PASSED pending the complete gate precheck.
