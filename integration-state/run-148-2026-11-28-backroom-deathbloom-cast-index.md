# Run 148 — BACKROOM Pass38: DeathBloom Cast-route repair

Date: 2026-11-28

## Branch review

- Full census: 30 active miner branches (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked branch identities, 21 historical references absent remotely, 0 newly discovered active branches, 0 advanced active heads.
- Five branches remain `review_overdue`: `archive-miner-photo-submissions-2021`, `archive-miner-qotd-officers-20260824`, `archive-miner/aug-2026-living-ensemble-hourly`, `archive-miner/backroom-deals-2026-08-24`, and `archive-miner/main-hq-hourly`.
- Primary BACKROOM branch HEAD and `last_consumed_sha` are both `9c143a7c146af4fc90de4b258bee1c848a2818a0`; this was a candidate-level publication audit, not a new miner delta.
- Additional anti-starvation review: `archive-miner/aug-2026-living-ensemble-hourly`, checkpoint-first at HEAD/consumed `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`; no new delta, no cursor advance.

## BACKROOM Pass38 reconciliation

Source handoffs read directly from `archive-miner/backroom-deals-2026-08-24`:

- `checkpoint.md`, `manifest.md`, `miner-definitive-instructions-2026-09-04.md`, `site-candidates.md`, `findings.md`, `receipts.md`, `rabbit-holes.md`, `people-index.md`, `incident-index.md`
- `checkpoint-pass-38.md`, `site-candidates-pass-38.md`, `findings-pass-38.md`, `receipts-pass-38.md`, `rabbit-holes-pass-38.md`
- Current Pass42, Pass50, Pass51/52, Pass53/54, and Pass61 candidate/checkpoint overlays were cross-checked against the inventory and both reader surfaces.

The next real gap was not another biography paragraph: MAIN already had person-first pages for AkaneAwake and Dreamless, and WIKI already had both dossier snapshots, but neither person was indexed in `allCharacters`/Cast. The WIKI Cast index now exposes both existing dossiers:

- Added `src/data/cast-run1621-backroom-deathbloom.ts`.
- Wired `src/data/cast.ts` to add `akaneawake` and `dreamless` to `archive-cast`.
- Kept the existing structured episode `akane-qinmu-waltz-partners-2021`; no duplicate episode or copied MAIN prose.
- Did not link to Anayss because the current Cast index has no Anayss route. Her Lobby welcome remains a plain relationship note.

The source receipts for the two Lobby visits and the WALTZ caption are `863839283135250462`, `863839471950888980`, `863842473151037470`, `863843031026106429`, and `867268997471666236`. The WALTZ caption is a shared creative scene, not a romance or membership claim; DeathBloom is self-reported, not proof of UL in-game membership; image maker, capturer, and featured avatars remain unassigned.

Other Pass38 parity checks:

- Panda's lychee identity-trial text is already on MAIN `src/content/people/panda.md` and WIKI `src/data/dossier-snapshots/panda.md`; the WIKI Cast route exists. The image remains uninspected, so no visual description or authorship claim was added.
- Daya's text-only mock-crime sequence is already on MAIN `src/content/people/daya.md` and WIKI `src/data/dossier-snapshots/daya.md`. The screenshot remains individually source-blocked; no offense or image content was inferred.
- Pass51/52 Cen is already represented as Ceen at MAIN `/people/ceen` with the legacy `/people/cen` redirect and WIKI `ceen.md`; no duplicate profile was created.

## Verification

- WIKI reader commit: `bd44e443383e8ae601862d656273053fa83ad0dd`.
- Astro build: run `46189944063`, job `141118218875`, success. Build output generated `/characters/akaneawake/index.html`, `/characters/dreamless/index.html`, `/characters/panda/index.html`, and the existing `/episodes/akane-qinmu-waltz-partners-2021/index.html`.
- `wiki-preview` status: success, target `https://bossmugen.github.io/underlords-wiki/`.
- Exact Pages deployment: run `46190163512`, job `141119049469`, success; `pages_build_version=3c1b82f9f732aa641bc75f27af2d0cccd96918ea`. That deployed commit is one state-ledger commit after the reader commit and contains the Cast routes. Current WIKI `main` HEAD `b100c90e43768a425cb2a24fa2e542208db2487c` is one additional `INTEGRATION_STATE.md)-only commit ahead of that Pages build, so reader source bytes match the deployed build.
- MAIN live production is `bf64d9934fc429af2147ccbb662288c88f8fe2a1`, run `46188934569`, job `141115064351`, success with the exact live marker. Current MAIN `master` HEAD `2a1061e0502088e9a1389a4d85cbdf73eb997917` is five archive-intake-only commits ahead; reader source bytes match the live commit.

## Consumption and remaining work

- No miner `last_consumed_sha` advanced: BACKROOM HEAD already equals its consumed SHA; the August checkpoint review also had no delta.
- BACKROOM remains `review_overdue` / `pending_reconciliation`; this does not close the family.
- The inventory contains 60 site-candidate handoff files and 240 candidate headings. Those are not a count of distinct accepted A/B findings. The distinct accepted A/B remainder is still unknown, not certified, and not zero.
- The Panda and Daya screenshots remain individually source-blocked pending accessible, approved originals. Other private/officers-only material remains withheld.
