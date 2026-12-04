# R001 — Settlement v1

- Result source: JRA official, `R001_ResultRelease_v1.md`
- Ticket source: `R001_TicketFreeze_v1.md`
- Allocation source: `R001_Allocation_v1.md`
- Settlement basis: hypothetical Replay allocation; no real ticket purchase is claimed.

## Ticket-by-ticket settlement

| Order | Ticket ID | 券種 | 組合せ | 投資 | 払戻 | 損益 | 判定 |
|---:|---|---|---|---:|---:|---:|---|
| 1 | T001 | 馬連 | ⑫－⑭ | 4,000円 | 0円 | -4,000円 | 不的中 |
| 2 | T002 | 馬連 | ①－⑫ | 4,000円 | 0円 | -4,000円 | 不的中 |
| 3 | T003 | 馬連 | ⑦－⑭ | 4,000円 | 0円 | -4,000円 | 不的中 |
| 4 | T004 | ワイド | ①－⑨ | 4,000円 | 0円 | -4,000円 | 不的中 |
| 5 | T005 | ワイド | ①－⑥ | 4,000円 | 0円 | -4,000円 | 不的中 |

## Totals

- Investment: 20,000円
- Gross payout: 0円
- Net P/L: -20,000円
- Gross ROI: 0.0%
- Net ROI: -100.0%
- Real purchase evidence: NONE — simulated Replay only.

## Official winning payouts for comparison

- 馬連 ④－⑦: 9,660円
- ワイド ④－⑦: 3,000円
- ワイド ⑦－⑨: 2,980円
- ワイド ④－⑨: 18,280円

None of the five frozen tickets matched an official winning combination.

## Settlement controls

- TicketFreeze order and combinations were not changed.
- The even allocation fallback was used because exact pre-off odds were not authenticated.
- The 15:50 post-off win-odds snapshot is used only as independent market data in HR-051 section 10; it is not used for EV, selection or allocation.
- No actual purchase receipt or betting-account evidence exists; no real-world purchase is asserted.
