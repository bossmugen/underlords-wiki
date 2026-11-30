# Run250 — BACKROOM Pass60 BobaReii Cast-index verification — 2026-11-29

## Result

No new reader commit was needed in this pass. The Run249 WIKI Cast-index repair is now independently confirmed in the exact current GitHub Pages build, and the existing MAIN BobaReii page plus Moments Side Door event are confirmed in live production. This closes the BobaReii verification gap; it does **not** close the BACKROOM family.

## Full branch census

- **138** remote branches; **30** active miner branches: **26** `archive-miner/*` and **4** `archive-miner-*`.
- **51** tracked branch identities; **21** recorded historical branches are absent remotely.
- **0** newly discovered, advanced, stale, or missing active branches; **0** pending-review branches.
- All 30 discovered branches already had entries and exact current `last_seen_sha` values. No miner branch was merged.
- Five branches remain review-overdue: `archive-miner-photo-submissions-2021`, `archive-miner-qotd-officers-20260824`, `archive-miner/aug-2026-living-ensemble-hourly`, `archive-miner/backroom-deals-2026-08-24`, and `archive-miner/main-hq-hourly`.

## Assigned BACKROOM review

Source branch `archive-miner/backroom-deals-2026-08-24` remains at HEAD / `last_seen_sha` / `last_consumed_sha` `9c143a7c146af4fc90de4b258bee1c848a2818a0`. The branch was reviewed directly, not through master:

- `archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md` first, then `checkpoint-pass-61.md`.
- Pass60: `site-candidates-pass-60.md`, `findings-pass-60.md`, `receipts-pass-60.md`, `rabbit-holes-pass-60.md`.
- Pass61: `site-candidates-pass-61.md`, `findings-pass-61.md`, `receipts-pass-61.md`, `rabbit-holes-pass-61.md`, `people-index-pass-61.md`, and `manifest.md`.

### BobaReii — verification repaired

Exact candidate: `site-candidates-pass-60.md#Candidate person card: BobaReii`; supporting Pass60 findings, receipts, and rabbit holes. Receipts:

- `895299124923080754` — Anthos posts the NightLife Photoshoot entry labeled `Moments submissions: BobaReii`.
- `898155892124581929` — BobaReii identifies the replacement Discord account and says the old account died.
- `898159542578319390` and `898159601067896893` — Anayss welcomes the familiar name back and handles access.

MAIN's `src/content/people/bobareii.md` already carries the person-first return story, and `src/content/records-events.json` already owns the Moments Side Door event. WIKI already had `src/data/dossier-snapshots/bobareii.md` and Episode `moments-submission-side-door-2021`; Run249 added `src/data/cast-run1626-backroom-bobareii.ts` and wired it through `src/data/cast.ts`, so BobaReii now resolves in `allCharacters` / `archive-cast`.

**Identity and media boundaries remain:** only the 2021 replacement account is stable-ID linked; the original account ID is unknown. Forsaken is BobaReii's self-reported club, not UL membership or office. The historical age field stays omitted. Anthos is POSTED BY for the Moments attachment; its maker, capturer, depicted subjects, and transfer route remain unresolved. The attachment is uninspected.

### Cross-surface duplicate check

- Pass60's Moments Side Door is already owned by the MAIN event record and WIKI Episode; no second Episode or duplicated narrative was added.
- Ephxs and Reiinnaa already have MAIN person pages and WIKI dossier snapshots; the Pass60 scene is already folded into those person-level treatments.
- Pass61 Panda/Eos WALTZ and Candy WINTER are already present in MAIN biographies / event records and WIKI dossiers. No duplicate prose was added.

No additional text-safe reader gap was found in the reviewed Pass60/61 slice. The remaining exact-media candidates are not safe to describe without the original binaries.

## Current reader verification

### MAIN — current production

- Current publishing head / live commit: `0f2e7c0838957deaa706d43c596b21585c9170ec`.
- Workflow run `46336727329`, job `141578660838`: success.
- Built output emitted `/people/bobareii/index.html`; 132 public person Markdown bodies passed the character-story check; 10,497 internal hrefs across 306 generated HTML pages passed.
- Cloudflare production deployment succeeded and the live production marker matched the exact Git commit.
- Deployment: https://245c018c.underlords.pages.dev

### WIKI — current GitHub Pages

- Current publishing head / Pages build version: `0fb0ee92e5b1fedbe959950f9c9a74597a730bdb`.
- Build run `46336974453`, job `141579442729`: success; emitted `/characters/bobareii/index.html`; 658 HTML files and 26,649 internal references passed the built-site audit.
- Pages run `46336974427`: deploy job `141579591875`, report job `141579670860`; success with `preview=false`; exact `pages_build_version` matched the current `main` commit.
- Live site: https://bossmugen.github.io/underlords-wiki/

These are verification results for the existing Run249 reader repair. **No MAIN or WIKI reader path changed in Run250.**

## Remaining BACKROOM debt — not closed

- **57/60** file-level site-candidate handoffs are dispositioned.
- **3** exact-media holds remain:
  1. Cen original media — Pass51; receipts `896927530597097533`, `900473087999496212`.
  2. Celeana trigger image — Pass35; receipts `850499110141558814`, `850498788299636747`.
  3. Tae roach-casualty screenshot — Pass35; receipts `870839877246275625`, `870839877002993684`.
- Separate Pass36 hold: `IMG_8410.png`, receipt `973675315169738804`, remains uninspected.
- Raw War Room `6 war room.zip` backing bytes remain unavailable.
- Officers-only staffing, permissions, JAG, and DR GAME HQ material remains withheld.
- The distinct accepted A/B remainder is still **unknown / not certified / not zero**. The 60 file count and 240 heading count are not a distinct accepted-A/B count.

The exact blockers are the inaccessible/uninspected original media, unavailable War Room ZIP bytes, and private-room publication boundaries. The reviewed text candidates are already owned by canonical MAIN/WIKI readers; no safe new text-only item remained in this slice. Keep each media hold individual and continue the older pass-by-pass A/B reconciliation. Do not mark BACKROOM exhausted or advance its consumed SHA from this verification.

## Anti-starvation and recovery reviews

- **August Living Ensemble:** read the base checkpoint first, then Run28 overlay, Run28 site candidates, and integration state. Run28's Momo Anansa / Fire Legacy prehistory remains with its assigned publication owner; no new branch delta and no reader write.
- **Club-Only 2021–2026:** read checkpoint, site candidates, deep findings, receipts, and rabbit holes. The 11 A/B candidate set remains with its assigned publication owner; Dean SC-005 was already integrated in Run244. No new branch delta and no raw archive re-mining.
- **Club-Only 2020:** read checkpoint plus the latest Aug. 27 findings, receipts, rabbit-hole and site-candidate handoffs. Danny, Carlene, and B-chan remain thin-profile candidates with their assigned owner; Feli↔Mugs Tumbleweed remains unresolved. No new branch delta and no raw archive re-mining.

## Consumption and surface ownership

- No miner `last_consumed_sha` advanced; all four reviewed branch heads already equaled their consumed frontiers.
- No miner branch was merged.
- MAIN remains the owner of rich person biographies / event narrative; WIKI remains the owner of structured Cast indexing and Episodes. The BobaReii repair is intentionally WIKI-only because MAIN already had the person story and event.
- The metadata-only ledger update does not change public reader content.
