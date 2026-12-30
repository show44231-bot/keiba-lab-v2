# KeibaLab — 重賞別プロファイル暫定実装

- Date: 2026-12-31 JST
- Branch: feat/third-place-survival-audit-2026-12-30
- Status: implemented in the V2.3 iPhone PWA build; provisional profile weights, not calibrated

## UI / selection

The prediction workbench has a profile selector with three entries: Standard, Nakayama Kimpai, and Kyoto Kimpai. The selected profile is persisted in device localStorage under keiba-lab-race-profile. Unknown or missing IDs fall back to Standard.

## Profile overlays

Standard preserves the original scenario weights and score weights. Nakayama Kimpai emphasizes course suitability and position/pace response; Kyoto Kimpai emphasizes recent form, distance/course suitability, and finishing speed. Each profile has separate A–H axis weights, three scenario multipliers, and a third-place survival score multiplier.

The selected profile is written into the evaluation-context JSON. The assessment output contract asks for A–H raw scores (0–100 or null), a third-place survival score, ability rank, and evidence gaps for every runner. The app recomputes a profile-weighted A–H score from available axes, preserves nulls for missing evidence, and reorders only the existing W/S/T role lists when all members of that role have assessable profile scores. It does not add or remove runners from those role lists.

The selector then consumes the adjusted scenario probabilities, role ordering, and adjusted third-place survival scores. Profile ID and label are retained with generated output. The candidate audit exposes the profile-adjusted ability score per runner.

## Provisional settings

| Axis | Standard | Nakayama Kimpai | Kyoto Kimpai |
|---|---:|---:|---:|
| A | 1.00 | 1.00 | 1.00 |
| B | 1.00 | 1.05 | 1.10 |
| C | 1.00 | 1.20 | 1.20 |
| D | 1.00 | 1.25 | 1.05 |
| E | 1.00 | 0.95 | 1.20 |
| F | 1.00 | 1.00 | 1.00 |
| G | 1.00 | 1.00 | 1.00 |
| H | 1.00 | 1.05 | 1.00 |

Scenario multipliers: Standard [1.00, 1.00, 1.00], Nakayama [1.08, 1.12, 0.92], Kyoto [0.92, 1.08, 1.12]. Third-place survival multipliers: Standard 1.00, Nakayama 1.15, Kyoto 1.20.

These are temporary priors that express the intended course tendencies, not fitted probabilities or proven ROI improvements. Replay validation must decide whether to keep, shrink, or remove each adjustment. Missing scores and evidence gaps are not converted into positive values.

## Verification

- node PWA_PATCH/test-selector-core.cjs
- node PWA_PATCH/test-race-profile-core.cjs
- node PWA_PATCH/test-profile-selector-integration.cjs
- python3 PWA_PATCH/build_keibalab_pwa.py
- Verify ZIP integrity, required assets, and JavaScript syntax of the generated inline app script.