# R001 — Child ② TicketFreeze v1

- Branch: ② Triangle Pairs
- Triangle: Axis #1 / Axis-A #12 / Axis-B #14
- Parent baseline: five rows, copied unchanged
- Child addition: one generated-but-not-selected edge, 馬連①－⑭
- Total rows: 6
- Independent child budget: 20,000円
- Odds: NOT_ACCESSED

| Order | Child Ticket ID | Origin | Parent PairMatrix row ID | 券種 | 組合せ | Scenario witness |
|---:|---|---|---|---|---|---|
| 1 | C2-T001 | PARENT_BASELINE | R001-PM-101-UMAREN | 馬連 | ⑫－⑭ | S1/S2/S3 |
| 2 | C2-T002 | PARENT_BASELINE | R001-PM-011-UMAREN | 馬連 | ①－⑫ | S1/S3 |
| 3 | C2-T003 | PARENT_BASELINE | R001-PM-076-UMAREN | 馬連 | ⑦－⑭ | S2/S3 |
| 4 | C2-T004 | PARENT_BASELINE | R001-PM-008-WIDE | ワイド | ①－⑨ | S1/S2/S3 |
| 5 | C2-T005 | PARENT_BASELINE | R001-PM-005-WIDE | ワイド | ①－⑥ | S1/S2/S3 |
| 6 | C2-T006 | TRIANGLE_EDGE_ADDITION | R001-PM-013-UMAREN | 馬連 | ①－⑭ | S2 |

## Freeze invariants

- Parent baseline combinations, types and order are unchanged.
- The only addition is the Axis–B edge #1–#14, which is GENERATED / NOT_SELECTED in the parent PairMatrix.
- No other triangle edge is auto-added.
- No odds, popularity, target result or payout has been used to select the addition.
- All six rows, types, combinations, PairMatrix row IDs and order are frozen.
- Child budget is independent of the parent and other child branches.
