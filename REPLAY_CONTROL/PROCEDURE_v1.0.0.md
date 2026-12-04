# KeibaLab Historical Replay — Unified Execution Procedure v1.0.0

- 制定: 2026-12-04 JST
- 正本: `REPLAY_CONTROL/PROCEDURE_v1.0.0.md`
- 対象: Historical Replay通常親タスクおよび追っかけ3枝
- 目的: 既存の予想・Replay方式を変えず、実行・保存・再開・結果分離の仕組みを固定する。
- 本版は、ユーザーの2026-12-04最新指示「馬群への対応力を全頭評価へ追加」をG評価内に明示したもの。人気・オッズを能力評価や買い目選定へ使う変更ではない。

## 0. 正本・優先順位・版固定

1. ユーザーの最新明示指示。
2. このリポジトリの `REPLAY_CONTROL/PROCEDURE_v1.0.0.md`。
3. `REPLAY_CONTROL/STATE/series.json` と対象Rの `state.json`（対象R・工程カーソル・親子状態を決める）。
4. 対象RのGitHubに保存された受理済み入力と凍結済み工程成果物。
5. HR-051の13節表示仕様（本書§13）。

Library、会話履歴、タスクの記憶、ローカルファイルは正本ではない。過去の説明文やタスクの完了報告だけで工程完了を認めない。GitHubに対象ファイルがあり、実際に再読込して内容・件数・整合性を確認できた場合だけ完了とする。

各R開始時に `procedure_version` とGitHub commit SHAをstateへ固定する。同じRの途中で本手順・評価基準を差し替えない。変更が必要なら新しいprocedure versionを作り、既に開始したRには適用しない。訂正は元ファイルを上書きせず、追補ファイルと差分理由を残す。影響する下流Freezeは有効扱いにせず、明示的に再実行対象とする。

GitHub `main` が正本。Replay成果物は `REPLAY_CONTROL/RUNS/Rxxx/` 以下に格納する。親タスク・子タスクは実行係であり、会話やタスク出力ではなくGitHubの実在ファイルを進捗証拠とする。

## 1. 変更しない予想・検証ルール

- 1 Replay = 1対象レース。R001の親Replayと同一Rの子3枝がすべて終わるまでR002へ進まない。
- Historical Replayは結果既知・結果露出済みでも停止しない。露出は `OUTCOME_EXPOSED_DIAGNOSTIC_ONLY` と記録する。
- 予想系は発走前情報だけを使う。対象レースの着順、結果、払戻、事後オッズ、レース後コメントを予想・能力順位・展開・W/S/T・Axis・候補・買い目に混ぜない。
- パドック情報は収集も使用もしない。
- 人気順位・オッズは能力評価、能力順位、シナリオ、W/S/T、AxisDecision、通常Pair候補生成・適格性・最終Ticket選定へ一切使わない。人気/オッズは独立した表示・後工程の購入価値記録に限る。子③だけは親Freeze後に人気順位を穴馬検索プールの識別に使えるが、能力根拠を作ってはならない。
- 調教C/D/E、Top8外、欠損情報だけで自動除外しない。SOURCE_GAPを明記し、欠損だけで能力順位を機械的に下げない。
- 券種は馬連・ワイドのみ。三連複・三連単は使わない。
- 親Replayは最大6 ticket rows・仮想予算20,000円。Historical ReplayにNO BETを使わず、最終ticket全行に正の仮想投資を配分して精算する。
- 子3枝は各枝ごとに親Baseline＋追加で最大10 rows、枝ごと独立20,000円。親のFreezeを変更しない。
- Fresh系列のReplay間累積P&L、ROI、的中率、改善率比較は禁止。Rごとに独立Settlementを行う。各Rの個別収支は記録する。
- LIVE実戦とアプリ本体の規則はこのReplay用プロトコルで勝手に変更しない。

## 2. 固定工程 — この順序を変えない

