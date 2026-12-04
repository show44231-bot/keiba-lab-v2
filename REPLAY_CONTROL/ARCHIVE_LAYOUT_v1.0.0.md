# Replay Archive Layout v1.0.0

## Purpose
Store bulky original evidence by replay race unit. GitHub remains the sole execution/control source of truth; Dropbox is the archive for bulky original source files only.

## Dropbox root
`/KeibaLab_Replay_Archive/`

## One race = one archive folder
Naming rule:
`R###_YYYY-MM-DD_<Track><RaceNo>_<RaceShortName>`

Example for the current run:
`/KeibaLab_Replay_Archive/R001_2024-10-27_Tokyo11_TennoShoAutumn/`

Within each race folder, keep originals grouped by source class:
- `01_Race_Official/` — official race card, entries, weights, track/race conditions
- `02_Horse_Form/` — past-performance source documents
- `03_Workout/` — training/workout source documents
- `04_Track_Weather/` — track condition, weather, course data
- `05_Other_Primary/` — other primary sources
- `06_Images_PDF/` — original images/PDFs not better classified above

Do not create empty subfolders merely for appearance; create a class folder when the first file of that class is archived. Preserve original filenames. Never combine evidence from different races in one race folder. A source reused across races must be copied or separately referenced into each race unit, with provenance recorded.

## GitHub control record
For every archived file, record in that race's GitHub source ledger/manifest:
- race/run ID
- source class
- original filename
- Dropbox path_display and exact namespace path or file_id
- file size and MIME type
- Dropbox content_hash when available; SHA-256 when actually calculated
- source URL/provider and retrieval date/time when known
- verification state (uploaded, metadata-verified, content-read/verified)
- any extraction/normalization file path and hash if derived

Do not claim content verification from metadata alone. If the task runner cannot read a Dropbox file, mark SOURCE_GAP and stop any dependent evaluation; do not substitute Library, chat history, or unverified local copies.

## Boundaries
- Small structured text inputs, state, procedure, manifests, checksums, freezes, tickets, settlement and HR-051 remain in GitHub.
- Bulky original PDFs, images, scans, and other source artifacts belong in the race-specific Dropbox folder.
- Existing accepted R001 Markdown inputs remain in GitHub and must not be moved, overwritten, or deleted.
- Original Replay methodology, ordering, eligibility, or ticket logic is not changed by this storage layout.
- No file is moved/deleted from another location without separate explicit authorization.
