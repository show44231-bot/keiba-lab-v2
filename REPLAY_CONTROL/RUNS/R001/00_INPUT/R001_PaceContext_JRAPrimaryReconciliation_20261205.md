# R001 Pace Context — JRA primary reconciliation addendum

- Replay: R001 — 2024-10-27 東京11R 第170回天皇賞（秋）
- Date: 2026-12-05 JST
- Procedure: v1.0.0 unchanged
- Input cutoff: 2024-10-27 15:40 JST

## New primary source
JRA official historical replay result page for the 2024-05-05 Niigata Daishoten (S054) was located and checked. It records the official winner time as 2:00.1 and the full 10-section lap sequence 12.8-11.8-12.3-12.3-12.4-12.4-11.7-11.3-11.0-12.1. This resolves the previously retained secondary-page discrepancy where an aggregate display showed 2:00.0.

## Updated artifacts
- `R001_Pace_Context_Ledger_v2.csv`: 75 runner/prior-start rows; 21 distinct race profiles, 2 PRIMARY and 19 SECONDARY; 26 event-level profile gaps remain NOT_AVAILABLE_AFTER_SEARCH.
- `R001_Source_Ledger_v7.csv`: adds S054 as PRIMARY / VERIFIED_PRIMARY.
- `R001_Pace_Context_Search_Log_v2.md`: records the JRA reconciliation and retains the other 26 profile gaps.
- `R001_Runner_Group_Coverage_v14.csv`: recent-five-run group now links to the primary-reconciled pace ledger v2. Horse-level Past Run Ledger statuses remain separate and unchanged.
- `R001_Race_Common_Input_Ledger_v4.csv`: C019 updated to cite the current pace/source ledgers and distinguish 2 primary / 19 secondary profiles.

No target-race result, target-race odds, popularity, or post-target information was used. No prior-run horse performance row was changed by the pace-profile reconciliation.
