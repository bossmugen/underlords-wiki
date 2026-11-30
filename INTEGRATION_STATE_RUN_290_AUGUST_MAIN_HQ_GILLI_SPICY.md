# WIKI Integration Run 290 — 2026-11-30 — Main HQ Gilli / Spicy Hotpot

## Source and review

- Direct miner branch: `archive-miner/main-hq-hourly`, HEAD / last-consumed SHA `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`. Read its `checkpoint.md` first, then the handoff `archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-0545.md` and `hourly-findings-2026-08-25-0545.md` directly on that branch.
- Gilli / Spicy receipts: `832127093286502400`, `832127117155893269`, `885376581143519263`, `885376660394881024`, `889015818749366282`, `889016098341666816`; hydration reminder `845753541066489926`.
- The 28-mention message landed about 66 seconds after Gilli's 13.9 MB screen recording. No stored Reply edge connects the posts; the public narrative preserves the suspicious timing without declaring retaliation as fact. Both attachments remain uninspected and are described only as POSTED BY their respective accounts.
- Additional assigned-family recheck: `archive-miner/aug-2026-living-ensemble-hourly`, HEAD / last-consumed SHA `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`. Read its checkpoint, Run28 checkpoint overlay, Run28 site candidates and findings. The already-integrated Momo / Anansa / Fire Legacy material was not duplicated.
- Anti-starvation continuation: re-read `archive-miner/club-only-2021-2026-hourly` checkpoint at HEAD / last-consumed SHA `e45fb11c9239e236231bb65645dfd0285bc0078b`. Eleven locked A/B findings remain unchanged; target-room retrieval is still source-locality blocked. No raw archive was re-mined.

## Cross-surface reconciliation

- MAIN `src/content/people/gilli.md` already carries the person-first Spicy Hotpot / notification-avalanche story, the 28 mentions, and Gilli's mock hydration threat.
- WIKI `src/data/dossier-snapshots/gilli.md` already contains the structured Cast claim and exact source IDs. The missing layer was the lived relationship in the visible Cast biography.
- Added a WIKI-only narrative section to `src/data/character-biographies-gilli.ts`: **SPICY HOTPOT KNOWS WHAT IT MEANS TO BE SUMMONED**. It folds the April/September Wall summons, Spicy's recognition of the recurring routine, the 28-ping avalanche, Gilli laughing along, and the earlier hydration threat into one relationship read.
- No new dossier claim or Episode was created: this is a relationship/personality beat, not a separate plot episode. MAIN prose was not changed because its existing biography already owns the full narrative.

## Dedupe and holds

- Ansun's Wall-of-Fame boast and Moon's lunar-omniscience line from the same 05:45 handoff are already represented on their canonical MAIN/WIKI owners.
- Tofu's `I'll fucking do it again too` callback remains receipt-pending: the underlying offense is not recovered, so no complete incident was published.
- The separate Rummy light-mode handoff `site-candidates-2026-08-25-0445.md` was not changed in this pass. MAIN already narrates the full multi-year Rich campaign; the WIKI narrative has its earlier portion and still needs a separate candidate-level completion check for the 2024 dark-side / BONK ending.
- Main HQ's Gabu Health Mafia speaker/message chain and the Mugen/Sye Plutonian exact message ID remain blocked. Raw HQ transcript/ZIP bytes remain unavailable in this reader runtime. These are narrow holds, not a reason to withhold the text-safe Gilli scene.

## Verification

- WIKI reader commit: `6f026bf348016c39a676ab780e3f2f497717dba1`; path: `src/data/character-biographies-gilli.ts`.
- **Build Underlords Wiki** run `46492424445`, job `142108254810`: SUCCESS. The workflow ran `npm run build` = `sync:dossiers` + `audit:site` + Astro build + `audit:built`; 119 committed dossiers / 82,027 narrative words / 1,177 receipt claims; site audit passed with two warnings; 662 pages built; built-site audit passed 662 HTML files and 26,833 internal references.
- **Deploy Underlords Wiki Preview** run `46492424644`: build job `142108254810`, deploy job `142108602057`, report job `142108917762` all SUCCESS. Deploy log explicitly used `preview=false`; `pages_build_version=6f026bf348016c39a676ab780e3f2f497717dba1`; artifact `15411184748`; public URL `https://bossmugen.github.io/underlords-wiki/`.
- A local clone was attempted, but the shell could not resolve `github.com`; no local build is claimed. GitHub Actions supplied the source, Astro, and built-output verification.

## Backlog and consumption

