# Run273 — BACKROOM Moments Side Door voice repair

**Date:** 2026-11-30  
**Status:** integrated and production-verified on both public surfaces. This is a reader-voice repair to an already-integrated candidate, not a new A/B finding or a new Episode.

## Source and reconciliation

- **Miner:** `archive-miner/backroom-deals-2026-08-24`, HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`.
- **Candidate:** `archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-60.md#Moments Submission Side Door`.
- **Supporting handoffs:** `checkpoint.md`, `checkpoint-pass-60.md`, `findings-pass-60.md`, `receipts-pass-60.md`, `rabbit-holes.md`, `manifest.md`; Pass61 checkpoint/findings/receipts/site-candidates were checked as the novelty boundary.
- **Receipts:** `871220461395124304`, `871220484782567425`, `879237597300408341`, `887091618992242740`, `887271925544546344`, `891842910838988800`, `891843127713890355`, `895299124923080754`, `898155892124581929`.

The three visitor submissions were already represented on both surfaces. The actual missing piece was editorial: the public event copy still narrated its own source limitations (uninspected images, unknown transfer route, and a mini-lecture on attribution). That belongs in claims and source metadata, not in the story. The repaired copy keeps the human pattern: visitors from Ethereal/Forsaken were named in the Photoshoot ledger through Gilli and Anthos, then recognized again when they returned. It does not invent image authorship, capture credit, or a universal staff-posting rule.

## Reader paths

### MAIN — richer narrative owner

- `src/content/records-events.json` — THE MOMENTS SIDE DOOR.
- `src/content/people/ephxs.md` — folded Gilli's carried submission and later `Welcome back` into the existing relationship beat.
- `src/content/people/reiinnaa.md` — removed the visible media/route caveat and made Gabu → Lobby / Anthos → event-ledger handoff readable as a small social door.

**Commit:** `f68c967af11a3ed31a6f41eb7053176953a591ea`.  
**Production:** [Cloudflare run 46453123008](https://github.com/bossmugen/underlords/actions/runs/46453123008), job `141968721943`, SUCCESS. Built 305 pages; 132 public person bodies passed the story verifier; 10,500 internal hrefs across 306 generated HTML files passed. Cloudflare deployed `f68c967` and the live production marker matched the exact commit. Deployment URL: https://f047a5df.underlords.pages.dev.

### WIKI — structured Episode owner

- `src/data/integrator-episodes.ts` — existing `moments-submission-side-door-2021` logline tightened; no duplicate Episode and no copied MAIN prose.

**Reader commit:** `ab63a3929d02943eafbae4a982bb1afde7bcfdb4`; Astro build [46453132678](https://github.com/bossmugen/underlords-wiki/actions/runs/46453132678), SUCCESS.  
The first Pages run for the reader commit was superseded by a concurrent WIKI state commit. Descendant `67560996f140b67eb754e7985a615985ce240270` includes the reader commit and was built by [46453228958](https://github.com/bossmugen/underlords-wiki/actions/runs/46453228958), then deployed by [46453228762](https://github.com/bossmugen/underlords-wiki/actions/runs/46453228762), all jobs SUCCESS. Deployment used `preview=false`; exact `pages_build_version=67560996f140b67eb754e7985a615985ce240270`; artifact `15393789687`; `wiki-preview` status SUCCESS. Live URL: https://bossmugen.github.io/underlords-wiki/.

## Branch census and additional review

- Full census: **30 active miner refs** (26 slash-style, 4 hyphen-style) across 138 repository refs; **0 new, missing, or advanced refs** at the census boundary.
- Before this run's additional review: 7 overdue, 8 recovery-current, 6 delegated, 8 pending-review, 1 source-blocked-reviewed. After consuming the derivative PR handoff below: 7 overdue, 8 recovery-current, 7 delegated, 7 pending-review, 1 source-blocked-reviewed.
- Additional anti-starvation branch: `archive-miner/chat-pr-handoffs-2026-08-24-2300`, merge-base `7f71452c68587e932f11ed34f2ea1b76e6679e75`, reviewed through HEAD `d039802fd101b147a421ebef0cc6c50c634e2b1c`. Checkpoint, manifest, aggregate findings/receipt-index/site-candidates/open-questions/people/motifs/timeline/integration state, latest 15:45 findings/receipts/open-questions/site-candidates, the 14:45 Barrels/Aeshleen slice, and the secondary derivative-recheck folder were read. No raw archive was re-mined.
- Its PR/Character Bible/Slice candidates remain with the separate integrator. Eos wrong-account and Tony's `our two childs` scene already appear in the MAIN Eos / WIKI dossier / WIKI Episode owners; Aeshleen's Wonho joke already appears on both person surfaces. The WIKI Barrels Episode currently attributes the rename/notice to Gabu, while the new derivative handoff names `whoamii_9`; preserve that as a source-attribution conflict for the assigned owner rather than silently rewriting it. Original PR media, Character Bible DOCX/tracker, and Slice continuation siblings are not present here. No reader edit on this branch. MAIN `last_consumed_sha` advances to `d039802fd101b147a421ebef0cc6c50c634e2b1c`, status `pending_publication_delegated`.
- Club-Only recovery continued: 2021–2026 checkpoint/findings/rabbit-holes/site-candidates and 2020 checkpoint/findings/people/timeline/site-candidates/manifest were re-read. Both branches remain at their existing consumed HEADs: `e45fb11c9239e236231bb65645dfd0285bc0078b` and `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`. No new intake delta or raw archive re-mining. The 2021–2026 target-room retrieval remains source-locality blocked; 2020 still has the Feli↔Mugs item-level/pinned-artifact dependency and missing `.z02–.z07` disks. These publication families remain with their assigned integrator.

## Remaining BACKROOM debt

- **57/60** file-level handoffs remain dispositioned; **3 exact-media holds** remain: Cen NightLife/SCARY (receipts `896927530597097533`, `900473087999496212`), Celeana trigger image (`850499110141558814`, `850498788299636747`), Tae roach-casualty screenshot (`870839877002993684`; text-only scene is already published).
- Separate Pass36 `IMG_8410.png` (`973675315169738804`) and unavailable `6 war room.zip` backing bytes remain blocked. Pass53/55/56 Officers Only material remains withheld.
- Distinct accepted A/B remainder remains **unknown / not certified / not zero**. BACKROOM `last_consumed_sha` stays **null**; this partial publication repair does not consume or close the family.
