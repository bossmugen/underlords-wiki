# Run236 — 2026-11-29 — PHOTO SUBMISSIONS: Cookie crop Episode voice repair

## Branch census

- MAIN repository miner refs: **30 active** — 26 `archive-miner/*`, 4 `archive-miner-*`.
- Tracked branch identities: **51**; historical refs absent remotely: **21**.
- Newly discovered active refs: **0**; stale `last_seen_sha`: **0**.
- Five review-overdue branches remain: `archive-miner-photo-submissions-2021`, `archive-miner-qotd-officers-20260824`, `archive-miner/aug-2026-living-ensemble-hourly`, `archive-miner/backroom-deals-2026-08-24`, and `archive-miner/main-hq-hourly`.
- The second branch-search page was empty; census is complete.

## Assigned publication family — Photo Submissions

Read directly from `archive-miner-photo-submissions-2021`, checkpoint first, then the cumulative handoffs, integration state, receipt index, and open questions. The branch is unchanged at `d45d441feca0110e9495f49b13df9666982bb45c`; direct comparison returned **identical**, so `last_seen_sha` and `last_consumed_sha` remain equal. No consumed SHA was advanced.

### Candidate and reconciliation

- Source candidate: `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates.md#Cookie vs. the crop: fix the receipt before publishing the joke`.
- Supporting handoffs read: `checkpoint.md`, `site-candidates.md`, `site-candidates-hourly.md`, `integration-state.md`, `receipt-index.md`, and `open-questions.md`.
- Receipts: `835940155058946059` (Cookie asks why the editor will not show the full picture), `835940165959811103` (thinking emote), `835940185379438653` (`automatic crop`), `835981780900642876` (Gilli's no-outside-editors / `hun lol` reminder), `836029703533625374` (later image), `836029741970620456` (emote), `836029764804149298` (`looks so boring though`), and `836029867464065054` (separate anonymous follow-up). The unavailable reply-parent reference is `835940038549569627`.
- MAIN `src/content/people/cookie.md` already had the person-first scene. No MAIN reader copy was duplicated.
- WIKI `src/data/integrator-episodes.ts#juicy-cookie-crop-editor-paradox-2021` was still written like a receipt report. The title is now **The Crop Was Automatic. The Rule Was Not.** The logline keeps the automatic crop, Gilli's later rule reminder, Cookie's `0 edit` / aesthetic complaint, and the separate anonymous follow-up. It does not claim Gilli's missing-parent reply is attached to Cookie's crop line or assign the anonymous message to a named person.
- Reader commit: `5c2edcbb0e6931d3b84c327d863f7550f6064874`.

### Verification

- WIKI reader build: [run 46315622665](https://github.com/bossmugen/underlords-wiki/actions/runs/46315622665), job `141511725986`, success. The job ran `npm run build`; the source audit, Astro build, and built-output audit passed. It built **657 pages** and the built-site audit passed **657 HTML files / 26,603 internal references**.
- First Pages deployment attempt: run `46315622685`; the preview build succeeded, but the deploy job was cancelled after deployment creation. This was not counted as a successful deployment.
- The reader commit is included in current WIKI main descendant `45759961c7ee3959167f2a6875287690dc24f403`. Its build [run 46315675967](https://github.com/bossmugen/underlords-wiki/actions/runs/46315675967), job `141511893319`, succeeded. The current-main `wiki-preview` status is **success** and targets `https://bossmugen.github.io/underlords-wiki/`. The MAIN integration ledger confirms the exact Pages deployment: run `46315676021`, deploy job `141512085050`, `preview=false`, and `pages_build_version=45759961c7ee3959167f2a6875287690dc24f403`. The current WIKI main descendant `2089ff34fe17855b90eaacf400445a54399353df` also reports `wiki-build` and `wiki-preview` success.
- WIKI-only publication is intentional: MAIN already owns the richer person-first biography; WIKI owns the structured Episode.
- No MAIN reader build was required because MAIN reader bytes did not change.

## Anti-starvation and recovery reviews

### QOTD / Officers

- Read `archive-intake/officers-and-voice-challenges/checkpoint.md`, `archive-intake/qotd-complete-2020-2026/checkpoint.md`, the September 6 site-candidate handoff, and its open questions directly from `archive-miner-qotd-officers-20260824`.
- Branch HEAD remains `c51cd1914f65cb8ae65b850b1d0da85ffccb94ed`, identical to consumed SHA.
- DyingFox's Aether → ignored Discord → Daycare arc, Gilli adoption/food-and-affection recurrence, handle explanation, and Petty Crimes are already present in MAIN's current person-first page and WIKI's current dossier. No duplicate publication.
- Native Officers/Voice challenge ZIP remains source-blocked at content-bearing access; the 2023 aggregate-count conflict remains unresolved.

### Club-Only 2021–2026

- Read `checkpoint.md`, `findings.md`, `receipt-index.md`, `rabbit-holes.md`, `site-candidates.md`, and `open-questions.md` from `archive-miner/club-only-2021-2026-hourly`.
- Branch HEAD remains `e45fb11c9239e236231bb65645dfd0285bc0078b`, identical to consumed SHA.
- Eleven locked A/B findings retain their existing canonical publication owners. The 2021–2026 target-room retrieval boundary remains biased toward the 2020 front; no new A/B delta was recovered and no raw archive was re-mined.

### Club-Only 2020

- Read `checkpoint.md`, the August 27 findings/receipts/rabbit-holes/people/site-candidate handoffs, and `integration-state.md` from `archive-miner-clubonly-2020-hourly`.
- Branch HEAD remains `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`, identical to consumed SHA.
- Danny's thin chronology / Daily-Pack Dungeon Scheme, Carlene's Aether visitor rail, and B-chan's minimum viable profile remain with their existing publication owner. Feli↔Mugs remains unresolved. The missing 2021 `.z02–.z07` dependency remains unchanged. No raw archive was re-mined.

## Photo Submissions remaining inventory

- Named candidate files classified: **28/28**.
- Cumulative headings dispositioned: **34/34** — 14 reader-covered, 16 workflow-verified, 3 source/provenance blocked, 1 superseded.
- Unrepresented file-level text-safe A/B candidates: **0**.
- Aggregate handoffs still open: **2** — `site-candidates.md` and `site-candidates-hourly.md`.
- Source/provenance holds remain for the winner-to-poster link, Cookie and Ren reply parents, inaccessible original media, Type-X context, Mërcy display-name identity, event visibility, and unsupported maker/capturer/featured credits.
- Distinct accepted A/B remainder remains **unknown / not certified / not zero**. The family remains pending publication and review-overdue; this run does not exhaust or close it.
- New archive discoveries: **0**. New A/B claims: **0**. Reader copy repair: **1 WIKI Episode**. MAIN reader paths changed: **0**. WIKI reader paths changed: **1**. Consumed SHA updates: **0**.

