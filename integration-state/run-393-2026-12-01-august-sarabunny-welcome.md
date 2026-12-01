# Run 393 — August Reunion / Main HQ publication-debt repair

**Scope:** cross-surface reconciliation for the assigned August Reunion + Main HQ publication family. This is a reader-copy repair, not a family close.

## Publication: SaraBunny's 2021 Lobby welcome

Source handoff:
- Miner branch: `archive-miner/aug-2026-living-ensemble-hourly`
- Branch HEAD reviewed: `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`
- Intake: `archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/`
- Candidate: `hourly-2026-08-26-run19-site-candidates.md`
- Supporting handoffs: `hourly-2026-08-26-run19-findings.md`, `hourly-2026-08-26-run19-receipts.md`
- Exact 2021 receipts: SaraBunny `846796371104890910`; Mugen `846796610578677820`.

The MAIN biography already connected Sara's 2021 Discord arrival to her 2026 return, but had flattened Mugen's actual welcome into a generic role/map handoff. The WIKI dossier likewise recorded that Mugen welcomed her without preserving the line. The missing human detail is now folded into the existing person story and structured relationship/episode entry:
- MAIN: `src/content/people/sarabunny.md`
- WIKI: `src/data/dossier-snapshots/sarabunny.md`

No new chronology or relationship rank was invented. Sara already names Underlords as her club in the 2021 Lobby exchange; this remains a Discord-side handoff, not an inferred first in-game admission.

Reader commits:
- MAIN: `34429bee84cd17b845a342430fc0dd535b2000ac`
- WIKI: `d07c5fa64bfaa0c7dcc41417b3e6c83411207f95`

## Verification

### MAIN site
- Workflow: [UL Production Build + Deploy](https://github.com/bossmugen/underlords/actions/runs/46740646235)
- Job: `142976540355` — success.
- Exact-master verification/build/deploy completed; 306 pages built, 132 public person Markdown bodies verified, 10,549 internal hrefs checked across 307 generated HTML pages.
- Production deployment: [https://08bcab08.underlords.pages.dev](https://08bcab08.underlords.pages.dev)
- Live production marker matched exact commit `34429be`.

### WIKI
- Build workflow: [Build Underlords Wiki](https://github.com/bossmugen/underlords-wiki/actions/runs/46740666944) — success; job `142976614536`.
- Pages workflow: [Deploy Underlords Wiki Preview](https://github.com/bossmugen/underlords-wiki/actions/runs/46740666961) — build, deploy, and report jobs all success.
- Artifact: `github-pages`, ID `15538225976`, digest `sha256:23a4064e32082db3d55e51db4c028518379e9efdafeff0afad52a930472da9bf`.
- Built output `characters/sarabunny/index.html` was inspected; it contains the exact `Glad you can make it to the server` welcome.
- Deployed Pages URL: [https://bossmugen.github.io/underlords-wiki/](https://bossmugen.github.io/underlords-wiki/).

## Cross-surface reconciliation / no-duplicate decisions

- August Run 16 corpse/reanimation material is already represented in MAIN's `src/pages/lore/corpses-reanimation.astro` and Eos story, plus WIKI Eos dossier/Episode; no duplicate.
- August Run 17–21 items checked against current readers (including Akuma/Matsu identity bridge, Moon/Cele, Oyasumi, SaraBunny, Seth, Persephone, Hishiro, Xephy) are already represented. SaraBunny's exact 2021 welcome wording was the remaining copy-level omission.
- Main HQ checkpoint and selected candidate handoffs were rechecked directly on `archive-miner/main-hq-hourly` at `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`: the 2026-10-30 22:24 Yelik candidate and 2026-08-26 21:10–2026-08-28 19:06 person/scene candidates are already represented on their canonical readers. No duplicate publication.
- Main HQ remains **14/47** file-level handoffs open; accepted A/B remainder is unknown, not certified zero. Outstanding blockers include the unresolved Gabu Health Mafia speaker chain, unrecovered Mugen/Sye Plutonian message ID, inaccessible raw HQ ZIP, uninspected original media, and context-insufficient Nelph material.
- August remains **25/27** central file-level handoffs open versus the branch note's **26/27**. Preserve the discrepancy; accepted A/B remainder remains unknown, not certified zero. Run 12 website screenshot and Run 08 Mugen slide visuals remain source-blocked pending accessible, approved original media.

## Branch review / consumption

- Full census: **30** miner branches across 138 repository branches; 26 slash-style, 4 hyphen-style; no new, advanced, or missing branch identities.
- Overdue: 9 branches. Null-consumption cursors: 6.
- Reviewed: August Reunion (current HEAD), Main HQ (current HEAD), plus a partial checkpoint-first recovery review of `archive-miner/all-characters-hr-20260828` at `c3286ce44de49c8bfc9c779da4f09ee353c5d5c3`. Its Run 109 stability handoffs say 100/100 canonical non-Mugen HR quarries are exhausted at the current archive boundary; no public mutation was warranted. The large merge-base baseline is not fully reviewed, so its `last_consumed_sha` remains null.
- No consumed SHA advanced in this run. August and Main HQ were already consumed through their current HEADs; all-characters remains unconsumed pending full baseline recovery.

**Disposition:** SaraBunny's specific welcome is integrated and verified on both surfaces. The August and Main HQ publication families remain open; this run does not certify either family exhausted.
