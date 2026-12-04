# R001 G Traffic Trait Closure — Run 6

- Replay: R001 / 2024-10-27 Tokyo 11R
- Procedure: v1.0.0 unchanged
- Search completed: 2026-12-05 JST
- Result-side information excluded. No target-race result field is included in this artifact.

## Per-trait disposition

The six G traits are now separated into 90 runner × trait rows in `R001_G_TrafficTrait_Matrix_v1.csv`.

Statuses mean:
- `VERIFIED_SECONDARY`: a source documents one particular prior-race event relevant to the trait. It does not establish a stable generalized ability.
- `NOT_AVAILABLE_AFTER_SEARCH`: runner-specific prior-race text was searched using the listed runner's five-start window and the terms 馬群 / 進路 / 包まれ / 接触 / 再加速; no trait-specific event was found in the reviewed source set.
- All `VERIFIED_SECONDARY` rows retain `NOT_GENERALIZED_FROM_SINGLE_EVENT`. No ability rating, good/bad label, or elimination conclusion is made here.

Event-specific evidence in the reviewed sources:
- #2 Matenro Sky: a secondary review of the 2024 Mainichi Okan describes an inside path with no opening. This is kept as a single reported trip, not a general gap-finding weakness.
- #7 Do Deuce: JRA's official report on the 2024 Dubai Turf records that he was crowded/cramped and could not maintain rhythm, with no opening in the straight. This is one event; it does not prove a permanent traffic weakness.
- #13 Shilt Horn: the jockey's 2024 Mainichi Okan post-race comment says the forward path did not open. This is one event, not a generalized lack of ability.
- #8 Kings Palace had a comment about intentionally delaying the drive and then being caught; that is a tactical wait, not proof of a traffic block or failed re-acceleration.
- #10 Danon Beluga had a slow-start / smooth-trip report in the 2024 Dubai Turf; this is not a crowding or blocked-path event.
- No contact-response or post-block re-acceleration event was established for any runner in the reviewed pre-target text.

## Search scope and limitations

All 15 runners were separately searched using the most recent pre-target races in the accepted 75-row ledger and the six relevant terms. Target race result pages and post-race target-race reports were excluded. No JRA video or independent race replay was played. Where text did not establish the trait, the matrix uses `NOT_AVAILABLE_AFTER_SEARCH` and records the gap; it does not assign a negative ability label.

## Consequence for Coverage

The 15 runner-level G research cells can now be treated as researched at secondary-source level because each of the six traits has an explicit status, evidence or searched gap, source/log reference, and a no-inference boundary. This is not a claim that all six traits are known for each runner. It means the absence of a record is now an explicit, researched SOURCE_GAP instead of NOT_CHECKED. A-H must later carry these gaps as uncertainty, not as a penalty or automatic exclusion.