**INPUT → INPUT_GATE → A-H FULL FIELD → SCENARIOS → W/S/T → AXIS FREEZE → PAIR MATRIX / CANDIDATES → TICKET COMPOSITION FREEZE → ODDS / VALUE → ALLOCATION → RESULT RELEASE → SETTLEMENT → HR-051 REPORT → PARENT COMPLETE → CHILD ①②③ → R NEXT**

### Stage 00 — 対象Rと結果遮断
Fresh Series Stateから対象Rを一つだけ取得。出走表・条件・結果露出状態・情報締切を設定する。R001は2024-10-27 東京11R 第170回天皇賞（秋）、東京芝2000m、15頭。結果露出はメタデータのみで予想側に渡さない。

### Stage 01 — 入力収集
レース共通項目と全馬の発走前情報を集める。各事実に出典URL/名称、発行主体、公開日時、対象時点、取得日時、一次/二次区分を記録する。

全馬の7データ群:
1. 近5走（原則5走×全馬を個別行で記録）
2. 調教・追い切り（最終・1週前。時計/映像/コメント/評価を分ける）
3. 陣営・厩舎・騎手コメント（発走前公開のみ）
4. 斤量・馬体重・ローテーション（調教後体重と当日発表体重を分離）
5. コース・距離・馬場適性
6. 脚質・展開・位置取り・馬群対応力
7. 騎手・馬具・その他

15頭なら近5走75行、Runner×7群は105セルを対象とする。近5走の各競走は一行ずつ、一次/二次・未取得欄を個別確認する。代表馬・代表走の確認を他馬へ流用しない。

Coverage Matrix、Past-Run Ledger、Workout Ledger、Source Ledgerを整備する。状態は `VERIFIED_PRIMARY` / `VERIFIED_SECONDARY` / `NOT_AVAILABLE_AFTER_SEARCH` / `NOT_APPLICABLE` / `CONFLICT_UNRESOLVED` / `NOT_CHECKED`。最後の `NOT_CHECKED`、空欄、出典なしの事実・評価を残さない。公開時刻が不明なら `PUBLICATION_TIME_UNKNOWN`。推測で値を補わない。

### Stage 02 — INPUT_GATE
次をすべて満たすまでA-Hへ進まない。
- 頭数がIndexと一致。
- レース共通項目の必須列が状態確定。
- 全馬7群のステータス・出典/時点または具体的Gapがある。
- 近5走の対象行すべてが個別管理され、各重要フィールドが確認値または状態コードで決着。
- 最終/1週前調教が全馬について確認値または状態コードで決着。
- `NOT_CHECKED`、空欄、出典なしの根拠がゼロ。
SOURCE_GAP自体はゲート停止理由ではない。調査済みで具体的なGapとして確定させる。ただし判断の根拠が不足する評価は未確定と明記する。

### Stage 03 — 全頭A-H評価・能力順位
入力ゲート通過後、全出走馬を一頭ずつ同じ粒度で独立評価する。
- A 基礎能力・クラス
- B 近走5走の内容・相手・時計・着差・通過・上がり・ペース
- C 調教
- D 斤量・馬体・ローテ
- E コース・距離
- F 馬場
- G 脚質・展開・位置取り・馬群対応力
- H 騎手・陣営

全頭にA-H根拠、強み、懸念・失敗条件、情報充足度、SOURCE_GAP、Dispositionと理由、総合能力順位を付ける。人気・オッズ・結果・パドックは使わない。

