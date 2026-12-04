# CORRECTION_008 — Source Ledger S016 runner-count metadata

- Replay: R001 — 2024-10-27 東京11R 第170回天皇賞（秋）
- Date: 2026-12-05 JST
- Source record: S016 in `R001_Source_Ledger_v7.csv`
- Procedure: v1.0.0 unchanged

## Defect
S016's `horse_no` metadata says "1-15 (14 runners named)". The cited Daily Sports article dated 2024-10-21 contains one-week-prior comments for all 15 target runners: #1 through #15. The count "14" is incorrect.

## Correction
- Preserve Source Ledger v7 unchanged.
- For interpretation and A-H evaluation, treat S016 as covering all 15 target runners.
- The source remains SECONDARY / VERIFIED_SECONDARY. Its publication date is 2024-10-21; time of day is not displayed.
- No quote wording, horse performance fact, or prediction rank is changed by this metadata correction.

## Evidence
Daily Sports, "天皇賞（秋）出走馬ナビ", 2024-10-21:
https://www.daily.co.jp/umaya/navi/2024/10/21/0018254340.shtml
The page lists comments for Kings Palace (#8), Shilt Horn (#13), Justin Palace (#11), Stella Veloce (#3), Sol Oriens (#6), Tastiera (#4), Danon Beluga (#10), Do Deuce (#7), Nishino Revenant (#15), North Bridge (#5), Bellagio Opera (#1), Ho O Biscuits (#9), Matenro Sky (#2), Liberty Island (#12), and Lebensstil (#14).

This addendum supersedes only the S016 runner-count annotation. It does not change the Stage 02 INPUT_GATE decision.
