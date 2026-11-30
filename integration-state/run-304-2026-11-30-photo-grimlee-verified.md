# Run304 — Photo Submissions / Grimlee Cast narrative verification



## Run304 — Photo Submissions Grimlee Cast narrative verified (2026-11-30)

- **Source candidate:** `archive-miner-photo-submissions-2021` → `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates-hourly.md#Grimlee was quietly in this thing for months`.
- **Receipts:** `864030989507624960` (WALTZ, Jul 11), `872752786582937600` (DUSK TIL DAWN, Aug 5), `878410496716443678` (POPSTAR, Aug 20), `917748209730875403` (WINTER, Dec 7). All four posts are under `father.grim` and blank-captioned.
- **MAIN:** no reader edit. `src/content/people/grimlee.md` blob `df1561650dad152f7cd948904cf3d7cc7748b744` and `src/lib/photo-submissions-overrides.ts` blob `aa7a5475b55c1adcb8b5433f8ad49870f6f1cbd9` match the previously deployed reader commit. Exact MAIN production run `46528861976` / job `142237107520` deployed commit `72716b3eeb686af7abd1bfb2b3c4cc721c6b9121` and confirmed its live marker.
- **WIKI reader paths:** `src/data/character-biographies-grimlee.ts` and `src/data/character-page-data.ts`; reader source commit `7a9a529fc17de175998606a2e36b8be1c780acea`. The existing structured dossier and Episode `grimlee-four-rounds-no-caption-2021` were retained; the Cast route now has its own person-first narrative and uses `Petty Crimes` for the four empty caption fields.
- **Verification:** Build run `46531587920` / job `142246621146` SUCCESS. Pages run `46531587950` SUCCESS; deploy job `142247094890`, report job `142247214584`, `preview=false`, exact Pages version `0b7d1edbba342ed0a9fb0454a7cb6de40fdbb412`. Artifact `15432401929`, SHA-256 `78dcab3a7d2e2e77c5cb5c19e0f8ab17cca0d141135e49f6373326bab2b07866`; nested `./characters/grimlee/index.html` (13,056 bytes) contains `THE RETURNING NAME IN THE QUEUE`, `Petty Crimes`, `Caption budget: zero`, and all four round labels. Candidate disposition: `integrated_verified`.
- **Why WIKI-only:** MAIN already owns the richer person-first biography; WIKI owns the structured Cast narrative. No identical prose was mirrored. No new Episode, no image binary, no pronoun inference, and no MADE BY / CAPTURED BY / FEATURING credit.
- **Prior failed output corrected:** artifact from Pages run `46530256321` contained the route but rendered the dossier fallback. This new artifact contains the narrative; the earlier success claim remains explicitly superseded by the actual output audit.
- **Photo family remains OPEN:** 28/28 named candidate files classified; 34/34 headings dispositioned (14 reader-covered / 16 workflow-verified / 3 source/provenance-blocked / 1 superseded); 0 unrepresented file-level text-safe A/B in the classified set; 2 aggregate handoffs still open; distinct accepted A/B remainder unknown / not certified / not zero. Source holds remain separate; do not mark the family exhausted or advance the Photo miner consumed SHA (`d45d441feca0110e9495f49b13df9666982bb45c`).
- **Branch census / anti-starvation:** 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`) across 138 repository branches. Ten remain overdue/backlog: all-characters HR, August reunion, Backroom Deals, Birthdays/PR/VC, Daycare, Louvre/AI Art, Main HQ, Whiskey, Photo Submissions, and Wall. Backroom Pass61 checkpoint-first partial review found Panda/Eos WALTZ and Candy Lobby→WINTER already covered; War Room 2022–2023 remains blocked because `6 war room.zip` backing bytes are unavailable. Club-Only 2021–2026 checkpoint recheck found no delta; its consumed SHA remains current.
- **Unresolved / held:** Photo's two aggregate handoffs and unknown accepted A/B remainder; three source/provenance-blocked headings; one superseded heading; uninspected image binaries and unsupported media credits. Backroom's three exact-media holds, separate Pass36 image, unavailable War Room ZIP, and Officers Only Pass53/55/56 material remain blocked/withheld. No branch was merged.


## Cross-branch review

- Club-Only 2021–2026 checkpoint-first continuation: branch HEAD and consumed SHA remain `e45fb11c9239e236231bb65645dfd0285bc0078b`; eleven A/B locks and RH-001–010 remain unchanged; no raw archive re-mining and no cursor change.
- Backroom Deals anti-starvation partial review: branch HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`; root checkpoint, Pass61 site-candidates/findings/receipts, rabbit-holes, and manifest read. Panda/Eos and Candy candidates are already represented; no duplicate reader prose. Keep null consumed cursor because one-time merge-base baseline remains incomplete.

## Publication status

- MAIN reader paths changed: none.
- WIKI reader paths changed in prior reader commits: `src/data/character-biographies-grimlee.ts`, `src/data/character-page-data.ts`.
- Candidate-level disposition: integrated_verified.
- Family-level disposition: pending_publication / review_overdue; not exhausted.
