# Integration Run 151 — 2026-11-28 — Photo Submissions / WolfPhenix verification

## Result

No WIKI reader prose or Cast/Episode data needed changing. The STALKER / Ansun "uwu" caption scene is already present in the structured WolfPhenix dossier and its dedicated Episode. The MAIN site's Run145 person-first resynthesis has now been verified in a successful exact-production descendant. This closes that candidate's pending verification, **not** the Photo Submissions family.

## Source and candidate

- Source branch: `archive-miner-photo-submissions-2021`
- Source HEAD / `last_consumed_sha`: `d45d441feca0110e9495f49b13df9666982bb45c`
- Exact candidate: `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates.md#Stalker turns named people into the prompt`
- Receipt: `857726839391518722`
- No branch delta and no raw archive re-mining.

## Cross-surface disposition

### MAIN

The existing reader repair is in:

- `src/content/people/wolfphenix.md`
- `src/lib/archive-receipts.ts`

Content commits: `32e6309c8db03f86c9f713161eded4655961d8fc`, `bf64d9934fc429af2147ccbb662288c88f8fe2a1`, and `641a90fb1e9de60184bd1118b07e749e2a8d683b`.

Production descendant `65d7f79b1e04894fc9db9e65cf67fd3db2c1658a` passed [workflow run 46193582922](https://github.com/bossmugen/underlords/actions/runs/46193582922), job `141129652699`, **SUCCESS**. The log confirms the exact `master` commit was deployed and the live production marker matched it. The build generated 304 HTML pages, verified 10,376 internal hrefs and 130 public person bodies, and included `/people/wolfphenix/index.html`. Deployment URL: https://cbca6d79.underlords.pages.dev.

The bio now reads as Wolfie's story rather than a dated receipt ledger: calendars, making UL look like itself, the people who tell her what the work meant, the Kaede exchange, the screenshot hunt, and **Petty Crimes**. No new identity or visual-avatar claim was introduced.

### WIKI

No reader path changed. The existing structured owners were checked on WIKI `main`:

- `src/data/dossier-snapshots/wolfphenix.md`
- `src/data/integrator-episodes.ts#wolfphenix-ansun-uwu-stalker-entry-2021`

Before this ledger update, WIKI `main` was `93644b1599c23b91ab6f6a7e03539fb3e9791f5a`. Astro build [46194070241](https://github.com/bossmugen/underlords-wiki/actions/runs/46194070241), job `141131183391`, succeeded; Pages deployment [46194070280](https://github.com/bossmugen/underlords-wiki/actions/runs/46194070280), deploy job `141131307260`, succeeded with exact `pages_build_version` `93644b1599c23b91ab6f6a7e03539fb3e9791f5a`.

WIKI keeps the searchable Cast/Episode reference structure; MAIN keeps the richer person-first biography. The WIKI ledger update in this commit does not alter reader content. Its own post-commit build/Pages result is recorded in the main integrator state after Actions completes.

## Family accounting — still open

- 28/28 individual candidate files classified.
- 34/34 cumulative headings mapped: 14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded.
- 0 unrepresented file-level text-safe A/B candidates in the classified set.
- 2 cumulative handoffs remain open: `site-candidates.md` and `site-candidates-hourly.md`.
- Distinct accepted A/B remainder remains **unknown / not certified / not zero**.

Still held individually: January winner→poster result (`795646309440815114`); missing reply parents (`835940038549569627`, `872535327926009928`); uninspected original media (`835598011547516950`, `850373606083919892`); Type-X richer context (`897041554089332737`); Mërcy identity/context (`907472763281887304`); unresolved event-channel audience/visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits. None authorizes inventing a scene or image credit.

No WIKI duplication, no miner merge, no consumed-SHA advance, and no Photo-family closure.