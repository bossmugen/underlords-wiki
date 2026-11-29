# Run239 — 2026-11-29 — PHOTO SUBMISSIONS: STALKER deadline Episode correction

## Source and reconciliation

- Source branch: `archive-miner-photo-submissions-2021`, HEAD / last_seen / last_consumed `d45d441feca0110e9495f49b13df9666982bb45c` (no branch delta).
- Exact candidates: `site-candidate-2026-08-25-0845-stalker-schedule-overrun.md` and `site-candidate-2026-08-26-2110-schedule-revisions-crosscheck.md`; cumulative owner: `site-candidates.md`.
- Supporting handoffs read: `checkpoint.md`, `site-candidates.md`, `site-candidates-hourly.md`, `receipt-index.md`, `manifest.md`, `integration-state.md`, `open-questions.md`, and the named schedule-revision candidate.
- Receipts: launch `854029437342056510`; WolfPhenix `857726839391518722`; Qin-Mu `858218763420827658`; Tofu `858525835572281363`; Anthos June 27 final-day notice `858794516618149937`; June 28 closure / July 1 results `859080523488690176`.

## Reader changes

- MAIN `src/lib/photo-submissions-overrides.ts#THE CALENDAR HAD EDITS. THE ORIGINAL POST DID NOT` already carries the fuller STALKER chronology, and `src/content/people/wolfphenix.md` already carries the `Ansun uwu` scene. No MAIN reader path changed.
- WIKI `src/data/dossier-snapshots/anthos.md` already records the public deadline correction. The structured Episode `src/data/integrator-episodes.ts#stalker-photoshoot-round-open-extension-close-2021` still compressed the change to a generic extension and omitted the public June 27 final-day receipt plus the specific June 24–26 entries.
- Rewrote that Episode as **STALKER's Deadline Moved. The Old Calendar Stayed Put.** It now records the original June 14–20 submission calendar, the June 24–26 entries, Anthos's June 27 `Last day for submissions` notice, the June 28 closure, and July 1 results. It does not claim a reason/decision-maker, judging eligibility, lateness, or media credits.
- This is intentionally WIKI-only: MAIN owns the fuller event narrative; WIKI owns the structured Episode. No duplicate person-bio paragraph was added.

## Verification

- WIKI reader commit: `d114f75acdf4db447243596e8cb9110d7ee057d2`.
- Astro/build workflow: [46321160025](https://github.com/bossmugen/underlords-wiki/actions/runs/46321160025), job `141529354408`, SUCCESS.
- Pages workflow: [46321159952](https://github.com/bossmugen/underlords-wiki/actions/runs/46321159952), deploy job `141529478893`, report job `141529555488`, SUCCESS; `preview=false`; exact `pages_build_version` `d114f75acdf4db447243596e8cb9110d7ee057d2`.
- Production URL: https://bossmugen.github.io/underlords-wiki/.

## Backlog state

- This is a copy/detail repair to an already accepted scene, not a new A/B discovery.
- Photo Submissions remains `pending_publication / review_overdue`; do not advance its consumed SHA.
- 28/28 named candidate files classified; 34/34 cumulative headings dispositioned; 14 reader-covered / 16 workflow-verified / 3 source/provenance-blocked / 1 superseded; 0 unrepresented file-level text-safe A/B; 2 cumulative handoffs remain open; distinct accepted A/B remainder remains unknown / not certified / not zero.
- Source holds remain: winner-to-poster bridge, two missing reply parents, two inaccessible original media files, Type-X context, Mërcy identity/context, Photoshoot event-channel audience/visibility, and unsupported MADE BY / CAPTURED BY / FEATURING credits.

## Anti-starvation

- QOTD/Officers checkpoint-first review at the same branch HEAD found no new delta. DyingFox material remains integrated; the native Officers/Voice ZIP is still source-blocked, and the QOTD aggregate-count conflict remains unresolved. No QOTD consumed SHA advanced.
- Club-Only 2021–2026 recovery checkpoint was also re-read; its existing eleven locked A/B findings retain their owners, with target-room retrieval still source-locality blocked. No raw archive was re-mined.