#### G評価内の馬群対応力 — 必須
「前へ行く/差す」という脚質ラベルだけで完了にしない。近走映像・進路・通過順・レース記述で確認できる範囲を使い、次を全頭で評価する。
- 馬群耐性：密集した馬群や他馬との近接で力み・怯み・進路変更等が出るか。
- 包まれ耐性：前後左右を囲まれた状態で折り合い、待機し、動けるか。
- 馬群を割る/抜ける力：狭い進路へ入る、他馬の間を抜ける、進路が開いた瞬間に反応する実績があるか。
- 進路選択・確保力：内で待つ/外へ出す/早めに動く等の選択肢と、外へ持ち出す場合の距離ロス。
- 接触・圧力への反応：接触や進路圧迫が記録された時の走りへの影響。記録がなければ未確認とする。
- 再加速・立て直し：進路待ちや一旦の減速から再加速した実績があるか。
事実（映像・公式記録・報道で確認できる出来事）と解釈（耐性・能力評価）を分ける。証拠なしに「馬群が苦手/得意」と断定しない。資料がない場合はSOURCE_GAP。欠損や不得手を理由に機械的に除外しない。

### Stage 04 — 展開シナリオ生成
全頭評価からレース固有のシナリオを最低3本作る。主導権候補、先行圧力、枠・スタート地点・コース構造、ペースだけでなく隊列、各馬の位置レンジ、馬群密度、包まれ/進路塞がり、馬群を割る/外へ出す選択、内外ロス、仕掛け位置を記録する。各シナリオの成立トリガー、勝ち筋、崩壊条件、共同失敗条件、他シナリオへの移行条件を示す。単なる名前違いの重複シナリオは禁止。結果・人気・オッズを使わない。

### Stage 05 — 全頭W/S/T
各シナリオで全出走馬へW/S/Tを割り当て、全馬分の理由とScenario Witnessを保存する。馬群内での勝ち筋・不利条件を役割根拠に含める。根拠のない役割変更をしない。

### Stage 06 — AxisDecision Freeze
W/S/T確定後、オッズ確認前に軸判断を行い、`AxisDecision` を凍結する。一本化できない場合は `AXIS_NOT_FIXED` と記録する。オッズ・人気で軸を選ばない。

### Stage 07 — PairMatrix / Candidate Generation / Selection
全ユニーク馬ペアについて馬連/ワイドを別rowで作る。N頭なら N×(N-1)/2×2 rows。候補生成、券種適格性、最終選定を別工程で記録する。Scenario Witness、W/S/T経路、補完性、共同失敗リスク、券種別適格性、生成状態、採否理由を保存する。未生成は選定落ちと呼ばない。全候補母集団を作ってから候補の最終選定へ進む。人気/オッズは使用しない。

### Stage 08 — Ticket Composition Freeze
最終ticketの組合せ・券種・row ID・採用根拠を確定し、`TicketFreeze` を保存・再読込する。親は最大6 rows。**この時点で買い目の組合せと券種を完全固定する。オッズを見てから買い目を作る/足す/削る/差し替える/並び替えることは禁止。** ForecastFreezeも同段階までに固定し、結果・オッズから予想側へ戻れないようにする。

### Stage 09 — Odds / Value Review
**TicketFreezeの保存・再読込が成功した後に限り**、ticketごとに正確な券種別の発走前オッズを取得する。馬連行には馬連オッズ、ワイド行にはワイドオッズを使う。単勝オッズ・他券種オッズ・推測値・事後オッズを代用しない。公開/取得時刻とソースを記録する。
オッズはここで初めて購入価値/EV検証に使う。オッズ評価の結果で買い目の組合せ・券種・点数・順序・能力順位・Axisを変えない。再現可能なEV/価値差を作れない場合は `EV_NOT_RUN` / `VALUE_NOT_COMPARABLE` と明記する。

### Stage 10 — Allocation
親は合計20,000円、100円単位、TicketFreeze順を維持する。全ticket rowに正の仮想投資額を置く。全rowの正確な発走前オッズと再現可能な価値差がある場合のみ承認済み基準で価値加重を許す。配分式が未定義・比較不能なら均等配分。1行でもオッズ欠損/時刻不明/券種違い/事後値ならportfolio全体を均等配分。金額の総和を必ず検算する。NO BET禁止。

