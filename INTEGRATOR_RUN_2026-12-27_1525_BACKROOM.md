# UL Wiki Integration Run — 2026-12-27 15:25 PST — BACKROOM

- Shared archive census: 30 miner branches (26 slash-style, 4 hyphen-style); all branch-name search pages exhausted; no new names. Exact tip SHAs were not exposed by the branch-search endpoint.
- BACKROOM Pass61 and root candidate material were checked against MAIN and WIKI ownership. Panda/Eos WALTZ and Candy WINTER already have canonical MAIN biographies. ShiyaX AUUUUU/lobster is already synthesized in MAIN `src/content/people/shiyax.md`.
- A new text-safe Club-Only A-level scene, SC-001 Fish Revolution/Fishjail (2021-02-17), was published to MAIN `src/content/records-events.json` as `events/fish-revolution-2021`. Source: `archive-intake/club-only-2021-2026-longitudinal-20260819-1857/site-candidates.md` and `deep-mining-receipts.md`; receipts 811804051863896104, 811804100135223306, 811804486992920616, 811804805130485830, 811805291368677396, 811805929515384843, 811806483435094047. MAIN commit 74f6bf4a6ac8c8519951a8a124d6afb752ee3bdd; production workflow 52188004571 was queued at report time.
- No WIKI reader path changed: current `main` still lacks the reader `src/` tree and dossier runtime. The structured WIKI Episode counterpart is intentionally deferred until restoration PR #18 is reviewed/merged and a current-main build/deploy path exists. PR-head verification is not production verification.
- No miner consumed SHA advanced; BACKROOM remains null-baseline incomplete. The Club-Only 2021–2026 branch received a bounded anti-starvation review, but its existing consumed SHA was not changed.
- No WIKI build/deployment is claimed.


## MAIN publication verification — 2026-12-27 15:25 PST

- MAIN's new `events/fish-revolution-2021` reader entry was verified and deployed from exact commit `74f6bf4a6ac8c8519951a8a124d6afb752ee3bdd`.
- Workflow `52188004571`, job `161380832204`, succeeded. Built-output checks passed, including 10,827 internal hrefs across 316 generated HTML pages; Cloudflare live production marker matched the exact content commit.
- WIKI `main` was checked directly for `src/data/wiki.ts`; GitHub returned 404. No current-main reader source/build path was available, so no structured WIKI Episode was published and no WIKI build/deployment is claimed. Restoration PR #18 remains the recorded dependency.


## Ownership correction — 2026-12-27 15:25 PST

The Club-Only 2021–2026 SC-001 Fish Revolution was examined only as an anti-starvation item and remains with its separate publication owner. A temporary MAIN event entry was reverted immediately to preserve that boundary; revert commit `507d1781d154ccd073ecc0069ce4f2950c1326cd` restores the previous MAIN event-data blob. It is not counted as published/integrated by this run. No WIKI reader edit or MAIN-to-WIKI mirrored prose was made.

BACKROOM root candidate reconciliation found the text-safe root candidates already represented in MAIN; UL REJECT SCRIPT remains blocked on the unavailable full document. Pass61 Panda/Eos and Candy remain already represented. No safe unrepresented BACKROOM text candidate was found in this slice. The WIKI reader restoration dependency remains unchanged.


## Revert verification status at report close

- MAIN `master` currently has no Fish Revolution event entry; revert commit `507d1781d154ccd073ecc0069ce4f2950c1326cd` restores the prior event-data blob.
- Exact-master workflow `52188214983` / job `161381517965` was still in its verify/build/deploy/live-marker step at report close. Rollback deployment is not yet claimed complete.
- The temporary content commit's earlier successful workflow is audit history only; it is not a retained publication.
- No WIKI reader edit/build/deployment is claimed.


## Final MAIN rollback confirmation

- MAIN revert workflow `52188214983` / job `161381517965` completed successfully.
- Cloudflare production was deployed from exact commit `507d178`; the live production marker matched that commit. The temporary Fish Revolution entry is absent from current MAIN and production.
- No WIKI reader edit/build/deployment is claimed.
