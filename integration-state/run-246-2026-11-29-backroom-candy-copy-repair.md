# Run 246 — BACKROOM / Candy Cast identity copy repair

**Date:** 2026-11-29 local / 2026-11-30 UTC  
**WIKI branch:** `main`  
**Source branch:** `archive-miner/backroom-deals-2026-08-24`, HEAD / consumed `9c143a7c146af4fc90de4b258bee1c848a2818a0`

## WIKI reader change

- Changed only `src/data/dossier-snapshots/candy.md`.
- Kept the Cast dossier structured: the canonical alias `— Luna` belongs to Candy and is distinct from HyaLuna. The exporter-timing limitation is backstage in `antiFanon`; the dossier does not infer a dated transition.
- No copied MAIN biography prose, no new Episode, no second WINTER scene, and no image/maker/subject attribution.
- Source candidate: `archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-61.md#Candy — front door to WINTER`; supporting findings/receipts in Pass61.
- Candy receipts: `834467359061311498`, `834467816999616563`, `834467865012076604`, `919512145027301406`.

## Complementary MAIN change

- MAIN `src/content/people/candy.md` was resynthesized into a person-first biography with behavior-based headings and `Petty Crimes`; visible archive-report/caveat prose was removed.
- MAIN reader commit `ad08a4eea2c8d08232a186f42a642aa03399da39` is included in exact live production commit `51fa9f70621ed4bb00af9d7eb8194b0433701513`, workflow [46331543565](https://github.com/bossmugen/underlords/actions/runs/46331543565), job `141562275632`, SUCCESS. The live marker matched exact commit `51fa9f70621ed4bb00af9d7eb8194b0433701513`.
- MAIN verification: task/source/canon checks passed; Astro built 305 pages; dist checks confirmed 132 substantive public person Markdown bodies and 10,481 internal hrefs across 306 generated HTML pages; 47 integration-ledger entries verified.
- Initial MAIN workflow `46330298616` failed on a pre-existing Dean ledger visibility enum `PUBLIC TEXT ONLY`; the field was normalized to `PUBLIC` in the subsequent ledger commit. The text-only restriction remains in the entry's notes/canon locks. Final run above passed.

## WIKI build and current Pages deployment

- WIKI reader commit: `18f0f3a055822ac7d733a51d2069d32a6223eca1`.
- The current WIKI main head is `b6c2ef4c61f0184e6f7d9d03e086ea233907bacd`, seven commits after the reader commit. The intervening changes are metadata/report/ledger files only; the Candy dossier remains in the current build.
- Build [46331094585](https://github.com/bossmugen/underlords-wiki/actions/runs/46331094585), job `141560834723`, SUCCESS: 657 pages built; built-site audit passed with 657 HTML files and 26,600 internal references.
- Pages deploy [46331094581](https://github.com/bossmugen/underlords-wiki/actions/runs/46331094581), deploy job `141561013234`, report job `141561082626`, SUCCESS. Deployment log reports `preview=false`, environment `https://bossmugen.github.io/underlords-wiki/`, exact `pages_build_version=b6c2ef4c61f0184e6f7d9d03e086ea233907bacd`.
- The reader commit `18f0f3a055822ac7d733a51d2069d32a6223eca1` is an ancestor of this current live Pages version.

## Reconciliation and remaining debt

- Panda/Eos WALTZ receipt `864701966230880266` and Candy WINTER receipt `919512145027301406` were already represented on both readers. No duplicate prose or relationship claim was added.
- Pass58 Akariel/Zyrcant remains split under hard user canon. Pass59 Nelph/Kahoot and Pass60 Moments side-door are already represented.
- BACKROOM remains open: 57/60 file-level handoffs dispositioned; 3 exact-media holds remain (Cen original media receipts `896927530597097533`, `900473087999496212`; Celeana trigger image `850499110141558814`, `850498788299636747`; Tae roach screenshot `870839877246275625`, `870839877002993684`). Separate Pass36 `IMG_8410.png` (`973675315169738804`), unavailable `6 war room.zip` bytes, and Pass53/55/56 Officers Only material remain blocked/withheld. Accepted A/B remainder remains unknown/not certified/not zero.
- Full census: 138 remote refs; 30 active miner branches (26 slash / 4 hyphen); 51 tracked identities; 21 historical refs absent; 0 new/advanced/stale; 5 review-overdue. Pending-publication owners remain Photo Submissions, QOTD/Officers, August Reunion, and Main HQ; BACKROOM remains pending reconciliation.
- Anti-starvation/recovery: QOTD/Officers checkpoint-first review; Club-Only 2021–2026 and Club-Only 2020 recovery checkpoints reread. All reviewed HEADs already equaled consumed SHAs. No consumed SHA advanced; no miner branch merged.
