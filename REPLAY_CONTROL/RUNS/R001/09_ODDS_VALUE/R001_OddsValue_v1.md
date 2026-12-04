# R001 — Odds / Value Review v1

- Stage: 09 — ODDS / VALUE
- Replay cutoff: 2024-10-27 15:40 JST
- Retrieval timestamp: 2026-12-05T08:11:24+09:00
- TicketFreeze: v1, five rows, unchanged
- ForecastFreeze: v1, unchanged
- Decision: `EV_NOT_RUN / VALUE_NOT_COMPARABLE`

## Search result

No authenticated source was found that records the exact odds for the five frozen ticket combinations, matching the exact bet type, at or before 2024-10-27 15:40 JST.

Sources located:
- dメニュースポーツ odds page: `https://sports.smt.docomo.ne.jp/keiba/result/race/2024102705040811/odds/` — explicitly says 2024-10-27 16:10 update.
- 競馬ラボ odds page: `https://www.keibalab.jp/db/race/202410270511/odds.html?kind=tan` — explicitly says 2024-10-27 15:50 current odds.
- スポーツナビ odds page: `https://sports.yahoo.co.jp/keiba/race/odds/ut/2405040811?ninki=1` — retrieved page states 15:51 update for its displayed odds data.

All three are later than the scheduled 15:40 start. They are not valid pre-off snapshots and are excluded. No win odds, other bet types, final odds, or inferred values are substituted.

## Per-ticket result

The CSV records each frozen ticket separately. For all five:
- `pre_off_odds = NOT_AUTHENTICATED`
- `EV_status = EV_NOT_RUN`
- `value_status = VALUE_NOT_COMPARABLE`
- `ticket_freeze_status = FROZEN_UNCHANGED`

No ticket combination, bet type, row ID, count, or order is changed.

## Result-isolation note

During the odds-only search, search-result snippets also surfaced links/snippets from target-race result pages. ForecastFreeze and TicketFreeze had already been saved and read back before the search. No result page was opened, and no target result fact was copied into the odds review or used for ticket selection or allocation. Those snippets are quarantined and must not be used until after Allocation is saved and read back. This is recorded as an incidental snippet exposure, not a forecast input.

## Stage 09 decision

`EV_NOT_RUN / VALUE_NOT_COMPARABLE` for all five frozen tickets. Stage 10 allocation may proceed under the procedure's even-allocation fallback because comparable pre-off odds are unavailable.