- Main HQ: this handoff is now classified (four text-safe items already reader-covered or integrated; Tofu held receipt-pending). **20/47 file-level handoffs remain**. This is a handoff-file count, not a distinct accepted A/B count; the distinct A/B remainder remains unknown / not certified / not zero.
- August Reunion: central inventory remains 25/27 while the branch note says 26/27; preserve the discrepancy until a candidate-by-candidate reconciliation resolves it. Neither family is closed.
- Full census: 138 repository refs; 30 active miner branches (26 `archive-miner/*`, 4 `archive-miner-*`); 0 newly discovered, 0 missing, 0 advanced. All 30 `last_seen_sha` values were refreshed before review.
- Additional anti-starvation review: `archive-miner/daycare-2020-2026-hourly` at HEAD `8817bf01eb43a2d0553bae20bf8339b76cc2cd5c`; read checkpoint first, then the final 2026-09-22 10:02 findings/receipts/people/rabbit-holes/site-candidates/integration-state handoffs. The quarry is exhausted; Gilli's probable paid voice-effect/VC tinkering remains delegated to the Daycare owner. No WIKI reader edit. Its one-time null-cursor baseline remains incomplete, so `last_consumed_sha` stays null and status remains `review_overdue`.
- No miner branch was merged or cherry-picked. Main HQ, August, and Club-Only were already at consumed HEADs; Daycare remains a partial baseline review with null consumed cursor. Publication debt is tracked separately from branch consumption.


## Anti-starvation review — Daycare

- Branch `archive-miner/daycare-2020-2026-hourly`, HEAD `8817bf01eb43a2d0553bae20bf8339b76cc2cd5c`; root checkpoint plus final 2026-09-22 10:02 handoff files were read. The probable paid voice-effect / VC tinkering candidate remains delegated to the Daycare owner; no WIKI page change. The historical null-cursor baseline remains incomplete; do not advance `last_consumed_sha` from this partial review.


## Club-Only recovery — SC-010 Gilli → Rummy “Tummy”

- Source: `archive-miner/club-only-2021-2026-hourly` → `site-candidates.md` SC-010 and `deep-mining-receipts.md`; receipts `837428937562914868`, `1079094153176154202`, `1217489651124797560`.
- MAIN `src/content/people/rummy.md` already tells the multi-year nickname story. WIKI-only reader repair: `src/data/dossier-snapshots/rummy.md` now has a structured relationship claim and anti-fanon boundary; `src/data/character-biographies-rummy.ts` now folds the three-year callback into one relationship section. “Tummy” remains Gilli's recurring nickname, not a canonical alias.
- Reader commit `4616e523b81c48468cc8d429134dba0399054b7c`; build `46494570569` / job `142115863955` SUCCESS; Pages `46494571070`, deploy `142116182772`, report `142116349130` SUCCESS; `preview=false`; exact pages build version matched; artifact `15413771449`.
- SC-010 integrated; remaining ten candidate slots still need cross-surface disposition. No miner branch merge or consumed-SHA advance.


## Club-Only 2020 sibling recheck

- Re-read `archive-miner-clubonly-2020-hourly` root checkpoint at HEAD / consumed `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`. No new delta; Danny/Carlene/B-chan and Feli↔Mugs remain with the separate 2020 integrator. Feli↔Mugs still needs item-level/pinned-artifact evidence; `.z02–.z07` remain unavailable. No WIKI reader edit, no raw archive re-mining, no cursor change. The 2020 sibling remains separate from the complete 2021–2026 corpus.


## Main HQ recovery — 04:45 Rummy / Rich dark-mode probation

- Source: `archive-miner/main-hq-hourly` → `site-candidates-2026-08-25-0445.md` / `hourly-findings-2026-08-25-0445.md`; receipts `877716913311064064`, `1037522036379111447`, `1037540309510393906`, `1050948571643515000`, `1294301478542118923`, `1294333582164234321`, `1294496149339635733`.
- MAIN `src/content/people/rummy.md` already had the full 2021–2024 Rich campaign. WIKI-only completion: `src/data/character-biographies-rummy.ts` now carries the 2024 dark-side / “months ago” / `:BONK:` ending; `src/data/dossier-snapshots/rummy.md` now records the full multi-year enforcement bit and its non-continuous-use boundary.
- Reader commit `4a85c572e9d9baa6ab22bf7dc76962268d29ffd0`; build `46495697423` / job `142119900583` SUCCESS; Pages `46495697407`, deploy `142120262782`, report `142120458286` SUCCESS; `preview=false`; exact pages build version matched; artifact `15413592850`.
- The other four 04:45 subcandidates were already covered; the handoff file is now dispositioned. Main HQ file-level handoffs: **19/47 remain**; distinct accepted A/B remainder remains unknown / not certified / not zero.
