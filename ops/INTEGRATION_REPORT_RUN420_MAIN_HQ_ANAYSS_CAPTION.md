# WIKI Integration Run 420 — MAIN HQ / Anayss family-map caption

**Reader commit:** `43c39c900f5750ddbb1118ef0ce7a404821190e4`  
**Source:** `archive-miner/main-hq-hourly` → `archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1545.md#Anayss reuniting families since 2020`  
**Receipt:** `972870642527518720`  
**Attachments held:** `972870641277599764`, `972870642028408882`

## WIKI changes

- `src/data/dossier-snapshots/anayss.md`: structured claim and backstage attachment boundary.
- `src/data/character-biographies-narrative.ts`: folds the caption into Anayss's existing Gabu/Tumbleweed relationship story.
- `src/data/integrator-episodes.ts`: adds the May 8, 2022 callback and Anayss to the cast of the existing Tumbleweed Family Tree Returns Episode.

The WIKI uses the source differently from MAIN: the person page gains character texture, while the Episode gains a dated beat and cast credit. Only the caption is public; the images remain source-blocked.

## Verification

- Astro build `46816715255` / job `143240054269`: success.
- GitHub Pages run `46816715251`: success; deploy job `143240217831`, report job `143240338308`; `preview=false`.
- Pages build version: `43c39c900f5750ddbb1118ef0ce7a404821190e4`.
- Artifact `15573397908`, SHA-256 `adb5bc3ab2ed1ea9796b7467e3982b88d2de2c5b844d5f0749e8d8f69e0f1a4f`: inspected `characters/anayss/index.html` and `episodes/tumbleweed-family-tree-returns-2026/index.html`; both contain the caption. 670 HTML pages / 26,630 internal references.
- Live: https://bossmugen.github.io/underlords-wiki/

The MAIN reader commit `46c0c41c2f84eec3eb235004ad00ecfe83196994` is deployed to Cloudflare production (run `46816701123`, job `143240005988`; exact live commit marker matched).

## Remaining

MAIN HQ remains 14/47 handoffs in the central inventory (WIKI state: 15/47); accepted A/B remainder unknown/not certified/not zero. August Reunion remains 25/27 central (branch note: 26/27). Do not mark either family exhausted.