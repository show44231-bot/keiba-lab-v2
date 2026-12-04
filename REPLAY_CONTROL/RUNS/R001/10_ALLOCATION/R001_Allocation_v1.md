# R001 — Allocation v1

- Replay: R001 — 2024-10-27 東京11R 第170回天皇賞（秋）
- Procedure: v1.0.0 unchanged
- Stage: 10 — Allocation
- Frozen ticket rows: 5
- Total allocation: **20,000円**
- Allocation method: equal allocation because exact pre-off odds were not authenticated
- Odds / EV: `VALUE_NOT_COMPARABLE` / `EV_NOT_RUN`
- Result: LOCKED / NOT_ACCESSED

## 1. Frozen allocation

| Order | Ticket ID | PairMatrix row ID | 券種 | 組合せ | 仮想投資額 |
|---:|---|---|---|---|---:|
| 1 | T001 | R001-PM-101-UMAREN | 馬連 | ⑫－⑭ | 4,000円 |
| 2 | T002 | R001-PM-011-UMAREN | 馬連 | ①－⑫ | 4,000円 |
| 3 | T003 | R001-PM-076-UMAREN | 馬連 | ⑦－⑭ | 4,000円 |
| 4 | T004 | R001-PM-008-WIDE | ワイド | ①－⑨ | 4,000円 |
| 5 | T005 | R001-PM-005-WIDE | ワイド | ①－⑥ | 4,000円 |
| | | | | **合計** | **20,000円** |

## 2. Mechanical validation

- Five rows; every row has a positive allocation.
- Every amount is a 100円 increment.
- Sum = 20,000円.
- Ticket IDs, PairMatrix row IDs, bet types, combinations and order exactly match TicketFreeze v1.
- No allocation weight is inferred from unverified odds.
- This is a historical Replay virtual allocation, not evidence of an actual purchase.

## 3. Boundary

The result remains locked until this allocation and both freezes are read back. No post-off odds or payout is used to change the ticket list or allocation.
