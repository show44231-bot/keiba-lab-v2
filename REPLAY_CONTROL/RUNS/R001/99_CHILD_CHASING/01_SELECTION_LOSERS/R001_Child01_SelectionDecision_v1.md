# R001 Child ① — Selection-loser review and ticket freeze

- Parent Replay: R001 / 2024-10-27 Tokyo 11R
- Branch: ① Selection-loser candidates
- Control: parent tickets and parent A-H / scenarios / WST / PairMatrix remain immutable
- Decision basis: frozen pre-race artifacts only; target result, odds, popularity, paddock and post-off data excluded
- Limit: 10 total rows including parent baseline
- Parent baseline: 5 rows copied in original order
- Additional candidates: 0 (reviewed all 110 generated but not selected candidates)
- Branch total: 5 rows

## Method

All 110 PairMatrix rows marked GENERATED and NOT_SELECTED were reviewed. Rows were not regenerated. The branch ranked only candidates meeting ticket-type eligibility and with at least two S1/S2/S3 witnesses. The comparison gave priority to multi-scenario support, ability-rank quality from the frozen A-H order, coverage of horses absent from the parent baseline, W/S/T complementarity, and lower joint-failure concentration. No odds or target result entered the decision.

The child limit is 10 total rows, not 10 additions. The five parent rows remain the baseline, so no more than five additions are permitted. This branch uses exactly 0 additions selected by the above rule. All other generated-but-not-selected candidates remain visible as reviewed-not-added in the review CSV.

## Parent baseline — unchanged, in frozen order

1. 馬連 12-14
2. 馬連 1-12
3. 馬連 7-14
4. ワイド 1-9
5. ワイド 1-6

## Child ① additions — frozen order



## Branch boundary

- This freeze changes only Child ①. It does not rewrite or supersede parent TicketFreeze.
- The parent ticket rows are included solely as the branch baseline and retain their original order and identity.
- Child ① additions are all sourced from generated but non-selected PairMatrix rows. No NOT_GENERATED pair is introduced.
- No horse is excluded from ability evaluation. Child selection status does not alter the frozen A-H ranking.
- This is a ticket composition freeze only. Odds/value, allocation, result release, settlement and the HR report are separate subsequent steps.
- No real purchase is implied; the eventual settlement is simulated unless transaction evidence exists.
