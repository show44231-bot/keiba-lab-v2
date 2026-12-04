# KeibaLab Replay Control

このディレクトリがHistorical Replayの唯一の実行正本。親タスク・子タスク・会話の進捗報告より、ここに保存されたファイルとcommit履歴を優先する。

- Procedure: [PROCEDURE_v1.0.0.md](PROCEDURE_v1.0.0.md)
- Series state: [STATE/series.json](STATE/series.json)
- Completed R001 state: [RUNS/R001/state.json](RUNS/R001/state.json)
- R001 manifest: [RUNS/R001/manifest.json](RUNS/R001/manifest.json)
- R001 parent index: [RUNS/R001/R001_ParentIndex_v1.md](RUNS/R001/R001_ParentIndex_v1.md)

## Current status

- R001 parent Replay: COMPLETE.
- R001 child branches ① selection losers, ② triangle pairs, ③ popularity longshots: COMPLETE.
- R002: UNLOCKED_NOT_STARTED. It has not been initialized; a new target race and fresh pre-race input snapshot are required.
- Fresh-series cross-Replay P&L: DISABLED.

TicketFreezeで買い目の組合せ・券種・順番を先に確定し、その保存・再読込後に初めてオッズ価値評価を行い、その後に配分する。オッズで買い目を選び直さない。G評価・全シナリオには馬群耐性、包まれ耐性、馬群を割る/抜ける力、進路確保、接触圧力への反応、再加速を含める。各工程はGitHubへ保存しcommit/blob SHAをmanifestへ記録。結果はForecastFreeze/TicketFreeze/odds/allocationの保存・再読込後まで別領域で遮断。親完了後に子①②③を実行し、3枝完了まで次Rへ進まない。
