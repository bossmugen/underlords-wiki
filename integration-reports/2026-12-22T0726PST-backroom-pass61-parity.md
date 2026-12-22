# UL Integrator — 2026-12-22 07:26 PST

## Census
- MAIN `master` head: `283e596b66e00b7288d8ac2ddd0999f2513c4c61`; WIKI `main` head: `82d258e5a844ba5a69bdfe5226d9f78ca4f8d4f3`.
- Full miner census: 139 repository branches; 30 miner branches (26 slash-style, 4 hyphen-style). All 30 branch tips refreshed; 0 new, 0 advanced, 0 missing; census persisted.
- Overdue/backlog refs: 9 — archive-miner-photo-submissions-2021, archive-miner/aug-2026-living-ensemble-hourly, archive-miner/backroom-deals-2026-08-24, archive-miner/birthdays-pr-vc-deep-2026-08-24-2325, archive-miner/club-only-2021-2026-hourly, archive-miner/daycare-2020-2026-hourly, archive-miner/louvre-ai-art-athenaeum-other-games-hourly, archive-miner/main-hq-hourly, archive-miner/whiskey-longitudinal-hourly.

## BACKROOM assigned review
- Branch `archive-miner/backroom-deals-2026-08-24`, HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`; reviewed directly: `checkpoint-pass-61.md`, `findings-pass-61.md`, `receipts-pass-61.md`, `site-candidates-pass-61.md`, `rabbit-holes-pass-61.md`.
- A/B candidates: Panda/Eos WALTZ (`864701966230880266`) and Candy Lobby-to-WINTER (`834467359061311498`, `834467816999616563`, `834467865012076604`, `919512145027301406`). Both are already covered by MAIN `src/content/people/panda.md`, `src/content/people/candy.md` and WIKI `src/data/character-biographies-panda.ts`, `src/data/character-biographies-candy.ts`, plus their dossier snapshots. No duplicate prose or Episode added.
- No new reader finding integrated this pass; two candidates combined with existing coverage. Exact media holds remain: Panda attachment `864701965925220382`, Candy attachment `919512144494608424`. War Room 2022–2023 is blocked because the original `6 war room.zip` backing bytes are unavailable.
- BACKROOM is still not fully reconciled: compare shows 396 commits from merge-base to HEAD; no one-time baseline review of all changed intake handoffs was completed. Keep `last_consumed_sha: null`, status `review_overdue`; do not mark the family consumed or exhausted.

## Anti-starvation
- Club-Only 2021–2026: checkpoint and site-candidates re-read directly at `e45fb11c9239e236231bb65645dfd0285bc0078b`; no new delta. Eleven locked A/B findings and RH-001–010 remain blocked by target-JSON retrieval locality. Consumed SHA unchanged.

## Reader surfaces and verification
- MAIN reader paths changed: none. Current master is 21 commits ahead of last verified live reader commit `0d8559d321aaf513cf2dfbe9ccad072535d7055f`; the entire diff is intake/report/state files only, so the prior public reader content remains byte-for-byte represented by that live commit. No new MAIN build/deploy triggered.
- WIKI reader paths changed: none. Current main head `82d258e5a844ba5a69bdfe5226d9f78ca4f8d4f3` passed Build run `51089871737` and Preview run `51089871555`. Current production Pages parity is **not verified**: the last recorded production Pages version `9d915b816f19faedfa1afe2b68b9ad2b284cce2d` is behind current main, whose intervening changes include `src/data/wiki.ts` and `src/data/integrator-episodes.ts`. The current production URL could not be fetched from this runtime. Do not claim live WIKI deployment.
- No miner consumed SHA advanced. No content was published to only one surface.

## Publication-debt disposition
- No safe new reader edit was warranted: Pass61's two A/B candidates are already visible on both surfaces. Remaining holds require uninspected media or unavailable raw War Room bytes; these are not substitutes for reader text. The bounded review does not close the older BACKROOM publication family or certify the remaining accepted A/B count.
