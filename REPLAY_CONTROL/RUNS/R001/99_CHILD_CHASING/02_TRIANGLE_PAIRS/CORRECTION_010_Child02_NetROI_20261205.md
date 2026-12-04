# CORRECTION_010 — Child ② Net ROI

- Date: 2026-12-05 JST
- Superseded: `02_TRIANGLE_PAIRS/R001_Child02_Completion_v1.md` and `R001_Child02_Settlement_v1.md`
- Corrected: v2 versions of both artifacts
- Source of truth: Child ② settlement ledger and allocation

## Defect
Both v1 reports state Net ROI = 0.0% despite 20,000円 invested, 0円 returned and net P/L of -20,000円.

## Correction
- Gross ROI = gross return / investment = 0 / 20,000 = 0.0%.
- Net ROI = net P/L / investment = -20,000 / 20,000 = -100.0%.
- Only the Net ROI display and version header are corrected.
- Child ②'s six frozen rows, 20,000円 allocation, no-hit settlement and parent files are unchanged.
- v1 artifacts remain preserved and are superseded by v2.
