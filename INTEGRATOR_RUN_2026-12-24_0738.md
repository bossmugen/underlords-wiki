# UL Site + Wiki Integration — 2026-12-24 07:38 UTC

## Census and intake
- Main-site miner census: 30 matching branches (26 slash-style, 4 hyphen-style) across 139 repository branches; all 30 exact heads were refreshed in the current census snapshot at 2026-12-23 23:33 PST. No new refs, advanced heads, or missing tracked entries.
- Assigned family reviewed directly on miner branches:
  - `archive-miner/aug-2026-living-ensemble-hourly` @ `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`: root checkpoint, Run28 overlay, cumulative site candidates, Run28 candidate handoff.
  - `archive-miner/main-hq-hourly` @ `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`: checkpoint, cumulative findings, cumulative site candidates, Run30-era candidate handoffs.
  - Anti-starvation continuation: `archive-miner/club-only-2021-2026-hourly` @ `e45fb11c9239e236231bb65645dfd0285bc0078b`: checkpoint, findings, site candidates, rabbit holes. Its eleven locked A/B findings and RH-001–010 remain with their separate publication owner; target-room JSON retrieval locality remains the blocker.

## Reconciliation
- August Run28 Momo / Anansa / Fire Legacy prehistory is already represented in MAIN Momo biography; do not duplicate.
- Main HQ's Snow `pokeofficer`, Snow Facebook-meme prehistory, Ren police cards, Noether/HamitteY `hamcito`, Noether return/food-name material, Anayss coffee, Ren/Snow Fountain of Youth, Kaede return, Rummy BLING exam and Rummy/Cookie/Tofu stink-off are represented in canonical MAIN person/story owners. The stink-off image remains separately source-blocked; text is published.
- Main HQ Gabu Health Mafia still lacks exact message IDs/full speaker chain; Mugen/Sye Plutonian lacks exact carrier receipt; Yelik's Sniper-specific receipt remains source-blocked with raw HQ transcript/ZIP unavailable.
- August Reunion remains open: central 25/27 vs branch-note 26/27 discrepancy preserved; accepted A/B remainder unknown_not_certified_not_zero. Media/identity source holds remain.
- Club-Only anti-starvation review found no new branch delta and no new cross-owner reader publication.

## Reader publication repair
- MAIN copy repair: `src/pages/lore/old-man-snow.astro`, commit `84898ca2d3037b90db6f9585a3f557e016a1a8d4`.
- Replaced the explanatory age disclaimer with a character-led line: “By the reunion, the room had stopped using calendars. Snow still knew how to keep the prosecution supplied.”
- Exact-master production workflow: [51537735961](https://github.com/bossmugen/underlords/actions/runs/51537735961) — completed successfully: exact-master production workflow 51537735961 finished SUCCESS at 2026-12-24 07:39:32Z; the workflow's Verify + deploy exact master step passed, including the live-commit confirmation. [Workflow](https://github.com/bossmugen/underlords/actions/runs/51537735961).
- WIKI reader paths changed: none. The current `main` tree contains 27 files, all integration-state/run reports; it has no `src/` reader tree. No stale historical reader snapshot was copied and no WIKI build/deploy is claimed as reader parity.

## Consumption and outstanding work
- No miner consumed SHA advanced: all reviewed branch heads already equal their recorded consumed SHA; the bounded Club-Only continuation did not complete a new delta review.
- August + Main HQ remain open, not exhausted. Remaining candidate count is unknown_not_certified_not_zero; the 25/27 vs 26/27 August and 14/47 vs 15/47 Main HQ accounting differences remain unresolved.
- WIKI's missing reader-source tree is a separate publication blocker. Do not create a replacement from stale snapshots without an approved reconciled source.
