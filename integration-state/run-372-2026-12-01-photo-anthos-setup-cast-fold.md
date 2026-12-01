# Run 372 — Photo Submissions: Anthos setup work in the WIKI Cast story

Date: 2026-12-01

## Source and candidate

- Miner branch: `archive-miner-photo-submissions-2021`, HEAD / last consumed SHA `d45d441feca0110e9495f49b13df9666982bb45c`.
- Candidate handoffs: `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates-hourly.md#Ren and Anthos have a tiny repeat assembly line` and `#Anthos keeps turning the formatting into an actual launch sequence`.
- Supporting source: `site-candidate-2026-08-26-2010-photoshoot-launch-genealogy.md`, `receipt-index.md`, and WIKI `src/data/dossier-snapshots/anthos.md`.
- Receipts: `796489628907208704`, `796493388856688670`, `796495347044057098`, `810917283755982878`, `810917505274347530`, `854028905735520266`, `854028993870954508`, `854029437342056510`.

## Reconciliation

MAIN `src/content/people/anthos.md` and `src/content/people/ren.md` already carried the shared January/February setup and the March/June launch routine. WIKI's structured Anthos dossier also had the claims, but the visible Cast narrative only had a generic Photoshoot summary. This was a WIKI reader-completeness gap, not new A/B lore.

## Reader change

Expanded the existing Photo Submissions paragraph in `src/data/character-biographies-anthos.ts`. The prose now shows Anthos's practical rhythm: her January 6 Example Photos block, Ren's second block, Anthos's Official Submissions divider eight minutes later, the February 15 repeat 53 seconds after Ren, then the March FLOWERS notice and June STALKER example-pack launch. No new Episode or formal Photoshoot title was created. No image description or maker/captor/featured-person attribution was added.

## Verification

- Reader commit: `fc473615046a14fd0d458cda195e4d2d3babd16a`.
- Astro build: run `46711906578`, job `142873378750`, SUCCESS.
- GitHub Pages: run `46711906385`; build job `142873496991`, deploy job `142873875499`, report job `142874110261`, all SUCCESS; production check target `https://bossmugen.github.io/underlords-wiki/`.
- Artifact: `15523796509`, SHA-256 `26d431d37e31ffdc07ad951592477fb9c47d7f27ea0c2faaef2b08d9b7ae4a4b`.
- Built output: 670 HTML pages, 26,473 relative internal hrefs. `characters/anthos/index.html` contains the new paragraph and all five checked markers: “small setup rhythm”, “Official Submissions for photos”, “fifty-three seconds”, “March 8–14 window”, and “three STALKER examples”.

## Backlog and boundaries

- MAIN reader pages unchanged; no duplicate prose.
- Photo Submissions remains open: 28/28 named candidate files classified; 34/34 headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B; 2 aggregate handoffs open; accepted A/B remainder unknown/not certified/not zero.
- Held: winner→poster bridge; missing parents `835940038549569627` / `872535327926009928`; inaccessible media `835598011547516950` / `850373606083919892`; absent rules/tips exports; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel audience/visibility; unsupported media credits.
- No consumed SHA advanced. The Photo branch was already consumed through HEAD; the other reviewed branches retain their existing cursors.


## Metadata guard repair and final Pages verification

The first WIKI metadata commit 1ae47d405390fd0d2b512c3a900f9c4fa76593cc failed its integration-ledger guard (Build 46713203675 / Pages 46713203742). Exact error: “Integration ledger entry is missing id, status, or files.” Astro compilation itself had succeeded; the new row omitted the required files array. The ledger-fix descendant 383b5b25c4e06f4e27b1c7e0656254a87b6698ef added files=[src/data/character-biographies-anthos.ts] and the Cast route. Build 46713453681 / job 142878985261 and Pages 46713453778 (jobs 142878984039, 142879325545, 142879481594) all succeeded. Final artifact 15521813679, SHA-256 22c863ac4f01957e850c0fd57ecc4baf22c6bc239bf9f11bc71ac3c21897c2f7; 670 HTML pages. Re-inspected characters/anthos/index.html; all five narrative markers are present. The candidate is marked integrated_verified only after this repair and deployment.
