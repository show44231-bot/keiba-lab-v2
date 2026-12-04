# Dropbox Archive Addendum v1.0.0

Date: 2026-12-04
Status: STORAGE / REFERENCE MANAGEMENT ONLY

## Purpose
Separate large original source files from the GitHub execution record without changing the Replay prediction method.

## Storage boundary
- GitHub repository `show44231-bot/keiba-lab-v2`, branch `main`, remains the sole canonical execution record.
- Store large originals (PDFs, images, video, and long source documents) in Dropbox folder `/KeibaLab_Replay_Archive`.
- Keep procedure, series/run state, manifests, input-gate records, evaluation/scenario/WST artifacts, freezes, candidate/ticket records, odds/allocation, settlement, HR-051, source ledgers, and verification references in GitHub.
- Do not duplicate large binary originals in GitHub.

## Source ledger requirements
For each archived source actually accessed and inspected, record in GitHub its Dropbox display path and stable file_id when available, filename, byte size, server modified time, Dropbox content_hash when available, and SHA-256 when it can be computed. Record the relevant race/runner/source role and the exact material used.

## Evidence and gaps
- A Dropbox path existing is not proof that its contents were inspected.
- Only use a source after access and content inspection. If unavailable, inaccessible, or unverified, record `SOURCE_GAP`; do not infer its contents.
- Do not use ChatGPT Library, conversation text, or local drafts as a substitute canonical source.
- Dropbox is an archive, not a replacement for GitHub state or freeze records.

## Preservation
- Existing R001 accepted post-reset input files in GitHub remain canonical and must not be moved, deleted, or overwritten without explicit approval.
- This addendum does not modify prediction logic, evaluation criteria, workflow order, candidate selection, ticket types, or stake rules.
- The pinned `PROCEDURE_v1.0.0.md` is immutable. This separate addendum supplies storage guidance only.
