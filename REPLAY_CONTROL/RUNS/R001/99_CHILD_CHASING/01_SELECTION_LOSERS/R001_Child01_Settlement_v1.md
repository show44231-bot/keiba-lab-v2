# R001 — Child ① Settlement v1

- Child branch: ① Selection-Loser Candidates
- Official result: parent ResultRelease v1 (JRA official)
- Independent child virtual investment: 20,000円
- Real purchase evidence: none

## 1. Ticket-by-ticket settlement

| Order | Child Ticket | Origin | 券種 | 組合せ | 投資額 | 結果 | 払戻 | 収支 |
|---:|---|---|---|---|---:|---|---:|---:|
| 1 | C1-T001 | Baseline | 馬連 | ⑫－⑭ | 1,400円 | 不的中 | 0円 | -1,400円 |
| 2 | C1-T002 | Baseline | 馬連 | ①－⑫ | 1,400円 | 不的中 | 0円 | -1,400円 |
| 3 | C1-T003 | Baseline | 馬連 | ⑦－⑭ | 1,400円 | 不的中 | 0円 | -1,400円 |
| 4 | C1-T004 | Baseline | ワイド | ①－⑨ | 1,400円 | 不的中 | 0円 | -1,400円 |
| 5 | C1-T005 | Baseline | ワイド | ①－⑥ | 1,400円 | 不的中 | 0円 | -1,400円 |
| 6 | C1-T006 | Addition | 馬連 | ①－⑥ | 1,300円 | 不的中 | 0円 | -1,300円 |
| 7 | C1-T007 | Addition | 馬連 | ①－⑨ | 1,300円 | 不的中 | 0円 | -1,300円 |
| 8 | C1-T008 | Addition | 馬連 | ⑦－⑪ | 1,300円 | 不的中 | 0円 | -1,300円 |
| 9 | C1-T009 | Addition | 馬連 | ⑪－⑫ | 1,300円 | 不的中 | 0円 | -1,300円 |
| 10 | C1-T010 | Addition | 馬連 | ⑥－⑫ | 1,300円 | 不的中 | 0円 | -1,300円 |
| 11 | C1-T011 | Addition | ワイド | ④－⑦ | 1,300円 | 的中 | 39,000円 | +37,700円 |
| 12 | C1-T012 | Addition | ワイド | ④－⑫ | 1,300円 | 不的中 | 0円 | -1,300円 |
| 13 | C1-T013 | Addition | ワイド | ⑤－⑦ | 1,300円 | 不的中 | 0円 | -1,300円 |
| 14 | C1-T014 | Addition | ワイド | ⑨－⑩ | 1,300円 | 不的中 | 0円 | -1,300円 |
| 15 | C1-T015 | Addition | ワイド | ⑫－⑬ | 1,300円 | 不的中 | 0円 | -1,300円 |

## 2. Aggregate

- Investment: 20,000円
- Gross return: 39,000円
- Net P&L: +19,000円
- Gross ROI: 195.0%
- Net ROI: 95.0%
- Hits: 1 / 15
- Winning row: C1-T011 ワイド④－⑦
- Official JRA wide payout: ④－⑦ = 3,000円 per 100円; 1,300円 × 30 = 39,000円.

## 3. Interpretation boundary

This is a virtual child-branch Replay settlement. The winning addition was selected solely because it was generated but not selected in the parent PairMatrix and had a three-scenario cross-role witness. The payout is applied only after the child TicketFreeze and allocation were saved/read back. No result or payout information was used to choose the addition. Pre-off EV remains `EV_NOT_RUN`; the realized return does not prove positive pre-race expected value.
