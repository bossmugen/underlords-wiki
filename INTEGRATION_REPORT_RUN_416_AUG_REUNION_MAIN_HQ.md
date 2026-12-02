# UL Site + Wiki Integration Report — Run 416

Timestamp: 2026-12-02T03:52:22.974Z
Publishing refs: MAIN bossmugen/underlords:master; WIKI bossmugen/underlords-wiki:main

## Census and intake
- 138 repository branches enumerated; 30 miner refs (26 slash, 4 hyphen), 0 new, 0 advanced, 0 missing state entries.
- Status mix: 9 review-overdue, 11 delegated pending-publication, 9 recovery-current, 1 source-blocked-current. Six null-consumed cursors remain.
- Reviewed this run: Main HQ @ e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c; August Reunion @ fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b; Whiskey @ 590142954991a8ee352a6451942e40cf1d546275 (partial baseline only).

## Reader repair
- WIKI Cast: src/data/character-biographies-sye.ts corrected the public disband announcement from July 2026 to July 1, 2025. The MAIN History/Sye page and WIKI Episode/dossier already had the correct date; no duplicate Episode or dossier was added.
- Source candidate: archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-1910.md#The Full-On Disbanding Announcement. Public receipts: 1389671015268880404 and 1389671013374820455.
- The separate Main HQ backstage prelude was withheld as officers-only material; no private HQ text was copied.

## Dedupe and backlog
- Already represented; no duplicate prose added: Aeshleen coping; Oyasumi/Nelph; Noether/HamitteY; Rummy BLING/stink-off; Anayss coffee; Ren RAJA POLICE/Officer Country; Snow old-man/self-Wall; August Run02 Key/Woohyuk, Tae search crash, Mugen breaststroke and Wall throwback-shames; Run28 Momo Anansa/Fire Legacy.
- Main HQ: 14/47 handoffs remain; accepted A/B remainder unknown/not certified/not zero. Gabu Health Mafia speaker chain, Plutonian exact ID, raw HQ ZIP and listed media binaries remain held.
- August: central inventory 25/27 remaining vs branch-note 26/27; discrepancy preserved. Accepted A/B remainder unknown/not certified/not zero. Run28 original Momo wording and IMG_2720 remain source-blocked.

## Verification
- MAIN live commit 8e7f9b9ea3306ed79454eb5ff8e2943e6d9f302f; Cloudflare run 46805555590 / job 143202561377 succeeded; exact production marker matched; 306 pages, 10,554 internal hrefs; 37 approved original-media targets absent from production checkout. URL: https://d06226c6.underlords.pages.dev
- WIKI reader commit f4bc4563809843fb3d909594c2ea9b884a5babbe; Build 46804899737 / job 143200328458 succeeded (670 pages, 27,305 internal references); Pages 46804899747 / deploy 143200538626 / report 143200650508 succeeded with preview=false. Artifact 15568760413, sha256:98267bd7c9c196c26984885f888cc978e1bbba8051d873f294b221c209fbe6de. Extracted characters/sye/index.html verified the corrected date and boundary line.
- WIKI audit warnings are non-fatal: 3 orphan-page warnings and 7 route-collision warnings; build and deployment succeeded.
- No miner last_consumed_sha advanced. Main HQ and August remain consumed through current heads; Whiskey remains null pending complete baseline review.