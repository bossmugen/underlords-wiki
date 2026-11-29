# Run 197 — Photo Submissions / Ansun's NightLife pre-opening image

**Disposition:** WIKI-only reader repair; the MAIN person story already carried this scene.

## Source and reconciliation

- Miner branch: `archive-miner-photo-submissions-2021`
- Current HEAD / `last_seen_sha` / `last_consumed_sha`: `d45d441feca0110e9495f49b13df9666982bb45c` (no new branch delta; no cursor advance).
- Exact source candidate: `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates.md#Ansun also appears in the NightLife pre-launch image sequence — but keep the yellow tape on it`.
- Supporting handoffs checked: `checkpoint.md`, `site-candidates.md`, `site-candidates-hourly.md`, `integration-state.md`, `media-index.md`, `receipt-index.md`, `findings.md`, and `hourly-findings-2026-08-27-0010.md`.
- The sequence is 09:03 Mugen's known NightLife sample → 09:05 Ansun's blank-caption image → 09:09 Mugen opens NightLife Magazine. The linked timeline supplies the opening receipt `894617321711210547`; the aggregate candidate supplies timestamps but no message IDs for the 09:03 and 09:05 posts. Those IDs remain unstated rather than guessed.
- The 09:05 post is pre-opening, not an official contest entry. Its position makes reference-image use the likeliest read, but no `Example Photos` label survives. Credit Ansun as POSTED BY only; no maker / photographer / featured-person attribution.

## Reader comparison

- MAIN `src/content/people/ansun.md` already contains the person-first read: April COLORS examples, followed by the October NightLife preflight image between Mugen's known sample and the launch. MAIN reader bytes were not changed.
- WIKI Cast dossier `src/data/dossier-snapshots/ansun.md`: folded the October recurrence into the existing **Episodes: The art department has standards** narrative rather than appending a receipt-report paragraph.
- WIKI Episodes `src/data/integrator-episodes.ts`: added `ansun-nightlife-prelaunch-image-2021`. No duplicate episode existed.
- This is a contextual-inference publication from an existing accepted candidate, not a new raw-archive discovery.

## Verification

- WIKI reader commit: `456a4f19ae39bc4de28f6dd4e83538eadff7005f`
- Astro build: run [46253076685](https://github.com/bossmugen/underlords-wiki/actions/runs/46253076685), job `141315481457`, SUCCESS.
- GitHub Pages: run [46253076679](https://github.com/bossmugen/underlords-wiki/actions/runs/46253076679), build job `141315481510`, deploy job `141315595199`, report job `141315661022`, all SUCCESS. Deploy log confirms exact `pages_build_version=456a4f19ae39bc4de28f6dd4e83538eadff7005f`; environment URL `https://bossmugen.github.io/underlords-wiki/`.
- MAIN current master `2ddaea4b52a5ba1c5bfa20791453de466dbe9269`: production run [46250690062](https://github.com/bossmugen/underlords/actions/runs/46250690062), job `141308011482`, SUCCESS; the deploy log confirms the live production marker matched the exact commit. Production URL `https://underlords.pages.dev/`.

## Census / anti-starvation

- Full census: 30 active miner branches (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked branch identities, 21 recorded refs absent remotely, 0 new branches and 0 active SHA mismatches.
- Continued recovery: `archive-miner/club-only-2021-2026-hourly` — checkpoint and integration state read; HEAD / consumed `e45fb11c9239e236231bb65645dfd0285bc0078b`; no new delta.
- Additional overdue branch reviewed: `archive-miner-qotd-officers-20260824` — latest checkpoint and integration state read; HEAD / consumed `c51cd1914f65cb8ae65b850b1d0da85ffccb94ed`; no new delta.
- Five active overdue families remain: Photo Submissions, QOTD Officers, August Reunion, Backroom Deals, Main HQ. The 21 absent refs remain pending because no current remote HEAD/intake is available.

## Family status

Photo Submissions is **not closed**. Current carried-forward reconciliation: 28/28 named candidate files classified; 34/34 aggregate headings dispositioned; 0 unrepresented file-level text-safe A/B in that classified set; two aggregate handoffs remain open; distinct accepted A/B remainder is still unknown / not certified / not zero. This scene is now WIKI-covered, but that does not consume or close the family.


## Older pending-verification item closed in the same pass

- Candidate: `site-candidates-hourly.md#Grimlee was quietly in this thing for months`; receipts `864030989507624960`, `872752786582937600`, `878410496716443678`, `917748209730875403`.
- MAIN reader commit `f216f71aef362f39ad1bb63d2986bcdaa4fb5189` is included in live master `2ddaea4b52a5ba1c5bfa20791453de466dbe9269`; run `46250690062` / job `141308011482` confirms the exact production marker.
- WIKI dossier `b428f30f5554ade4dcecf5ff347873eeb5bf72fc` and Episode `82cc1eb880966814cf744ababe8e2b6be9084880` are included in current Pages version `6168c768fbd58652bfe8853746963976115ef0d5`; build `46253400851`, Pages `46253400884`, deploy job `141316662532` all succeeded.
- The MAIN inventory item is now eligible to close as `integrated_verified`. No duplicate prose or new A/B was added for Grimlee.


## Verification correction

- The first WIKI metadata closeout commit `8d2af4d9607245d3559802a077ef1bfaa6bde196` failed `audit:site` because its new WIKI ledger row listed the MAIN-only file `src/content/people/grimlee.md` inside the WIKI `files` array. Build run `46253780813` and Pages run `46253780806` failed before deployment; the exact audit error was `Ledger photo-grimlee-voice-repair-run184 points to missing file: src/content/people/grimlee.md`.
- Corrected the row: WIKI `files` now contains only `src/data/dossier-snapshots/grimlee.md` and `src/data/integrator-episodes.ts`; MAIN path is separately recorded as `main_reader_path`. No reader content changed or reverted. The correction is pending its own Actions verification.
