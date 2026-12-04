# R001 — Child ③ TicketFreeze v1

- Branch: ③ Popularity-Longshots
- Search pool: 06:53 pre-off popularity ranks 8–15 only
- Parent baseline: five frozen parent rows, unchanged
- Child additions: eight GENERATED / NOT_SELECTED PairMatrix rows with frozen W/S/T witnesses
- Total rows: 13
- Independent child budget: 20,000円
- Odds: NOT_ACCESSED

| Order | Child Ticket ID | Origin | Parent PairMatrix row ID | 券種 | 組合せ | Scenario witness |
|---:|---|---|---|---|---|---|
| 1 | C3-T001 | PARENT_BASELINE | R001-PM-101-UMAREN | 馬連 | ⑫－⑭ | S1/S2/S3 |
| 2 | C3-T002 | PARENT_BASELINE | R001-PM-011-UMAREN | 馬連 | ①－⑫ | S1/S3 |
| 3 | C3-T003 | PARENT_BASELINE | R001-PM-076-UMAREN | 馬連 | ⑦－⑭ | S2/S3 |
| 4 | C3-T004 | PARENT_BASELINE | R001-PM-008-WIDE | ワイド | ①－⑨ | S1/S2/S3 |
| 5 | C3-T005 | PARENT_BASELINE | R001-PM-005-WIDE | ワイド | ①－⑥ | S1/S2/S3 |
| 6 | C3-T006 | LONGSHOT_ADDITION | R001-PM-042-WIDE | ワイド | ④－⑦ | S1/S2/S3 |
| 7 | C3-T007 | LONGSHOT_ADDITION | R001-PM-052-WIDE | ワイド | ⑤－⑦ | S1/S2/S3 |
| 8 | C3-T008 | LONGSHOT_ADDITION | R001-PM-008-UMAREN | 馬連 | ①－⑨ | S1/S2 |
| 9 | C3-T009 | LONGSHOT_ADDITION | R001-PM-081-WIDE | ワイド | ⑧－⑫ | S1/S2/S3 |
| 10 | C3-T010 | LONGSHOT_ADDITION | R001-PM-024-WIDE | ワイド | ②－⑫ | S1/S2/S3 |
| 11 | C3-T011 | LONGSHOT_ADDITION | R001-PM-036-WIDE | ワイド | ③－⑫ | S1/S2/S3 |
| 12 | C3-T012 | LONGSHOT_ADDITION | R001-PM-100-WIDE | ワイド | ⑫－⑬ | S1/S2/S3 |
| 13 | C3-T013 | LONGSHOT_ADDITION | R001-PM-077-WIDE | ワイド | ⑦－⑮ | S3 |

## Freeze invariants

- The five parent baseline rows are copied without changing combination, type or order.
- Eight additions are all from the 06:53 popularity search pool and have a same-scenario W/S/T witness in the frozen parent.
- Popularity was used only to identify the search pool; it did not create ability evidence or change the ability order.
- #15 is a single-scenario S3 test only; its OUT status in S1/S2 remains.
- All 13 rows, bet types, combinations, PairMatrix row IDs and order are frozen.
- Child budget is independent of parent and child branches ①/②.
