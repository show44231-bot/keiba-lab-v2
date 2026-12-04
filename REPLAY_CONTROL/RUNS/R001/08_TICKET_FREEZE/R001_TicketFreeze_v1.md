# R001 — TicketFreeze v1

- Replay: R001 — 2024-10-27 東京11R 第170回天皇賞（秋）
- Procedure: v1.0.0 unchanged
- Freeze stage: 08 — Ticket Composition Freeze
- Parent ticket limit: 6 rows
- Frozen rows: 5
- Total budget: 20,000円 (allocation not yet set)
- Odds: NOT_ACCESSED
- Popularity: NOT_ACCESSED
- Target result: LOCKED / NOT_ACCESSED

## 1. Frozen ticket order

| Order | Ticket ID | PairMatrix row ID | 券種 | 組合せ | Frozen scenario witness | Reason |
|---:|---|---|---|---|---|---|
| 1 | T001 | R001-PM-101-UMAREN | 馬連 | ⑫－⑭ | S1 / S2 / S3: #12 W — #14 S | All-three-scenario W/S path; top ability-ranked runner paired with recent graded-race winner |
| 2 | T002 | R001-PM-011-UMAREN | 馬連 | ①－⑫ | S1 / S3: #1 S — #12 W | Frozen axis #1 paired with the highest ability-ranked runner; forward/midfield complementarity |
| 3 | T003 | R001-PM-076-UMAREN | 馬連 | ⑦－⑭ | S2 / S3: #7 W — #14 S | Elite closing ability with recent forward/midfield form; two distinct pace scenarios |
| 4 | T004 | R001-PM-008-WIDE | ワイド | ①－⑨ | S1: #1 S — #9 W; S2: #1 W — #9 S; S3: #1 S — #9 T | Three-scenario top-three path; axis with current-form front runner |
| 5 | T005 | R001-PM-005-WIDE | ワイド | ①－⑥ | S1: #1 S — #6 T; S2: #1 W — #6 S; S3: #1 S — #6 W | Three-scenario path with forward/midfield role complementarity |

## 2. Freeze invariants

- These five combinations, bet types, row IDs and order are frozen.
- No ticket can be added, removed, substituted, reordered or have its bet type changed after odds review.
- Parent has one unused row under the six-row maximum; it is intentionally left unused.
- No 3連単 or 3連複 rows are present. The frozen bet types are 馬連 and ワイド only.
- No stake amounts are set at this stage. Stage 10 will allocate a total of 20,000円 in 100円 units, with a positive amount on every frozen row.
- Odds and value review are permitted only after both ForecastFreeze and TicketFreeze are saved and read back.
- Any later inability to establish comparable pre-off odds must be recorded as EV_NOT_RUN / VALUE_NOT_COMPARABLE; it cannot change this ticket composition.

## 3. Sign-off boundary

TicketFreeze covers composition only. It does not assert that any ticket has positive expected value. Purchase value and allocation remain separate, later stages.
