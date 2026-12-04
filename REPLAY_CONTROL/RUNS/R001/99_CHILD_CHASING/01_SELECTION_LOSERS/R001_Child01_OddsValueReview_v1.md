# R001 — Child ① Odds / Value Review v1

- Child branch: ① Selection-Loser Candidates
- Parent baseline: five frozen parent rows
- Child additions: ten frozen selection-loser rows
- Total rows: 15
- Retrieval date: 2026-12-05 JST
- Result: not used for child selection; held for settlement after allocation readback.

## 1. Search and source treatment

The exact pre-off odds requirement is unchanged:
- 馬連 requires 馬連 odds.
- ワイド requires ワイド odds.
- A post-off update or an undated 確定オッズ page is not an authenticated pre-off snapshot.
- Win odds, place odds, payout data and other ticket types cannot substitute.

The parent OddsValueReview already documented that:
- dメニュースポーツ page update was 16:10 JST, after the 15:40 scheduled off.
- スポーツナビ page was labelled 確定オッズ without an authenticated pre-off snapshot time.
- 競馬ラボ captured page stated 15:50, after the scheduled off.
- The 06:53 source contained only single-win odds, not the exact 馬連/ワイド odds.
No source located an authenticated pre-off snapshot for the five parent rows or the ten additions.

## 2. Per-row status

| Order | Child Ticket ID | 券種 | 組合せ | Exact pre-off odds | Value status | EV |
|---:|---|---|---|---|---|---|
| 1 | C1-T001 | 馬連 | ⑫－⑭ | NOT_AUTHENTICATED | VALUE_NOT_COMPARABLE | EV_NOT_RUN |
| 2 | C1-T002 | 馬連 | ①－⑫ | NOT_AUTHENTICATED | VALUE_NOT_COMPARABLE | EV_NOT_RUN |
| 3 | C1-T003 | 馬連 | ⑦－⑭ | NOT_AUTHENTICATED | VALUE_NOT_COMPARABLE | EV_NOT_RUN |
| 4 | C1-T004 | ワイド | ①－⑨ | NOT_AUTHENTICATED | VALUE_NOT_COMPARABLE | EV_NOT_RUN |
| 5 | C1-T005 | ワイド | ①－⑥ | NOT_AUTHENTICATED | VALUE_NOT_COMPARABLE | EV_NOT_RUN |
| 6 | C1-T006 | 馬連 | ①－⑥ | NOT_AUTHENTICATED | VALUE_NOT_COMPARABLE | EV_NOT_RUN |
| 7 | C1-T007 | 馬連 | ①－⑨ | NOT_AUTHENTICATED | VALUE_NOT_COMPARABLE | EV_NOT_RUN |
| 8 | C1-T008 | 馬連 | ⑦－⑪ | NOT_AUTHENTICATED | VALUE_NOT_COMPARABLE | EV_NOT_RUN |
| 9 | C1-T009 | 馬連 | ⑪－⑫ | NOT_AUTHENTICATED | VALUE_NOT_COMPARABLE | EV_NOT_RUN |
| 10 | C1-T010 | 馬連 | ⑥－⑫ | NOT_AUTHENTICATED | VALUE_NOT_COMPARABLE | EV_NOT_RUN |
| 11 | C1-T011 | ワイド | ④－⑦ | NOT_AUTHENTICATED | VALUE_NOT_COMPARABLE | EV_NOT_RUN |
| 12 | C1-T012 | ワイド | ④－⑫ | NOT_AUTHENTICATED | VALUE_NOT_COMPARABLE | EV_NOT_RUN |
| 13 | C1-T013 | ワイド | ⑤－⑦ | NOT_AUTHENTICATED | VALUE_NOT_COMPARABLE | EV_NOT_RUN |
| 14 | C1-T014 | ワイド | ⑨－⑩ | NOT_AUTHENTICATED | VALUE_NOT_COMPARABLE | EV_NOT_RUN |
| 15 | C1-T015 | ワイド | ⑫－⑬ | NOT_AUTHENTICATED | VALUE_NOT_COMPARABLE | EV_NOT_RUN |

## 3. Decision

All 15 child rows are `VALUE_NOT_COMPARABLE` / `EV_NOT_RUN`. No post-off odds or result data is used to alter the child TicketFreeze. Child allocation may proceed using the procedure's even-allocation rule.
