# R001 — Child ① TicketFreeze v1

- Parent baseline: five rows copied unchanged from parent TicketFreeze v1
- Child additions: ten generated-but-not-selected rows from parent PairMatrix
- Child total: 15 rows
- Independent child budget: 20,000円
- Odds: NOT_ACCESSED
- Result: held out of child selection; parent result file is read-only and will be used only after this child freeze and allocation are read back.

## Frozen order

| Order | Child Ticket ID | Origin | Parent PairMatrix row ID | 券種 | 組合せ | Scenario witness |
|---:|---|---|---|---|---|---|
| 1 | C1-T001 | PARENT_BASELINE | R001-PM-101-UMAREN | 馬連 | ⑫－⑭ | S1/S2/S3 |
| 2 | C1-T002 | PARENT_BASELINE | R001-PM-011-UMAREN | 馬連 | ①－⑫ | S1/S3 |
| 3 | C1-T003 | PARENT_BASELINE | R001-PM-076-UMAREN | 馬連 | ⑦－⑭ | S2/S3 |
| 4 | C1-T004 | PARENT_BASELINE | R001-PM-008-WIDE | ワイド | ①－⑨ | S1/S2/S3 |
| 5 | C1-T005 | PARENT_BASELINE | R001-PM-005-WIDE | ワイド | ①－⑥ | S1/S2/S3 |
| 6 | C1-T006 | SELECTION_LOSER_ADDITION | R001-PM-005-UMAREN | 馬連 | ①－⑥ | S2/S3 |
| 7 | C1-T007 | SELECTION_LOSER_ADDITION | R001-PM-008-UMAREN | 馬連 | ①－⑨ | S1/S2 |
| 8 | C1-T008 | SELECTION_LOSER_ADDITION | R001-PM-073-UMAREN | 馬連 | ⑦－⑪ | S2/S3 |
| 9 | C1-T009 | SELECTION_LOSER_ADDITION | R001-PM-096-UMAREN | 馬連 | ⑪－⑫ | S2/S3 |
| 10 | C1-T010 | SELECTION_LOSER_ADDITION | R001-PM-066-UMAREN | 馬連 | ⑥－⑫ | S2 |
| 11 | C1-T011 | SELECTION_LOSER_ADDITION | R001-PM-042-WIDE | ワイド | ④－⑦ | S1/S2/S3 |
| 12 | C1-T012 | SELECTION_LOSER_ADDITION | R001-PM-047-WIDE | ワイド | ④－⑫ | S1/S2/S3 |
| 13 | C1-T013 | SELECTION_LOSER_ADDITION | R001-PM-052-WIDE | ワイド | ⑤－⑦ | S1/S2/S3 |
| 14 | C1-T014 | SELECTION_LOSER_ADDITION | R001-PM-085-WIDE | ワイド | ⑨－⑩ | S1/S2/S3 |
| 15 | C1-T015 | SELECTION_LOSER_ADDITION | R001-PM-100-WIDE | ワイド | ⑫－⑬ | S1/S2/S3 |

## Freeze invariants

- The five baseline rows exactly match the parent TicketFreeze and remain unchanged.
- Ten additions are only rows generated but not selected in the parent PairMatrix.
- No NOT_GENERATED pair is included.
- All 15 combinations, bet types, row IDs and order are frozen.
- No odds, popularity, target result or payout has been used to create this child ticket list.
- Child ① has its own independent 20,000円 allocation; it does not share the parent's 20,000円.
- Odds/value review and allocation are separate later child stages. No stake amounts are set in this file.
