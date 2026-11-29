# Run 228 — Photo Submissions / Syv SCARY caption copy repair
Date: 2026-11-29

## Cross-surface result

- Source branch: `archive-miner-photo-submissions-2021`, HEAD and consumed SHA `d45d441feca0110e9495f49b13df9666982bb45c`; no miner delta.
- Source candidate: `site-candidate-2026-08-25-1345-syv-scary-darkness.md`.
- Receipts: BEACH `850889189578768415`; SCARY `900109479109095494`.
- MAIN reader repair: `src/content/people/syv.md` now folds the Scary caption into the existing person-first story. The duplicate Petty Crimes retelling and a repeated Ren/QOTD paragraph were removed. MAIN commit `0c37fb798fe5dc74a88887e985b27a76bddb28b2`; production workflow `46301740919`, job `141467958076`, SUCCESS with exact live marker.
- WIKI reader paths checked: `src/data/dossier-snapshots/syv.md` and `src/data/integrator-episodes.ts#sara-bunny-syv-photoshoot-returns-2021`. The Cast dossier already owns the photo/caption character detail, and the Episode already owns the structured event. A later WIKI reader commit `0f4d7f4438f8cb6b21eb8b8f53be74485a0f9b99` adds the same-day Ghostt caption contrast; no additional WIKI reader prose was needed.
- WIKI current main / Pages build version: `958eb001170dde78fa5de85a27bb26e92fc72418`. Build `46301503704`, job `141467221758`, SUCCESS (657 HTML pages; 26,590 internal references). Pages `46301503688`, deploy job `141467378483`, report job `141467445516`, SUCCESS; `preview=false`; exact `pages_build_version` matched.
- WIKI live site: https://bossmugen.github.io/underlords-wiki/

## Publication accounting

The source candidate is already classified and covered; this run is a MAIN copy-quality repair, not a new A/B finding. Keep the family open:

- 28/28 named candidate files classified.
- 34/34 cumulative headings dispositioned: 14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded.
- 0 unrepresented file-level text-safe A/B candidates.
- 2 aggregate handoffs remain open; distinct accepted A/B remainder is unknown / not certified / not zero.
- Keep `photo-cumulative-handoffs-open-run163` at `pending_publication`; do not advance the Photo miner consumed SHA.

## Census and anti-starvation

Full MAIN census: 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked identities, 21 historical refs absent remotely, 0 new refs, 0 SHA mismatches, 0 missing entries. Five families remain review-overdue: Photo Submissions, QOTD/Officers, August Reunion/Living Ensemble, BACKROOM, Main HQ.

Additional reviews: QOTD/Officers handoff; Club-Only 2021–2026 checkpoint; Club-Only 2020 integration state. No new deltas. The QOTD aggregate-count conflict, native Officers/Voice ZIP and IMG_9928 source remain blocked; Club-Only later target-room locality, missing `.z02–.z07` volumes, and Feli↔Mugs remain unresolved. No consumed SHA advanced.

## WIKI-specific conclusion

No WIKI reader page changed this run. This state entry records that the WIKI's existing Cast and Episode are the structured owners; the MAIN biography carries the person-first narrative. The current WIKI Pages deployment was verified against `958eb001` before this state entry was written.
