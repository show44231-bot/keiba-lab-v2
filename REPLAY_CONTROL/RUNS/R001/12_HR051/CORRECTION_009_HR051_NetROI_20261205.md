# CORRECTION_009 — HR-051 Net ROI

- Date: 2026-12-05 JST
- Superseded artifact: `12_HR051/R001_HR-051_v1.md`
- Corrected artifact: `12_HR051/R001_HR-051_v2.md`
- Source of truth: `11_RESULT/R001_Settlement_v1.md` and `R001_Settlement_v1.csv`

## Defect
HR-051 v1 Section 8 reported Net ROI as 0.0% despite investment of 20,000円, payout of 0円 and net P/L of -20,000円.

## Correction
- Gross ROI = gross payout / investment = 0 / 20,000 = 0.0%.
- Net ROI = net P/L / investment = -20,000 / 20,000 = -100.0%.
- HR-051 v2 corrects only this Section 8 value and the version header.
- TicketFreeze, Allocation, result data, settlement rows, actual P/L and all forecast freezes remain unchanged.
- HR-051 v1 is preserved and superseded; it is not overwritten.
