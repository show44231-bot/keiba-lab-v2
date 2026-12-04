# CORRECTION_005 — G matrix source-class reconciliation for S017

- Replay: R001 — 2024-10-27 東京11R 第170回天皇賞（秋）
- Date: 2026-12-05 JST
- Scope: Stage 01 G evidence provenance only.
- Procedure: v1.0.0 unchanged.

## Defect found
Four event-specific G rows for horse #7 ドウデュース cite S017, the JRA official 2024 Dubai Turf participant-comment / prior-race page. Source Ledger v7 classifies S017 as PRIMARY / VERIFIED_PRIMARY, but G Matrix v2 classified those four observations as VERIFIED_SECONDARY. This was an under-classification of source provenance.

## Correction
- G Matrix v3 classifies only the four #7 rows citing S017 as VERIFIED_PRIMARY in both source class and evidence status.
- The four #2/#13 rows citing S018/S019 remain VERIFIED_SECONDARY.
- The remaining 82 of 90 runner×trait rows remain NOT_AVAILABLE_AFTER_SEARCH.
- All four #7 facts remain single-event observations and are explicitly NOT_GENERALIZED_FROM_SINGLE_EVENT. No positive or negative permanent traffic trait is inferred.
- Coverage v16 updates all 15 G group rows to cite Matrix v3 and Source Ledger v7, and reports 4 primary / 4 secondary event facts.
- No runner's ability rank, disposition, or forecast was created or changed.

## Gate impact
- G Matrix v2 and Coverage v14/v15 are preserved as historical versions.
- G Matrix v3 and Coverage v16 are the current candidates for Stage 02.
- INPUT_GATE remains NOT_PASSED until the full Stage 02 precheck is completed.
