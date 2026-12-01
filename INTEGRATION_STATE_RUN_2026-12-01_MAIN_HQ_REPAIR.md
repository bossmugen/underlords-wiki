# WIKI integration — 2026-12-01 Main HQ / August backlog repair

### Source and reconciliation
- Source: `archive-miner/main-hq-hourly` at HEAD / consumed SHA `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`; checkpoint read first, followed by `site-candidates-2026-08-26-1345.md`, `hourly-findings-2026-08-26-1345.md`, and `receipt-delta-2026-08-26-1345.md`.
- Moon / Ryo: added the April 12, 2023 breathing-clause / `Yummy soul` sequence to the active person-first Cast narrative in `src/data/character-biographies-moon-person-first.ts`. Receipts: `1095812143309398016`, `1095812167623770183` (the true reply), `1095812236074815651`, `1095812257381875732`. The structured dossier claim already existed; this repairs the visible Cast story. The active module is the `moon-person-first` override selected by the current narrative resolver, not the lower-priority legacy `character-biographies-moon.ts` file.
- Ren: added the 2021-10-06 lunch / `comit trouble, cause chaos` line to `src/data/character-biographies-ren.ts`, folding it into Ren's care style rather than creating an Episode. Receipt: `895388387714953327`. The native typo is preserved.
- Gilli: folded the 2021-05-04 `DRINK WATER OR I'LL BURY YOU` line into `src/data/character-biographies-gilli.ts` as a person-level care / mock-enforcement habit. Receipt: `839317723020656690`. MAIN already had the line; this is WIKI Cast narrative completion, not a duplicate public paragraph.

### Build and production verification
- Astro build run `46566373691`, job `142366247021`, SUCCESS. Astro built 664 pages; `audit:built` passed with 664 HTML files and 26,917 internal references.
- Pages run `46566373654`; build job `142366247355`, deploy job `142366492127`, report job `142366604724`; all SUCCESS. `preview=false`; exact `pages_build_version` = `bfc74ae7c337ddc96571739a25d63eb164b8c3cd`; artifact `15448066222`, SHA-256 `ef722de830b3424ad8ce2b1290c10058e82177f4c0601476b4b25e58be130c00`; environment `https://bossmugen.github.io/underlords-wiki/`.
- Downloaded artifact inspection: `characters/moon/index.html`, `characters/ren/index.html`, and `characters/gilli/index.html` all contain the new narrative passages. No duplicate Episode or standalone route was created.

### Surface split and holds
- MAIN already carried Moon's soul joke and Gilli's hydration threat, so those two changes are WIKI-only Cast narrative repairs. Ren's lunch line was missing from visible prose on both surfaces, so Ren was updated on MAIN and WIKI.
- Moon's five DarkAsrai attachments on parent `1095811977072365659` remain uninspected; Gilli Chicken message `1018988741899071498` / attachment `1018988741597085817` remains source-blocked, with `she`, `Chicken`, `us`, and the game mechanics unresolved. No visual description or maker/capturer attribution.
- MAIN reader commit `29eab454adc09170f0559613c5357b05342d2f80` passed production run `46566370221` / job `142366235614`; exact Cloudflare live marker matched. MAIN Ren route `/people/ren/` was built and the roster route audit passed.
- Main HQ now 15/47 file-level handoffs remain; accepted A/B remainder is unknown / not certified / not zero. August remains 25/27 central versus 26/27 branch-note discrepancy. No miner `last_consumed_sha` advanced; no miner branch was merged.

Detailed cross-surface disposition and anti-starvation notes are in the MAIN publication inventory and the Run320 integration report.
