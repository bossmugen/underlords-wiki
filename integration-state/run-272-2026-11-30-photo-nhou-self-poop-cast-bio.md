# Run272 — 2026-11-30 — Nhou's Lonely self-💩 scene folded into the WIKI Cast story

## Source and reconciliation

- Primary branch: `archive-miner-photo-submissions-2021`, HEAD / last_seen / last_consumed `d45d441feca0110e9495f49b13df9666982bb45c`. The branch did not advance; this is publication-debt repair.
- Exact source candidate: `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-26-2210-nhou-self-poop-reaction.md`.
- Receipt: `812921630560092200`; Nhou's stable account `158594223371845632` appears in the ten-user 💩 reaction list on his 2021-02-20 Lonely post. The reaction's timing and intent are not preserved.
- MAIN cross-check: `src/content/people/nhou.md` already narrates the scene in **Petty Crimes**. No MAIN reader edit was needed.
- WIKI cross-check: `src/data/dossier-snapshots/nhou.md` already carried the structured claim, and the existing Episode `nhou-lonely-self-poop-reaction-2021` already covered the scene. The missing layer was the visible Cast biography; the Episode also contained a stray she/her mismatch against the current MAIN and WIKI Nhou pages.

## Reader changes

- WIKI `src/data/character-biographies-nhou.ts`: added one distinct person-level paragraph under the existing **Petty Crimes** section. The new line treats the self-reaction as a tiny comic contradiction, without assigning motive.
- WIKI `src/data/integrator-episodes.ts`: corrected the existing Lonely Episode to he/him and tightened its logline; no new Episode or duplicate event record.
- No image binary, creator, capturer, or featured-person credit was added.

## Verification

- Reader commit: `e8f641a85fea6ae863f32d8c81872da092921356`.
- Astro/build workflow [46451210403](https://github.com/bossmugen/underlords-wiki/actions/runs/46451210403), job `141961936277`: SUCCESS. Pipeline ran `npm run sync:dossiers`, `npm run audit:site`, `astro build`, and `npm run audit:built`. Site audit passed with two pre-existing orphan-page warnings (`/characters/key`, `/characters/torr`); built-site audit passed **660 HTML files / 26,743 internal references**. Both `/characters/nhou/` and `/episodes/nhou-lonely-self-poop-reaction-2021/` were emitted.
- GitHub Pages workflow [46451210423](https://github.com/bossmugen/underlords-wiki/actions/runs/46451210423): build, deploy, and report jobs SUCCESS; `preview=false`; exact `pages_build_version=e8f641a85fea6ae863f32d8c81872da092921356`; live URL https://bossmugen.github.io/underlords-wiki/.
- MAIN current production reader remains `a8bddef7cd9fc33261434490d3861e4779fbbea9`, verified by UL Production Build + Deploy run [46435323743](https://github.com/bossmugen/underlords/actions/runs/46435323743), job `141905653502`. MAIN master is now `bd1fa32f08aa4d5c9ea78a59d4ad6a24faaaed2a`; compare from the live reader commit shows only six `archive-intake/*` / integration files changed, no public reader paths.

## Additional branch rotation

- Full census: 138 remote branches; 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`); 51 tracked identities including 21 historical refs absent remotely; no newly discovered active refs.
- Additional pending branch reviewed checkpoint-first: `archive-miner/chat-2026-08-24-2252-pr-slice-character`, from merge-base `7f71452c68587e932f11ed34f2ea1b76e6679e75` to HEAD `14cbdcd0e48add122c7ab778033d65d2732dd5b1`. Read all four changed intake paths: checkpoint, hourly findings, receipts, and site candidates.
- The only new B-level residue is derivative PR handoff wording about **hand turkeys and mascots** in 2023 communal-canvas contributions (receipt pointer R-001, `Birthday Archive Processing.txt` line 17). No raw Discord message IDs, dates, contributor attribution, or media binary exist in this branch. No public edit; this is delegated to the separate PR/Character Bible/Slice integrator pending primary payloads. Successfully reviewed through HEAD; MAIN consumed SHA advanced to `14cbdcd0e48add122c7ab778033d65d2732dd5b1`, status `pending_publication_delegated`.

## Photo-family backlog remains open

- Photo branch consumed SHA remains unchanged at HEAD; no miner delta.
- The 28 named candidate files / 34 aggregate headings remain dispositioned; two cumulative aggregate handoffs remain open. Three source/provenance holds and one superseded item remain. Distinct accepted A/B remainder is still unknown / not certified / not zero. Do not mark the Photo family exhausted.
- This is one WIKI biography-completeness repair. It does not close the family or consume any source-media hold.


## Final WIKI state deployment

- Ledger/state commit `f0396272e7f2d9e656597f5471329f8149581206` passed build run `46451624691` / job `141963398931` and Pages run `46451625512` (build `141963398931`, deploy `141963869456`, report `141964467498`). Deploy used `preview=false`; exact `pages_build_version=f0396272e7f2d9e656597f5471329f8149581206`; artifact `15395095412`. Live URL https://bossmugen.github.io/underlords-wiki/.
- Operational ledger row now carries the exact final-state verification run IDs and build version.


### Nhou pronoun lock — 2026-09-20 user correction

- Mugs explicitly confirmed Nhou uses **he/him**. The 2026-08-26 Photo Submissions candidate's she/her wording is retained as source text only and does not override the correction.
- MAIN hard lock: bossmugen/underlords/CANON_LOCKS.md, commit bb1ddefa5fbf312d566580ffbd6f6219996681b8.
- WIKI backstage note: src/data/dossier-snapshots/nhou.md antiFanon. Public Cast and Episode copy use he/him; no identity is inferred from the candidate's pronouns.
