# Run254 — BACKROOM Pass60 Ephxs / Reiinnaa WIKI biography-route repair

Date: 2026-11-29 (America/Los_Angeles)

## Branch and intake reviewed

- Full census: 30 active miner branches (26 archive-miner/*, 4 archive-miner-*), 138 remote branches, 30 tracked identities, 21 historical refs absent remotely. No new, advanced, or stale last_seen_sha values.
- Primary source: archive-miner/backroom-deals-2026-08-24, HEAD 9c143a7c146af4fc90de4b258bee1c848a2818a0. Checkpoint read first, then Pass60 and Pass61 findings, receipts, rabbit holes, people/incident indexes, chronology, site candidates, and manifest.
- Pass60 person candidates reviewed: Ephxs and Reiinnaa. Pass61 rechecked for novelty: Panda/Eos WALTZ and Candy WINTER are already represented; no duplicate reader change.
- The branch remains open. Its consumed cursor remains null; this run does not certify the older accepted A/B remainder or consume the whole family.

## What was missing

MAIN already has person-first biographies at:
- src/content/people/ephxs.md
- src/content/people/reiinnaa.md

WIKI already had searchable Cast entries, structured dossier snapshots, quotes/relationships, and the shared Moments Submission Side Door Episode:
- src/data/cast-run1616-backroom-ephxs.ts
- src/data/cast-run1624-backroom-reiinnaa.ts
- src/data/dossier-snapshots/ephxs.md
- src/data/dossier-snapshots/reiinnaa.md
- src/data/integrator-episodes.ts

But neither WIKI character had a dedicated person-first narrative module, and neither ID was in narrativeRequired. Their character routes therefore fell back to generic profile copy despite the structured dossier already existing.

## Reader repair — WIKI only

Added:
- src/data/character-biographies-run254-backroom-visitors.ts — distinct WIKI narratives for Ephxs and Reiinnaa, including their own section structure and Petty Crimes.
- src/data/character-biographies-all.ts — registered the new narrative module.
- src/data/character-page-data.ts — made ephxs and reiinnaa required person-first narratives.

The copy is not mirrored from MAIN. It keeps the lived sequence: Ephxs asking for Ghoulie before finishing the Lobby form, Gilli understanding immediately and later recognizing the returning account; Reiinnaa's Gabu welcome, Anthos Moments post, and Gilli's practical old-account cleanup. No romantic/family status is inferred from my ghoulie, and no uninspected image is described.

### Exact source files and receipts

Pass60 files:
- checkpoint-pass-60.md
- site-candidates-pass-60.md
- findings-pass-60.md
- receipts-pass-60.md
- rabbit-holes-pass-60.md
- people-index-pass-60.md
- incident-index-pass-60.md
- chronology-pass-60.md

Ephxs receipts: 871220461395124304, 871220484782567425, 871220485453651979, 879237597300408341, 928732197270220860.

Reiinnaa receipts: 887091618992242740, 887091961109049395, 887271925544546344, 891842910838988800, 891843127713890355.

Pass61 duplicate-check files: checkpoint-pass-61.md, site-candidates-pass-61.md, findings-pass-61.md, receipts-pass-61.md, rabbit-holes-pass-61.md, people-index-pass-61.md, incident-index-pass-61.md.

## Verification

- WIKI reader commit: 67059e946b86892f6db3da501001e4be05c204af.
- Build Underlords Wiki: run 46372579420, job 141692610555 — success.
- GitHub Pages deployment: run 46372579421, deploy job 141692867218, report job 141692961309 — success.
- Concurrent WIKI HamitteY biography commits 1b1a3fa2803466836af3cc4ee3b8becf112e2c76 and 40a977470c58b9a40c2c6bb097f52ef99c8832db were preserved. Latest main head 40a977470c58b9a40c2c6bb097f52ef99c8832db also passed Build run 46372970005 / job 141693857108 and Pages run 46372969983 / deploy job 141694091298 / report job 141694199578.
- Exact latest commit status contexts: wiki-build=success, wiki-preview=success; deployment status targets https://bossmugen.github.io/underlords-wiki/.
- Pages artifact from the reader deployment: 15354074740 (2,987,981 bytes).
- No MAIN reader path changed. Current MAIN production commit remains 1f100209db556301ceff77b9c97b0af7063273eb, run 46358294509, job 141647433536 — success. Comparing that deployed commit to current master shows only archive-intake/INTEGRATOR_BRANCH_STATE.json changed.

## BACKROOM inventory — still open

- 57/60 file-level handoffs are dispositioned; 3 known exact-media holds remain:
  1. Cen NightLife / Scary: site-candidates-pass-51.md, receipts-pass-51.md, site-candidates-pass-52.md, receipts-pass-52.md; posts 896927530597097533, 900473087999496212; attachments 896927530269966366, 900473087735234560.
  2. Celeana reverse-Marie-Kondo trigger: site-candidates-pass-35.md, findings-pass-35.md, receipts-pass-35.md; post 850499110141558814, attachment 850498788299636747.
  3. Tae roach-casualty screenshot: site-candidates-pass-35.md, findings-pass-35.md, receipts-pass-35.md; post 870839877246275625, attachment 870839877002993684.
- Separate visual hold: Pass36 IMG_8410.png, receipt 973675315169738804.
- Separate source blocker: original 6 war room.zip bytes are unavailable.
- Pass53/55/56 Officers Only/private HQ material remains withheld.
- Distinct accepted A/B remainder is unknown / not certified / not zero. Do not close the family or advance its consumed SHA based on this repair.

## Additional anti-starvation review

archive-miner/all-characters-hr-20260828 was reviewed checkpoint-first at merge-base 12d92d67998e247380bcb61c01b93d2277a22d45, through its Run109 handoffs. The Run109 Eos / Ansun stability close and HamitteY / Jas rechecks do not warrant another public paragraph; those person mechanisms are already represented. A source-scope contradiction remains: the manifest says 90 non-Mugen characters while the Run109 checkpoint/exhaustion ledger says 100. It is preserved, not guessed away. The branch's consumed cursor remains null because the complete merge-base intake baseline is not yet reviewed; it is marked review-overdue for rotation.

## Cursor policy

No miner last_consumed_sha advanced in Run254. BACKROOM remains pending reconciliation with the older accepted A/B remainder uncertified; the All Characters HR review was partial and retains its null baseline. The two Club-Only recovery branches and QOTD/Officers remain consumed through their current heads from prior runs. No miner branch was merged.
