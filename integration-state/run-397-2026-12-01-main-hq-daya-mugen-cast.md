# Run397 — 2026-12-01 — Main HQ Daya/Mugen peer-rhythm Cast repair

## Source and reconciliation
- Miner branch: `archive-miner/main-hq-hourly`, HEAD `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`; intake `archive-intake/main-hq-2022-2026-tail-20260819/`.
- Candidate: `site-candidates-2026-08-26-2110.md#Daya describes the Mugen operating cycle`.
- Receipts: Wall `1034897408489947157`, `1034897442522546276`, `1034897502824050749`, `1034897586622058556`; setup `1034889065868316742`; reply chain `1034897271290081411` → `1034897353708154921`.
- The handoff describes Daya's peer caricature: Mugen has a quick outburst, goes quiet / naps, then comes back with another scream. Gilli's screenshot attachment `1034889065423708160` is POSTED BY Gilli and remains uninspected; no visual claim is made.
- MAIN already folds this into `src/content/people/mugen.md` as a person-first scene. No MAIN prose was duplicated.
- WIKI already had the structured claim in `src/data/dossier-snapshots/mugen.md`, but the visible Cast narrative omitted it. Added the peer read inside Mugen's existing 2021–2022 narrative section in `src/data/character-biographies-narrative.ts`. No new Episode, no second dossier claim, and no literal sleep-cycle assertion.

## Publication and verification
- WIKI reader commit: `4102fc3489801f7a9986f9ef1c44eb173cffd8ea`; new blob `f9ea4e41c541f601f47a00b5ed7caf2fdccc02c4`.
- Exact current WIKI main source was re-read and contains the new paragraph.
- `get_commit_combined_status` returned no status checks for the reader commit at review time; PR workflow lookup also returned none. No build run ID, Pages deployment run, artifact, or exact production version is available. Local clone/build was blocked by GitHub DNS resolution failure. **Status remains pending_verification; do not claim deployed or integrated_verified.**
- MAIN reader path unchanged; latest known MAIN production verification remains the prior exact-live-marker result. No new MAIN deployment is claimed.

## Backlog and consumption
- Main HQ file-level handoffs remain 14/47; August Reunion remains 25/27 central vs 26/27 in the branch note. Accepted A/B remainder remains unknown / not certified / not zero.
- Run27 Persephone / SaraBunny / Seth and Run28 Momo Anansa / Fire Legacy are already represented; no duplicate copy was added.
- MAIN HQ `last_consumed_sha` was already at its current HEAD; no cursor update. August cursor unchanged.
- Additional anti-starvation review: `archive-miner/all-characters-hr-20260828` at HEAD `c3286ce44de49c8bfc9c779da4f09ee353c5d5c3`. Read checkpoint first, then Run109 site-candidate and exhaustion handoffs. 100/100 non-Mugen quarries remain exhausted at the current source boundary; preserve the unresolved manifest 90 vs checkpoint/exhaustion 100 discrepancy. The merge-base baseline remains incomplete (1,209 commits ahead; compare capped at 300 changed files / 292 intake paths), so its `last_consumed_sha` stays null. No public mutation from this branch.
- No miner branch was merged.


## Verification follow-up
- WIKI workflow run `46755948309`, build job `143031394731`: SUCCESS; combined `wiki-build` and `wiki-preview` checks SUCCESS.
- No artifact, separate Pages deployment run, production build version, or exact live HTML was exposed. Latest prior production artifact `15538225976` / build version `d07c5fa64bfaa0c7dcc41417b3e6c83411207f95` predates this change. Status remains pending_verification.


## Exact reader/live comparison
- MAIN current Mugen blob `ec3a328f3f2875782114f5e3973cf51e15abb411` matches the last verified production commit `dbd6d961a6820dcde321bb67412c110d06bdee61` (run `46741889003`).
- WIKI current narrative blob `f9ea4e41c541f601f47a00b5ed7caf2fdccc02c4` differs from last verified Pages commit `d07c5fa64bfaa0c7dcc41417b3e6c83411207f95` / live blob `b31fd2dd93f9e340dfe071a4e31c8d6ad4c6e53f`. The deployed WIKI version does not yet contain the Daya paragraph.


### Existing Anayss reader deployment debt — checked Run397
- MAIN current `src/content/people/anayss.md` blob `1a766804cc5d4a60c788699068501f2ef492b0bc` differs from the last verified MAIN production blob `24542dd3999b82bf95678f8a48bb37bf7bf636bc` at commit `dbd6d961a6820dcde321bb67412c110d06bdee61`. The newer MAIN Anayss source is already integrated, but its exact production deployment is not verified; commit `7b4fd5998f201dea46b6fe20bff7c4b54a57ea6e` returned no combined status checks.
- WIKI current `src/data/dossier-snapshots/anayss.md` blob `e8c2d6c254663b4455036525cb4a0169798406ba` differs from last verified Pages blob `688bb51b4c89f2529ed943e98e71911e729de952` at commit `d07c5fa64bfaa0c7dcc41417b3e6c83411207f95`. Concurrent WIKI commit `a2e55a416b34f6e0ccb25efbf40b1fae75b302bc` has `wiki-build` / `wiki-preview` SUCCESS, but no exact Pages production artifact/deployment was exposed. This is pre-existing reader/deployment debt; Run397 did not duplicate Anayss prose.

- **MAIN ledger:** candidate `main-hq-daya-mugen-peer-rhythm-run397` recorded as `INTEGRATED` in `src/data/site-integration-ledger.json`, commit `29f6ad8297a53097e2a49b06ed0830bf3951c4a8` (119 entries; 113 INTEGRATED / 1 WAITING / 5 WITHHELD). This is MAIN-surface status only; WIKI remains pending production verification.
