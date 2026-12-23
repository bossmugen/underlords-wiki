# UL Site + Wiki Integrator — 2026-12-22 15:58 PST

## Census
- MAIN repository: 139 branches; 30 miner branches (26 `archive-miner/*`, 4 `archive-miner-*`).
- Both branch-list pages exhausted; all 30 exact miner heads refreshed.
- 0 newly discovered, 0 advanced since the prior census, 0 missing tracked refs.
- 9 miner branches remain `review_overdue`; 5 retain null consumed baselines; 11 are marked publication-delegated in the state inventory.
- Exact current heads are persisted in `archive-intake/INTEGRATOR_BRANCH_STATE.json`.

## Assigned Photo Submissions family
- Branch: `archive-miner-photo-submissions-2021`
- HEAD / last_consumed_sha: `d45d441feca0110e9495f49b13df9666982bb45c` (unchanged).
- Intake root: `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/`
- Read checkpoint first; then cumulative `site-candidates.md` / `site-candidates-hourly.md`, both 2026-08-26/27 integrator handoffs, 2026-10-30 exhaustion handoff, integration-state, manifest, findings, open questions, receipt index, people addendum, and early-repeat candidate.
- 28 named candidate files / 34 headings remain dispositioned: 16 reader-covered, 14 workflow-verified, 3 source/provenance-blocked, 1 superseded. No unrepresented text-safe A/B file-level candidate found. Two aggregate handoffs remain open; accepted A/B remainder is still unknown / not certified / not zero.
- Latest new named chronology candidate is `site-candidate-2026-08-27-0010-early-repeat-entry-context.md`: LEXI / Laila / Miihi entry context. It is already represented in MAIN's Photo Submissions reader synthesis and WIKI's structured Cast/dossier material; no duplicate paragraph or episode warranted.
- HamitteY's Jan.17 self-ID → Flowers sequence, LEXI's LoliParadise/S8 status boundary, Laila's attended Lobby onboarding, and Miihi's earlier Lobby entry point are already integrated. Prior corrections for Dean/Beansprout, ACORYUIE/Juniper, Lilly, Ten, Nhou, and the other listed cohorts remain covered.
- MAIN reader path most recently repaired for this family: `src/lib/photo-submissions-overrides.ts`, commit `60ae56364391eb3807001f4d6bf55214d3f833b0`. Production run `51156671683` succeeded and exact live-marker check passed. Later MAIN production run `51186972149` succeeded on `d09071bc26c58f83167e30dd5fbaaa2b95ea4e7e`; its deployment job `158095929087` passed the verify/build/deploy/live-confirm step. The latest MAIN master metadata commits do not alter public reader sources.
- WIKI reader paths unchanged; no new WIKI content gap found. Current WIKI main before this report: `cc5dd937cfeb575385a614b2201b16832054dc52`; Build `51192235035` and Preview `51192234962` succeeded. Preview is not represented as a production deployment.
- Exact holds: winner→poster `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; inaccessible originals `835598011547516950` / `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits.
- No consumed SHA advanced. Keep this family open and `review_overdue`; do not certify exhaustion of publication backlog.

## Anti-starvation
- `archive-miner/club-only-2021-2026-hourly`: checkpoint re-read at HEAD `e45fb11c9239e236231bb65645dfd0285bc0078b`. Eleven locked A/B findings and RH-001–010 remain; target-room retrieval-locality blocker remains. No raw archive re-mining, no new delta, no cursor movement. Full accumulated backlog review remains open.
- Other overdue branches remain named in the branch-state inventory: `archive-miner/aug-2026-living-ensemble-hourly`, `archive-miner/backroom-deals-2026-08-24`, `archive-miner/birthdays-pr-vc-deep-2026-08-24-2325`, `archive-miner/daycare-2020-2026-hourly`, `archive-miner/louvre-ai-art-athenaeum-other-games-hourly`, `archive-miner/main-hq-hourly`, `archive-miner/whiskey-longitudinal-hourly`, plus the two recovery targets above.

## Publication decision
No new reader-facing edit was safe this pass: the classified Photo text candidates are already represented, while the remaining open material requires missing reply parents, inaccessible original binaries, a winner-to-poster bridge, event visibility, or supported media attribution. This is a no-gap result for the classified file-level set, not a zero-backlog or family-exhaustion claim.

## Commits / verification
- MAIN branch-state census/reporting update only; no new MAIN reader source changed.
- WIKI report-only; no WIKI reader source changed.
- No miner branch merged; no consumed SHA advanced.
