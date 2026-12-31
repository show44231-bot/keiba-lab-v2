# 2026 Nakayama Kimpai — Standard vs race-profile validation

- Classification: PROFILE_VALIDATION_ONLY (not a formal R-series Replay)
- Race: 2026-01-04 Nakayama 11R, GIII, turf 2000m, right, B course, good, 14 runners
- Profile under test: nakayama_kimpai
- Result source: JRA official 2026 race results and JRA payout table
- Forecast basis: pre-off racecard/history and 2026-01-03 workout review. JRA result fields were not included in the A-H input.
- Important limit: A-H and third-place survival scores are manually authored relative assessments, not calibrated probabilities. Stable-comment coverage and all-runner race-video/traffic-resistance evidence remain incomplete.

## Code-level validation

Both profiles used the same 14-runner roster, three scenarios, role sets, and runner A-H input. Standard uses equal A-H weights and unadjusted scenario probabilities. Nakayama Kimpai applies:
- A-H weights: A1.00, B1.05, C1.20, D1.25, E0.95, F1.00, G1.00, H1.05
- Scenario multipliers: 1.08, 1.12, 0.92
- Third-place survival multiplier: 1.15

Both generated the full 14-runner universe: 91 quinella pairs, 364 trio combinations, and 2,184 ordered trifecta combinations.

## Full-field pre-race A-H input (manual relative scores)

These are the exact input scores sent into both profiles. They are not probabilities and were not fitted to the one-race result.

| No. | Horse | A | B | C | D | E | F | G | H | TPS |
|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | ケイアイセナ | 78 | 79 | 84 | 88 | 76 | 78 | 82 | 65 | 70 |
| 2 | アンゴラブラック | 88 | 89 | 92 | 86 | 82 | 85 | 86 | 87 | 82 |
| 3 | カネラフィーナ | 84 | 87 | 88 | 81 | 84 | 90 | 80 | 83 | 78 |
| 4 | ブランデーロック | 58 | 52 | 78 | 57 | 70 | 86 | 70 | 52 | 40 |
| 5 | ピースワンデュック | 76 | 79 | 83 | 91 | 68 | 79 | 77 | 76 | 68 |
| 6 | ニシノエージェント | 72 | 67 | 85 | 75 | 76 | 78 | 81 | 58 | 42 |
| 7 | ウエストナウ | 78 | 76 | 76 | 69 | 78 | 77 | 77 | 69 | 55 |
| 8 | グランディア | 81 | 80 | 90 | 76 | 86 | 61 | 83 | 76 | 78 |
| 9 | マイネルオーシャン | 74 | 86 | 87 | 86 | 82 | 81 | 70 | 77 | 66 |
| 10 | リフレーミング | 82 | 55 | 83 | 50 | 84 | 76 | 74 | 53 | 40 |
| 11 | カラマティアノス | 86 | 76 | 82 | 76 | 88 | 77 | 86 | 71 | 70 |
| 12 | マイネルモーント | 81 | 75 | 89 | 79 | 77 | 74 | 78 | 79 | 72 |
| 13 | シリウスコルト | 84 | 76 | 84 | 83 | 80 | 86 | 78 | 72 | 62 |
| 14 | リカンカブール | 80 | 71 | 91 | 85 | 77 | 72 | 77 | 65 | 60 |

TPS is a 0–100 qualitative survival score, not a calibrated probability. Every runner carries evidence-gap notes: the main common gap is race-video confirmation of traffic handling/boxed-in resistance and path finding. Extra individual gaps include #6's long layoff, #10's prior race stop reason, and #12's uncertain physical stiffness.

## Ability rankings

Standard top 8: 2, 3, 9, 13, 11, 8, 12, 1.
Nakayama profile top 8: 2, 3, 9, 13, 11, 8, 12, 5.

The profile changed the #1/#5 ordering only: Keiai Sena moved 8th to 9th, while Peace One Duc moved 9th to 8th. Top 5 remained #2 Angola Black, #3 Kanelafina, #9 Meiner Ocean, #13 Sirius Colt, #11 Kalamatianos.

## Selected quinella candidates

Standard:
1. 2-8
2. 2-3
3. 2-11
4. 2-9
5. 2-1
6. 2-12
7. 2-5
8. 2-14
9. 2-10
10. 2-13

Nakayama profile:
1. 2-3
2. 2-9
3. 2-11
4. 2-8
5. 2-12
6. 2-13
7. 2-5
8. 2-14
9. 2-1
10. 2-10

All 10 selected quinella pairs were common to both sets. The top-five shortlist did change by one pair: standard kept 2-1, while the Kimpai profile moved 2-12 into fifth. The eventual result was more favorable to 2-12 (8th) than 2-1 (12th), but this is only one race and not evidence of persistent lift.

