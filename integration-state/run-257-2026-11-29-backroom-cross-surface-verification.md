# Run257 — 2026-11-29 — BACKROOM cross-surface verification and branch recovery

## Full miner census

- Main repository branches were enumerated through the paginated GitHub branches endpoint: 138 remote branches total, 30 active miner refs (26 archive-miner/* and 4 archive-miner-*). Page 2 contained no additional miner refs.
- The current main-site branch state now records all 30 refs with refreshed last_seen_sha values. Status counts: 21 pending_review, 5 review_overdue, 3 recovery_reviewed_current, 1 source_blocked_reviewed_current.
- Review-overdue branches: All Characters HR, August Living Ensemble, BACKROOM, Main HQ, and Photo Submissions. The remaining pending_review branches have not yet reached a documented second review cycle in the reconstructed state.
- BACKROOM remains the primary assigned publication family. Its last_consumed_sha stays null because the older intake baseline is not fully reconciled.

## BACKROOM — Pass60/61

Source branch: archive-miner/backroom-deals-2026-08-24, HEAD 9c143a7c146af4fc90de4b258bee1c848a2818a0. The checkpoint and Pass60/61 handoffs were read directly from that branch; no raw archive was re-mined.

Pass60 source files reviewed:
- checkpoint-pass-60.md
- site-candidates-pass-60.md
- findings-pass-60.md
- receipts-pass-60.md
- people-index-pass-60.md
- rabbit-holes-pass-60.md
- incident-index-pass-60.md
- chronology-pass-60.md

Ephxs receipts: 871220461395124304, 871220484782567425, 871220485453651979, 879237597300408341, 928732197270220860.
Reiinnaa receipts: 887091618992242740, 887091961109049395, 887271925544546344, 891842910838988800, 891843127713890355.

MAIN already had person-first biographies at src/content/people/ephxs.md and src/content/people/reiinnaa.md. No MAIN reader edit was needed.

WIKI had Cast dossiers, structured overlays, Quotes/Relationships, and the shared Moments Submission Side Door Episode, but the Ephxs and Reiinnaa character routes lacked dedicated person-first narrative modules. Run254 added src/data/character-biographies-run254-backroom-visitors.ts, registered it in src/data/character-biographies-all.ts, and made both IDs narrativeRequired in src/data/character-page-data.ts. This WIKI-only split is intentional; the prose is not copied from MAIN.

Current WIKI production verification:
- main head at verification: 7fea547092e78f7d65c8c10432b1e768dba17448
- Build run 46373802366, job 141696517341: success
- Pages run 46373802345, deploy job 141696686974, report job 141696785822: success
- Deployment log confirms preview=false and exact pages_build_version 7fea547092e78f7d65c8c10432b1e768dba17448.
- Artifact: 15355746420.
- The current WIKI head after ledger/report metadata updates is a descendant; those metadata-only commits do not change reader files.

Pass61 duplicate-check files reviewed:
- checkpoint-pass-61.md
- site-candidates-pass-61.md
- findings-pass-61.md
- receipts-pass-61.md
- people-index-pass-61.md
- rabbit-holes-pass-61.md
- incident-index-pass-61.md

Panda/Eos WALTZ receipt 864701966230880266 and Candy WINTER receipt 919512145027301406 are already represented on both public surfaces. No duplicate prose, second scene, romance claim, image description, or media credit was added.

Remaining BACKROOM inventory:
- 57/60 file-level handoffs dispositioned.
- 3/60 remaining file-level items, all exact-media holds:
  1. Cen NightLife/Scary — site-candidates-pass-51.md and site-candidates-pass-52.md; receipts 896927530597097533 and 900473087999496212.
  2. Celeana reverse-Marie-Kondo trigger image — Pass35; receipts 850499110141558814 and 850498788299636747.
  3. Tae roach-casualty screenshot — Pass35; receipts 870839877246275625 and 870839877002993684.
- Separate Pass36 IMG_8410.png visual hold — 973675315169738804.
- Original 6 war room.zip backing bytes remain unavailable.
- Pass53/55/56 Officers Only / private HQ material remains withheld.
- Distinct accepted A/B remainder remains unknown / not certified / not zero. Do not close the family or advance its consumed SHA based on this pass.

## Anti-starvation branch review — Raja Photobooth

Branch: archive-miner/raja-photobooth-z01-z22-2026-09-04, HEAD a85421a70c71b071f6ad152f838f05aabcb99af5. Compared with master at merge-base 4bf6cbfeee8c47286778f100a8fdcc387988971e. All 13 changed archive-intake handoff files were reviewed: checkpoint first, then do-not-rediscover, findings, receipts, people/motif indexes, rabbit holes, site candidates, and integration state.

No new A/B material or site candidate was promoted. The September 4 findings remain settled: Mere is the player carrying “Syenitha's troublemaker”; Rummy/Mochii's FASHION RAJA cover includes the Cele-kidnapping/adoption joke and kitchen/BL character seeds; the cover prints www.Underlords.com/stafflist. These are not rediscovered as new.

The quarry remains source-blocked, not exhausted: z23 onward and the final ZIP/central directory are absent, no Photobooth transcript is present, and selected older image attachments do not expose readable pixels. The new branch-state cursor advances last_consumed_sha to a85421a70c71b071f6ad152f838f05aabcb99af5 because the complete changed intake delta was reviewed and the no-public-change reason is durable. Do not repeat settled z01–z22 work until a concrete reopen trigger clears.

## Verification — MAIN and WIKI

- MAIN current live production commit: 1f100209db556301ceff77b9c97b0af7063273eb; workflow 46358294509 / job 141647433536 succeeded. It built 305 pages, verified 132 substantive public biographies and 10,498 internal links, deployed to Cloudflare production, and confirmed the exact live marker. Current master metadata changes are limited to archive-intake/INTEGRATOR_BRANCH_STATE.json and archive-intake/BACKROOM_PUBLICATION_INVENTORY.md; no public src/content or src/scripts/public reader file changed.
- WIKI current production Pages version: 7fea547092e78f7d65c8c10432b1e768dba17448; Build 46373802366 and Pages deployment 46373802345 succeeded. The current Pages version includes the Run254 Ephxs/Reiinnaa narratives and concurrent HamitteY work; the latter was preserved and not authored by this BACKROOM pass.
- No miner branch was merged or cherry-picked wholesale.
- No new public reader text was safe to add this run. The remaining actionable blockers are the exact inaccessible media bytes, missing z23+/ZIP/transcript inputs for Raja, unavailable War Room ZIP, and the Officers Only access boundary.

## Consumption updates

- archive-miner/raja-photobooth-z01-z22-2026-09-04: last_consumed_sha advanced from null to a85421a70c71b071f6ad152f838f05aabcb99af5 after complete changed-intake review.
- archive-miner/backroom-deals-2026-08-24: last_consumed_sha remains null; only Pass60/61 were reconciled, and the older family baseline remains open.
- No other miner cursor advanced.
