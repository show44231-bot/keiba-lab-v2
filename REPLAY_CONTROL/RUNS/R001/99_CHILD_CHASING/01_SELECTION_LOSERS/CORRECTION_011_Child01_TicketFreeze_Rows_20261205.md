# CORRECTION_011 — Child ① TicketFreeze row coverage

- Date: 2026-12-05 JST
- Superseded artifact: `R001_Child01_TicketFreeze_v1.csv`
- Corrected artifact: `R001_Child01_TicketFreeze_v2.csv`
- Related completion: `R001_Child01_Completion_v2.md`

## Defect
Child01 TicketFreeze v1 contains only the five parent baseline rows. It omits the ten child additions, despite the selection, allocation, settlement and Completion v1 artifacts all specifying 15 rows.

## Correction
- v2 contains all 15 rows in exact child order: five parent baseline rows followed by ten selection-loser additions.
- Baseline stakes are 1,400円 each; addition stakes are 1,300円 each; total is 20,000円.
- All ten additions are verified as GENERATED / NOT_SELECTED in the parent PairMatrix.
- Child Allocation v1 and Settlement v1 already contain the same 15 rows and amounts; they are not changed.
- Parent TicketFreeze, ForecastFreeze, PairMatrix, allocation and settlement remain unchanged.
- v1 is preserved and superseded by v2.
