# UL WIKI Integrator — 2026-12-23 13:40 PST

Shared reconciliation report: [MAIN run 2026-12-23 13:40](https://github.com/bossmugen/underlords/blob/master/archive-intake/INTEGRATOR_RUN_2026-12-23_1340.md).

## WIKI current state
- Publishing branch: `main`; HEAD at review: `e71e9e1aa83fd19fa8f93f22966a7a07b5ad4ede`.
- Re-read `INTEGRATION_STATE.md` and probed expected Cast/Episode reader paths. `src/data/character-biographies-snow.ts`, `src/data/integrator-episodes.ts`, and `src/content/people/snow.md` are absent (404).
- No WIKI reader source tree is available in the current publishing snapshot. No Cast/Episode file can be safely edited or built; no WIKI build/deployment is claimed.

## Cross-surface reconciliation
- August Reunion's seven text-safe candidate beats are already represented in MAIN. The WIKI reader surface cannot currently be compared at the page level because its source tree is absent.
- Main HQ's 16 cumulative candidate sections were checked against MAIN: fifteen have reader coverage; Gabu / Health Mafia remains source-blocked pending exact May 2024 message IDs and full speaker chain. Yelik's current person page is already present; do not duplicate it.
- MAIN's latest verified reader repair is Snow's April 11, 2020 lobby action-helper explanation, folded into `src/content/people/snow.md` (receipt `698730571290902569`, commit `21a9717e6ded64f16dc873785e146294009550c7`). Do not mirror that prose verbatim. When the approved WIKI tree returns, create a structured Cast/episode treatment in WIKI's own voice.
- No WIKI reader paths changed. No WIKI-only publication.

## Holds
- WIKI Cast/Episode source tree restoration from an accessible, approved backup.
- August visual-only candidates remain separately source-blocked.
- Gabu Health Mafia receipt/speaker-chain dependency remains open.
- No miner consumed SHA advanced in this pass.
