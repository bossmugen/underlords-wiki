# UNDERLORDS WIKI — Run 794 Integration State

Run 794 is the WIKI-side durable record for MAIN integrator Run 141 (2026-11-28). The controlling MAIN census contained **51 tracked miner identities = 30 active refs + 21 historical/missing refs**, with **0 newly discovered active refs** and **5 review_overdue branches**. Every active branch had a state entry and its `last_seen_sha` matched current HEAD. No miner `last_consumed_sha` advanced.

## Reader repair — Ghoulie / Baby Lyssa's Wall tenancy arc

- **Source branch:** `archive-miner/main-hq-hourly`, HEAD / last_seen / last_consumed `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`.
- **Exact intake:** `archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1445.md`, `hourly-findings-2026-08-25-1445.md`, and `receipt-delta-2026-08-25-1445.md`.
- **Receipts:** `874483036643807232`, `874483092646133830`, `874483103672971284`.
- **WIKI reader paths:** `src/data/dossier-snapshots/baby-lyssa.md` and `src/data/integrator-episodes.ts#ghoulie-wall-record-to-tenancy-2021`.
- The Cast dossier now carries the August 9, 2021 double-Wall return as part of the existing tenancy arc. The existing Episode's date range now runs **March 24 – August 9, 2021** and its logline includes the same receipts. No duplicate Episode was created.
- **Surface choice:** WIKI-only. MAIN's `src/content/people/baby-lyssa.md` already had the August 9 scene in its person-first biography; no duplicate MAIN paragraph was added.

## Verification

- **Reader commit:** `0da1f55aab38d52f49e7eb2397d484b98f47ac2d`.
- **Astro build:** [46187650956](https://github.com/bossmugen/underlords-wiki/actions/runs/46187650956), build job `141111066206`, SUCCESS. The build generated `/episodes/ghoulie-wall-record-to-tenancy-2021/index.html`; built-site audit passed **645 HTML files / 26,072 internal references**.
- **GitHub Pages deployment:** [46187651011](https://github.com/bossmugen/underlords-wiki/actions/runs/46187651011), build job `141111099446`, deploy job `141111225841`, report job `141111287935`, all SUCCESS. The deployment log reports `pages_build_version = 0da1f55aab38d52f49e7eb2397d484b98f47ac2d`.
- **Production URL:** https://bossmugen.github.io/underlords-wiki/

## Dedupe and holds

- Feli's O/P keyboard-defense and DiStratus/Torr's Table-kun material were already represented on both public surfaces. The Anjou statue screenshots remain individually source-blocked pending accessible, approved media; no visual claim was published.
- The August Reunion and Main HQ families remain open. After classifying this Main HQ candidate file, **45 Main HQ file-level handoffs** and **27 August Reunion file-level handoffs** remain. These are not distinct accepted A/B counts; the distinct accepted A/B remainder remains **unknown / not certified / not zero**.
- No consumed SHA advanced: the reviewed Main HQ HEAD already equalled its consumed SHA. The WIKI reader repair does not close the family.
