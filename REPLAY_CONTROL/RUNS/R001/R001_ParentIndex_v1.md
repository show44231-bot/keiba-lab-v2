# R001 — Parent Index v1

- Replay: R001 — 2024-10-27 東京11R 第170回天皇賞（秋）
- Canonical procedure: `REPLAY_CONTROL/PROCEDURE_v1.0.0.md`
- Parent status: COMPLETE
- Child branches ①②③: COMPLETE
- R002: unlocked for a future run, not started
- Cross-Replay P&L: DISABLED_FOR_FRESH_SERIES
- Real purchase evidence: none; all settlements are virtual Replay amounts.

## 1. Input and gate

- INPUT_GATE: PASSED.
- 15 runners × 7 groups = 105 coverage cells.
- 75 individual prior-start rows.
- 30 workout rows.
- 15 race-day bodyweight rows.
- 54 source-ledger records.
- 90 G-trait evidence rows; generalized traffic traits were not inferred.
- 15 jockey/equipment rows; target-day equipment remains NOT_AVAILABLE_AFTER_SEARCH for all 15.
- 75 pace-context rows; 21 race-level lap profiles (2 primary, 19 secondary) and 26 event-profile gaps.
- 20 race-common input fields; actual exact-time weather and separately authenticated late-scratch confirmation remain explicit gaps.
- No missing value was converted into an invented fact; no workout grade was used as an elimination filter.

## 2. Frozen parent prediction artifacts

| Stage | Artifact | Status / key contents |
|---|---|---|
| 03 A-H | `03_AH_FULL_FIELD/R001_AH_FullField_Evaluation_v1.md` | All 15 runners, 8 dimensions each; frozen ability order |
| 04 Scenarios | `04_SCENARIOS/R001_Scenario_Simulation_v1.md` | Three distinct scenarios; 45 runner-position rows |
| 05 W/S/T | `05_WST/R001_WST_Assignment_v1.md` | 45 runner-scenario roles |
| 06 Axis | `06_AXIS/R001_AxisDecision_v1.md` | Axis #1 ベラジオオペラ |
| 07 PairMatrix | `07_PAIR_MATRIX/R001_PairMatrix_v1.csv` | 210 rows; 115 generated, 95 not generated |
| 07 Pair selection | `07_PAIR_MATRIX/R001_PairSelection_v1.md` | Five final rows selected |
| 08 TicketFreeze | `08_TICKET_FREEZE/R001_TicketFreeze_v1.md` | Five rows and order frozen |
| 08 ForecastFreeze | `08_TICKET_FREEZE/R001_ForecastFreeze_v1.md` | Complete pre-race forecast frozen |

## 3. Parent frozen ticket list

1. T001 馬連⑫－⑭
2. T002 馬連①－⑫
3. T003 馬連⑦－⑭
4. T004 ワイド①－⑨
5. T005 ワイド①－⑥

Five rows were used under the six-row maximum. No 3連単/3連複.

## 4. Odds, allocation and settlement

- Exact pre-off pair odds: NOT_AUTHENTICATED.
- Value status: VALUE_NOT_COMPARABLE.
- EV: EV_NOT_RUN.
- Allocation: five rows × 4,000円 = 20,000円.
- Official result: #7－#4－#9.
- Parent settlement: 0/5 hit; return 0円; virtual P&L -20,000円; Gross ROI 0.0%; Net ROI 0.0%.
- Real purchase evidence: none.

Artifacts:
- `09_ODDS_VALUE/R001_OddsValueReview_v1.md`
- `10_ALLOCATION/R001_Allocation_v1.csv`
- `11_RESULT/R001_ResultRelease_v1.md`
- `11_RESULT/R001_Settlement_v1.csv`

## 5. HR-051 report

`12_HR051/R001_HR-051_v1.md` contains the required 13 sections in canonical order, including all-runner A-H summary, scenarios, W/S/T, all pair-candidate distinctions, frozen tickets, settlement, popularity/win odds with post-off timing separated, diagnosis, and Freeze boundary.

## 6. Child branches

| Branch | Artifact | Rows | Independent virtual investment | Return | Net P&L | Status |
|---|---|---:|---:|---:|---:|---|
| ① Selection losers | `99_CHILD_CHASING/01_SELECTION_LOSERS/R001_Child01_Completion_v1.md` | 15 | 20,000円 | 39,000円 | +19,000円 | COMPLETE |
| ② Triangle pairs | `99_CHILD_CHASING/02_TRIANGLE_PAIRS/R001_Child02_Completion_v1.md` | 6 | 20,000円 | 0円 | -20,000円 | COMPLETE |
| ③ Popularity longshots | `99_CHILD_CHASING/03_POPULARITY_LONGSHOTS/R001_Child03_Completion_v1.md` | 13 | 20,000円 | 45,000円 | +25,000円 | COMPLETE |

Child branch P&Ls are independent and are not added to parent P&L or to each other as a Fresh-series performance metric. Child branches wrote only inside `99_CHILD_CHASING/`; parent Freeze artifacts were not modified.

Combined child completion record: `99_CHILD_CHASING/R001_ChildBranches_Completion_v1.md`.

## 7. Next Replay gate

R001 parent and all three child branches are complete. R002 is procedurally unlocked but has not been initialized or started. No R002 input, ranking, scenario, ticket, odds or result artifact exists in this index.
