# Underlords Wiki Integration State — Run795

**Date:** 2026-11-29  
**Corresponding MAIN integrator pass:** Run226  
**Source family:** PHOTO SUBMISSIONS

## Cross-surface finding

The assigned miner branch `archive-miner-photo-submissions-2021` remains at HEAD / last_seen / last_consumed `d45d441feca0110e9495f49b13df9666982bb45c`. Its checkpoint and candidate handoffs were reviewed directly on the branch. No miner delta and no consumed-SHA advance.

The specific candidate was `site-candidates-hourly.md#Han enters the contest like `okay fine` and then accidentally stays`. The Popstar attachment is POSTED BY Han, message `878749916485283891`, captioned `Ok lets give it a try`; the candidate handoff places `XD` five seconds later. The Family and Winter continuation receipts are `910066620104310825` and `917785205962600458`. No separate message ID for the five-second follow-up was supplied.

## WIKI reader treatment

- Changed `src/data/dossier-snapshots/han.md`.
- Corrected the Cast claim date from the November-only interval to **2021-08-21 – 2021-12-07** and added the known Popstar / Family / Winter receipt IDs to the source label.
- The Cast narrative already contains the Popstar opening and the three-week creative-retirement return. Existing Episode `han-photoshoot-one-more-2021` already owns the structured event sequence. No Episode edit and no copied MAIN prose.
- No image-maker, capturer, or featured-person credits were added. POSTED BY remains distinct.

## MAIN reader treatment

MAIN changed `src/content/people/han.md`: the Popstar opening now sits inside the existing person-first creative-return arc, and the duplicate Petty Crimes retelling was consolidated. The claim date and known receipt IDs were corrected there too.

## Verification

- MAIN reader commit `e029add407798cb06bd3cc9547a655fb9473084b`; [Cloudflare production build/deploy run 46299214464](https://github.com/bossmugen/underlords/actions/runs/46299214464), job `141460027420`, success. The live production marker matched the exact commit; 306 generated HTML pages and 10,464 internal hrefs passed.
- WIKI reader commit `93c07f32c7b58f9d5452021c6a7653883d71761e`; [Astro build run 46299217791](https://github.com/bossmugen/underlords-wiki/actions/runs/46299217791), job `141460038910`, success.
- [Pages deployment run 46299217809](https://github.com/bossmugen/underlords-wiki/actions/runs/46299217809): build job `141460039934`, deploy job `141460169553`, report job `141460248503`, all success; deployment log says `preview: false` and exact `pages_build_version = 93c07f32c7b58f9d5452021c6a7653883d71761e`.
- A concurrent WIKI main commit `0f4d7f4438f8cb6b21eb8b8f53be74485a0f9b99` then completed an unrelated SCARY opening-day caption contrast correction in `src/data/integrator-episodes.ts`. It was preserved untouched. Its build run `46299416546` and Pages run `46299416621` both succeeded; the latest live Pages build version is exactly `0f4d7f4438f8cb6b21eb8b8f53be74485a0f9b99`, with `preview: false`.
- Live WIKI URL: https://bossmugen.github.io/underlords-wiki/.

## Branch census and anti-starvation

The full repository census found 30 active miner refs (26 slash-form, 4 hyphen-form), 51 tracked identities, 21 historical refs absent remotely, and no new, advanced, or stale active refs. Five branches remain review-overdue: Photo Submissions, QOTD/Officers, August Reunion, Backroom Deals, and Main HQ.

In addition to the assigned Photo family, the Club-Only 2021–2026 recovery, QOTD/Officers+Voice handoffs, and Club-Only 2020 recovery were reviewed at their consumed HEADs. No new public-safe A/B was accepted from those branches; no consumed SHA advanced.

## Remaining Photo publication debt

- 28/28 named candidate files classified; 34/34 headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded).
- 0 unrepresented file-level text-safe A/B headings.
- **2 aggregate handoffs remain open:** `site-candidates.md` and `site-candidates-hourly.md`.
- Distinct accepted A/B subclaim remainder remains **unknown / not certified / not zero**. Photo remains `review_overdue / pending_publication`; do not mark the family exhausted or advance its consumed SHA.

## Holds

The January winner-to-poster bridge, missing reply parents, uninspected original media, Type-X context, Mërcy identity/context, event-channel audience/visibility, and unsupported MADE BY / CAPTURED BY / FEATURING credits remain blocked. No private or officers-only material was published.


## State-ledger validation repair

The first Run795 metadata commit (`9b738e534e47c66bb33b22f115c46e7cd047bffe`) reached Astro's `audit:site` and failed because the new integration-ledger row omitted the required `files` array (`Integration ledger entry is missing id, status, or files`). The reader commits were already independently verified and deployed. Repair commit `749c5e848ef33031d8269857939c1c419aa471a1` added `files: ["src/data/dossier-snapshots/han.md"]`. The repaired WIKI build run `46300460459` / job `141463922119` passed; Pages run `46300460476` passed with build job `141463922370`, deploy job `141464106840`, report job `141464169924`, `preview: false`, and exact `pages_build_version = 749c5e848ef33031d8269857939c1c419aa471a1`. The initial metadata failure is resolved; no reader rollback was needed.
