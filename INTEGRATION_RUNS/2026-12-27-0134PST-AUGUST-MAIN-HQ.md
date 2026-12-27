# UL Site + Wiki integration run — 2026-12-27 01:34 PST

## Full miner branch census
- MAIN repository branch census refreshed from both GitHub REST branch pages.
- 140 total repository branches; 30 miner refs (26 `archive-miner/*`, 4 `archive-miner-*`).
- Exact current tip SHA read for all 30. 0 newly discovered, 0 missing tracked entries, 0 advanced tips; all 30 exact SHAs match `last_seen_sha`.
- Census and review notes persisted in `archive-intake/INTEGRATOR_BRANCH_STATE.json` (state commit `28e2df5f6625ba2032d450bca03e50eeb16cf1b2`). No miner branch merged or cherry-picked.

## Assigned AUGUST REUNION + MAIN HQ review
- Directly re-read August `checkpoint.md`, `checkpoint-2026-10-30-run28.md`, and `site-candidates.md` on `archive-miner/aug-2026-living-ensemble-hourly` at HEAD `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`; HEAD equals consumed SHA. No new intake delta.
- Directly re-read Main HQ `checkpoint.md` and `site-candidates.md` on `archive-miner/main-hq-hourly` at HEAD `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`; HEAD equals consumed SHA. No new intake delta.
- Main HQ reader comparison: Snow's August 2020 parent-Facebook meme-taste scene and Jan. 2022 `pokeofficer` proposal are already in `src/content/people/snow.md`; Ren's RAJA POLICE DEPARTMENT dossiers are already in `src/content/people/ren.md`; Noether's Lobby-return recognition and HamitteY food/hamcito dialect are already in `src/content/people/noether.md` / `src/content/people/hamittey.md`.
- Source candidate files and receipt families checked:
  - August: `archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/site-candidates.md`; Run 28 Momo intake receipt `786399917585203222` and adjacent Lobby exchange `786399783224344576`, `786400001566834738`, `786400034500509777`.
  - Main HQ: `archive-intake/main-hq-2022-2026-tail-20260819/site-candidates.md`; Snow meme roast `748575587022536726`, `748575666202476615`, `748575770275741727`; Snowfyre/pokeofficer `928733566488174643`, `928733629021032589`, `928739116928098304`; Ren police files `1355050884609867788`, `1355050934496923759`, `1355051574958751887`, `1355203583842455683`; Noether return / Hami dialect `923732112216064031`, `923732583190233198`, `931279507816587345`, `931279761689436180`, `905120504627757096`, `938868331367243806`, `994781869201707119`, `994782107131969607`, `994782339211202633`.
- The same Snow, Ren and Noether text is present in the open WIKI restoration PR diff, but is not published on current WIKI main. No identical prose was mirrored.
- Main HQ remains 15/16 base candidate headings reader-covered. Gabu Health Mafia is still receipt-pending (exact message IDs, complete speaker chain and accessible raw HQ transcript missing); the Mugen/Sye Plutonian carrier still lacks its exact message ID.
- August remains media-pending. Central handoff inventory is 25/27 versus 26/27 in the Run 28 checkpoint; accepted A/B remainder remains unknown / not certified zero. No candidate family marked exhausted.

## Anti-starvation
- Continued `archive-miner/club-only-2021-2026-hourly`: read root checkpoint and cumulative site-candidates directly at HEAD `e45fb11c9239e236231bb65645dfd0285bc0078b`, equal to consumed SHA. Eleven locked A/B findings and RH-001–010 remain blocked by target-room JSON retrieval locality. No raw archive re-mining, no cross-owner publication, no cursor movement.
- Overdue/backlog branches: `archive-miner/backroom-deals-2026-08-24` (null-baseline incomplete), `archive-miner/club-only-2021-2026-hourly`, `archive-miner/daycare-2020-2026-hourly` (null-baseline incomplete), `archive-miner/louvre-ai-art-athenaeum-other-games-hourly` (null-baseline incomplete), and `archive-miner/whiskey-longitudinal-hourly` (null-baseline incomplete).
- Eleven other branches remain explicitly delegated/pending-publication under their separate owners. Club-Only 2020 remains at consumed HEAD; its missing pinned artifact and split archive pieces remain unresolved.

## MAIN
- Reader paths changed: none. No new reader-safe unrepresented candidate found in the assigned August/Main HQ family.
- Current publishing HEAD before this report: `28e2df5f6625ba2032d450bca03e50eeb16cf1b2`; census state commit above.
- Latest successful MAIN production workflow: run `52070174655`, deployed reader commit `38a2213091676a2f74875c6419441c97db2d467c` (all Verify + deploy steps succeeded). Compare from that deployed reader commit to current MAIN contains integration reports and branch-state metadata only; no reader source changed. No new reader build/deployment triggered or claimed.

## WIKI
- Current `main` before this report: `178f9911bbcb339feea1e81dd16e50a9f80a224b`; current tree has 115 entries and zero `src/` reader paths.
- Restoration PR [#18](https://github.com/bossmugen/underlords-wiki/pull/18) remains open/draft at `ae2327788dd3e27e62b37a1e79344826efd18a1d` (1,056 files / 112,332 additions). PR-head build `51683553958` passed on Dec. 24, 2026; it is not current-main build verification or production deployment.
- No WIKI reader path changed, no current-main build or deployment claimed. The exact dependency remains full canon/privacy review and safe restoration/merge of the reader tree.

## Disposition
- New reader findings integrated: 0. Newly deduplicated reader families: 0; existing candidate coverage reconfirmed on MAIN and WIKI restoration PR.
- Conflicts/rabbits held: Gabu Health Mafia exact receipt/speaker chain/raw HQ transcript; Mugen/Sye Plutonian exact message ID; August media/hand-off discrepancy; Club-Only target-room retrieval locality; WIKI restoration review.
- Consumed SHAs advanced: none. August, Main HQ and Club-Only 2021–2026 HEADs equal their recorded consumed SHAs; BACKROOM and other null-baseline branches remain unconsumed.
- This is not publication-debt closure, WIKI restoration, or August/Main HQ exhaustion.