### Stage 11 — Result Release / Settlement
ForecastFreeze・TicketFreeze・Odds/AllocationがすべてGitHubに保存・再読込されるまで結果を開かない。解除条件を満たした後に限り、公式結果・公式払戻を別領域 `90_RESULTS_AFTER_FREEZE/` へ保存する。結果データはForecastFreeze、A-H、Scenario、W/S/T、Axis、PairMatrix、TicketFreeze、Oddsへ書き戻さない。
ticket別に的中/不的中、公式100円払戻、口数、払戻、投資、P&L、Gross ROI、Net ROIを計算する。仮想購入と実購入を分離し、実購入証拠がない場合は実購入なしと記録。

### Stage 12 — HR-051 Report / Parent Completion
HR-051 13節を固定順・全馬・全ticket・全候補の粒度で完成させ、GitHubへ保存・再読込する。11必須成果物、Source Ledger/Matrix、Freeze、Settlement、人気/単勝オッズの独立表示を検査する。Parent stateを `PARENT_COMPLETE` にする条件は全成果物の実在・再読込・計算整合・13節完成。報告文だけで完了にしない。

### Stage 13 — Child Chasing (parent completion after)
親の該当Rが正規完了した後のみ子を開始する。子は親の入力/A-H/Scenario/WST/Axis/PairMatrix/ForecastFreeze/TicketFreeze/Odds/Allocation/Settlement/Reportを読み取り専用で使う。
1. ① Baseline＋生成済み適格・非選定候補。NOT_GENERATEDを選定落ちと呼ばない。
2. ② 三角形ペア。凍結AxisからAxis-A、Axis-B、A-Bを確認し、証拠に基づいて審査。三角形完成のための自動採用は禁止。
3. ③ 人気薄候補。親Freeze済み能力/Scenario/WSTの勝ち筋を根拠とし、人気順位は検索プール識別だけに使用する。人気だけで候補を採らない。
各枝で親Baseline＋追加最大10 rows、独立20,000円。親のticket構成は変更しない。枝ごとにTicketFreeze→券種別オッズ→配分→仮想精算→保存/再読込。枝ごとに独立Settlement。親のファイル/manifest/stateを変更しない。

## 3. 工程保存と凍結の規則

各工程の完了物は一つのGitHub commitで保存し、`Rxxx/manifest.json` に工程名、ファイルpath、procedure version、作成commit SHA、入力ファイルcommit SHA、status、行数/頭数/金額を記録する。次工程はmanifestで指された直近の `FROZEN` 成果物だけを読む。草稿・旧版・会話文・他Rの成果物から補完しない。

- 保存物は原則として新しいversioned filenameを作り、既存の凍結ファイルを更新・削除しない。
- 凍結後の誤記・不足は `CORRECTION_###` の新規ファイルに記録し、元Freezeは保全。
- 修正が能力/展開/候補/買い目に影響するなら、その下流Freezeを無効化し、明示した新しいRun Revisionとしてやり直す。結果を見て修正してはならない。
- 各Stageでcommit SHAとfile blob SHAをmanifestへ記録。次工程は読込後、期待SHAと一致するか確認する。差異はSTOP/QUARANTINEし、予想を続けない。
- state/checkpointは実行中のカーソルだけを管理する。stage completionは実在する凍結成果物と検査結果で判定する。

### 推奨保存階層
```
REPLAY_CONTROL/
  README.md
  PROCEDURE_v1.0.0.md
  STATE/
    series.json
  RUNS/
    R001/
      state.json
      manifest.json
      00_INPUT/
      01_AH_EVALUATION/
      02_SCENARIOS/
      03_WST/
      04_AXIS/
      05_PAIR_MATRIX/
      06_TICKET_FREEZE/
      07_ODDS_VALUE/
      08_ALLOCATION/
      90_RESULTS_AFTER_FREEZE/
      91_SETTLEMENT/
      92_HR051_REPORT/
      99_CHILD_CHASING/
```

## 4. Parent / Child責任と再開

