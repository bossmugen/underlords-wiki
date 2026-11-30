# WIKI Integration — Run254 — Photo Submissions debt and live verification

**Date:** 2026-11-29 PDT / 2026-11-30 UTC  
**Assigned source family:** Photo Submissions

## Source and reconciliation

- Miner branch: `archive-miner-photo-submissions-2021`, HEAD / `last_seen_sha` / known `last_consumed_sha` `d45d441feca0110e9495f49b13df9666982bb45c`.
- Checkpoint-first review rechecked the two cumulative handoffs, the 00:10 candidate files, the exhausted integrator handoff, and the MAIN publication inventory/reconciliation. No branch delta, no raw archive re-mining, and no new A/B.
- `site-candidate-2026-08-26-0245-dora-sentence-overlay-repair.md`: Ren correction `872536647093338212`, repair route `872536796846768199`, later Dora attachment `872636046922379324` / attachment `872636046653947944`. WIKI `src/data/dossier-snapshots/dora.md` already has the structured Episodes / Relationships / Gallery treatment and the missing-parent caveat for `872535327926009928`; MAIN `src/content/people/dora.md` already folds the scene into Dora's person story. No duplicate Episode or copied paragraph.
- `site-candidate-2026-08-27-0010-hamittey-entry-to-flowers.md`: receipts `800632487029112863`, `800632681950871552`, `800632847504769055`, `819966871330750494`. WIKI `src/data/dossier-snapshots/hamittey.md` and MAIN `src/content/people/hamittey.md` already carry the dated entry / Flowers chronology.
- `site-candidate-2026-08-27-0010-early-repeat-entry-context.md`: LEXI, Laila, and Miihi entry receipts are already represented in the WIKI Cast dossiers and MAIN person pages. No new Cast row, Episode, or duplicated prose.
- `site-candidates.md#Valantina: deadline unclear, submit anyway`: receipts `879227238904647712`, `879366584458698843`, `879411671125352568`, `888631944601038908`. The existing WIKI dossier `src/data/dossier-snapshots/valantina.md` is the structured Cast owner; Run253 repaired its Relationships / Quotes presentation and reused `popstar-deadline-moved-2021`. MAIN owns the person story in `src/content/people/valantina.md`.

## Reader treatment and verification

- Reader paths changed in Run254: **none**. This is a verification / ledger-reconciliation pass, not a new reader edit.
- Current MAIN production reader commit: `4b74dc40219ca0333a2e90e913c435732d56d1ef`; [workflow 46352009783](https://github.com/bossmugen/underlords/actions/runs/46352009783), job `141627471122`, SUCCESS with exact Cloudflare live-marker match.
- Current WIKI main / Pages build version before this metadata report: `ff7951ad864807dcac25cd0a56fd43b9d092047d`.
- [Astro build 46354774748](https://github.com/bossmugen/underlords-wiki/actions/runs/46354774748): SUCCESS.
- [Pages deployment 46354774773](https://github.com/bossmugen/underlords-wiki/actions/runs/46354774773), deploy job `141636367408`: SUCCESS; `preview=false`; exact `pages_build_version` matched `ff7951ad864807dcac25cd0a56fd43b9d092047d`.
- Prior Run253 WIKI reader repair changed only `src/data/dossier-snapshots/valantina.md`, reader commit `ae29296b9d1916b5175057451d903482f6143c1b`; Astro build `46346992321` / job `141611492444`, Pages `46346992398` / deploy job `141611637145`, both SUCCESS. MAIN's complementary reader change was `src/content/people/valantina.md`, commit `f3e10dec602b5f09f1fba805b791ce019c297701`, production run `46346987286` / job `141611476609`, SUCCESS.
- MAIN current master head checked before this WIKI report: `fe91c47bea8b95fdbf5ce1853f3eb9e109d8134d`. Its post-reader commits are intake/state metadata only; current production reader bytes remain the exact verified descendant above.

## Remaining Photo family debt

- **28/28** named candidate files classified.
- **34/34** cumulative headings dispositioned: **14** reader-covered, **16** workflow-verified, **3** source/provenance-blocked, **1** superseded.
- **0** unrepresented file-level text-safe A/B headings.
- **2** aggregate handoffs remain open: `site-candidates.md` and `site-candidates-hourly.md`.
- Distinct accepted A/B remainder remains **unknown / not certified / not zero**. Keep Photo `review_overdue / pending_publication`; do not mark the family exhausted.
- Holds: winner→poster `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; original media `835598011547516950` / `850373606083919892`; Type-X `897041554089332737`; Mërcy `907472763281887304`; event-channel audience/visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits.
- No private/officers-only material or uninspected image was published.

## Census, anti-starvation, and consumption

- Full census: **138** remote branches; **30** active miner refs (**26** slash-form, **4** hyphen-form); **51** tracked identities; **21** historical refs absent remotely; all 30 active refs have state entries.
- MAIN branch-state counts after repair: **23 pending_review**, **4 review_overdue**, **3 recovery_reviewed_current**. Overdue: Photo, August Living Ensemble, BACKROOM, Main HQ.
- QOTD/Officers branch `archive-miner-qotd-officers-20260824` was checkpoint-first rechecked at `c51cd1914f65cb8ae65b850b1d0da85ffccb94ed`; DyingFox material is already integrated, with no new A/B. Native Officers/Voice ZIP remains source-blocked and the 2023 QOTD aggregate-count conflict remains unresolved.
- Club-Only 2021–2026 remains current at `e45fb11c9239e236231bb65645dfd0285bc0078b`; Club-Only 2020 remains current at `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`. No new A/B from either recovery lane.
- Photo's known consumed cursor `d45d441feca0110e9495f49b13df9666982bb45c` and QOTD/Officers' known consumed cursor `c51cd1914f65cb8ae65b850b1d0da85ffccb94ed` were restored in MAIN state from durable prior ledgers; neither cursor advanced in Run254. Photo's publication family remains open.
- MAIN durable state commits: branch-state `952674e3fbc3c29fbb717b521623f8c1c5274435`; Photo inventory `4d90b31c91c3c9f1c3e1ef5b1d605911cfca9eeb`; Run254 report `fe91c47bea8b95fdbf5ce1853f3eb9e109d8134d`.

No new content was intentionally published to only one surface. MAIN remains person-story / Petty Crimes; WIKI remains structured Cast / Episodes / Relationships / Quotes / Gallery. The two surfaces are complementary, not mirrored.