## Result candidate audit after forecast outputs were calculated

JRA result: #11 Kalamatianos 1st, #2 Angola Black 2nd, #8 Grandia 3rd.
The winning quinella 2-11 was selected by both profiles and ranked 3rd in each full pair matrix:
- Standard support 2.299238
- Nakayama profile support 2.569069

The winning trio 2-8-11 was generated but not selected:
- Standard: rank 38, support 1.843814, GENERATED_NOT_SELECTED
- Nakayama profile: rank 18, support 1.872007, GENERATED_NOT_SELECTED

The exact trifecta 11-2-8 was also generated but not selected:
- Standard: rank 231, support 0.583900
- Nakayama profile: rank 207, support 0.638558

The Kimpai profile improved the winning trio rank by 20 places and the exact trifecta rank by 24 places, but neither reached the selector's final top-15 trio or top-20 trifecta limit. This demonstrates that full-field generation alone does not ensure survival in the final shortlist.

## Scenario check

- Standard: S1 34%, S2 41%, S3 25%.
- Kimpai profile: S1 34.76%, S2 43.47%, S3 21.77%.

Actual corner positions and lap data align most closely with a mixed S2/S3 pattern: #5 and #14 went forward; #11 tracked the pace from a forward position; #2 advanced from midfield; #8 closed from midfield/back. The predicted W candidate lists for S2/S3 did include all three actual top-three horses. However, the T-role pool contained all 14 runners in every scenario, making third-place discrimination too broad. This is a real forecast-input weakness and must be fixed in future validation without using the result to retroactively alter this run.

## Virtual settlement diagnostic (¥100 per generated row only)

Official JRA 100-yen returns:
- Quinella 2-11: ¥2,590
- Wide 2-11: ¥760; 8-11: ¥1,690; 2-8: ¥530
- Trio 2-8-11: ¥5,960
- Trifecta 11-2-8: ¥45,660

For the current selector's generated lists:
- Quinella10: investment ¥1,000, return ¥2,590, P/L +¥1,590.
- Trio15: investment ¥1,500, return ¥0, P/L -¥1,500.
- Trifecta20: investment ¥2,000, return ¥0, P/L -¥2,000.
- Combined three-list diagnostic: investment ¥4,500, return ¥2,590, P/L -¥1,910.

A five-ticket quinella-only diagnostic using the first five candidates costs ¥500 per profile and contains 2-11 in both cases. It returns ¥2,590, P/L +¥2,090 for both profiles.

A separate *manual mirrored-wide diagnostic* using those same five pair combinations (not an app-generated wide portfolio, because the selector does not currently generate wide) would contain the two winning wide combinations 2-11 and 2-8. At ¥100 per row it invests ¥500, returns ¥760 + ¥530 = ¥1,290, and nets +¥790. Both profiles have the same two successful wide pairs in their top five, so this also shows no incremental lift. This is not a formal wide test.

For scale only, equal ¥4,000 stakes on each of five quinella rows would mean ¥20,000 invested and ¥103,600 returned on the single 2-11 winner (P/L +¥83,600). This is a retrospective arithmetic scenario, not the frozen allocation of a formal Replay.

These are 100-yen/unit selector diagnostics, not the user's formal five-mode ¥20,000 Replay allocation and not evidence of durable ROI lift.

## Decision

1. The provisional Kimpai profile is directionally useful: it changes the #1/#5 rank ordering and improves the result trio's selector rank from 38 to 18.
2. No measurable improvement to the quinella hit occurred: standard and profile selected identical top-10 pair sets, both with 2-11 ranked 3rd.
3. The most important weakness is final candidate survival: the winning trio was generated but cut at rank 18, just outside top 15. The exact trifecta remained far outside top 20.
4. Scenario T roles were too broad (all 14 runners in each branch). Future run inputs must distinguish realistic third-place candidates by each branch, using evidence, and must not retrofit this run based on results.
5. Do not raise weights from this single result. Keep the current profile provisional and test on other historical Nakayama Kimpai years and course analogues.
6. The current app core still lacks wide generation and the five independent ¥20,000 ticket modes. Therefore this cannot be labelled a completed formal Replay or production betting validation.

## Sources

Pre-race evidence:
- Netkeiba historical racecard and five-run form: https://race.netkeiba.com/race/shutuba.html?race_id=202606010111
- Umasiru all-runner workout review (published 2026-01-03): https://umasiru.com/archives/17976
- Umanity pre-race course/pace analysis (published 2026-01-03): https://umanity.jp/racedata/race_newsdet.php?nid=11885501
- Keibagrant pre-race racecard PDF: https://keibagrant.jp/pdf/2026/20260104/0611.pdf

Settlement only:
- JRA official 2026 Nakayama Kimpai result and payouts: https://jra.jp/datafile/seiseki/replay/2026/001.html
