# KeibaLab Root-Cause Repair Plan — Candidate Completeness and Omission Prevention

- Date: 2026-12-30 JST
- Status: root-cause specification committed; executable app changes pending source access
- Applies to: all race prediction paths, including Oi 11R / Oi 12R diagnostics and JRA 金杯
- Supersedes: the narrower TPS-only framing in 2026-12-30_THIRD_PLACE_SURVIVAL_AUDIT.md

## 1. Diagnosis: this is a pipeline integrity problem, not a missing longshot feature

Repeated omissions can arise at multiple distinct stages: source collection, runner identity normalization, ability evaluation, scenario construction, candidate generation, eligibility filtering, ticket construction, and final display. Adding a third-place score alone cannot repair a runner that never entered the candidate pool, nor can it repair a pair or ticket type removed by an opaque filter.

Therefore the system must prove completeness at each boundary. A runner may be rejected, but it must never disappear silently. The same applies to every possible pair, ticket type, scenario path and market quote.

## 2. Mandatory end-to-end invariants

1. Runner universe: the normalized runner IDs in every downstream stage must equal the accepted race-entry universe unless an explicit, reason-coded exclusion is recorded.
2. Evidence coverage: every runner must have a row for each required evidence domain. Missing data is a visible gap state, not an omitted row and not an automatic negative.
3. Evaluation coverage: every runner receives the full existing A-H evaluation and an independent place/third-place survival assessment. Ability rank is not a gate to place consideration.
4. Scenario coverage: every runner is evaluated against every active scenario; each scenario includes pace, position, traffic, path, and failure conditions.
5. Pair coverage: for N runners, the pair matrix must contain exactly N*(N-1)/2 unique unordered pairs per supported pair market. Duplicates, missing pairs and invalid runner IDs fail the gate.
6. Candidate provenance: every pair/trio candidate must carry source pair IDs, scenario witnesses, eligibility result, every applied filter, and final disposition. NOT_GENERATED, FILTERED, and GENERATED_NOT_SELECTED are different states.
7. Ticket coverage: compare 馬連, ワイド and 3連複 before freeze. Do not presume the usual ticket type is best; do not force a ticket type when evidence is insufficient.
8. Freeze integrity: no odds, popularity or result data may change the pre-odds forecast, candidate universe, scenario roles or frozen combinations.
9. Display integrity: UI counts and displayed rows must reconcile to backend records. Truncation, pagination or hidden filters must be explicit.
10. Reproducibility: store input snapshot hash, evaluator version, ruleset version, candidate-generation version, filter trace and freeze hash for every race.

## 3. New mandatory stages and gates

### Gate A — Race universe / identity
- Validate race ID, date, venue, race number, surface, distance, field size and all runner numbers/names against the accepted official entry list.
- Detect duplicate horse numbers, duplicate normalized names, missing numbers, scratched runners and late changes.
- Block evaluation if the accepted runner universe is inconsistent. Do not repair identity by fuzzy name guess.

### Gate B — Evidence coverage
- Use an evidence matrix with one row per runner and columns for recent form, class/ratings, course/distance, surface, pace/position, training, stable/jockey comments, weight/body/layoff, equipment and traffic/path evidence.
- Each cell must be VERIFIED_PRIMARY, VERIFIED_SECONDARY, NOT_AVAILABLE_AFTER_SEARCH, NOT_APPLICABLE or CONFLICT_UNRESOLVED.
- Do not silently carry another horse's data, another race's data or stale values.
- A race may proceed with a documented source gap, but the gap must remain visible in every affected assessment.

### Gate C — Full-field assessment
- Preserve existing A-H evaluation and its fixed report format.
- Add separate assessments for win potential, top-two potential and top-three survival. These are distinct questions and must not be inferred from one ability rank.
- For top-three survival, assess position retention, pace benefit, class floor, course/surface fit, recent consistency, traffic tolerance, path access, late fade risk and scenario-specific survival route.
- For each runner record positive evidence, counter-evidence, scenario witness, failure condition, confidence and evidence gaps.
- No Top 5 / Top 8 cutoff may prevent assessment or candidate consideration.

### Gate D — Scenario and role coverage
- Generate at least three materially different scenarios when the race structure permits; scenarios must differ in trigger, pace/position map or traffic/path pattern, not merely in horse names.
- Assign W/S/T to every runner for every scenario, with explicit reasons and failure paths.
- Verify that every runner has at least one explicit disposition in each scenario. Unassigned is an error, not an implicit exclusion.

