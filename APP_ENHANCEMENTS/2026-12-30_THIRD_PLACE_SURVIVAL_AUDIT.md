# KeibaLab App Enhancement Spec — Third-Place Survival Audit

- Date: 2026-12-30 JST
- Status: implementation specification; not yet merged or deployed
- Branch: feat/third-place-survival-audit-2026-12-30
- Trigger: 2026-12-30 Oi 12R post-race diagnostic
- Scope: app-side prediction workflow and ticket-type comparison
- Compatibility: additive only; do not rewrite existing A-H evaluation, W/S/T, PairMatrix, Freeze, or report layout.

## 1. Problem

The Oi 12R review exposed a gap between identifying the main pair (7-14) and evaluating whether a lower-ranked / less popular runner could remain in the top three. Runner 15 (Magic Words) was not adequately retained as a possible third-place finisher. The issue is not solved by indiscriminately adding longshots or increasing ticket count.

## 2. Required additive evaluation: Third-Place Survival (TPS)

Add a distinct, scenario-aware TPS assessment for every runner, independent of the base ability ranking.

For each runner and each existing race scenario, record:

- tps_score: ordinal score (0-5) with explicit rubric, not a hidden probability.
- tps_role: PRIMARY_SURVIVOR / CONDITIONAL_SURVIVOR / LOW_SUPPORT / UNRESOLVED.
- scenario_witness: concrete pre-race reason the runner can finish 3rd (position, pace, course/distance, surface, race shape, or documented late-race pattern).
- failure_conditions: what would prevent the runner from placing.
- evidence_status: verified / secondary / source gap / not checked.
- confidence: high / medium / low.

Score components (display separately; do not silently collapse into base ability):
1. Ability to sustain position / speed to the line.
2. Scenario-specific pace and likely position benefit.
3. Course, distance, surface and track configuration fit.
4. Recent form and repeatability, considering race context rather than finishing position alone.
5. Traffic / pressure / path adaptability when evidence exists.
6. Weight, rest interval, body condition and training signals where available.

Unknown evidence must remain SOURCE_GAP; it must not be converted into a negative score or a fabricated strength. Popularity and odds must not affect TPS scoring.

## 3. Full-field longshot audit

After A-H, scenarios and W/S/T are frozen, run a separate audit across all runners, not only Top 5 / Top 8:

- Identify runners outside the main ability group with a credible scenario_witness for 3rd place.
- Require at least one concrete positive pre-race reason and list the failure condition.
- Keep popularity/odds in a separate market column; they may identify a market-disagreement candidate only after ability/TPS is recorded.
- Do not automatically promote a longshot to a main axis or a win candidate.
- Preserve the original ability rank; TPS is a separate lens.

The audit must distinguish NOT_GENERATED, GENERATED_NOT_SELECTED, and RETAINED_FOR_TRIO_REVIEW. Never report a runner as considered when it was not actually evaluated.

## 4. Ticket-type comparison

Before ticket freeze, compare eligible structures for:
- Quinella (馬連)
- Wide (ワイド)
- Trio (3連複)

For each type show: eligible combinations, scenario coverage, shared-failure concentration, pre-race odds (when available), estimated hit-probability basis, expected-return / value status, and stake allocation. If probability or value cannot be reproduced from recorded evidence, show NOT_ESTIMABLE; do not invent EV.

Trio candidates must be generated from scenario-consistent W/S/T roles and TPS survivors. A trio is not justified merely because three runners were picked somewhere in the analysis. A longshot may be included as a 3rd-place leg without being treated as a likely winner.

Keep the user's current ticket-count and budget constraints. Do not expand the ticket set simply to include every TPS survivor. When no ticket type has a defensible value advantage, retain the existing conservative structure or recommend no live bet.

## 5. Freeze and leakage controls

- TPS and full-field audit are completed and frozen before reading final odds.
- Ticket-type comparison is completed before ticket freeze.
- Odds may inform value and allocation only after combinations and ticket types are frozen.
- Post-race result is stored only in the result/diagnostic layer. It must not rewrite A-H, TPS, scenarios, W/S/T, candidate generation or ticket freeze.
- Retrospective case reviews must be clearly marked diagnostic and cannot be used as evidence that a runner was prospectively identified.

## 6. UI requirements

Add a compact section after the existing all-runner evaluation:
1. 3着残存評価（全頭）
2. 人気薄・3着候補監査
3. 券種別構造比較（馬連／ワイド／3連複）

For each candidate show horse number/name, ability rank, TPS role/score, scenario witness, failure condition, evidence status and whether it entered the candidate pool. Keep existing screen order and report headings otherwise unchanged.

## 7. Regression tests / acceptance criteria

- Every runner receives a TPS row for every active scenario.
- Top 5 / Top 8 membership is not a prerequisite for audit inclusion.
- A low-popularity runner with a documented scenario witness is visible in the audit even if its ability rank is low.
- Missing evidence is shown as a gap, never silently scored as poor or good.
- Ability rank is unchanged by popularity, odds or TPS.
- Ticket-type comparison reports all three structures without forcing trio adoption.
- Candidate provenance makes it possible to tell whether a runner was not generated or generated then rejected.
- Freeze prevents post-odds or post-result changes to the forecast and candidate set.
- Existing A-H, W/S/T, PairMatrix and report display formats remain compatible.

## 8. Oi 12R diagnostic fixture

Use 2026-12-30 Oi 12R as a post-result diagnostic fixture only. The finish 7-14-15 may be used to verify that the diagnostic screen can explain whether runner 15 was evaluated, generated, retained or omitted. Do not feed the finish order or payout into the pre-race scoring rules. A true prospective test requires a separate race with the result hidden until all freezes are complete.