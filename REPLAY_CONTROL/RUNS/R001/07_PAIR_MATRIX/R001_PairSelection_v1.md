# R001 — PairMatrix Candidate Selection v1

- Replay: R001 — 2024-10-27 東京11R 第170回天皇賞（秋）
- Procedure: v1.0.0 unchanged
- Market data: NOT_ACCESSED
- Target result: LOCKED / NOT_ACCESSED

## 1. Full candidate population

- 15 runners produce 105 unique unordered pairs.
- Each pair is represented separately for 馬連 and ワイド: 210 rows total.
- 馬連: 105 rows; 24 generated candidates; 81 not generated.
- ワイド: 105 rows; 91 generated candidates; 14 not generated.
- Total: 115 generated candidate rows, 95 rows with no qualifying same-scenario W/S/T path.
- Candidate generation, ticket-type eligibility and final selection are separate fields in `R001_PairMatrix_v1.csv`.

A row marked NOT_GENERATED is not a selected-and-rejected ticket. It means the frozen W/S/T assignment produced no qualifying same-scenario role path for that pair and ticket type.

## 2. Final selected rows — five only

| Order | PairMatrix row ID | 券種 | 組合せ | Scenario witness | Selection reason |
|---:|---|---|---|---|---|
| 1 | R001-PM-101-UMAREN | 馬連 | ⑫－⑭ | S1 / S2 / S3 | W/S in all three scenarios; strongest cross-scenario quinella path |
| 2 | R001-PM-011-UMAREN | 馬連 | ①－⑫ | S1 / S3 | W/S in two scenarios; axis #1 paired with the highest ability-ranked runner |
| 3 | R001-PM-076-UMAREN | 馬連 | ⑦－⑭ | S2 / S3 | W/S in two scenarios; elite closer with current-form forward/midfield runner |
| 4 | R001-PM-008-WIDE | ワイド | ①－⑨ | S1 / S2 / S3 | W/S in S1/S2 and S/T in S3; three-scenario top-three path |
| 5 | R001-PM-005-WIDE | ワイド | ①－⑥ | S1 / S2 / S3 | S/T in S1, W/S in S2 and S/W in S3; complementary forward/midfield path |

## 3. Main rejection patterns

- Many otherwise eligible pairs were not selected because their role path appeared in only one scenario, while the selected rows cover two or three scenarios.
- Pairs made entirely of front runners carry shared early-position/pace-pressure risk.
- Pairs made entirely of closers share slow-pace and blocked-outside-route risk.
- Several #12 combinations have a common seven-month layoff uncertainty. Only #12-#14 and #1-#12 were retained because their role complementarity and scenario coverage were strongest.
- Some #14 combinations depend on repeating recent form at 2000m; lower-coverage variants were not selected.
- The axis #1's inside-pocket risk remains visible and is not concealed by the selection.

## 4. Selection boundary

- Exactly five rows are selected for Stage 08 Ticket Composition Freeze; parent limit is six.
- Ticket order is the order shown above. Do not reorder after odds review.
- No odds, popularity, target result or paddock data was used.
- No stake amount is set here. Odds/value review remains locked until ForecastFreeze and TicketFreeze have been saved and read back.