- ParentはR番号・入力・A-Hから通常Settlement・HR-051 Report・Parent Indexまで唯一の書込権限者。
- ChildはParentの完了前はWAIT。Parentの該当Rの凍結物を読み取り専用とし、自身の `99_CHILD_CHASING/` だけへ書き込む。
- Childは①→②→③の順で一枝ずつ進める。親の結果・報告・indexを変更しない。
- ParentはR001の親が完了しても、子3枝の完了を確認するまでR002へ進めない。
- 1回のタスク実行で一レース完了を最優先にする。実行上限などの理由で完了できない場合のみ、GitHubのstate/checkpointを保存して同じRの次工程へ再開する。わざと1工程ずつに分割して長期化させない。複数runを使う場合も対象Rを変えない。
- 失敗・中断時は最後にGitHubへ保存済みのFreeze/Checkpointから再開し、保存のない口頭進捗は無視する。

## 5. HR-051 13節表示正本

最終報告は以下の順序・粒度・項目を維持する。全頭の詳細を省略しない。
1. レース情報・Replay状態
2. 全頭評価順位
3. 全頭評価の詳細（全馬A-H、強み、懸念、欠損、Disposition、保持理由。G内の馬群対応力を含む）
4. 展開シナリオ（トリガー、ペース、隊列、位置取り、馬群/進路、勝ち筋、有利/不利、成立/崩壊条件、信頼度）
5. シナリオ別W/S/T（全頭）
6. ペア候補と最終選定（Scenario Witness、券種適格性、共同失敗条件、生成/選定状態・理由）
7. 凍結Ticket一覧（組合せ/券種/根拠/row ID/配分）
8. 結果・ticket別精算（公式結果、払戻、投資、P&L、Gross/Net ROI、実購入有無）
9. 選定から外れた候補（未生成/生成後非選定を区別）
10. 全頭の人気順位・単勝オッズ（事前/事後/不明の時点を分離。能力と別表）
11. 診断・改善点（反実仮想は凍結結果/実際の収支と別枠）
12. 原本Freezeと後日診断の境界
13. 短い結論・次Replay

## 6. Fresh-series R001–R004隔離

R001–R004の過去試行・Fresh v2を含む無効化資料は実行入力にしない。削除せず歴史記録として隔離する。現在のR001で受理できる入力は、再始動後に承認されたR001 Input Snapshot v1と、RunControlが明示的に許可したpost-reset一次照合追補のみ。R001旧評価・順位・シナリオ・PairMatrix・買い目・オッズ・Freeze・Settlementを再利用しない。GitHub移行時も、無効なFresh v2成果物を取り込まない。


## 大容量原本の保管分離（2026-12-04 運用追補）

- GitHub（本リポジトリ）はReplayの唯一の実行正本。procedure、series/run state、manifest、入力ゲート、評価/シナリオ/WST、Freeze、候補/買い目、券種別オッズ/配分、Settlement、HR-051、source ledger、参照情報と検証ハッシュを保存する。
- 大容量の原本PDF・画像・映像・長大な資料はDropboxの `/KeibaLab_Replay_Archive` に保管する。GitHubには原本バイナリを重複保存せず、Dropboxのパス/file_id、ファイル名、サイズ、更新日時、取得可能なcontent_hash、および算出可能なSHA-256をsource ledger/manifestに記録する。
- Dropbox資料は実際にアクセスし、内容を確認できた場合のみ入力として採用する。参照先不明・取得不能・内容未確認は `SOURCE_GAP` とし、ChatGPT Library、会話、ローカル草稿を正本の代替にしない。
- Dropbox保管はGitHub正本を置き換えない。既存のR001受理済み4入力ファイルはGitHub上の正本を維持し、明示承認なしに移動・削除・上書きしない。
- 本追補は保存先と参照管理の運用のみを定める。予想ロジック、評価基準、工程順序、候補選定、券種、資金配分規則は変更しない。
