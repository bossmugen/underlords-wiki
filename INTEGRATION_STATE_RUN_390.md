# UL Site + Wiki Integration — Run 390

**Date:** 2026-12-01  
**Primary publication family:** August Reunion + Main HQ  
**Wiki publishing branch:** `main`

## Reader work

- **WIKI Shiki Cast repair:** `src/data/character-biographies-shiki.ts` now folds the October 1, 2020 bot-menu dogpile into Shiki's existing concise/refusal social style, rather than adding an event-ledger paragraph. `src/data/character-page-data.ts` now requires Shiki's narrative at build time.
- **MAIN:** `src/content/people/shiki.md` already carried the scene. Its blob SHA is identical at the current MAIN master and live production commit `304a0d187e3f82785049c05e00705c8b0cbc1b1d`; no duplicate prose was added.
- **No new Episode or Running Gag:** the WIKI dossier already has the structured claim. The Cast narrative now gives the person-level meaning. Gilli's `Wyf LMAO` remains attributed to Gilli. Shiki's `im just gonna sit with my party team` is preserved as a nearby line, not a proven reply to the bot commands. No bot/media creator credit or image description was added.

## Source

- Branch: `archive-miner/main-hq-hourly` at `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`.
- Intake: `archive-intake/main-hq-2022-2026-tail-20260819/`.
- Handoffs: `checkpoint.md`, `hourly-findings-2026-08-25-1145.md`, `receipt-delta-2026-08-25-1145.md`, `site-candidates-2026-08-25-1145.md`.
- Receipt IDs: `761254092197724201`, `761254099164463124`, `761254100532199514`, `761254100624605186`, `761255174231949382`, `761255395385671700`, `761255526352420874`, `761255603980599317`, `761255931979497492`, `761255932306391051`, `761256387476324353`, `761256401593958417`.

## Verification

- WIKI reader commit: `10fadf6bf8300b7f887f1de3a970da3bf599c0a0`.
- Build run `46729919402`, job `142938130784`: **success**.
- Pages run `46729919430`: **success**; build/deploy/report jobs `142938130887` / `142938450787` / `142938653631` all succeeded.
- Deployment used `preview=false`; `pages_build_version` equals the reader commit; production URL is `https://bossmugen.github.io/underlords-wiki/`.
- Artifact `15530924386`, SHA-256 `ebe48abb8e25826325b711b6963306f39a50e76ba547b4eed6d2556250b8e27f`. Built-output inspection confirmed `characters/shiki/index.html` contains the new paragraph and both quoted lines.

## Branch review and backlog

- Full census was completed on MAIN: 138 repository branches; 30 miner branches (26 `archive-miner/*`, 4 `archive-miner-*`); 0 newly discovered, 0 advanced, 0 missing.
- Main HQ and August Reunion checkpoints/site-candidate handoffs were rechecked. This Shiki subcandidate is integrated; the family is **not** marked exhausted. Main HQ remains at 14/47 file-level handoffs, with accepted A/B remainder still `unknown_not_certified_not_zero`.
- August Reunion's Run28 Momo/Anansa/Fire Legacy material was already integrated; no duplicate was added. Source/media holds remain individually blocked.
- Additional anti-starvation review: `archive-miner/all-characters-hr-20260828` at `c3286ce44de49c8bfc9c779da4f09ee353c5d5c3`. Checkpoint-first partial recovery read Run109 findings, receipts, rabbit holes, site candidates, coverage/exhaustion ledgers and manifest. Run109 closes 100/100 comprehensive HR quarries at the current archive boundary and makes no new public-bio recommendation. The branch's null consumed cursor remains open because its full merge-base baseline has not been reviewed; no other integrator's pending candidates were published.
- Club-Only 2021–2026 and Club-Only 2020 checkpoints were rechecked. Their current heads remain consumed; no new delta or consumed-SHA change.
- No miner consumed SHA advanced in this run.

## Remaining work

- Main HQ: 14/47 file-level handoffs remain; distinct accepted A/B remainder is not certified zero. Continue one candidate at a time; keep exact media and unresolved-parent/identity holds blocked.
- August Reunion: keep the family open until every accepted A/B candidate has a concrete disposition and every source-only hold is either cleared by approved accessible media or explicitly source-blocked.
- All Characters HR: six null-cursor branches remain globally pending; this branch is one of them and is still overdue for a full baseline review.


## MAIN final verification — Run390

- MAIN publishing commit `98e4da4ba46648184296aced791f0a68a99e1618` is live. Production run `46731424238`, job `142943527689`, completed successfully; Cloudflare's live production marker matched the exact Git commit. Deployment URL: `https://07bb1a1e.underlords.pages.dev`.
- Build verified 306 pages, 307 generated HTML pages, 10,549 internal hrefs, and 132 public person Markdown bodies. Core stories, Illien, Club-Only, archive images, and historical reader-debt checks passed.
- The prior Main failure (run `46728838935`) was fixed in `98e4da4`: WIKI-only `/characters/cele/` was removed from the MAIN Cele ledger row; MAIN retains `/people/celeana/` and WIKI owns `/characters/cele/`.
- Shiki's MAIN reader text was already live at content commit `304a0d187e3f82785049c05e00705c8b0cbc1b1d`; the later `98e4da4` deployment includes the verified cross-surface ledger correction without duplicating prose.


## Branch backlog census — Run390

- **Review-overdue (9):** `archive-miner-photo-submissions-2021`, `archive-miner/all-characters-hr-20260828`, `archive-miner/aug-2026-living-ensemble-hourly`, `archive-miner/backroom-deals-2026-08-24`, `archive-miner/birthdays-pr-vc-deep-2026-08-24-2325`, `archive-miner/daycare-2020-2026-hourly`, `archive-miner/louvre-ai-art-athenaeum-other-games-hourly`, `archive-miner/main-hq-hourly`, `archive-miner/whiskey-longitudinal-hourly`.
- **Delegated publication (11):** `archive-miner-wall-hourly-20260824`, `archive-miner/chat-2026-08-19-1857-a634`, `archive-miner/chat-2026-08-19-2252-pr-slice-character-7f31`, `archive-miner/chat-2026-08-19-2312-b7d4`, `archive-miner/chat-2026-08-24-2252-pr-slice-character`, `archive-miner/chat-pr-handoffs-2026-08-24-2300`, `archive-miner/chat-pr-slice-character-e18c-hourly`, `archive-miner/meems-2020-2025`, `archive-miner/mugen-person-first-20260828-tmp`, `archive-miner/slice-2020-2021-20260824-2325`, `archive-miner/slice-z90-final-2026-08-24-2325`.
- **Null consumed cursor (6):** `archive-miner/all-characters-hr-20260828`, `archive-miner/backroom-deals-2026-08-24`, `archive-miner/birthdays-pr-vc-deep-2026-08-24-2325`, `archive-miner/daycare-2020-2026-hourly`, `archive-miner/louvre-ai-art-athenaeum-other-games-hourly`, `archive-miner/whiskey-longitudinal-hourly`. The All Characters branch received a partial checkpoint-first review only; its null cursor remains open.
