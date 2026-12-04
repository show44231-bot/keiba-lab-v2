# R001 — ForecastFreeze v1

- Replay: R001 — 2024-10-27 東京11R 第170回天皇賞（秋）
- Procedure: v1.0.0 unchanged
- Forecast cutoff: 2024-10-27 15:40 JST; pre-race information only
- Freeze stage: 08 — ForecastFreeze
- Market inputs: NOT_ACCESSED
- Target result: LOCKED / NOT_ACCESSED
- Paddock: NOT_USED

## 1. Frozen ability order

1. #12 リバティアイランド
2. #7 ドウデュース
3. #1 ベラジオオペラ
4. #14 レーベンスティール
5. #6 ソールオリエンス
6. #11 ジャスティンパレス
7. #10 ダノンベルーガ
8. #9 ホウオウビスケッツ
9. #4 タスティエーラ
10. #5 ノースブリッジ
11. #3 ステラヴェローチェ
12. #8 キングズパレス
13. #2 マテンロウスカイ
14. #13 シルトホルン
15. #15 ニシノレヴナント

Source artifact: `03_AH_FULL_FIELD/R001_AH_FullField_Evaluation_v1.md`.

## 2. Frozen scenarios

- **S1:** Slow / orderly queue / front-position advantage. #9 controls the pace; #5 stalks; #13 settles close.
- **S2:** Average pace / sustained pressure / balanced field. #9 leads with #5/#13 maintaining contact; middle group has a usable target.
- **S3:** Early contest / fast pace / late-runner lift. #5/#9/#13 contest forward positions; closers benefit only if they secure lanes before the final turn.

All three scenarios include position ranges for all 15 runners, triggers, traffic/route assumptions, win paths, collapse conditions, joint-failure risks, transitions and confidence. Source artifact: `04_SCENARIOS/R001_Scenario_Simulation_v1.md`.

## 3. Frozen W/S/T assignments

- W = WIN (first-place candidate)
- S = SECOND (second-place candidate)
- T = THIRD (third-place candidate)
- OUT = no sufficiently credible top-three path in that scenario only; not a global ability elimination.

All 45 runner-scenario assignments are frozen in `05_WST/R001_WST_Assignment_v1.md`.

## 4. Frozen axis

- Axis ID: `AXIS_R001_01`
- Axis: #1 ベラジオオペラ
- Rationale: stable first/second path across all three scenarios, proven 2000m G1 ability and stronger current form continuity than the longer-layoff top-ranked #12.
- The axis does not change the ability ranking; #12 remains rank 1.

Source artifact: `06_AXIS/R001_AxisDecision_v1.md`.

## 5. Frozen candidate and ticket composition

PairMatrix contains all 105 unique unordered horse pairs × 2 bet types = 210 rows. Candidate generation, ticket-type eligibility and final selection are separate fields. Five selected rows are frozen in TicketFreeze v1:

1. 馬連 ⑫－⑭
2. 馬連 ①－⑫
3. 馬連 ⑦－⑭
4. ワイド ①－⑨
5. ワイド ①－⑥

Source artifacts:
- `07_PAIR_MATRIX/R001_PairMatrix_v1.csv`
- `07_PAIR_MATRIX/R001_PairSelection_v1.md`
- `08_TICKET_FREEZE/R001_TicketFreeze_v1.md`

## 6. Information boundaries carried into later stages

- 33 of 75 prior-start rows are primary-crosschecked; 42 are secondary. Nine rows retain explicit overseas timing/passing-order/sectional/margin gaps.
- Workout records are secondary; exact workout dates and immutable article publication timestamp are not authenticated; no video inspection is claimed.
- #10 and #12 previous overseas race weights are not reported.
- G matrix has 4 primary and 4 secondary event facts, with 82 researched gaps. No generalized traffic trait is inferred.
- Target-day equipment remains NOT_AVAILABLE_AFTER_SEARCH for all 15.
- Prior-race pace context contains 2 primary and 19 secondary full-lap profiles, with 26 event-level profile gaps.
- Race-common C016 actual weather at the exact scheduled time and C017 separately authenticated late-scratch confirmation remain explicit gaps.
- These gaps are not converted into negative ability traits and do not alter the frozen ranking by themselves.

## 7. Freeze boundary

This ForecastFreeze is isolated from odds, popularity, the target-race result and paddock. Stage 09 may evaluate only the five frozen tickets using exact pre-off odds for the matching ticket type. Stage 09 cannot change the forecast, axis, scenario, W/S/T, ticket combinations, bet types, point count or order.
