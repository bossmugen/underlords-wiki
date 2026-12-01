# Run339 — Photo Submissions: Quiet profile spines

Date: 2026-12-01

## Source and reconciliation

- Miner: archive-miner-photo-submissions-2021, HEAD / consumed SHA d45d441feca0110e9495f49b13df9666982bb45c.
- Intake: archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/.
- Exact candidate: site-candidate-2026-08-26-2310-quiet-profile-spines.md.
- Receipts: Acoryuie Colors 829140715128094720, Acoryuie Mafia 835675459324870656, Lilly Lonely 811708075354226768, Ten Lonely 811388130233679872.
- Dedupe result: MAIN already had all three person-first beats; WIKI structured dossiers already had all three; the visible WIKI Cast narratives were missing Lilly and Ten. Acoryuie was already covered by the WIKI dossier, so no duplicate module was created.

## Reader work

- WIKI src/data/character-biographies-lilly.ts: added Lilly's uncaptioned Lonely entry to her existing social-style narrative; active lilly-run1306 wrapper inherits the updated base sections.
- WIKI src/data/character-biographies-ten.ts: folded Ten's February Lonely entry into his existing archive-defendant / April recognition arc.
- MAIN unchanged: src/content/people/acoryuie.md, src/content/people/lilly.md, and src/content/people/ten.md already carry the relevant chronology.
- Existing structured WIKI dossiers and Episodes retained. No duplicate Episode, no mirrored MAIN paragraph, no image description, and no unsupported MADE BY / CAPTURED BY / FEATURING attribution.

## Verification

- WIKI reader commit: 9ae80df27b300b9224fa870300a0bd21605bbaaf.
- Astro build: https://github.com/bossmugen/underlords-wiki/actions/runs/46605413948, job 142496828607, SUCCESS. npm run build runs sync:dossiers, audit:site, astro build, and audit:built.
- GitHub Pages: https://github.com/bossmugen/underlords-wiki/actions/runs/46605413918, build 142496827533, deploy 142497055524, report 142497177552, all SUCCESS.
- Artifact: 15466155389, SHA-256 0715485b49c53dec6d12742b5e8de0add4f79d31efef52df7e201d0709745d85, built from the exact reader commit. Commit statuses wiki-build and wiki-preview both SUCCESS.
- Local clone/build was unavailable because the runtime could not resolve github.com; repository Actions performed the build and built-site audit.

## Backlog and branch accounting

- Photo family remains open: 28/28 named files classified; 34/34 headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); two aggregate handoffs remain open; accepted A/B remainder remains unknown/not certified/not zero.
- Daycare was checkpoint-first reviewed at HEAD 8817bf01eb43a2d0553bae20bf8339b76cc2cd5c; checkpoint says quarry exhausted at the current source boundary. Remaining candidate family stays with its owner; no consumed SHA advance because the branch baseline remains null.
- Club-Only 2021–2026 and 2020 checkpoints were re-read at consumed HEADs; no new delta. No miner branch merge.
- Full census: 30 active miners / 138 remote branches; 26 slash-style, 4 hyphen-style; 0 new, 0 advanced, 0 missing. Nine overdue: photo-submissions, all-characters, Aug living ensemble, backroom, birthdays, daycare, Louvre, Main HQ, Whiskey. Eleven delegated pending-publication branches remain with their owners.
