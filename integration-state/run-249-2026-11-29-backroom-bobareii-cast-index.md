# Run249 — BACKROOM Pass60 BobaReii Cast-index repair — 2026-11-29

## The missing piece

The Pass60 person-level material for BobaReii was already on MAIN and already had a WIKI dossier snapshot plus the structured **The Moments Side Door** Episode. The WIKI Cast resolver was still missing the person from `allCharacters` and the `archive-cast` group. That meant the dossier existed as source material but did not generate a character route or become a searchable Cast entry.

This was a real WIKI reader gap, not a request to retell the Moments episode.

## Source and historical reconciliation

- **Source branch:** `archive-miner/backroom-deals-2026-08-24`; current HEAD / `last_seen_sha` / `last_consumed_sha`: `9c143a7c146af4fc90de4b258bee1c848a2818a0`. The branch had no new delta; this is publication-debt repair against an already-consumed handoff.
- **Exact candidate:** `archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-60.md#Candidate person card: BobaReii`; the same file's `Moments Submission Side Door` candidate is the episode owner.
- **Supporting handoffs:** `checkpoint.md`, `checkpoint-pass-61.md`, `findings-pass-60.md`, `receipts-pass-60.md`, `rabbit-holes-pass-60.md`, `site-candidates-pass-51.md`, and `site-candidates-pass-35.md`.
- **Receipts:** `895299124923080754` (Anthos's October 6 labeled Moments post), `898155892124581929` (BobaReii's October 14 replacement-account self-ID), `898159542578319390` and `898159601067896893` (Anayss's welcome-back / access handoff).
- The replacement account's stable ID is `896820613996482662`. The original account ID remains unknown. Forsaken is the self-reported club; the adjacent `Passerby Pro/Recruiter` wording was not promoted into a formal office. The historical age field remains omitted. The Moments attachment was not inspected; no maker, capturer, featured-subject, or transfer-route claim was added.

## Cross-surface reader work

**MAIN — no reader edit.** `src/content/people/bobareii.md` already carries the person-first account-return story. The existing MAIN Moments Side Door page already owns the group mechanism.

**WIKI — Cast index repaired.**

- New: `src/data/cast-run1626-backroom-bobareii.ts`.
- Updated: `src/data/cast.ts`.
- Existing and retained: `src/data/dossier-snapshots/bobareii.md` and `src/data/integrator-episodes.ts#moments-submission-side-door-2021`.

BobaReii now enters `allCharacters` and the `archive-cast` group as a guest / Forsaken visitor. The route is generated and the dossier's existing claims and relationships resolve against the Cast entry. This is intentionally WIKI-only: MAIN already had the richer person story; WIKI needed the searchable Cast/index layer. No second Moments episode or duplicated MAIN biography was added.

## Verification

- Reader commit: `871855549639ed74bbbd580fa8aa4e5ecf1d3089`.
- Direct reader build: run `46333989471`, job `141569985407`, success. Built output included `/characters/bobareii/index.html`; audit passed with **658 HTML files / 26,641 internal references**.
- Current WIKI descendant: `7937675f4b56065176b1cd4a465caf0c82013179` (a concurrent Mugen reunion-memory correction was preserved). Build run `46334138064`, job `141570454782`, success. Its output again included `/characters/bobareii/index.html`; audit passed with **658 HTML files / 26,645 internal references**. `wiki-preview` succeeded against the public Pages root `https://bossmugen.github.io/underlords-wiki/`.
- The available status interface does not expose an exact `pages_build_version` for this preview; no version string is invented.
- MAIN reader paths changed: none. The last independently verified MAIN production marker was `c1662650386c83b2aaf3eaefe86c971b7d617289` (workflow `46331699895`, job `141562800494`). Current MAIN master has a later concurrent metadata/ledger commit `6b44ef14da2735a6f5ad5ede29187aeff753fa6d`; its live marker was not independently confirmed through the available status interface. No MAIN reader change was made in this run.

## Remaining BACKROOM debt

The family remains open. **57/60** file-level handoffs are dispositioned; **3** candidate-level media holds remain:

1. **Cen original media** — `site-candidates-pass-51.md` / `receipts-pass-51.md`; receipts `896927530597097533`, `900473087999496212`.
2. **Celeana trigger image** — `site-candidates-pass-35.md`; receipts `850499110141558814`, `850498788299636747`.
3. **Tae roach-casualty screenshot** — `site-candidates-pass-35.md`; receipts `870839877246275625`, `870839877002993684`.

The text for all three is already present on both readers; only the exact original binaries remain source-blocked pending accessible, approved inspection. Separate holds remain: Pass36 `IMG_8410.png` (message `973675315169738804`), unavailable `6 war room.zip` backing bytes, and explicitly officers-only material. The distinct accepted A/B remainder remains **unknown / not certified / not zero**.

## Census, anti-starvation, and consumption

- Full census: **138** remote branches; **30** active miners (**26** `archive-miner/*`, **4** `archive-miner-*`); **51** tracked identities; **21** historical refs absent remotely; **0** new, advanced, stale, or pending-review refs.
- Five review-overdue branches remain: Photo Submissions, QOTD/Officers, August Living Ensemble, BACKROOM, and Main HQ.
- Checkpoint-first continuation also touched August Reunion (`fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`), Club-Only 2021–2026 (`e45fb11c9239e236231bb65645dfd0285bc0078b`), and Club-Only 2020 (`ed66714f8d2c18f23bbb2b951bf305f0fa913f21`). Their current heads equal their recorded consumed frontiers; no new material was promoted and no raw archives were re-mined.
- **No miner `last_consumed_sha` advanced.** The BACKROOM branch remains at its already-consumed `9c143a7` frontier. This reader repair does not close the family or reduce the 3 media holds.

