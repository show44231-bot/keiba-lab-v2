# R001 — Odds / Value Review v1

- Replay: R001 — 2024-10-27 東京11R 第170回天皇賞（秋）
- Procedure: v1.0.0 unchanged
- Stage: 09 — Odds / Value Review
- Retrieval date: 2026-12-05 JST
- TicketFreeze: `R001_TicketFreeze_v1.md` read back; five rows and order unchanged
- ForecastFreeze: `R001_ForecastFreeze_v1.md` read back
- Result: LOCKED / NOT_USED

## 1. Search rule

Only the exact pre-off odds for the matching ticket type can be used:
- 馬連 row → 馬連 odds only
- ワイド row → ワイド odds only

A page updated after the scheduled 15:40 JST off is not accepted as a pre-off odds source. A page labelled "確定オッズ" without an authenticated pre-off snapshot time is also not accepted. Win odds, place odds, other ticket-type odds, payouts, result pages, or inferred values cannot substitute.

## 2. Sources located and exclusion decisions

1. dメニュースポーツ historical odds page: `https://sports.smt.docomo.ne.jp/keiba/result/race/2024102705040811/odds/`
   - Page explicitly shows an update at 2024-10-27 16:10 JST, after the scheduled 15:40 off.
   - Excluded from pre-off value calculation.
2. スポーツナビ wide odds page: `https://sports.yahoo.co.jp/keiba/race/odds/wide/2405040811`
   - Page is labelled 確定オッズ; no authenticated pre-off snapshot timestamp is supplied in the captured view.
   - Excluded from pre-off value calculation.
3. 競馬ラボ odds page: `https://www.keibalab.jp/db/race/202410270511/odds.html?kind=tan`
   - Captured page states 2024-10-27 15:50 current odds, ten minutes after scheduled off.
   - Excluded. The visible table is not an authenticated pre-off pair-odds snapshot.
4. akikeiba historical race page: `https://www.akikeiba.info/tennousyoaki/tennousyoaki2024.html`
   - Shows a 06:53 single-win-odds snapshot only.
   - Excluded because it is not the exact 馬連 / ワイド odds for the frozen tickets.
5. Searches for a 15:35 / 15:39 timestamped historical snapshot of the five exact 馬連 / ワイド combinations did not locate an authenticated source.

No post-off odds, payout, result, or single-win odds were imported into the value review.

## 3. Frozen ticket rows — value status

| Order | Ticket ID | PairMatrix row ID | 券種 | 組合せ | Exact pre-off odds | Value status | EV |
|---:|---|---|---|---|---|---|---|
| 1 | T001 | R001-PM-101-UMAREN | 馬連 | ⑫－⑭ | NOT_AUTHENTICATED | VALUE_NOT_COMPARABLE | EV_NOT_RUN |
| 2 | T002 | R001-PM-011-UMAREN | 馬連 | ①－⑫ | NOT_AUTHENTICATED | VALUE_NOT_COMPARABLE | EV_NOT_RUN |
| 3 | T003 | R001-PM-076-UMAREN | 馬連 | ⑦－⑭ | NOT_AUTHENTICATED | VALUE_NOT_COMPARABLE | EV_NOT_RUN |
| 4 | T004 | R001-PM-008-WIDE | ワイド | ①－⑨ | NOT_AUTHENTICATED | VALUE_NOT_COMPARABLE | EV_NOT_RUN |
| 5 | T005 | R001-PM-005-WIDE | ワイド | ①－⑥ | NOT_AUTHENTICATED | VALUE_NOT_COMPARABLE | EV_NOT_RUN |

## 4. Decision

- No frozen row has an authenticated exact pre-off pair-odds observation.
- Do not invent or backfill odds from a post-off page.
- All five rows are recorded as `VALUE_NOT_COMPARABLE` and `EV_NOT_RUN`.
- The five ticket combinations, bet types, row IDs and order remain unchanged.
- Under the procedure's incomplete-odds allocation rule, Stage 10 may proceed with even allocation. This is a replay simulation allocation, not evidence that any ticket had positive expected value.

## 5. Boundary

Target result remains locked until the allocation is saved and read back. No result, payout, or settlement data is used here.
