# Run 230 — Main HQ / August Reunion reader repair

Date: 2026-11-29

## WIKI reader changes

- `src/data/dossier-snapshots/gabu.md`: folded Gabu's October 26, 2020 Alabama/Tumbleweed reply into the existing person-first Cast dossier and added a dated claim with the unresolved-target boundary.
- `src/data/wiki.ts`: added Anthos/Ansun relationship notes for Gabu, the quote `uwu dw look at me anthos and ansun`, and Gabu/Ansun to the existing **Sweet Home Alabama / Tumbleweed** episode cast. The Alabama running-gag logline now includes the callback.
- A follow-up correction removed an unsupported claim that Ansun was one of Gabu's first early peers. The final WIKI reader commit is `9bf6a0422dd467c4573b6a8b9f9a48d8b666e0f1`.

## Cross-surface reconciliation

- Main HQ source: `archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-0545.md`; Gabu receipts `770333362899386418`, `770335186407260203`.
- The prior pending-verification item for Gabu was absent from both current readers, so it was repaired rather than treated as complete from an earlier status note.
- The Snow bait receipts (`766861274872545300`, `766861682391252992`, `766861777865932812`, `766862398890967050`, `766862463697420308`) and Baby Lyssa competitive-prehistory receipts (`824501922379595786`, `824502021343150101`, `824502085885755412`, `824502141905010718`, `824503689170780221`) were already represented on both surfaces; no duplicate prose.
- Main HQ `site-candidates-2026-08-26-0645.md` consent/removal item was published on MAIN only because WIKI's `locations.slice-of-life` entry already stated the exact opt-out / no-save-without-consent / remove-on-request rule. MAIN receipts: `760966963106152508`, `760994337957216296`, `760994368370114563`, `760997080151621642`, `760997113659392029`.
- ShiyaX's Cat Gun / Koi scene from the same 06:45 handoff was already present on both readers. Koi remains unresolved and is not merged into Mercy.
- The separate Alabama image attachment `770333084788326421` / `image0-592d52f5cdbf9bdf.png` is absent from the miner branch tree and has no Reply edge to the Alabama label; it remains individually source-blocked and uninspected.

## Verification

- MAIN reader commit: `6af9c1fb52a7fe31599b1e5021ca4a51346a6110`; production workflow `46305096914`, job `141478515902`, exact Cloudflare live marker succeeded.
- WIKI reader commit: `9bf6a0422dd467c4573b6a8b9f9a48d8b666e0f1`; Astro build `46305521798`, job `141479851764`, succeeded. GitHub Pages deployment `46305521868`, deploy job `141480003665`, succeeded with `pages_build_version` exactly `9bf6a0422dd467c4573b6a8b9f9a48d8b666e0f1`.
- Live WIKI URL: https://bossmugen.github.io/underlords-wiki/

## Queue / consumption

- Full census: 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked identities, 21 historical refs absent remotely, no newly discovered or advanced active heads.
- Reviewed: August Run28; Main HQ 05:45 and 06:45 handoffs; Club-Only 2021–2026 checkpoint; Club-Only 2020 checkpoint; BACKROOM Pass61.
- No `last_consumed_sha` advanced; all selected branches were already consumed through current HEAD. Review timestamps and publication inventory were refreshed.
- Remaining file-level handoffs: August **26**, Main HQ **26**. The Main HQ 05:45 file is now fully dispositioned; the 06:45 file remains open only for the uninspected Alabama image. Distinct accepted A/B remainder remains unknown / not certified / not zero.
- Five overdue families remain: Photo Submissions, QOTD Officers, August Reunion, BACKROOM, and Main HQ. No family-wide closure.
