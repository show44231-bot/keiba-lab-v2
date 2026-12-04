# KeibaLab Replay Control

このディレクトリがHistorical Replayの唯一の実行正本。親タスク・子タスク・会話の進捗報告より、ここに保存されたファイルとcommit履歴を優先する。

- Procedure: [PROCEDURE_v1.0.0.md](PROCEDURE_v1.0.0.md)
- Series state: [STATE/series.json](STATE/series.json)
- Current race state: [RUNS/R001/state.json](RUNS/R001/state.json)
- R001 manifest: [RUNS/R001/manifest.json](RUNS/R001/manifest.json)

予想・検証方式は変えない。TicketFreezeで買い目の組合せ・券種を先に確定し、その保存・再読込後に初めてオッズ価値評価を行い、その後に配分する。オッズで買い目を選び直さない。G評価・全シナリオには馬群耐性、包まれ耐性、馬群を割る/抜ける力、進路確保、接触圧力への反応、再加速を含める。各工程はGitHubへ保存しcommit/blob SHAをmanifestへ記録。結果はForecastFreeze/TicketFreeze/odds/allocationの保存・再読込後まで別領域で遮断。親完了後に子①②③を実行し、3枝完了まで次Rへ進まない。

R001はINPUT_RECOLLECTION_IN_PROGRESS。Fresh v2およびpre-resetの評価・順位・シナリオ・買い目・オッズ・Freeze・Settlementは隔離し再利用しない。