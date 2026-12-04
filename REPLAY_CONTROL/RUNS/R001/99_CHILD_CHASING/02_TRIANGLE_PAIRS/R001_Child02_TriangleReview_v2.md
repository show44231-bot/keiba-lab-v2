# R001 — Child ② Triangle Pair Review v2 (supersedes v1)

- Branch: ② Triangle Pairs
- Parent baseline: five frozen parent rows, read-only
- Parent axis: #1 ベラジオオペラ
- Procedure: v1.0.0, Stage 13
- No popularity/odds used; no target result used for selection.

## 1. Correction to v1

The parent PairMatrix readback confirms the Axis–B pair #1–#14 has row ID `R001-PM-013-UMAREN`, not `R001-PM-014-UMAREN`. The latter is the next pair in numeric order. v1 is preserved and superseded by this corrected version. No pair facts or selection decision changed.

## 2. Axis-A / Axis-B determination

- **Axis:** #1 ベラジオオペラ (`AXIS_R001_01`), frozen in parent.
- **Axis-A:** #12 リバティアイランド — ability rank 1; W in S1/S2/S3; strongest ability-ranked connection to the axis.
- **Axis-B:** #14 レーベンスティール — ability rank 4; S in S1/S2/S3; recent graded-race wins and a stable second-place scenario role.

This is a candidate triangle for testing, not an automatic three-horse endorsement.

## 3. Three edge checks

| Edge | Parent PairMatrix row | Bet type | Scenario witness | Parent status | Assessment |
|---|---|---|---|---|---|
| Axis–A (#1–#12) | R001-PM-011-UMAREN | 馬連 | S1/S3: #12 W — #1 S | SELECTED | Strongest axis-to-A edge; two distinct scenario witnesses |
| Axis–B (#1–#14) | R001-PM-013-UMAREN | 馬連 | S2: #1 W — #14 S | GENERATED / NOT_SELECTED | Only one scenario witness; #14's 2000m and G1 step-up remain material conditions |
| A–B (#12–#14) | R001-PM-101-UMAREN | 馬連 | S1/S2/S3: #12 W — #14 S | SELECTED | Strongest triangle edge; all-three-scenario W/S path |

## 4. Triangle decision

**TRIANGLE_CONDITIONALLY_COMPLETE — one additional edge retained for child testing.**

The three edges each have at least one same-scenario W/S witness. However, the Axis–B edge #1–#14 is materially weaker than the other two: it appears only in S2, and #14's direct 2000m evidence is limited. Therefore:
- Do not call the triangle robust across all scenarios.
- Do not alter the parent axis or parent tickets.
- Retain exactly one additional candidate for the child test: 馬連①－⑭, row `R001-PM-013-UMAREN`.
- Do not add the wide version of the same pair; it has the same single-scenario witness and would duplicate the same weak edge.

## 5. Child ② row set

- Parent baseline: five frozen rows, unchanged.
- Addition: one generated-but-not-selected triangle edge, 馬連①－⑭.
- Total: six rows.
- Independent child budget: 20,000円.
- All odds and value decisions remain separate; no pre-off odds are assumed.