### Gate E — Candidate generation completeness
- Generate the complete pair universe before applying ranking or selection rules.
- For 3連複, generate unique unordered triples from the full runner universe, then evaluate each triple against scenario roles and top-three survival evidence. Never generate triples only from the top-ranked shortlist.
- If exhaustive triple enumeration is too large, use a documented, deterministic staged generator with recall safeguards and a retained audit pool. Record the total theoretical universe, generated count, omitted count and omission reasons. No silent pruning.
- Each filter must report input count, output count, rejected IDs and reason codes. Any unexplained count loss fails the gate.
- Run a second independent audit pass over all runners outside the main ability group to detect plausible scenario survivors and candidate-generation misses.

### Gate F — Candidate and ticket audit
- For each candidate show scenario coverage, complementary roles, common-failure risks, evidence quality, and why it was retained or rejected.
- Compare 馬連 / ワイド / 3連複 on structural fit, not just payout or preference.
- A 3連複 candidate may include a horse whose main role is third-place survival; that horse need not be treated as a likely winner.
- Do not expand tickets just to cover every runner. The system must distinguish 'not considered', 'considered and rejected', and 'retained but not ticketed'.

### Gate G — Freeze and odds
- Freeze the forecast, complete candidate universe, filter trace, ticket type and combinations before final odds review.
- Odds and popularity are used only in the separate value / allocation stage after freeze.
- If a market quote is missing, stale, or for the wrong ticket type, mark it unavailable; never substitute another market's odds.

## 4. Required diagnostics for Oi 11R and Oi 12R

Treat both races as post-result diagnostics only. For each race, reconstruct the pre-race information boundary and answer:
- Was every official runner present in the accepted runner universe?
- Which runners were evaluated in A-H and top-three survival?
- Which scenario gave each eventual placer a plausible path?
- Was the runner or combination generated? If not, at which stage and why?
- Which filters removed it, with exact rule and count impact?
- Was it generated but rejected, or never generated?
- Did the final ticket type fail to represent a scenario the system itself considered plausible?
- Was the miss caused by unavailable evidence, an incorrect assessment, an incomplete candidate universe, or a bad ticket decision?

Do not use the finishing order to rewrite pre-race logic. Label all result-informed explanations POST_RACE_DIAGNOSTIC. Keep the two races as separate cases; do not infer a general rule from one outcome.

## 5. Regression test suite

- Missing runner test: remove one accepted runner from a downstream stage; the pipeline must fail loudly.
- Duplicate identity test: duplicate a horse number or normalized identity; the pipeline must fail loudly.
- Source gap test: remove a training or past-run source; row remains present with explicit gap status.
- Lower-ranked survivor test: add a plausible third-place scenario witness to a runner outside Top 8; the full-field audit must retain it for consideration.
- Pair count test: for N runners, exact unique pair count is N*(N-1)/2 per pair market.
- Pair omission test: delete one pair; completeness gate must fail and identify the pair.
- Triple omission test: delete one plausible triple; audit must identify whether it was not generated or filtered and why.
- Filter accounting test: every filter's input count equals accepted plus rejected count.
- Scenario completeness test: every runner has W/S/T and a witness or explicit unresolved state for each scenario.
- Odds leakage test: change odds/popularity; A-H, scenario, W/S/T and frozen candidate set must remain identical.
- Result leakage test: add finishing order after freeze; no pre-race artifact may change.
- UI reconciliation test: displayed counts and rows equal stored backend counts; pagination and truncation are explicit.

## 6. Acceptance criteria before the next live race

- All gates A-G pass on a hidden-result historical replay.
- Oi 11R and Oi 12R diagnostics have a complete stage-by-stage omission trace, not just a narrative explanation.
- No runner or candidate can vanish without a reason code.
- Pair/triple universe counts reconcile mathematically.
- Existing A-H, W/S/T, report order and user's established display format remain intact.
- The app does not claim a candidate was evaluated unless a persisted evaluation record exists.
- No live deployment is declared complete until the deployed build is verified against the regression suite.

## 7. Implementation boundary

The currently inspected GitHub repository exposes a packaged iPhone ZIP and replay-control documents; the Vercel deployment source listing exposes backend evaluator files but no editable frontend source tree. This plan is therefore committed as the required engineering contract. Executable changes must be made against the actual editable source repository/package and then built, regression-tested and deployed. A documentation-only commit must never be described as an app fix.