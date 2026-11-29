# Underlords Wiki Integration State

## Run176 — 2026-11-29 — Photo Submissions cross-surface verification; no new reader gap

- **Assigned source:** `archive-miner-photo-submissions-2021`; intake `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/`; HEAD / last_seen / last_consumed `d45d441feca0110e9495f49b13df9666982bb45c`. Checkpoint read first; both cumulative candidate handoffs, integration state, open questions, manifest, receipt/media indexes, and the exact Sye candidate were rechecked directly on the miner branch. No miner delta and no raw archive re-mining.
- **Exact person candidate:** `site-candidate-2026-08-26-1445-sye-new-year-frontstage-backstage.md`, message `796514531010019328`, attachment `796514530498576414`. WIKI `src/data/dossier-snapshots/sye.md` already includes the one-message contrast between the hundred-tries production note and the quoted New Year line; MAIN `src/content/people/sye.md` carries the richer person-first version. No duplicate Episode or report paragraph added.
- **Existing COLORS scene:** WIKI `src/data/integrator-episodes.ts` retains the canonical `colors-moodboard-before-opening-2021` Episode; duplicate ID `colors-prelaunch-example-photos-mood-board-2021` is absent. MAIN `src/lib/photo-submissions-overrides.ts` already contains the April 2–5 pre-launch mood-board scene. This is a current deployment-verification repair, not a new A/B finding.
- **WIKI verification:** current main / Pages build version `046e6ea283c9ebfd0d95f4baf2324cce36deda63`. Astro build [46222462521](https://github.com/bossmugen/underlords-wiki/actions/runs/46222462521), job `141220033824`, SUCCESS; 651 pages built; audit passed 651 HTML files / 26,336 internal references. Pages run [46222462504](https://github.com/bossmugen/underlords-wiki/actions/runs/46222462504): build/deploy/report jobs `141220033818`, `141220122352`, `141220174045` all SUCCESS; deploy log reports exact `pages_build_version` `046e6ea283c9ebfd0d95f4baf2324cce36deda63`.
- **MAIN verification:** current production reader commit `e23cef1b03575d433bb86de418dd7103b5b5b6ad`; run [46222325450](https://github.com/bossmugen/underlords/actions/runs/46222325450), job `141219602630`, SUCCESS; exact Cloudflare live production marker matched the commit. The later census/report commit changed only `archive-intake/*`, not public reader bytes.
- **Anti-starvation:** Club-Only 2021–2026 checkpoint/site-candidates/integration-state reviewed at HEAD / consumed `e45fb11c9239e236231bb65645dfd0285bc0078b`; eleven locked A/B findings retain canonical owners, with no new delta. QOTD Officers checkpoint/site-candidates/open-questions/integration-state reviewed at HEAD / consumed `c51cd1914f65cb8ae65b850b1d0da85ffccb94ed`; DyingFox remains with its assigned owner; `ON TODAYS QOTD` remains blocked pending `IMG_9928.png` pixels and the source QOTD prompt; native Officers/Voice ZIP remains inaccessible.
- **Accounting / disposition:** 28/28 named Photo handoff files dispositioned; 34/34 cumulative headings (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B; two aggregate handoffs remain open; distinct accepted A/B remainder remains unknown / not certified / not zero. No WIKI reader paths changed in this run. Photo remains `review_overdue / pending_publication`; no consumed-SHA advance or family-exhaustion claim.
- **Held source dependencies:** January winner→poster bridge `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; inaccessible original media `835598011547516950` / `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; unresolved Photoshoot event-channel visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits.


Latest detailed run: [Run 176 — 2026-11-29 — Photo Submissions cross-surface verification](#run176--2026-11-29--photo-submissions-cross-surface-verification-no-new-reader-gap).

The Wiki is the structured reference companion to the main Underlords site. It owns Cast dossiers, Episodes, Relationships, Running Gags, Quotes, Locations, and Gallery/media notes; it does not mirror the main site's person-first narrative.

## Run 171 — 2026-11-29 — Ren + Han person-first Cast dossier resynthesis

The WIKI Cast dossiers for Ren and Han still used visible year-ledger headings even though MAIN already told both stories person-first. This repair moves the WIKI treatments into behavior, relationships, episodes, running gags, and Petty Crimes. It is a reader-quality repair of accepted Photo Submissions material, not a new A/B finding and not a copy of MAIN prose.

- **Assigned source branch:** archive-miner-photo-submissions-2021; intake archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/. HEAD / last_seen_sha / last_consumed_sha: d45d441feca0110e9495f49b13df9666982bb45c. Checkpoint read first. No miner delta; no raw archive re-mining.
- **Exact source candidates:** site-candidate-2026-08-25-2045-gilli-ren-repeat-example-pair.md; site-candidates.md → “Han's one-month retirement remains a clean tiny arc” and “Rules, but make it hun lol”; site-candidates-hourly.md → “Ren quietly becomes one of the people keeping the visual brief alive,” “Gilli and Ren overlap on Aug. 1 instead of one person owning the job,” and “Han enters the contest like okay fine and then accidentally stays.”
- **Receipts:** Gilli/Ren reference-posting pair 871516734203527198, 871516826079731712, 876518547826819121, 876519248116219915, followed by Gilli's POPSTAR opening 876863548733681695; Ren's dora correction 872536647093338212 / 872536796846768199 (reply parent 872535327926009928 remains missing); Han's Popstar 878598929829203969, Family 910066620104310825, and Winter 917785205962600458.
- **MAIN comparison:** src/content/people/ren.md and src/content/people/han.md already carry person-first biographies and the relevant Photo Submissions scenes. Their current blobs match live MAIN production commit 54d4eb728c694d9cc890df8b4e8db204158988c0; no MAIN reader duplicate was added.
- **WIKI reader changes:** src/data/dossier-snapshots/ren.md and src/data/dossier-snapshots/han.md. Ren's Cast narrative now follows her quote-collecting, care, shared visual setup, door-routing, creative premises, lived relationships, Episodes, Running Gags, and Petty Crimes. Han's follows his wish to know the room, the noncompetitive gallery, his own Photoshoot participation and short-lived retirement, game/community separation, and the work behind his Media Director title. Both dossiers keep their own reference structure rather than mirroring MAIN.
- **WIKI reader commit:** e26fa44e77a8bb51c8fe816e7ea185e734546db4.
- **Verification:** Astro build run 46218692109, job 141208424236, SUCCESS. Built-site audit passed 652 HTML files / 26,377 internal references and generated both /characters/ren/index.html and /characters/han/index.html. GitHub Pages run 46218692127: build 141208424210, deploy 141208532713, report 141208595642, all SUCCESS. Exact pages_build_version = e26fa44e77a8bb51c8fe816e7ea185e734546db4; wiki-build and wiki-preview statuses are SUCCESS. Live Pages target: https://bossmugen.github.io/underlords-wiki/. The external page-text fetch path could not independently read the two live URLs; deployment is verified by the exact successful Pages deployment and status.
- **Surface split:** WIKI-only. MAIN already owned the richer person-first prose; WIKI needed a structured Cast treatment that did not read like a year-by-year archive report.
- **Dedupe:** the Gilli/Ren August example-photo sequence remains one recurring shared-work read; no duplicate Episode was created. Han's Popstar → Family “probably last” → Winter return is one short Photoshoot arc, not a second biography paragraph for each receipt.
- **Photo backlog remains open:** 28/28 named candidate files classified; 34/34 cumulative headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B; two aggregate handoffs remain open (site-candidates.md, site-candidates-hourly.md); distinct accepted A/B remainder remains **unknown / not certified / not zero**. The single aggregate inventory item photo-cumulative-handoffs-open-run163 remains pending_publication. Do not mark the family exhausted or advance the miner consumption cursor.
- **Held:** January winner→poster bridge 795646309440815114; missing reply parents 835940038549569627 and 872535327926009928; original media 835598011547516950 / 850373606083919892; Type-X context 897041554089332737; Mërcy identity/context 907472763281887304; unresolved Photoshoot event-channel visibility; and unsupported MADE BY / CAPTURED BY / FEATURING credits. No private officers-only material or uninspected media was published.
- **Consumption:** Photo branch last_consumed_sha unchanged at d45d441feca0110e9495f49b13df9666982bb45c; this was a publication-quality repair, not a miner-delta consumption event.


## Run 169 — 2026-11-29 — Rich remembers the Platelets (WIKI-only Cast repair)

The BACKROOM Pass6 person-level candidate was missing from the WIKI Cast dossier even though MAIN already carried the richer biography scene. WIKI now gives the same source a compact, searchable Cast-dossier treatment rather than copying MAIN's paragraph.

- **Source branch:** `archive-miner/backroom-deals-2026-08-24`; HEAD / `last_seen_sha` / `last_consumed_sha`: `9c143a7c146af4fc90de4b258bee1c848a2818a0`. No miner delta; this was publication-debt repair.
- **Exact handoffs:** `site-candidates-pass-06.md` — `Funcle Rich Remembers the Platelets`; `findings-pass-06.md`; `receipts-pass-06.md`; supporting `people-index.md`.
- **Receipts:** `888891722321510431` (Rich's self-edit), `888892742242021396` / `888892751893106718` (Sye echoes the phrase), `888894817621389322` (Ren's `Funcle rich thinking of his 100+ nephews`).
- **MAIN comparison:** `src/content/people/rich.md` already has the full person-first scene under `FUNCLE RICH REMEMBERS WHO CAN SEE THE PAGE`. Its blob `1904d01f258cdf1cc52d9942008d1728ef39bb33` is identical at current live production commit `54d4eb728c694d9cc890df8b4e8db204158988c0`; no duplicate MAIN edit. MAIN also received concurrent Eos / Illien / Light Mode reader changes from a separate integration pass during this run; this integrator did not author them. Exact production run `46217122529`, job `141203647587`, completed SUCCESS, and its log confirms the live marker matched `54d4eb7` at `https://69e73b2d.underlords.pages.dev`.
- **WIKI change:** `src/data/dossier-snapshots/rich.md` adds the source-backed claim, backstage anti-fanon lock, and a short Cast narrative headed `THE PLATELETS WERE IN THE AUDIENCE`. It keeps the scene distinct from the separate Ricochet / `dragonrichard` Fight Club couch recollection.
- **WIKI reader commit:** `b7f37decbfa2c55213115020ee57ab98db479a94` (includes Sye's `Underground strip dungeon` echo).
- **Verification:** Astro build run `46217007648`, build job `141203282594`, SUCCESS. GitHub Pages preview run `46217007654`: build job `141203282656`, deploy job `141203382471`, and report job `141203440151` all SUCCESS; `wiki-build` and `wiki-preview` statuses SUCCESS. Preview target: `https://bossmugen.github.io/underlords-wiki/`. The source link resolves to the WIKI Wall location at `/locations#the-wall`. The live URL could not be independently fetched by the current external-page retrieval path, so deployment is confirmed by the successful Pages workflow/status, not a separate page-text fetch.
- **Surface split:** WIKI-only. MAIN already owns the rich biography; WIKI now supplies the reference-shaped Cast note without mirroring the MAIN prose.
- **Dedupe:** Pass3 Anthos self-fight is already in MAIN's Anthos biography and WIKI's Fight Club Episode; Pass3 Stalker round already has a WIKI Episode and MAIN event coverage; Pass6 Snow-old genealogy is already present on both surfaces. No duplicate copy was added.
- **Held:** the 2021 strip-dungeon joke is not linked to the 2020 `UL REJECT SCRIPT / Underlords Dungeon` or 2023 `Strip Palace`; `Funcle` / `100+ nephews` remains joke-family language, not literal kinship or a formal guardianship/moderation role. Stalker example-image authorship and winner remain source-blocked.
- **Remaining BACKROOM debt:** 61 numbered passes, 60 site-candidate handoff files, 240 headings are the known raw inventory. Distinct accepted A/B candidates remaining are **unknown / not certified / not zero**; older Pass1–58 candidate-level audit remains open. This run does not consume or close the family.

## Run 141 — 2026-11-28 — Photo Submissions publication-debt recheck

No WIKI reader path changed. This is a checkpoint-first assigned-family audit, not a claim that the Photo family is exhausted or fully consumed.

- **Source branch:** `archive-miner-photo-submissions-2021`; HEAD / last_seen / last_consumed `d45d441feca0110e9495f49b13df9666982bb45c`. No miner delta; no raw archive re-mined.
- **Candidate accounting:** 28/28 named candidate files classified; 34/34 cumulative headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B; 2 aggregate handoffs remain open; distinct accepted A/B remainder remains unknown / not certified / not zero.
- **Reader comparison:** the HamitteY entry→Flowers candidate, LEXI/Laila/Miihi early-repeat entry context, Lena/Tamika/Crystalia newcomer chronology, Acoryuie/Lilly/Ten quiet-profile chronology, Gabu/Saber runbook, and Photoshoot Contest launch genealogy already have their MAIN/WIKI owners. The current WIKI Cast/Episode layer remains distinct from MAIN's narrative; no duplicate Episode or dossier prose was added.
- **Exact holds:** winner→poster result bridge `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; inaccessible original media `835598011547516950` / `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; unresolved `🤳｜ul-photoshoot-event` visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits.
- **WIKI build:** [46203811489](https://github.com/bossmugen/underlords-wiki/actions/runs/46203811489), job `141161755393`, SUCCESS. **Pages deployment:** [46203811483](https://github.com/bossmugen/underlords-wiki/actions/runs/46203811483), deploy job `141161894090`, report job `141161949826`, SUCCESS; exact `pages_build_version` `8911ac9faabad9786297a8d8d4e7fd0d7d77ee3d`.
- **MAIN companion:** production run [46203261055](https://github.com/bossmugen/underlords/actions/runs/46203261055), job `141160045967`, SUCCESS; exact live marker `85b4cc6fa85c45d7873885b49c9bf40e2971b47d`. Fifteen commits between that reader commit and current MAIN master are intake-only.
- **Disposition:** no WIKI reader change and no MAIN reader change. Photo remains `review_overdue / pending_publication`; no consumed SHA advanced. Full exact source candidate paths, reader owners, receipt IDs, and remaining counts are in MAIN `archive-intake/PHOTO_SUBMISSIONS_PUBLICATION_INVENTORY.md` and [Run160](https://github.com/bossmugen/underlords/blob/master/archive-intake/INTEGRATION_RUN_160_2026-11-28_PHOTO_PUBLICATION_AUDIT.md).

## Run 140 — 2026-11-28 — BACKROOM Pass1 / Pass42 reader parity and verification

No WIKI reader path changed. The selected BACKROOM text-safe candidates were already represented in the structured reference surface; this run closes stale verification and records the exact owners rather than duplicating MAIN prose.

- **Source branch:** `archive-miner/backroom-deals-2026-08-24`, HEAD / last_seen / last_consumed `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Read the base checkpoint first, then `site-candidates.md`, `findings.md`, `receipts.md`, `rabbit-holes.md`, and the Pass42 checkpoint/site-candidate/findings/receipts/rabbit-hole handoffs directly on that branch.
- **Pass1 Roach taxonomy:** receipt family `799355381540192266`, `874104057244033024`, `874106117586812938`, `874839397281968138`, `874839536767750224`, `874839632334954547`, `890757214166483025`. Existing Episode: `roach-roachy-roachable-war-room-2021` in `src/data/integrator-episodes.ts`.
- **Pass1 Sewer Ten morning:** key receipts `799298612009369620`, `799298708260519976`, `799299656525938708`, `799302512766746625`, `799305288981151744`, `799305510452461588`, `799305737062187029`, `799306348461293589`, `799306447850045502`, `799306744500584518`. Existing Episode: `sewer-ten-photoshoot-morning-2021` in `src/data/integrator-episodes.ts`.
- **Pass42 Key / Gilli Wall self-audit:** receipts `946484073768054815`, `946502428424024135`, `946563974328119307`. Existing Cast dossiers: `src/data/dossier-snapshots/key.md` and `src/data/dossier-snapshots/gilli.md`. The pooled Deleted User remains anonymous; Gilli's “OG wall of shamer” is not a founder/first-poster claim.
- **Pass42 Tae / Sota context-as-dignity:** receipts `946594818614788096`, `946595539112321064`, `946595875495489577`, `946595965199065129`, `946596138033774652`, `946596349007257601`. Existing Episode `tae-sota-wall-context-dignity-2022` plus `src/data/dossier-snapshots/tae.md`. The real-age detail stays out; the roleplay wording is enough. Screenshot pixels remain uninspected.
- **MAIN companion:** person-first coverage is already present in `src/pages/lore/roach.astro`, `src/content/people/gilli.md`, `src/content/people/mugen.md`, `src/content/people/key.md`, `src/content/people/tae.md`, and `src/lib/wall-archive-exhibits.ts`. MAIN production run [46176635910](https://github.com/bossmugen/underlords/actions/runs/46176635910), job `141076727815`, deployed `d171013f09b5cb524ad85dd91908a25968fe9266`; its log confirms the exact live-production marker. The relevant reader blobs match that live commit.
- **WIKI verification:** build [46182322093](https://github.com/bossmugen/underlords-wiki/actions/runs/46182322093), job `141094434184`, SUCCESS; Pages deployment [46182322071](https://github.com/bossmugen/underlords-wiki/actions/runs/46182322071), deploy job `141094571628`, report job `141094634903`, SUCCESS; exact Pages build version `7ce87e86aaff0fe6a969a143a724b36860d30e67`. The Episode file and Tae dossier have identical blobs at that deployed commit and current WIKI main. Current WIKI head `22c40ff2167ab5c7260379784846f236ea9f6d16` also passed build [46182647677](https://github.com/bossmugen/underlords-wiki/actions/runs/46182647677) and preview [46182647686](https://github.com/bossmugen/underlords-wiki/actions/runs/46182647686), both SUCCESS.
- **Held:** `UL REJECT SCRIPT / Underlords Dungeon` (receipt `774750002764709898`) is not a WIKI Episode yet. Only a truncated preview survives, the full document is unavailable, and Headache File Cabinet publication clearance is not established. Do not infer applicant rejection or connect it to later compound lore.
- **Remaining BACKROOM debt:** 61 numbered passes, 60 site-candidate handoff files, 240 top-level headings; these are not a distinct accepted-A/B count. The accepted-A/B remainder remains unknown / not certified / not zero. The branch remains open; no consumed SHA advanced.
- **Other anti-starvation checks:** Club-Only 2021–2026 recovery checkpoint and Main HQ checkpoint/site-candidates were read directly. Both HEADs still equalled their consumed SHAs; no new branch delta. Main HQ publication remains with its other owner.

## Run 139 — 2026-11-28 — Main HQ Hishiro S8 welcome dossier repair

WIKI-only structured Cast repair. Hishiro's September 23, 2020 `our strip... errr... club` welcome carrier was already told in MAIN's person-first biography but missing from the WIKI dossier. Added a dated claim, searchable tag, and concise Petty Crimes entry to `src/data/dossier-snapshots/hishiro.md`. The S8 friend remains unnamed; no formal Recruiter appointment is inferred. No new Episode was warranted.

- **Source:** `archive-miner/main-hq-hourly` → `site-candidates-2026-08-25-1245.md`, `hourly-findings-2026-08-25-1245.md`, `receipt-delta-2026-08-25-1245.md`, `open-questions-2026-08-25-1245-delta.md`; receipt `758478611631308812`.
- **Reader commit:** `7ce87e86aaff0fe6a969a143a724b36860d30e67`.
- **Build:** [46182322093](https://github.com/bossmugen/underlords-wiki/actions/runs/46182322093), job `141094434184`, SUCCESS; generated `/characters/hishiro/index.html`; built-site audit passed 645 HTML files / 26,072 internal references.
- **Pages:** [46182322071](https://github.com/bossmugen/underlords-wiki/actions/runs/46182322071), deploy job `141094571628`, report job `141094634903`, SUCCESS; exact `pages_build_version` matched the reader commit. [Hishiro's live Cast page](https://bossmugen.github.io/underlords-wiki/characters/hishiro/).
- **MAIN companion:** `src/content/people/hishiro.md` already contained the person-first scene, so MAIN was not edited. Current live MAIN commit `d171013f09b5cb524ad85dd91908a25968fe9266` passed production workflow [46176635910](https://github.com/bossmugen/underlords/actions/runs/46176635910), including exact live-marker confirmation.
- **Dedupe:** Ten's Tumbleweed self-label, Hishiro's lucky drops / `ClubChat Karaoke`, Rooks's Disney Store / Pooh exchange, and the bomb-game expansion were already represented on both surfaces. No duplicate biography paragraph or second bomb-game Episode.
- **Remaining debt:** 46 Main HQ file-level candidate handoffs and 27 August Reunion handoffs remain; these are not distinct A/B counts. The accepted A/B remainder is unknown / not certified / not zero. No miner consumed SHA advanced; no family closure is claimed.
- **Other recovery checks:** Club-Only 2020 and BACKROOM checkpoints were reread for anti-starvation; both HEADs still equalled their consumed SHAs, with no new delta. BACKROOM publication work remains with its assigned owner.

Full run record: [INTEGRATION_STATE_RUN_139_AUGUST_MAIN_HQ_HISHIRO_STRIPCLUB.md](INTEGRATION_STATE_RUN_139_AUGUST_MAIN_HQ_HISHIRO_STRIPCLUB.md).


## Run 135 — 2026-11-28 — Photo Submissions publication-debt audit

No WIKI reader path changed in this run. The checkpoint-first Photo Submissions audit found no unrepresented file-level text-safe A/B candidate; this is **not** a declaration that the family is closed. The two cumulative handoffs remain open and the distinct accepted A/B remainder remains unknown / not certified / not zero.

- **Census:** 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked branch identities, 21 historical refs absent remotely, 0 newly discovered active branches. Five remain review-overdue: Photo Submissions, QOTD Officers, August Reunion, BACKROOM, and Main HQ.
- **Photo branch:** `archive-miner-photo-submissions-2021`, HEAD / last_seen / last_consumed `d45d441feca0110e9495f49b13df9666982bb45c`; no branch delta. 28/28 named files classified; 34/34 cumulative headings mapped (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B; 2 aggregate handoffs open.
- **Reader parity:** MAIN already carries the Valantina and Persephone scenes in `src/lib/photo-submissions-overrides.ts`, the Ansun/Persephone/Suzimasu person material in its people pages, and the Type-X/Mërcy event entries. WIKI already carries the Ansun, Persephone, Suzimasu, Type-X, and Mërcy dossiers plus their structured Cast/Episode references. Run133's Suzimasu person-first repair is present. No duplicate Cast entry, Episode, or mirrored biography was added.
- **Held item-level dependencies:** winner→poster artifact (receipt `795646309440815114`); missing reply parents `835940038549569627` and `872535327926009928`; inaccessible original media `835598011547516950` and `850373606083919892`; Type-X richer context `897041554089332737`; Mërcy stable identity/context `907472763281887304`; unresolved `🤳｜ul-photoshoot-event` audience/visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits. Full source filenames and dependency notes are in MAIN's [Run135 report](https://github.com/bossmugen/underlords/blob/master/archive-intake/INTEGRATION_RUN_135_2026-11-28_PHOTO_BLOCKER_AUDIT.md).
- **Anti-starvation:** QOTD Officers was checkpoint-first reviewed through `c51cd1914f65cb8ae65b850b1d0da85ffccb94ed`; DyingFox material is already integrated by its assigned owner, while native Officers/Voice remains source-blocked. Club-Only 2021–2026 was reviewed through `e45fb11c9239e236231bb65645dfd0285bc0078b`; the 11 locked A/B findings are unchanged and later target-room locality remains blocked. Neither branch had a new delta.
- **No consumption advance:** Photo, QOTD Officers, and Club-Only 2021–2026 all already had `last_consumed_sha = HEAD`; review timestamps/notes were refreshed, but no consumed SHA advanced. No miner branch was merged.

### Verification

- MAIN reader content remains on production commit `d171013f09b5cb524ad85dd91908a25968fe9266`; run [46176635910](https://github.com/bossmugen/underlords/actions/runs/46176635910), job `141076727815`, succeeded with the exact live production marker. MAIN's later Run135 commits modify only `archive-intake/*` ledgers/report, not reader paths.
- WIKI reader head at review was `b63bf63e2a7f7ca983c4b92798bf42b2b3036f2d`; build [46176640338](https://github.com/bossmugen/underlords-wiki/actions/runs/46176640338) and Pages deploy [46176640310](https://github.com/bossmugen/underlords-wiki/actions/runs/46176640310), deploy job `141076895903`, succeeded with exact `pages_build_version` `b63bf63e2a7f7ca983c4b92798bf42b2b3036f2d`. The Run135 WIKI state-ledger commit `3f643a6c3f0d0997f772aa86cb3773cd3e85f78e` was verified by build [46180333747](https://github.com/bossmugen/underlords-wiki/actions/runs/46180333747), job `141088219519`, and Pages deploy [46180333726](https://github.com/bossmugen/underlords-wiki/actions/runs/46180333726), deploy job `141088327544`; both succeeded and the deploy log confirmed exact `pages_build_version` `3f643a6c3f0d0997f772aa86cb3773cd3e85f78e`. The reader content itself remains at `b63bf63e2a7f7ca983c4b92798bf42b2b3036f2d`; no WIKI reader path changed.

The surface split remains intentional: MAIN owns the richer person/event narrative; WIKI owns searchable Cast and Episode structure. Photo remains `pending_publication / review_overdue`, not exhausted or consumed.


## Run 104 — Photo Submissions early-repeat Cast dossiers

The WIKI now has navigable guest Cast dossiers for LEXI, _-Laila-_, and Miihi, who were already named in the existing LOVE Episode but had no Cast routes. Laila's dossier now carries Gilli's exact `Welcome! One sec while I assign your roles hun` line and the 1.637-second gap after MEE6's welcome. The existing MAIN biographies already cover the same human story, so no MAIN prose was duplicated.

Reader commit `297948baf2dcd3444563282748c9e7fae606dc67` passed Astro build [46134475353](https://github.com/bossmugen/underlords-wiki/actions/runs/46134475353), job `140946595788`. The built output includes `/characters/lexi`, `/characters/laila`, and `/characters/miihi`; the built-site audit passed 636 HTML files and 25,701 internal references. Exact-commit statuses `wiki-build` and `wiki-preview` both succeeded; `wiki-preview` is posted only after the Pages build and deployment succeed. Live WIKI: https://bossmugen.github.io/underlords-wiki/

MAIN already covers the person-first versions in `src/content/people/lexi.md`, `src/content/people/laila.md`, and `src/content/people/miihi.md`. No MAIN reader file changed. No image binary was inspected or published; POSTED BY remains separate from MADE BY / CAPTURED BY / FEATURING.

Photo Submissions remains `pending_publication / review_overdue`: 28/28 named files classified, 34/34 cumulative headings mapped, 0 unclassified individual candidate files, 2 cumulative handoffs open, and distinct accepted A/B remainder unknown / not certified / not zero. The January winner-to-poster bridge, missing reply parents, uninspected original media, audience/visibility, unsupported credits, richer Type-X context, and Mërcy identity/context remain held.

Run 104 census: 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked entries, 21 historical refs absent remotely, 0 new branches. Five families remain review-overdue: Photo Submissions, QOTD Officers, August Reunion, BACKROOM, and Main HQ. Checkpoint-first reviews covered Photo Submissions, Club-Only 2021–2026, Club-Only 2020, and QOTD Officers. All four branch HEADs equaled their last consumed SHAs; no miner cursor advanced. Club-Only 2021–2026 remains access-limited for later target-room retrieval; Club-Only 2020 Danny/Carlene/B-chan profile work remains with its assigned publication owner; Feli↔Mugs remains unresolved.

## Previous detailed run — Run 101
 — BACKROOM Earl Grey Photoshoot planning Episode

The WIKI now indexes the August 26, 2021 Mugen–Anthos planning scene as Episode `mugen-earl-grey-photoshoot-idea-burst-2021` in `src/data/integrator-episodes.ts`. Source handoffs: BACKROOM branch `archive-miner/backroom-deals-2026-08-24`, cumulative `findings.md` section “A — Aug 26 2021: Mugen's two-pot Earl Grey idea burst” and `receipts.md` section “Two pots of Earl Grey”; receipts `880377260564168714`, `880383286529126400`, `880383366367698964`, `880383379227426856`, `880383409665507388`, `880383414967083069`.

Reader commit `0437ff92c33c710b4a0fc4e6f1905fff6eaff2f4` passed Astro build [46131759972](https://github.com/bossmugen/underlords-wiki/actions/runs/46131759972), job `140938250528`, and Pages deployment [46131759963](https://github.com/bossmugen/underlords-wiki/actions/runs/46131759963), deploy job `140938358436`, report job `140938411970`. Exact `pages_build_version`: `0437ff92c33c710b4a0fc4e6f1905fff6eaff2f4`.

MAIN needed no duplicate narrative: `src/content/people/mugen.md` already carries the person-first planning scene and Petty Crimes callback. Its current blob matches live production commit `88f44da98d8ffe6f0f4dc0868d675440288f9d5e`; production run [46130438027](https://github.com/bossmugen/underlords/actions/runs/46130438027), job `140934154515`, passed the exact live marker. The surface split is intentional: MAIN owns the character read; WIKI owns the searchable Episode.

BACKROOM remains open: 61 numbered passes, 60 site-candidate handoff files, 240 headings; distinct accepted A/B remainder unknown / not certified / not zero. No miner consumed SHA advanced. Full census and the two Club-Only recovery checks are recorded in the detailed Run 101 report.

## Previous detailed run — Run 100

Run 100 repaired a real reader-level indexing gap: Type-X and Mërcy were already named in the MAIN event prose and in WIKI Episode loglines, but were missing from the structured WIKI Episode cast arrays. Both now have guest Cast entries and dossier snapshots. Type-X retains stable account ID 615280089541771359; Mërcy remains a display-name-only entry with no stable account ID or identity merge. The existing NightLife and Gabu runbook Episodes now include their respective submitters.

Reader commit 7d8f356d8971511ca6ea5be5f9efcc71a39c7ec8 passed Astro build 46128978369/job 140929759943 and Pages deploy 46128978467 (exact pages_build_version 7d8f356d8971511ca6ea5be5f9efcc71a39c7ec8). The report ledger update commit 294fc1037574c59c426d1f3a45ffc00f0521c8c9, which added the QOTD anti-starvation review, also passed build 46129877864 and Pages deploy 46129877830; exact pages_build_version 294fc1037574c59c426d1f3a45ffc00f0521c8c9.

No MAIN narrative was copied. MAIN already had both names and dated submission facts. The Photo Submissions family remains pending publication because two cumulative handoffs remain open and the distinct accepted A/B remainder is unknown/not certified/not zero. Richer Type-X context, Mërcy's stable identity/context, the winner-to-poster artifact, missing reply parents, original media, event visibility, and unsupported image credits remain held.

Anti-starvation reviews also covered Club-Only 2021–2026 and QOTD Officers. Both branches were already consumed through their current HEADs; neither had a new delta. QOTD's DyingFox candidate queue remains with its assigned owner.

MAIN's last verified live commit remains 4ea52f2f5aebd3d25186302e0bce4ab92f8c8fc4. A later unrelated MAIN workflow on acf8747721d46f7138139e84e7b06e28ccabe776 failed the roster-route verifier because amexistir lacks a categorized roster entry or explicit archive-only route; no claim is made that the failed latest MAIN head is deployed.

Full branch census, consumed SHA state, pending-publication inventory, and MAIN production verification are recorded in the linked Run 100 report and the main repository's archive-intake/INTEGRATOR_BRANCH_STATE.json.


## Run 105 — 2026-11-28 — Photo Submissions: Grimlee Cast route + Popstar receipt

This run repaired one older accepted Photo Submissions reader gap. The miner branch had no new commit; publication debt remained actionable.

### Full census and branch reviews

- MAIN census: **30 active miner refs** (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked identities, 21 historical refs absent remotely, 0 newly discovered active refs, 0 active HEAD advances.
- Five review-overdue families remain: Photo Submissions, QOTD Officers, August Reunion, BACKROOM, and Main HQ.
- Census was persisted on MAIN in `archive-intake/INTEGRATOR_BRANCH_STATE.json`, commit `1fd2ac9680dd8e33545be44474cbd678252dfe5a`.
- Photo Submissions branch `archive-miner-photo-submissions-2021`: HEAD / consumed `d45d441feca0110e9495f49b13df9666982bb45c`; checkpoint-first review, no miner delta.
- Club-Only 2021–2026 recovery `archive-miner/club-only-2021-2026-hourly`: HEAD / consumed `e45fb11c9239e236231bb65645dfd0285bc0078b`; checkpoint-first review, no delta; target-room locality remains blocked.
- August Living Ensemble `archive-miner/aug-2026-living-ensemble-hourly`: HEAD / consumed `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`; base checkpoint, Run 28 overlay, integration state, site candidates, and open questions reviewed; no delta. Momo Anansa / Fire Legacy prehistory is already owned/integrated elsewhere and was not duplicated.
- No miner branch was merged or cherry-picked into a publishing branch. No consumed SHA advanced.

### Reader change — Grimlee

Source: Photo Submissions branch handoff `site-candidates-hourly.md`, heading “Grimlee was quietly in this thing for months”; cross-checked against `people-index.md#Grimlee` and the four rows in `media-index.md`. There is no standalone `site-candidate-*.md` for this hourly heading.

Exact receipts:
- Waltz — `864030989507624960`
- Dusk til Dawn — `872752786582937600`
- Popstar — `878410496716443678`
- Winter — `917748209730875403`

MAIN already had the person-first biography and WIKI already had the dossier and Photoshoot Episode. The missing reader piece was Cast discoverability; the Popstar message ID was also missing from both person-level source lists. The new WIKI Cast entry uses `father.grim` as a handle alias only; no stable numeric account ID was invented. Blank captions are not a personality read, and POSTED BY is not promoted to MADE BY / CAPTURED BY / FEATURING.

### WIKI reader paths

- New `src/data/cast-run1615-photo-submissions-grimlee.ts`
- Updated `src/data/cast.ts`
- Updated `src/data/dossier-snapshots/grimlee.md`

Reader commit / Pages version: `0f7b63a96cafd180ecb1726e4ebd9fb13e7fdfc2`.

- Astro build [46136576283](https://github.com/bossmugen/underlords-wiki/actions/runs/46136576283), job `140953110803`: **SUCCESS**.
- Built output includes `/characters/grimlee/index.html` and existing `/episodes/grimlee-four-rounds-no-caption-2021/index.html`.
- 637 HTML pages built; built-site audit passed 637 HTML files / 25,737 internal references.
- Pages run [46136576265](https://github.com/bossmugen/underlords-wiki/actions/runs/46136576265): build `140953132371`, deploy `140953235143`, report `140953321387` all **SUCCESS**; `pages_build_version` exactly matches `0f7b63a96cafd180ecb1726e4ebd9fb13e7fdfc2`.

### MAIN reader verification

MAIN `src/content/people/grimlee.md` adds the exact Popstar receipt and removes the stale missing-ID note. Commit `e5d7b87e638523332fa5df65f83eeec4e5b759b1`; production run [46136524737](https://github.com/bossmugen/underlords/actions/runs/46136524737), job `140952949702`: **SUCCESS**, including exact live production marker confirmation.

### Surface ownership

MAIN retains the richer person story. WIKI owns the Cast route and structured round index. No new Episode and no copied MAIN prose. No image binary was inspected or published.

### Remaining Photo publication debt

- 28/28 named candidate files classified; 34/34 cumulative headings mapped; 0 unclassified individual files.
- 2 cumulative handoffs remain open; distinct accepted A/B remainder remains **unknown / not certified / not zero**.
- Still held: January winner-to-poster bridge; reply parents `835940038549569627` / `872535327926009928`; uninspected original media `835598011547516950` / `850373606083919892`; richer Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; audience/visibility of `🤳｜ul-photoshoot-event`; unsupported image credits.
- Photo remains pending-publication / review-overdue. Do not mark the family exhausted or consumed.


## 2026-11-28 Run106 — BACKROOM Key Wall self-audit episode completion

- Assigned source branch: `archive-miner/backroom-deals-2026-08-24`, HEAD / last_consumed_sha `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Checkpoint read first; Pass 61 overlay, current cumulative handoffs, and Pass 42 candidate/findings/receipts reviewed directly on the miner branch. No branch delta; consumed cursor did not advance.
- Candidate: `site-candidates-pass-42.md` / `findings-pass-42.md` / `receipts-pass-42.md`; Key self-audit receipt `946484073768054815`, Gilli direct reply `946563974328119307`, pooled Deleted User Wall-of-Fame line `946502428424024135`. MAIN already has the person-first story in `src/content/people/key.md`; WIKI dossier `src/data/dossier-snapshots/key.md` already has the structured claim. The existing Episode was incomplete and used the wrong pronoun. Updated only `src/data/integrator-episodes.ts`, episode `wall-throwback-shames-2021-2022`: corrected Key to he/him, distinguished the anonymous pooled reply from Gilli's direct `OG wall of shamer here uwu`, and added Gilli to cast. No new duplicate Episode or mirrored biography prose.
- WIKI reader commit: `5a616c9b23de644d332728d94f0f361c2fd83eae`. Build `46139046395`, job `140960695562`: SUCCESS. GitHub Pages preview deployment `46139046367`, jobs `140960695565` / `140960808864` / `140960868864`: SUCCESS; target `https://bossmugen.github.io/underlords-wiki/`. Cloudflare `underlords-wiki.pages.dev` production fingerprint was not independently available, so this is recorded as Pages-preview verified, not a separately confirmed Cloudflare production commit.
- MAIN reader paths checked: `src/content/people/key.md` and `src/lib/wall-archive-exhibits.ts`; no MAIN reader edit required. Current MAIN production commit remains `e5d7b87e638523332fa5df65f83eeec4e5b759b1`, run `46136524737`, job `140952949702`: SUCCESS including exact-master build/deploy/live-commit verification.
- Additional anti-starvation reviews: Club-Only 2021–2026 checkpoint + cumulative findings/site candidates/rabbit-holes/receipt index at `e45fb11c9239e236231bb65645dfd0285bc0078b`; Club-Only 2020 checkpoint at `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`; Main HQ checkpoint at `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`. Each HEAD equaled its consumed SHA; no new miner delta and no cursor advance. Main HQ quarry remains exhausted at its current source boundary; raw transcript remains unavailable.
- Pass 58 Akariel/Zyrcant source identity bridge remains a hard conflict with user-confirmed separate-person canon; no merge. Akariel's caught-in-4k/WALTZ/DUSK material and Zyrcant's Kahoot/top-three profile are already separately represented. DUSK/Wall media remain individually uninspected.
- BACKROOM remains `review_overdue / pending_reconciliation`; 61 numbered passes, 60 site-candidate files, and 240 top-level headings are handoff counts, not a distinct accepted A/B count. Distinct accepted A/B remainder remains unknown / uncertified / not zero. Pass 53/56 private officer-room material, Pass 58 media, Pass 43 Anjou images, Pass 39 screenshots, and raw 2022–2023 War Room source remain individually held; none blocks the text-safe Key repair.


## Run 107 — Photo Submissions: Gilli/Ren Example Photos reader repair

The WIKI Ren dossier now carries the full seven-date Example Photos sequence and the repeated Gilli → Ren setup pairing on August 1 and August 15. The existing structured Episode already held the complete scene, so no duplicate Episode was created. MAIN's person-first Ren biography now folds the same shared-work beat into the narrative.

WIKI reader commit / exact Pages build version `9a289b7d501e2c922cd45a22f4df80f4bfc9c6fb` passed Astro build [46140484698](https://github.com/bossmugen/underlords-wiki/actions/runs/46140484698), job `140965085879`, with 637 pages and 25,743 internal references. Pages deployment [46140484676](https://github.com/bossmugen/underlords-wiki/actions/runs/46140484676), deploy job `140965205690`, report job `140965261474`, succeeded on the exact build version. MAIN commit `cb3cc763a7a0c2481f0c36614b552db2a590f37b` passed production build/deploy [46140481074](https://github.com/bossmugen/underlords/actions/runs/46140481074), job `140965073994`; 304 HTML pages, 130 public person bodies, and 10,362 internal hrefs passed, with the live marker matching the exact commit.

Source candidate: `site-candidate-2026-08-25-2045-gilli-ren-repeat-example-pair.md`; receipts `871516734203527198`, `871516826079731712`, `876518547826819121`, `876519248116219915`, `876863548733681695`. No image-maker/capturer/featured credit or formal Photoshoot office was inferred. Photo Submissions remains open: 28/28 named files classified, 34/34 cumulative headings mapped, 2 cumulative handoffs open, 3 source/provenance holds and 1 superseded heading; distinct accepted A/B remainder unknown / not certified / not zero. Full report: [Run 107](integration-state/run-107-2026-11-28-photo-gilli-ren-example-pair.md).


## Run 108 — 2026-11-28 — Main HQ Anayss coffee routine / Gabu relationship repair

The WIKI Anayss dossier now gives the coffee routine a proper person-level home. The existing Episode `anayss-coffee-boot-sequence-2020` already preserved the scene, so no duplicate Episode was added. The dossier now gives Gabu a lived relationship entry around the repeated coffee requests and the exact `maam drink water too` check-in, and Petty Crimes carries the recurring Snow White `all the coffee` GIF plus the September 22 four-message sequence.

Source: Main HQ branch `archive-miner/main-hq-hourly`, base `site-candidates.md#Anayss — coffee before language` and `people-index.md#Anayss`; Club Only receipts `749259018220077087`, `749259194531577856`, `749967471657615370`, `749969036678266901`, `751050916584489061`, `751051268377542687`, `751816722381537321`, `752847094477226026`, `752847113045671988`, `756131460749983859`, `757929930586587146`, `757929944067211385`, `757929954330804244`, `757929956956307526`.

WIKI reader commit / Pages build version `03f2123a88c378daf663c53cdd9cb6ca76a25b19`. Astro build [46141230902](https://github.com/bossmugen/underlords-wiki/actions/runs/46141230902), job `140967399180`, succeeded; built-site audit passed 637 HTML files / 25,743 internal references. Pages deployment [46141230924](https://github.com/bossmugen/underlords-wiki/actions/runs/46141230924), jobs `140967399554`, `140967502141`, `140967559232`, succeeded on the exact Pages build version. The downloaded artifact contains `characters/anayss/index.html` with the updated dossier. The build still reports two orphan-page warnings for Key/Torr and non-fatal duplicate dynamic-route warnings, including Anayss; the built route is present.

MAIN reader path `src/content/people/anayss.md` was strengthened in its existing `Dawn Beverage Propaganda` Petty Crimes entry; commit `1a99a00523776e60019db75e9904886a5e36fe0e` passed production run [46141228197](https://github.com/bossmugen/underlords/actions/runs/46141228197), job `140967391103`, including the exact live-production marker.

August Run 28 Momo / Anansa / Fire Legacy was rechecked and is already integrated; no duplicate. August remains open with 27 file-level handoffs. Main HQ remains open with 47 file-level handoffs, base 15/16 reader-covered and Gabu Health Mafia source-blocked pending exact IDs/speaker chain and accessible raw HQ ZIP. Distinct accepted A/B remainder remains unknown / not certified / not zero. Club-Only 2021–2026, Club-Only 2020, and QOTD anti-starvation reviews found no new delta. No miner branch was merged and no consumed SHA advanced.


## Run 109 — 2026-11-28 — BACKROOM Pass60 Moments side door / Ephxs–Ghoulie

MAIN adds the missing side-door story to the existing Photoshoot event and folds Ephxs’s “Who has my ghoulie?” entrance into Ghoulie’s biography. WIKI keeps its existing structured Episode, adds Ghoulie to the cast, and adds Ephxs to searchable Cast with Ghoulie/Gilli relationships. Existing Ephxs, Reiinnaa, and BobaReii profile chronology was already present; no duplicate biography prose or duplicate Episode was created.

MAIN commit `eca0d6f1eb49b2ede574f28fe8953e9f0f70d293` passed production build/deploy [46142706215](https://github.com/bossmugen/underlords/actions/runs/46142706215), including exact live-marker verification. WIKI commit / Pages build version `cd5c05c7640bd8cbefcddcda66e935eabfd6d034` passed Astro build [46142708313](https://github.com/bossmugen/underlords-wiki/actions/runs/46142708313) and Pages preview [46142708282](https://github.com/bossmugen/underlords-wiki/actions/runs/46142708282); 638 HTML files and 25,786 internal references passed audit.

Pass60 receipts: `871220461395124304`, `871220484782567425`, `871220485453651979`, `879237597300408341`, `928732197270220860`, `887091618992242740`, `887271925544546344`, `891842910838988800`, `891843127713890355`, `895299124923080754`, `898155892124581929`, `898159542578319390`, `898159601067896893`. The three exact image binaries remain separately source-blocked; transmission method and unresolved identity/relationship edges remain backstage.

Pass35 Ren/Tae reader debt is now verified on both current descendants. BACKROOM still has 59 of 60 file-level handoffs to reconcile; the 61-pass / 240-heading counts are not a distinct accepted A/B count. The family remains open and no miner consumed SHA advanced. Full report: [Run 109](integration-state/run-109-2026-11-28-backroom-moments-side-door.md).


## Run 115 — 2026-11-28 — Photo Submissions Cast and Saber-episode repair

WIKI added the missing structured Cast entry for **YｏＣｈａｎ9**. The MAIN person page and WIKI dossier/Scary Episode already contained the one-emoji Scary scene; the gap was discoverability in the structured Cast index. The new guest entry uses the stable `foxkanojo` account ID `835022648157143090` and joins the existing `archive-cast` group. Source: Photo Submissions candidate `site-candidate-2026-08-25-1245-yochan9-scary-eyes.md`; opening receipt `900068070364684408`; submission `900196282289774612`; attachment `900196281803231272`.

The existing Episode **“Sye Reviewed the Robot. Gabu Gave It the Keys.”** now runs through **December 22, 2021** instead of stopping at October 25. It includes Gabu's November 1 judge-deadline reminder, the December 2 December-6 opening reminder and 23.520-second correction, and the December 22 pinned `Photoshoot Event commands` runbook. It remains one continuous Photoshoot/Saber operations arc rather than a duplicate Episode. Source: `site-candidate-2026-08-26-2110-photoshoot-event-commands.md`; receipts `904887320279396372`, `904887320883396658`, `915994853228281897`, `915994854578864148`, `915994951878340658`, `915994952721395753`, `923268688151445544`.

MAIN already had both stories in `src/content/people/yochan9.md` and `src/content/people/gabu.md`; no MAIN reader prose was duplicated. The WIKI reader paths changed were `src/data/cast-run1618-photo-submissions-yochan9.ts`, `src/data/cast.ts`, and `src/data/integrator-episodes.ts`.

WIKI reader commit / exact Pages build version: `156399ca7a9f6bffe05f7aafada1479f09634463`. Astro build [46148522203](https://github.com/bossmugen/underlords-wiki/actions/runs/46148522203), job `140989739486`, succeeded. Pages preview/deploy [46148521990](https://github.com/bossmugen/underlords-wiki/actions/runs/46148521990), deploy job `140989850738` and report job `140989906089`, succeeded; deploy log confirmed exact `pages_build_version` and published URL https://bossmugen.github.io/underlords-wiki/.

MAIN reader source was unchanged. Its latest verified production reader commit remains `c98624dc9fe26d68f39676d71523fbe44a15be34`, production run [46134037097](https://github.com/bossmugen/underlords/actions/runs/46134037097), job `140945260132`, with the exact live production marker matched.

The Photo Submissions miner HEAD and consumed SHA are both `d45d441feca0110e9495f49b13df9666982bb45c`; no cursor advanced. The family remains open: 28/28 named candidate files classified, 34/34 cumulative headings mapped, 2 cumulative handoffs open, 3 source/provenance holds, 1 superseded, and distinct accepted A/B remainder unknown / not certified / not zero. No miner branch was merged.


## Run 116 — 2026-11-28 — Zhēnxī: Lobby intake → Wall speedrun

**Source / reconciliation**

- Primary assigned handoff: `archive-miner/main-hq-hourly` at `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`.
- Candidate: `archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1645.md#Zhēnxī intake-to-Wall speedrun`.
- Supporting handoffs: `hourly-findings-2026-08-25-1645.md`, `receipt-delta-2026-08-25-1645.md`, and `open-questions.md`.
- Receipts: Lobby `845549948506472468`, `845550058569072671`, `845550095118106655`, `845550152210448414`, `845550309941444668`, `845550326572646450`; Wall `845551682191884339`, `845551707634139136`, `845551777184612382`, `845553640622391316`, `845553735748419664`.
- The underlying scene is from Lobby and Wall, not Main HQ. The Main HQ miner handoff is the intake path only.

**WIKI reader changes**

- Added Cast dossier `src/data/dossier-snapshots/zhenxi.md`.
- Added Cast registration `src/data/cast-run1619-zhenxi.ts` and imported/applied it in `src/data/cast.ts`.
- Added Episode `zhenxi-lobby-to-wall-speedrun-2021` in `src/data/integrator-episodes.ts`.
- The dossier is person-first: small trust-based circle, polite-insult preference, Rummy as an explicit close friend, Ren's Lobby handoff and later Wall target, and the July 2022 return-fire. Platelet status is carried as user-confirmed canon. No similar-name identity merge is made.

**Cross-surface result**

- MAIN already had the later Wall response; its existing Zhēnxī section was expanded with the Lobby welcome, Ren's tour handoff, `I am scare`, and the 6m53s welcome-to-tag interval. The room's “within 6 minutes” and “New record?” remain jokes, not a stopwatch record.
- MAIN reader commit: `91832845de494b7c8e1b09f51f5cdf39d71e8640`. Production build/deploy [46150446259](https://github.com/bossmugen/underlords/actions/runs/46150446259), job `140995700414`, succeeded; Cloudflare confirmed the exact live production marker for this commit.
- WIKI reader commit: `70e258d65a64c1f3b67e8adc93612ed489124579`. Astro build [46150673971](https://github.com/bossmugen/underlords-wiki/actions/runs/46150673971), job `140996420997`, succeeded. Pages deploy [46150673939](https://github.com/bossmugen/underlords-wiki/actions/runs/46150673939), deploy job `140996516025`, succeeded with exact `pages_build_version` `70e258d65a64c1f3b67e8adc93612ed489124579`; published URL: https://bossmugen.github.io/underlords-wiki/.

**Dedupe and holds**

- August Run27 candidates Persephone, SaraBunny, and Seth were already represented on both readers; Run28 Momo / Anansa / Fire Legacy was also already represented. No duplicate prose was added.
- The earlier Ren image post (`image0.png`, attachment `845549197867876414`) remains uninspected and has no stored reply edge to the later Zhēnxī tag. No image description, preloaded-evidence claim, or maker/capturer/featured attribution was published.
- Main HQ Gabu Health Mafia remains blocked pending exact receipt IDs/speaker chain and accessible raw HQ ZIP. August Gilli image and Pebble identity holds remain separate.
- August still has 27 file-level handoffs; Main HQ still has 47. Distinct accepted A/B remainder for both families remains unknown / not certified / not zero. No family is marked exhausted.

**Branch state**

- Full census: 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked branch records, 21 historical refs absent remotely, no newly discovered active branch. Five branches remain pending/backlog/overdue: Photo Submissions, QOTD Officers, August Reunion, Backroom, and Main HQ.
- Reviewed this run: August Reunion Run27/28 handoffs; Main HQ 1645 candidate/findings/receipt delta; QOTD checkpoint/integration state; Club-Only 2021–2026 checkpoint; Club-Only 2020 checkpoint.
- No miner branch was merged. No `last_consumed_sha` advanced: selected branch HEADs already equalled their consumed SHAs. The Main HQ and August publication families remain open.


## Run 119 — 2026-11-28 — FAMILY schedule revision (Photo Submissions)

**Source and reconciliation**

- Primary branch: `archive-miner-photo-submissions-2021`, HEAD `d45d441feca0110e9495f49b13df9666982bb45c`; `last_consumed_sha` already equalled HEAD. No new miner delta was present.
- Candidate files reviewed: `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-25-0945-family-deadline-elasticity.md` and `site-candidate-2026-08-26-2110-schedule-revisions-crosscheck.md`.
- Receipts: Gabu's FAMILY opening `907316247161614426`; Anthos's revised public schedule `910920971366588527`; the submission-room closure `911677800908472430`.
- The later Announcements cross-check corrects the older “unexplained five-day overrun” framing: the public submission deadline had been revised from Nov. 15 to Nov. 19 by Nov. 18. The room's closure notice arrived Nov. 20 and still pointed to Nov. 22 results. The reason for the revision and the one-day closure gap remain unresolved.

**WIKI reader change**

- Added Episode `family-photoshoot-deadline-revision-2021` to `src/data/integrator-episodes.ts`.
- The WIKI episode keeps the schedule/closure chronology searchable without copying MAIN's prose.

**Cross-surface result**

- MAIN already carries the reconciled STALKER and FAMILY schedule story in `src/lib/photo-submissions-overrides.ts`; no duplicate MAIN reader edit was made.
- The MAIN reader blob is unchanged between current `master` and live production commit `173d2283cb94bec7e944072063c727676f8430ab`. Production run [46150967311](https://github.com/bossmugen/underlords/actions/runs/46150967311), job `140997305363`, passed the exact “Verify, build, deploy, and confirm live commit” step.
- WIKI reader commit / exact Pages build version: `97918c598eaed85081e17c62f0fbe62848a5b39b`. Astro build [46153148752](https://github.com/bossmugen/underlords-wiki/actions/runs/46153148752), job `141003937724`, succeeded. GitHub Pages deploy [46153148706](https://github.com/bossmugen/underlords-wiki/actions/runs/46153148706), deploy job `141004049687` and report job `141004131525`, succeeded; the deploy log confirmed `pages_build_version` exactly matched the reader commit and published to https://bossmugen.github.io/underlords-wiki/.
- Local checkout/build was unavailable because the runtime could not resolve GitHub; repository Actions performed the Astro build and Pages deployment successfully.

**Anti-starvation review and remaining debt**

- Also reviewed Backroom Pass 61 directly: checkpoint, site-candidates, findings, receipts, rabbit holes, people index, and incident index. Panda/Eos WALTZ and Candy WINTER are already represented on the current reader surfaces; no duplicate was added. War Room 2022–2023 remains source-blocked because the original `6 war room.zip` backing bytes are unavailable.
- Full census: 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked branch identities, 21 historical refs absent remotely, no newly discovered active branch. Five branches remain `review_overdue`: Photo Submissions, QOTD Officers, August Reunion, Backroom, and Main HQ.
- Photo family remains open, not exhausted: 28/28 named candidate files classified; 34/34 cumulative headings mapped; 0 unrepresented file-level text-safe candidates; 2 aggregate handoffs still open; 3 source/provenance holds; 1 superseded candidate; distinct accepted A/B remainder still unknown / not certified / not zero. The original media and unsupported maker/captor/featured attributions remain blocked. No `last_consumed_sha` advanced.


## Run 120 — 2026-11-28 — BACKROOM Pass59 reader verification

BACKROOM `archive-miner/backroom-deals-2026-08-24` was read directly at HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`; `last_consumed_sha` already equalled HEAD. The base `checkpoint.md` was read first, followed by the Pass59 checkpoint, site-candidates, findings, receipts, rabbit-holes, people-index, and incident-index handoffs.

The Pass59 text-safe material is already reader-covered: the three-round Kahoot program and Ren's August spelling-code fiasco are in MAIN's event/history owners and WIKI Episode `ul-kahoot-2021-three-rounds`; Nelph's direct Lobby self-ID, second-Kahoot result, practical event reminders, and 2FA follow-through are on MAIN `/people/nelph` and WIKI Cast dossier `nelph`. `Nelphie` remains an alias. No duplicate Episode, Cast entry, or biography paragraph was added; WIKI reader paths changed: none.

Pass59 source receipts: `850534904475418655`, `851168710680379422`, `864921845160214528`, `865313236172537866`, `873628678809088010`, `873686056938123284`, `873686072561926144`, `873686142720024686`, `874033999436189746`, `874034086434463774`, `788827631642345493`, `901635188013035520`, `912148868681056297`, `912585110304460851`, `912585981268480091`, `916135374592540682`.

MAIN production run [46150967311](https://github.com/bossmugen/underlords/actions/runs/46150967311), job `140997305363`, succeeded with the exact live-production marker for commit `173d2283cb94bec7e944072063c727676f8430ab`; the relevant MAIN reader blobs are unchanged on current master. WIKI main / Pages build version `36745b2429e8efb3938a1c164999ea93b7d88400` passed Astro build [46153472512](https://github.com/bossmugen/underlords-wiki/actions/runs/46153472512) and Pages deploy [46153472481](https://github.com/bossmugen/underlords-wiki/actions/runs/46153472481); the deployment log confirms the exact `pages_build_version` and public URL.

Pass60 Moments Submission Side Door / Ephxs–Ghoulie and Pass61 Panda/Eos WALTZ + Candy WINTER remain already integrated; no duplicate copy was added. June's top-four Kahoot result remains unexplained, July's three winners remain unranked, and the August redo has no result receipt. Poster/GIF media remain uninspected; no maker/captor/featured credit or Speeling Bee equivalence is inferred.

BACKROOM remains open and `review_overdue` / `pending_reconciliation`. Its 61 numbered passes and 240 top-level headings are not a distinct accepted A/B count; remaining candidate count is **unknown / uncertified / not zero**. No consumed SHA advanced. Raw War Room 2022–2023 remains source-blocked pending accessible `6 war room.zip` bytes; officers-only Pass53/55 material remains withheld. Full report: [Run 120](integration-state/run-120-2026-11-28-backroom-pass59-verification.md).


---

## Run 122 — 2026-11-28 — Photo Submissions verification

**No new WIKI reader prose was required.** The early-repeat entrant candidate was already integrated in Run 104; this run rechecked the current Cast/dossier owners and verified them on the current exact Pages deployment. Full details and source receipts: [Run 122 report](integration-state/run-122-2026-11-28-photo-submissions-verification.md).

- Source: `archive-miner-photo-submissions-2021`, HEAD = consumed SHA `d45d441feca0110e9495f49b13df9666982bb45c`.
- Candidate: `site-candidate-2026-08-27-0010-early-repeat-entry-context.md`; LEXI / Laila / Miihi receipt groups checked against `src/data/cast-run1614-photo-submissions-early-entrants.ts`, `src/data/cast.ts`, their dossier snapshots, and the LOVE Episode.
- Current WIKI main / Pages version: `554acb53d403ceb337538be325b035cdd17728b1`; Astro build [46158586169](https://github.com/bossmugen/underlords-wiki/actions/runs/46158586169) succeeded (643 HTML pages; 25,987 internal references). Pages deploy [46158586167](https://github.com/bossmugen/underlords-wiki/actions/runs/46158586167) succeeded with exact `pages_build_version`.
- MAIN companion production: `8d92e2fbdb17bc42b415ad6241128c362aa6fe90`; build/deploy [46158409022](https://github.com/bossmugen/underlords/actions/runs/46158409022) succeeded with exact live marker. No MAIN or WIKI reader paths changed in Run 122.
- Photo family remains `pending_publication / review_overdue`: 28/28 named candidate files classified; 34/34 headings mapped; 0 unrepresented file-level text-safe A/B; 2 aggregate handoffs open; 3 source/provenance-blocked; 1 superseded; distinct accepted A/B remainder unknown / not certified / not zero.
- Backroom Pass 61, Club-Only 2021–2026, and Club-Only 2020 checkpoint-first reviews found no new delta. Panda/Eos WALTZ and Candy WINTER were already represented. War Room 2022–2023 remains source-blocked pending accessible `6 war room.zip` bytes.
- No miner consumed SHA advanced. Five branches remain review-overdue: Photo Submissions, QOTD Officers, August Reunion, Backroom, Main HQ.


## Run 123 — 2026-11-28 — BACKROOM Pass36 Shame War / Tae dossier repair

- Source: `archive-miner/backroom-deals-2026-08-24`, HEAD / last_seen / last_consumed `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Base `checkpoint.md` read first, then Pass36 checkpoint, site-candidates, findings, receipts and rabbit-holes directly on the miner branch.
- MAIN changed `src/lib/wall-archive-exhibits.ts` and `src/content/people/tae.md`. WIKI changed the existing `wall-shame-ranking-war-2022` Episode in `src/data/integrator-episodes.ts` and Tae's Cast dossier `src/data/dossier-snapshots/tae.md`. Tae's defense of Rummy and Ansun's Whiskey redirect were missing from the selected sequence; the existing Episode was extended, not duplicated.
- Pass36 receipts: `973669323992346624`, `973669463058681896`, `973670119530188800`, `973670794263674910`, `973671748769812510`, `973671985987063849`, `973672586665947198`, `973673620817719417`, `973675343745536011`, `973675368819089438`, `973675383293608046`, `973675431414874132`, `973675440369729577`, `973676124162895912`. Tae's adjacent `she’s trying her hardest you goofs` is preserved from the same receipt sequence.
- MAIN reader commit `4bab51d55b4271d8ceb628f40e5d3cf531cdb27a`: production run [46161027360](https://github.com/bossmugen/underlords/actions/runs/46161027360), job `141028153074`, exact Cloudflare live marker SUCCESS.
- WIKI reader commit `02574e8809e6d7ccfef980abfce0d96fbde385c4`: Astro build [46161029799](https://github.com/bossmugen/underlords-wiki/actions/runs/46161029799), job `141028161280`, SUCCESS; Pages preview [46161029810](https://github.com/bossmugen/underlords-wiki/actions/runs/46161029810), job `141028161565`, SUCCESS with exact Pages build version. Built routes include `/episodes/wall-shame-ranking-war-2022/` and `/characters/tae/`.
- Pass35 `backroom-pass35-ren-tae-bestie-wall-2026-11-28` was already present on both reader surfaces and is now `integrated_verified` after exact current build/deploy verification; no duplicate paragraph added.
- `IMG_8410.png` (message `973675315169738804`) remains individually source-blocked/uninspected. Pass35 Celeana reverse-Marie-Kondo and Tae roach-casualty images remain source-blocked; Hami price mechanic remains unresolved. Raw War Room `6 war room.zip` and QOTD native Officers/Voice ZIP remain unavailable/source-blocked.
- Full census: 30 active miner refs (26 slash / 4 hyphen), 51 tracked identities, 21 historical refs absent, 0 new, 0 stale, 30/30 consumed at HEAD. Anti-starvation QOTD checkpoint review found no new delta; DyingFox/Gilli material already integrated. No consumed SHA advanced.
- Five branches remain review-overdue: Photo Submissions, QOTD Officers, August Reunion, Backroom and Main HQ. BACKROOM remains open: 61 numbered passes / 60 handoff files / 240 headings; distinct accepted A/B remainder unknown / not certified / not zero.

Full report: [Run123 BACKROOM report](integration-state/run-123-2026-11-28-backroom-pass36-shame-war.md).


---

## Run 124 — 2026-11-28 — Photo Submissions current-reader revalidation

No new WIKI reader prose was required. The early-repeat entrant candidate and the related HamitteY, Nhou, newcomer, WALTZ, STALKER and FAMILY scenes already have their canonical structured Cast / Episode owners. No duplicate MAIN biography prose was copied into WIKI.

- Source branch: `archive-miner-photo-submissions-2021`, HEAD / last_consumed `d45d441feca0110e9495f49b13df9666982bb45c`; checkpoint-first handoff review, no branch delta.
- Candidate `site-candidate-2026-08-27-0010-early-repeat-entry-context.md` was rechecked against `src/data/cast-run1614-photo-submissions-early-entrants.ts`, `src/data/cast.ts`, the LEXI/Laila/Miihi dossier snapshots, and the LOVE Episode. HamitteY, Nhou, newcomer, WALTZ, STALKER and FAMILY candidate owners were also spot-checked. Full source receipt list and MAIN comparison: [MAIN Run124 report](https://github.com/bossmugen/underlords/blob/master/archive-intake/INTEGRATION_RUN_124_2026-11-28_PHOTO_RECONCILIATION.md).
- **Current WIKI live verification:** main head at verification `c3770ff7db00eea437b6c7da137d591ca168ed1b`; Astro build [46161673846](https://github.com/bossmugen/underlords-wiki/actions/runs/46161673846) / job `141030143265` SUCCESS; Pages deployment [46161673847](https://github.com/bossmugen/underlords-wiki/actions/runs/46161673847) / deploy job `141030276779` SUCCESS, report job `141030346064`; exact `pages_build_version` `c3770ff7db00eea437b6c7da137d591ca168ed1b`.
- **MAIN companion production:** reader commit `4bab51d55b4271d8ceb628f40e5d3cf531cdb27a`; [production run 46161027360](https://github.com/bossmugen/underlords/actions/runs/46161027360) / job `141028153074` SUCCESS with exact Cloudflare live marker.
- Reader paths changed in Run124: none on MAIN or WIKI. These existing deployments were reverified; no new reader build was triggered.
- Photo remains `pending_publication / review_overdue`: 28/28 named files classified, 34/34 headings mapped, 0 unrepresented file-level text-safe A/B, 2 cumulative handoffs open, 3 source/provenance-blocked, 1 superseded. Distinct accepted A/B remainder remains unknown / not certified / not zero.
- Holds remain: January winner→poster; missing parents `835940038549569627` / `872535327926009928`; inaccessible original media `835598011547516950` / `850373606083919892`; Type-X context `897041554089332737`; Mërcy display-name-only context `907472763281887304`; unresolved event-channel visibility and unsupported media credits.
- Anti-starvation: Club-Only 2021–2026 and Club-Only 2020 checkpoint-first recovery reviews found no new A/B delta. Later target-room locality remains blocked; Danny/Carlene/B-chan remain with their assigned owner; Feli↔Mugs remains unresolved. No raw archives re-mined and no consumed SHA advanced.

The WIKI state update is metadata-only; the live Pages version remains `c3770ff7db00eea437b6c7da137d591ca168ed1b`.


---

## Run 126 — 2026-11-28 — Main HQ Snow self-file speedrun

One accepted text-safe Main HQ candidate is now integrated on both complementary reader surfaces. The Snow scene deepens his existing Wall self-incrimination / procedure bit; it is not a new episode ledger.

- **Source branch:** archive-miner/main-hq-hourly, HEAD / last_consumed_sha e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c. No miner delta. Checkpoint read first; candidate/findings/receipt handoffs read directly from the miner branch.
- **Exact candidate:** archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-0645.md, with hourly-findings-2026-08-25-0645.md and receipt-delta-2026-08-25-0645.md.
- **Receipts:** 890297461095141456 (Snow says he will file his own Wall material before Ana and Hami), 890297467734724608 (attachment posted about 1.6 seconds later), 890297649884966923 (HamitteY true-replies to the attachment: “wow you are fast”).
- **MAIN:** src/content/people/snow.md. Reader commit 219ea276f9c76a40211163c93108da8b89ba3317; build/deploy workflow 46166751296, job 141045878896, SUCCESS. The subsequent live master descendant 7c3d718c4a64c8dcd3ec6fef5f293f7cdc525616 also passed production workflow 46167184150/job 141047217801; Cloudflare's live marker matched the exact commit.
- **WIKI:** src/data/dossier-snapshots/snow.md and the existing snow-self-files-wall-shame-2020-2021 Episode in src/data/integrator-episodes.ts. Reader commit / initial exact Pages build version b51bb318151a03e7a2007422524d47ae85f5fe32; build 46166777078/job 141045957781 and Pages 46166777152 (deploy job 141046162368, report job 141046222963) succeeded. The current live descendant 864ab64c33525c5f4caeae864869995e19d7810f also passed build 46167262751/job 141047453167 and Pages 46167262752 (deploy job 141047624962, report job 141047692824); exact pages_build_version matched. Production URL: https://bossmugen.github.io/underlords-wiki/.
- **Dedupe:** the existing WIKI Episode was extended, not duplicated. MAIN biography prose and WIKI structured Cast/Episode content remain distinct; no identical copy was mirrored.
- **Attribution boundary:** the attachment is POSTED BY Snow. Its pixels, maker, and capturer remain uninspected; no image content or credit was published.
- **August Reunion check:** Run17–28 candidate spot-checks found the selected person/scene material already represented on canonical owners; no duplicate. The previously integrated Meems, DyingFox QOTD school/food/name, Candy WINTER, Panda/Eos WALTZ, Momo/Anansa/Fire Legacy, Ren Officer Country, Yelik, Shiya, and Rummy/Cele material was not repeated.
- **Anti-starvation:** QOTD Officers, Club-Only 2021–2026, and Club-Only 2020 checkpoint-first reviews completed. DyingFox material is already integrated; native Officers/Voice remains source-blocked. Danny/Carlene/B-chan thin profiles remain with their assigned owner; Feli↔Mugs remains unresolved. No raw archives were re-mined.
- **Census:** 30 active miner refs (26 slash / 4 hyphen), 51 tracked branch identities, 21 historical refs absent, 0 newly discovered, 0 advanced, 30/30 consumed at HEAD. Five branches remain review_overdue: Photo Submissions, QOTD Officers, August Reunion, BACKROOM, and Main HQ.
- **Remaining publication debt:** August Reunion 27 and Main HQ 47 file-level handoffs. These are not distinct candidate counts; the distinct accepted A/B remainder remains unknown / not certified / not zero. Main HQ base remains 15/16 reader-covered, with Gabu Health Mafia exact IDs/speaker chain and raw HQ ZIP blocked. August Gilli media and Pebble identity remain held. Neither family is closed.
- **Consumption:** no last_consumed_sha advanced because all reviewed branch HEADs already equalled their consumed SHAs. The detailed MAIN report is [Run126](https://github.com/bossmugen/underlords/blob/master/archive-intake/INTEGRATION_FINAL_2026-11-28_RUN126_AUGUST_MAIN_HQ_SNOW_SELF_FILE_SPEEDRUN.md).


---

## Run 128 — 2026-11-28 — Photo Submissions reconciliation

No new WIKI reader prose was warranted. The assigned miner branch was read directly, checkpoint first, and the accepted text-safe candidates were compared against the actual Cast and Episode owners. The current WIKI already has the relevant structured material; no MAIN biography prose was copied into it.

- **Source:** \`archive-miner-photo-submissions-2021\`, HEAD / last_seen / last_consumed \`d45d441feca0110e9495f49b13df9666982bb45c\`. The checkpoint, manifest, integration state, open questions, media/people/receipt indexes, findings, cumulative candidate handoffs, and integrator handoffs were reviewed directly on the branch. No raw archive was re-mined.
- **Candidate reconciliation:** 28/28 named candidate files classified; 34/34 cumulative headings mapped (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded). There are 0 unrepresented file-level text-safe A/B candidates in that classified set. The two cumulative handoffs \`site-candidates.md\` and \`site-candidates-hourly.md\` remain open; the distinct accepted A/B remainder is unknown / not certified / not zero. This is not family closure.
- **MAIN/WIKI dedupe:** Cookie's Mafia correction aftershocks are already in the MAIN Cookie biography / Photo Submissions event owner and the WIKI \`juicy-cookie-crop-editor-paradox-2021\` Episode. Ren's Relax custom-emote caption, Ghostt's Scary \`worryShrug\`, Syv's Scary caption, Marsy's New Year caption, Anayss's Beach example-to-entry movement, and the existing Sye / Grimlee / Yochan9 / Persephone / early-repeat / HamitteY owners are already represented on their canonical readers. No duplicate Cast entry, Episode, or report-style paragraph was added.
- **WIKI reader paths changed:** none. Checked \`src/data/integrator-episodes.ts\`, \`src/data/cast.ts\`, \`src/data/cast-run1615-photo-submissions-grimlee.ts\`, and \`src/data/dossier-snapshots/grimlee.md\`, along with the existing Photo Submissions Cast/Episode owners.
- **Current WIKI verification:** current \`main\` SHA \`53e01abb1c48dceb2e40bb14a38c5dd0f679f474\` passed Astro build [46167634313](https://github.com/bossmugen/underlords-wiki/actions/runs/46167634313) and Pages deployment [46167634299](https://github.com/bossmugen/underlords-wiki/actions/runs/46167634299). Both workflow runs target the current \`main\` SHA.
- **MAIN companion verification:** current public-content commit \`6bb6de16706a5cdb8648e4a2f1c85fc672babd3a\` passed exact-master production run [46169276499](https://github.com/bossmugen/underlords/actions/runs/46169276499), including live-commit confirmation. The later census commit changes only \`archive-intake/INTEGRATOR_BRANCH_STATE.json\`; no public \`src/\` file changed.
- **Holds:** January winner→poster requires an assigned results/poster source; missing reply parents \`835940038549569627\` and \`872535327926009928\` remain unavailable; original media \`835598011547516950\` / \`850373606083919892\` remains inaccessible for safe pixel inspection; Type-X context, Mërcy stable identity, event visibility, and unsupported media credits remain bounded/held.
- **Anti-starvation:** Club-Only 2021–2026 and Club-Only 2020 checkpoints were reread first; both branches were already consumed through current HEAD, with no new delta. No consumed SHA advanced.
- **Family status:** \`pending_publication / review_overdue\`; 0 unrepresented file-level text-safe A/B, 2 aggregate handoffs open, 3 source/provenance-blocked headings, 1 superseded heading, and the distinct accepted A/B remainder remains unknown / not certified / not zero.

The detailed dual-surface report is [MAIN Run128](https://github.com/bossmugen/underlords/blob/master/archive-intake/INTEGRATION_FINAL_2026-11-28_RUN128_PHOTO_RECONCILIATION.md).


### Run 128 post-commit verification addendum

The Run128 WIKI integration-state commit \`9c749968363640624ad3ff09e6d3912673bf21ae\` itself passed Astro build run [46171491006](https://github.com/bossmugen/underlords-wiki/actions/runs/46171491006) and GitHub Pages deployment run [46171491016](https://github.com/bossmugen/underlords-wiki/actions/runs/46171491016). Both target that exact state commit; build, deploy, and report jobs completed successfully. This is integration-state documentation only. No WIKI Cast, Episode, dossier, or other reader source path changed; the last reader-content commit remains \`53e01abb1c48dceb2e40bb14a38c5dd0f679f474\`.


---

## Run 133 — 2026-11-28 — Suzimasu person-first Cast dossier repair

The Photo Submissions title-card scene was already present in the Suzimasu Cast dossier, but the visible prose still read like an archive report: date-led headings, repeated source caveats, and explanations of what the page could not say. The Cast page now treats the scene as part of the person and keeps the searchable structure that belongs on WIKI.

- **Source:** `archive-miner-photo-submissions-2021`, intake `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates.md`, heading **“Suzimasu titles the shot before he drops it.”** Festival upload receipt: `888475643845685258` (`media-index.md`). The title-card message is a separate same-author post ten seconds earlier; the handoff does not separately preserve its message ID.
- **Reader path changed:** `src/data/dossier-snapshots/suzimasu.md`. The dossier is now organized around the person, lived Relationships, Running Gags, **Petty Crimes**, Role History, Episodes, Locations, and Gallery/media notes. The same source appears differently on MAIN: MAIN retains the fuller narrative biography and WIKI the structured Cast/reference view. No prose was copied verbatim and no duplicate Episode was created.
- **Reader commit:** `4828813db0def8ec9d2089f93ed563760f69a265`. The current WIKI head at verification, `a2ec65857b1a9a72c430cf2c9abca87fb2f46c3d`, includes the reader commit as a parent. Astro build [46174767940](https://github.com/bossmugen/underlords-wiki/actions/runs/46174767940), job `141070877695`, succeeded. Pages deployment [46174767926](https://github.com/bossmugen/underlords-wiki/actions/runs/46174767926), deploy job `141071075814`, succeeded; the log confirms `pages_build_version` exactly equals `a2ec65857b1a9a72c430cf2c9abca87fb2f46c3d`.
- **MAIN companion:** `src/content/people/suzimasu.md` had two archive-report/caveat passages removed while keeping the narrative person-first. MAIN reader commit `913f04b5190f9ed6e957620f355912fe97c9e4ed`; production run [46174762870](https://github.com/bossmugen/underlords/actions/runs/46174762870), job `141070861745`, succeeded with the exact live-production marker.
- **Candidate accounting:** Photo remains open / pending publication. 28/28 named files classified; 34/34 cumulative headings mapped (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B in that classified set. Two aggregate handoffs remain open; distinct accepted A/B remainder is unknown / not certified / not zero. No family-wide consumption or closure.
- **Held:** winner→poster result bridge `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; inaccessible original media `835598011547516950` / `850373606083919892`; Type-X context `897041554089332737`; Mërcy stable identity/context `907472763281887304`; event-channel audience/visibility; unsupported maker/capturer/featured-subject credits.
- **Branch reviews:** Club-Only 2021–2026 and Club-Only 2020 recovery branches were both checkpoint-first reviewed; each HEAD already equalled its consumed SHA. No raw archive was re-mined and no consumed SHA advanced.

This is a reader-quality repair, not a claim that the Photo Submissions backlog is exhausted.


---

## Run 131 — 2026-11-28 — Main HQ Nhou coffee-enema callback

The September 10, 2020 coffee-enema café-menu exchange was already present in Nhou's Cast dossier. The missing September 16 callback is now integrated as a lived recurring bit rather than a second archive-report paragraph.

- **Source:** `archive-miner/main-hq-hourly`, HEAD / last_seen / last_consumed `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`. The Main HQ checkpoint was read first. Exact handoffs: `archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-0945.md`, `hourly-findings-2026-08-25-0945.md`, and `receipt-delta-2026-08-25-0945.md`.
- **Receipts:** `753603740518318151` (Mugen's September 10 question), `753603885335052408` (Illien), `753603917698433024` (Anthos), and `755759552019824640` (Anthos's September 16 callback). The Nhou line immediately preceding the September 16 question is absent; no prompt or answer was reconstructed.
- **WIKI reader paths:** `src/data/dossier-snapshots/nhou.md` adds a structured **Running Gags** entry; `src/data/integrator-episodes.ts` adds `nhou-coffee-enema-department-2020` (September 10–16, 2020). WIKI's reference structure is intentionally different from MAIN's person-first prose.
- **WIKI reader commits:** dossier `1703a1d1e227fb9da325a0762294676e2b76f302`; Episode/current reader `a2ec65857b1a9a72c430cf2c9abca87fb2f46c3d`. Current main `b37e2d405a470fa01211169686314d7254feb330` retains both changes.
- **Build:** [Astro build 46174767940](https://github.com/bossmugen/underlords-wiki/actions/runs/46174767940), job `141070877695`, SUCCESS; 644 HTML pages and 26,030 internal references passed the built-site audit.
- **Pages deployment:** [46174767926](https://github.com/bossmugen/underlords-wiki/actions/runs/46174767926), deploy job `141071075814`, SUCCESS; exact `pages_build_version` was `a2ec65857b1a9a72c430cf2c9abca87fb2f46c3d`. Production URL: https://bossmugen.github.io/underlords-wiki/.
- **MAIN companion:** `src/content/people/nhou.md`, reader commit `07a3ef5e2653bfc6efac827f162fff90fe94fdf8`; current live descendant `913f04b5190f9ed6e957620f355912fe97c9e4ed` passed production workflow [46174762870](https://github.com/bossmugen/underlords/actions/runs/46174762870), job `141070861745`, with exact live-marker confirmation.
- **Dedupe:** Illien's self-pricing and the Tumbleweed “alcoholic noodle” material in the same 09:45 handoff were already present on both surfaces. No duplicate was added.
- **Remaining debt:** Main HQ 47 file-level handoffs; August Reunion 27. These are not distinct accepted-A/B counts; the distinct remainder remains unknown / not certified / not zero. Main HQ base remains 15/16 reader-covered with Gabu Health Mafia exact IDs/speaker chain and raw HQ ZIP blocked. August Gilli media and Pebble identity remain held.
- **Consumption:** no consumed SHA advanced; Main HQ HEAD already equalled its consumed SHA. August Reunion, Club-Only 2021–2026, and QOTD checkpoint-first anti-starvation reviews also found HEAD = consumed. No family closure is claimed.


## Run 138 — 2026-11-28 — Photo Submissions Aizzy Cast-route repair

The WIKI now exposes Aizzy's already-existing dossier as a searchable Cast page. The accepted source scene was already in the Rose/DarkAsrai dossier and the POPSTAR Episode, but Aizzy had no `allCharacters` entry; the dossier therefore had no `/characters/aizzy/` route.

- **Source:** `archive-miner-photo-submissions-2021`, `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates-hourly.md`, “DarkAsrai takes Aizzy to the ferris wheel for Popstar”; receipt `877411249099538502`; mentioned account `aizzy92016` / stable Discord ID `536863103342608385`.
- **WIKI reader paths:** added `src/data/cast-run1620-photo-submissions-aizzy.ts` and wired it in `src/data/cast.ts`. Aizzy is a guest Cast entry with a relationship link to canonical Rose. Existing `src/data/dossier-snapshots/aizzy.md` and Episode `darkasrai-aizzy-popstar-ferris-wheel-2021` were retained; no duplicate Episode or copied MAIN prose.
- **Reader commit:** `0c87226aa4057b6cf245fe986e988ad74fd853ad`.
- **Astro build:** [46181577742](https://github.com/bossmugen/underlords-wiki/actions/runs/46181577742), job `141092094523`, **SUCCESS**. Build generated `/characters/aizzy/index.html` and the existing Episode route; built-site audit passed **645 HTML files / 26,072 internal references**.
- **Pages deployment:** [46181577751](https://github.com/bossmugen/underlords-wiki/actions/runs/46181577751), deploy job `141092248123`, report job `141092308356`, **SUCCESS**; exact `pages_build_version` = `0c87226aa4057b6cf245fe986e988ad74fd853ad`.
- **Live route:** https://bossmugen.github.io/underlords-wiki/characters/aizzy/
- **Surface choice:** WIKI-only. MAIN already contains the person-first Rose/Aizzy relationship scene and Photoshoot event; no MAIN prose was duplicated.
- **Boundaries:** the caption names a shared staged scene only. It does not establish romance, exclusivity, a formal role, image maker, capturer, or depicted-avatar identity.
- **Family status:** Photo Submissions remains `pending_publication / review_overdue`. The 28 individual candidate files and 34 cumulative headings remain classified; 2 aggregate handoffs remain open and distinct accepted A/B remainder remains unknown / not certified / not zero. This route repair does not consume or close the miner family.


---

## Run 794 — 2026-11-28 — Ghoulie / Wall tenancy follow-up

The WIKI Cast dossier and existing Wall-tenancy Episode now include Ghoulie's August 9 double-Wall return. MAIN already had the person-first scene, so this is intentionally WIKI-only. Astro build **46187650956** passed (645 HTML files / 26,072 internal references); GitHub Pages deployment **46187651011** deployed exact reader commit `0da1f55aab38d52f49e7eb2397d484b98f47ac2d`. Source candidate: Main HQ `site-candidates-2026-08-25-1445.md`; receipts `874483036643807232`, `874483092646133830`, `874483103672971284`. Main HQ has 45 file-level handoffs remaining and August Reunion 27; distinct accepted A/B remainder is not certified. See [Run 794 detail](INTEGRATION_STATE_RUN_794.md).


## Run 144 — 2026-11-28 — BACKROOM candidate parity and privacy-boundary repair

- **Full miner census:** 30 active refs (26 `archive-miner/*`, 4 `archive-miner-*`); 51 tracked identities; 21 historical refs absent remotely; 0 newly discovered active refs. Five remain review-overdue: Photo Submissions, QOTD Officers, August Reunion, BACKROOM, and Main HQ.
- **Assigned BACKROOM branch:** `archive-miner/backroom-deals-2026-08-24`, HEAD / last_seen / last_consumed `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Checkpoint read first, then candidate handoffs and selected overlays. The text-safe scenes checked this run already have canonical MAIN/WIKI owners; no new WIKI Cast or Episode gap was found and no duplicate prose was added.
- **Surface parity:** existing WIKI dossiers/Episodes already cover the checked Suzi/Torr/Kiro, Valantina, SaraBunny/Syveon, Marsy/Persephone, Rummy, Ceen/Gabu, Corpse.Inc, Aeshleen/Snow, Qin-Mu/Yoza, Kahoot/Nelphie, Panda/Eos, and Candy material. The corresponding MAIN person-first stories are already present. This is a parity check, not a claim that every one of the 61 numbered passes has been fully reconciled.
- **Privacy and canon holds:** private officers-only deliberations/rules remain unpublished; the public July 1, 2025 disband announcement remains distinct from the private decision conversation. Akariel and Zyrcant remain separate under the hard identity correction. Uninspected media stays source-blocked; no visual descriptions or creator/capturer/featured-person credits were inferred.
- **Other branch reviews:** Club-Only 2021–2026 and Club-Only 2020 were checkpoint-first reviewed through their current consumed SHAs; no new delta. August Reunion Run28 was checkpoint-first reviewed; Momo/Anansa/Fire Legacy is already represented on both readers; no duplicate. These other publication families remain with their assigned owners.
- **Reader paths changed:** none on WIKI. MAIN reader paths changed: none in this run. No miner consumed SHA advanced; each reviewed branch already had HEAD = last_consumed_sha.
- **Verification before this state-ledger update:** MAIN production run [46185943924](https://github.com/bossmugen/underlords/actions/runs/46185943924), deploy/verify job `141105742860`, SUCCESS; the exact live marker matched `6388d0f6c2c7921e5c6b15b1abf985be8264dd86`. Current MAIN master head `b1385f4ec27aaa4b140c70ee602c25f8917931c0` differs from that live commit only in `archive-intake/INTEGRATOR_BRANCH_STATE.json`. Current WIKI reader head `1c02777542e2e0c5bcb916b3ce973805b0a14adb` passed build [46187927225](https://github.com/bossmugen/underlords-wiki/actions/runs/46187927225) and Pages deployment [46187927241](https://github.com/bossmugen/underlords-wiki/actions/runs/46187927241); exact `pages_build_version` matched the WIKI head.
- **Remaining BACKROOM debt:** 61 numbered passes, 60 site-candidate handoff files, and 240 headings are not a distinct accepted-A/B count. The distinct accepted-A/B remainder remains **unknown / not certified / not zero**. BACKROOM remains `review_overdue / pending_reconciliation`; do not close the family or advance its consumed SHA from this parity review.



## Run145 — 2026-11-28 — Photo Submissions / WolfPhenix person-first resynthesis

- **MAIN reader repair:** `src/content/people/wolfphenix.md` was resynthesized around lived behavior and relationships, removing year-ledger headings and visible archive-report/provenance caveats; `src/lib/archive-receipts.ts` received a reader-native rewrite of the Wolfie/purple receipt note. Reader commits: `32e6309c8db03f86c9f713161eded4655961d8fc` and `641a90fb1e9de60184bd1118b07e749e2a8d683b`. The current MAIN build/deploy/live-marker for these commits is **pending**; the previous known live commit `6388d0f6c2c7921e5c6b15b1abf985be8264dd86` (run `46185943924`, job `141105742860`) predates them. Do not claim the new MAIN wording is live until the exact current master marker is verified.
- **WIKI reader unchanged:** `src/data/dossier-snapshots/wolfphenix.md` and Episode `wolfphenix-ansun-uwu-stalker-entry-2021` already carry the structured reference. No duplicate prose or new Episode was added. Current WIKI head at review was `9c7fa283b9a35fd3c0a1ef59e506e1f26399938e`; `wiki-build` run `46188383264` and `wiki-preview` status both succeeded.
- **Source:** Photo Submissions aggregate `site-candidates.md#Stalker turns named people into the prompt`, receipt `857726839391518722`. The scene itself was already represented on both surfaces; this is a person-first copy/structure repair, not a new identity or visual-identification claim.
- **Family remains open:** 28/28 individual candidate files classified; 34/34 cumulative headings mapped (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B; 2 cumulative handoffs open; distinct accepted A/B remainder unknown / not certified / not zero. Exact holds remain: winner→poster receipt `795646309440815114`; missing parents `835940038549569627` and `872535327926009928`; original media `835598011547516950` and `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; event visibility and unsupported image credits.
- **Anti-starvation:** QOTD Officers branch `archive-miner-qotd-officers-20260824` was checkpoint-first reviewed at HEAD/consumed `c51cd1914f65cb8ae65b850b1d0da85ffccb94ed`; no delta or consumption advance. Native Officers/Voice remains source-blocked pending accessible `3 Officers challenge and voice challenge.zip`; the `IMG_9928.png` Wall candidate remains held pending its source QOTD answer and visual inspection. Club-Only 2021–2026 and Club-Only 2020 continuity checks found no new delta. No other publication family was changed.
- **Consumption:** Photo `d45d441feca0110e9495f49b13df9666982bb45c`, QOTD `c51cd1914f65cb8ae65b850b1d0da85ffccb94ed`, Club-Only 2021–2026 `e45fb11c9239e236231bb65645dfd0285bc0078b`, and Club-Only 2020 `ed66714f8d2c18f23bbb2b951bf305f0fa913f21` remain unchanged; all reviewed branches were already consumed through their current HEADs.



### Run145 addendum — final MAIN biography copy pass (2026-11-28T20:56:34.504Z)

- MAIN's final WolfPhenix reader commits are `32e6309c8db03f86c9f713161eded4655961d8fc` (person-first resynthesis), `bf64d9934fc429af2147ccbb662288c88f8fe2a1` (person-shaped section headings and exact `Petty Crimes` heading), and `641a90fb1e9de60184bd1118b07e749e2a8d683b` (reader-native Wall receipt note). Current MAIN build/deploy/live-marker remains pending; the previous live production commit predates these changes.
- WIKI reader bytes remain unchanged. The existing WolfPhenix Cast dossier and STALKER Episode are still the canonical structured references. The Run145 WIKI ledger-only commit `0c5716d555881496de9d8a1eeb0dcfd92413eb03` has Astro build run `46188835739` SUCCESS; a preview/deployment status for that ledger commit has not yet surfaced. The previous reader head `9c7fa283b9a35fd3c0a1ef59e506e1f26399938e` had both build and preview SUCCESS.


---

## Run 147 — 2026-11-28 — Photo Submissions / WolfPhenix verification close

- **Assigned source:** `archive-miner-photo-submissions-2021`, HEAD / last_seen / last_consumed `d45d441feca0110e9495f49b13df9666982bb45c`. Checkpoint read first; no branch delta and no raw archive re-mining.
- **Candidate:** `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates.md#Stalker turns named people into the prompt`; receipt `857726839391518722`.
- **MAIN:** Run145's person-first resynthesis in `src/content/people/wolfphenix.md` and reader-native receipt note in `src/lib/archive-receipts.ts` are now verified live. Final reader commit `bf64d9934fc429af2147ccbb662288c88f8fe2a1`; production workflow [46188934569](https://github.com/bossmugen/underlords/actions/runs/46188934569), job `141115064351`, SUCCESS; exact live marker matched the commit. The current master branch is metadata-only ahead of that deployed reader commit.
- **WIKI:** no reader path changed. `src/data/dossier-snapshots/wolfphenix.md` and `src/data/integrator-episodes.ts#wolfphenix-ansun-uwu-stalker-entry-2021` already carry the structured Cast/Episode version. Before this state-ledger update, current main `a2784e4dbc01cd51e1d86cfbed2fbbdee699cb49` passed Astro build [46189837963](https://github.com/bossmugen/underlords-wiki/actions/runs/46189837963), job `141117884581`, and Pages deployment [46189837810](https://github.com/bossmugen/underlords-wiki/actions/runs/46189837810), job `141118090296`; the exact `pages_build_version` matched current main. This Run147 WIKI write changes only the integration ledger; its own build/deploy is to be checked after the commit.
- **Candidate reconciliation:** 28/28 named candidate files classified; 34/34 aggregate headings mapped (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B; 2 aggregate handoffs remain open only as the completeness boundary; distinct accepted A/B remainder remains unknown / not certified / not zero. LEXI/Laila/Miihi early-repeat entry context was already integrated and verified in Run104. No duplicate prose or new reader claim was added.
- **Remaining item-level holds:** winner→poster bridge `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; original media `835598011547516950` / `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel visibility; unsupported maker/capturer/featured-person credits.
- **Anti-starvation:** Club-Only 2021–2026 checkpoint-first recovery continuation at HEAD/consumed `e45fb11c9239e236231bb65645dfd0285bc0078b`; no delta, later target-room locality remains blocked. August Reunion base checkpoint + Run28 overlay reviewed at HEAD/consumed `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`; no delta, Momo/Anansa/Fire Legacy is already with its assigned owner, Gilli media and Pebble identity remain held.
- **Branch census:** 30 active refs (26 slash / 4 hyphen), 51 tracked identities, 21 historical refs absent remotely, 0 newly discovered, 5 review-overdue branches. Main-site state/report commits: `851c1c2a03f9c6c40ba0f5708c6f159a7bd04d3b` and `2a1061e0502088e9a1389a4d85cbdf73eb997917`.
- **Consumption:** no miner consumed SHA advanced; all reviewed branches were already consumed through current HEAD. Photo remains pending publication / review overdue because the family-wide distinct A/B completeness boundary is uncertified, not because WolfPhenix remains unverified.


### Run147 WIKI ledger deployment addendum

The Run147 WIKI integration-ledger update commit `3c1b82f9f732aa641bc75f27af2d0cccd96918ea` passed its own validation and Pages deployment:
- Astro build [46190163498](https://github.com/bossmugen/underlords-wiki/actions/runs/46190163498), build job `141118908252`, SUCCESS.
- GitHub Pages deployment [46190163512](https://github.com/bossmugen/underlords-wiki/actions/runs/46190163512), deploy job `141119049469`, SUCCESS.
- The deployment payload's `pages_build_version` exactly matched `3c1b82f9f732aa641bc75f27af2d0cccd96918ea`; production Pages URL: https://bossmugen.github.io/underlords-wiki/.
- This commit changed only `INTEGRATION_STATE.md`; no WIKI Cast, Episode, dossier, or other reader source bytes changed.


## Run 148 — 2026-11-28 — BACKROOM Pass38 DeathBloom Cast-route repair

- Full branch census: 30 active miner branches (26 slash, 4 hyphen), 51 tracked identities, 21 historical refs absent remotely, 0 new active branches, 0 advanced active heads. Five remain review-overdue: Photo Submissions, QOTD Officers, August Reunion, BACKROOM, and Main HQ.
- BACKROOM was reviewed checkpoint-first on `archive-miner/backroom-deals-2026-08-24`, including Pass38 handoffs. HEAD and `last_consumed_sha` both remain `9c143a7c146af4fc90de4b258bee1c848a2818a0`; no cursor advance. The August Reunion checkpoint was also checked as the additional anti-starvation branch; HEAD and consumed SHA remain `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`.
- MAIN already had person-first biographies at `src/content/people/akaneawake.md` and `src/content/people/dreamless.md`; WIKI already had the two dossier snapshots and the structured `akane-qinmu-waltz-partners-2021` episode. The missing WIKI surface was Cast indexing. Added `src/data/cast-run1621-backroom-deathbloom.ts` and wired `src/data/cast.ts` to expose `akaneawake` and `dreamless` in `archive-cast`. No duplicate dossier prose or Episode was created.
- Source candidate: `site-candidates-pass-38.md`, `findings-pass-38.md`, `receipts-pass-38.md`, `checkpoint-pass-38.md`, and `rabbit-holes-pass-38.md`; receipts `863839283135250462`, `863839471950888980`, `863842473151037470`, `863843031026106429`, `867268997471666236`.
- Build verification: reader commit `bd44e443383e8ae601862d656273053fa83ad0dd`; Astro build run `46189944063`, job `141118218875`, success. Build output included `/characters/akaneawake/index.html`, `/characters/dreamless/index.html`, `/characters/panda/index.html`, and `/episodes/akane-qinmu-waltz-partners-2021/index.html`. The `wiki-preview` status also succeeded and points to `https://bossmugen.github.io/underlords-wiki/`.
- Pages deployment: run `46190163512`, job `141119049469`, success; exact `pages_build_version` is `3c1b82f9f732aa641bc75f27af2d0cccd96918ea`, a descendant of the reader commit. Current WIKI `main` HEAD before this ledger update was `b100c90e43768a425cb2a24fa2e542208db2487c`; it differed from the deployed Pages version only in `INTEGRATION_STATE.md`, so reader source bytes matched the deployed version.
- Cross-surface dedupe: Panda's lychee text is already present on MAIN and WIKI and the Cast route exists; its screenshot remains uninspected. Daya's mock-crime text is already present on MAIN and WIKI; its screenshot remains source-blocked. Pass51/52 Cen is already represented as Ceen at `/people/ceen` with the legacy `/people/cen` redirect and WIKI `ceen.md`; no duplicate profile was created.
- MAIN live production was verified at `bf64d9934fc429af2147ccbb662288c88f8fe2a1`, run `46188934569`, job `141115064351`, with the exact live marker. Current MAIN `master` HEAD `2a1061e0502088e9a1389a4d85cbdf73eb997917` was five archive-intake-only commits ahead; reader source bytes matched the live commit.
- BACKROOM remains `review_overdue` / `pending_reconciliation`. Inventory coverage is 60 candidate handoff files and 240 headings, not a certified distinct accepted-A/B count; the remaining distinct accepted A/B count is unknown, not zero. No miner consumed SHA advanced. Screenshot/media holds and private officers-only material remain individually blocked/withheld.
- Detailed run record: `integration-state/run-148-2026-11-28-backroom-deathbloom-cast-index.md`.

---

## Run 149 — 2026-11-28 — BACKROOM Pass41 Ghoulie Wall speaker correction

- **Source:** `archive-miner/backroom-deals-2026-08-24`, intake `archive-intake/chat-2026-08-24-backroom-batch-miner/`; exact handoffs `site-candidates-pass-41.md`, `findings-pass-41.md`, `receipts-pass-41.md`, `rabbit-holes-pass-41.md`.
- **Receipts:** `824393327595880479`, `824393363838861332`, `824501922379595786`, `824502021343150101`, `824502085885755412`, `824502141905010718`, `834951061424832562`, `834952870038208574`.
- **Correction:** source-local display `Sota` says `if you keep going you can outdo me Ghoulie` (`824502021343150101`); it is not Ansun. Ghoulie says `wanna bet?`; Ansun owns the later `BET its our wall of FAME baby`. No Sota↔Ansun identity merge was made.
- **WIKI reader paths:** `src/data/dossier-snapshots/baby-lyssa.md`; `src/data/integrator-episodes.ts` (existing `ghoulie-wall-record-to-tenancy-2021` Episode). Reader commit `b7590841daa718ecdbf2e405380a52f4b3338caf`. Astro build [46191782089](https://github.com/bossmugen/underlords-wiki/actions/runs/46191782089), job `141123996024`, SUCCESS; 646 HTML files / 26,114 internal references. Pages deployment [46191782093](https://github.com/bossmugen/underlords-wiki/actions/runs/46191782093), deploy job `141124136704`, SUCCESS; exact `pages_build_version` matched `b7590841daa718ecdbf2e405380a52f4b3338caf`.
- **Cross-surface dedupe:** MAIN's person-first Ghoulie page already held the March record and April tenancy bridge; this repair corrected the speaker. Lilly's `(simp)` / simping-police contrast was already in MAIN and the WIKI dossier / `lilly-simp-police-2020` Episode, so no duplicate was added.
- **Source hold:** Tofu's two Sep. 18 2021 From→To screenshots remain individually source-blocked until both original binaries can be inspected; Ghoulie's March 24 attachment remains uninspected.
- **MAIN:** `src/content/people/baby-lyssa.md`, reader commit `4f5ae037aac47c44efdb829d5ee919eb7b594f8d`; production workflow [46191777307](https://github.com/bossmugen/underlords/actions/runs/46191777307), job `141123981014`, SUCCESS; exact Cloudflare live marker matched the reader commit.
- **Census / anti-starvation:** 30 active miner refs (26 slash / 4 hyphen), 51 tracked identities, 21 historical refs absent, 0 new, 0 advanced; five overdue families remain. Club-Only 2021–2026 recovery and QOTD anti-starvation checks completed at HEAD=consumed; no cursor advanced.
- **Consumption:** no miner `last_consumed_sha` changed. BACKROOM remains `review_overdue / pending_reconciliation`; 61 passes / 60 candidate files / 240 headings do not certify the distinct accepted-A/B remainder, which remains **unknown / not certified / not zero**.

## Run150 — 2026-11-28 — Nuien's Tumbleweed live-edit audit / Cast index repair

**Assigned family:** August Reunion + Main HQ. This run continued the owned publication-debt family; it did not close either family.

### Full branch census and intake review

- Full census: **30 active miner refs** (26 slash-style, 4 hyphen-style), **51 tracked identities**, 21 historical refs absent remotely, 0 new active refs, 0 advanced active heads, and 0 last-seen SHA mismatches. All 30 current heads were compared with persistent branch state.
- Five branches remain review-overdue: **archive-miner-photo-submissions-2021**, **archive-miner-qotd-officers-20260824**, **archive-miner/aug-2026-living-ensemble-hourly**, **archive-miner/backroom-deals-2026-08-24**, and **archive-miner/main-hq-hourly**.
- August Reunion branch **archive-miner/aug-2026-living-ensemble-hourly** remained at HEAD fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b = consumed SHA. Read its checkpoint first, then the Run28 overlay and candidate handoffs. No new public gap was found in the reviewed Run23–28 candidates; already integrated Meems, DyingFox, Candy, Panda/Eos, Momo, Ren, Yelik, Shiya, and Rummy material was not duplicated. **27 file-level handoffs remain**; distinct accepted A/B remainder remains unknown, not certified, and not zero.
- Main HQ branch **archive-miner/main-hq-hourly** remained at HEAD e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c = consumed SHA. Read checkpoint.md first, then compared candidate files **site-candidates-2026-08-25-1545.md**, **site-candidates-2026-08-25-2145.md**, **site-candidates-2026-08-25-2245.md**, and **site-candidates-2026-08-25-2345.md** against both current reader surfaces. Four files are now classified; **41 file-level handoffs remain**. Distinct accepted A/B remainder remains unknown, not certified, and not zero.
- The 15:45, 21:45, and 22:45 candidates were already reader-covered on both surfaces: Snow's JAG/children-with-guns jokes, Nemo's Kirk Franklin callback, Cele's Marie Kondo line, Candy's Wad00 habit, the Marian/Eos fake-LA bit, the Moo cascade, Alkey's tsundere exchange, and Nobu/WOO's betrayal beat. No duplicate prose was added.
- The 23:45 candidate file was reconciled item-by-item: Ame/Amexistir stable-ID separation is already present on both readers; Chibiterasu's account bridge is corroboration-only; Namo's comedy-duo GIF remains individually source-blocked pending visual inspection; Nuien's live edit exchange was the next text-safe gap.
- Anti-starvation/recovery: read the QOTD Officers checkpoint and its 2026-09-06 handoff; its DyingFox QOTD material is already integrated and the native officers/voice export remains source-blocked. Re-read the clubonly-2020 checkpoint and latest finding; Danny/Carlene/B-chan and Feli↔Mugs remain with their assigned owner. The 2021–2026 club-only recovery branch was last reviewed at its current head in the immediately preceding cycle. No raw archives were re-mined.

### New reader integration — Nuien

**Source handoff**
- archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-2345.md
- archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-25-2345.md
- archive-intake/main-hq-2022-2026-tail-20260819/receipt-delta-2026-08-25-2345.md
- Live-chat receipts: 760568034443395122, 760568042370498661, 760568049546952705, 760568059839774811, 760568193902837761; later-edited pinned chart: 760564322182103111.

**MAIN**
- Reader path: **src/content/people/nuien.md**.
- Backstage source owner updated: **NUIEN_PEOPLE_CATALOG.md**.
- Reader commit: **65d7f79b1e04894fc9db9e65cf67fd3db2c1658a**.
- Build/deploy: [Run 46193582922](https://github.com/bossmugen/underlords/actions/runs/46193582922), job 141129652699, success. Astro built 304 HTML pages; 10,376 internal hrefs passed; 130 public person bodies were verified. /people/nuien/index.html was generated. Cloudflare Pages deployed exact commit 65d7f79 to [the verified production deployment](https://cbca6d79.underlords.pages.dev); live production marker matched the commit.

**WIKI**
- Cast dossier: **src/data/dossier-snapshots/nuien.md**.
- Existing episode extended, not duplicated: **src/data/integrator-episodes.ts#tumbleweed-family-tree-returns-2026**.
- Cast index repaired: **src/data/cast.ts** now applies **src/data/cast-run1622-nuien-tumbleweed.ts**; Nuien is added to the archive-cast group with the recovered stable account bridge, current Staff shelf, and lived links to Anthos, Ansun, Gabu, and Ren.
- Reader commit: **f06a780e00383bd567d143dcde584b5bbbe9f189**.
- Build: [Run 46193835842](https://github.com/bossmugen/underlords-wiki/actions/runs/46193835842), job 141130442337, success. /characters/nuien/index.html and the existing Tumbleweed episode built; the Astro route/link audit passed.
- Pages deployment: [Run 46193835853](https://github.com/bossmugen/underlords-wiki/actions/runs/46193835853), deploy job 141130557419, success. pages_build_version matched the exact reader commit f06a780e00383bd567d143dcde584b5bbbe9f189 at [the live WIKI](https://bossmugen.github.io/underlords-wiki/).

### Held / deduplicated / unresolved

- Namo comedy-duo object remains source_blocked_uninspected: attachment 1055733525350994010, posted by Gabu; Rich is parent-message author; Nobu names Namo; second performer is unresolved. No image description or performer identity was published.
- Ame-like accounts remain separate: ame._. ID 214085048247386112 is not merged into Amexistir ID 357923467838095361.
- Chibiterasu/Chubi self-bridge is provenance-only; no new public story.
- The later pinned family chart was edited on 2020-10-19. Its surviving wording is not a timestamped snapshot of the live 2020-09-29 conversation. papi and nui mommy? remain joke-family language; Nuien ≠ Illien.
- No miner consumed SHA advanced: selected branch heads were already consumed through their current HEADs. This run refreshed review notes only; no family-wide closure was recorded.
---

## Run151 — 2026-11-28 — Photo Submissions / WolfPhenix verification

- MAIN's Run145 person-first WolfPhenix resynthesis and reader-native receipt note are now verified in production descendant `65d7f79b1e04894fc9db9e65cf67fd3db2c1658a` (workflow `46193582922`, exact live marker matched). Reader paths: `src/content/people/wolfphenix.md` and `src/lib/archive-receipts.ts`.
- WIKI reader bytes were already correct: `src/data/dossier-snapshots/wolfphenix.md` and `src/data/integrator-episodes.ts#wolfphenix-ansun-uwu-stalker-entry-2021`. No WIKI reader change or duplicate prose was made; this is a WIKI-only integration-ledger update.
- Source: `archive-miner-photo-submissions-2021`, `site-candidates.md#Stalker turns named people into the prompt`, receipt `857726839391518722`. Photo remains `pending_publication / review_overdue`: 28/28 files and 34/34 headings classified, 0 unrepresented file-level text-safe A/B, 2 cumulative handoffs open, distinct accepted A/B remainder unknown/not certified/not zero. See [Run151](integration-state/run-151-2026-11-28-photo-wolfphenix-verification.md).


---

## Run152 — 2026-11-28 — BACKROOM Pass44 FUSKAmeme Cast-index repair

- **Source:** `archive-miner/backroom-deals-2026-08-24`, intake `archive-intake/chat-2026-08-24-backroom-batch-miner/`; Pass44 checkpoint/findings/receipts/rabbit-holes/site-candidates reviewed directly on the miner branch.
- **Receipt:** `842575530704371773`; FUSKAmeme / `fuskameme5708`, stable account `690346766473887824`, 2021-05-13. The attachment remains uninspected; no image authorship, capture, featured-person, contest-placement, or formal-membership claim was added.
- **Reader gap:** MAIN's `src/content/people/fuskameme.md` and WIKI's `src/data/dossier-snapshots/fuskameme.md` already existed. The WIKI shared Cast data did not include FUSKAmeme, leaving the dossier out of the `allCharacters`/Snoop search dataset.
- **WIKI reader repair:** added `src/data/cast-run1623-backroom-fuskameme.ts` and wired it into `src/data/cast.ts`; FUSKAmeme is now in the archive-cast group and shared Cast/search data. This is intentionally WIKI-only; MAIN already has the rich biography, so no duplicate prose was added.
- **Reader commit:** `a2e6208080627ef76565747b911286bacff0ea21`.
- **Build:** [Run 46197439514](https://github.com/bossmugen/underlords-wiki/actions/runs/46197439514), job `141141725180`, **SUCCESS**. Astro built 647 pages; `/characters/fuskameme/index.html` and `/snoop/index.html` were generated; built-site audit passed 647 HTML files / 26,165 internal references.
- **Deployment:** the reader commit has a successful `wiki-preview` status targeting `https://bossmugen.github.io/underlords-wiki/`. `.github/workflows/pages.yml` sets that status only after both build and deploy jobs succeed. The deployment run ID and separate `pages_build_version` field are not exposed by the available connector; the success status is attached to the exact reader commit. Candidate status: `integrated_verified`.
- **Additional BACKROOM review:** Pass43–52 sampled; text-safe material checked already had reader owners. Pass61 Panda/Eos WALTZ and Candy WINTER are duplicates of prior integrations. No duplicate prose was added.
- **Other branch anti-starvation:** Club-Only 2021–2026 checkpoint, manifest, findings, receipt index, deep-mining findings/receipts, open questions, rabbit holes, and site candidates read directly at HEAD = consumed SHA `e45fb11c9239e236231bb65645dfd0285bc0078b`; no delta/new A/B and no cursor advance.
- **BACKROOM family remains open:** 61 numbered passes / 60 site-candidate files / 240 headings; distinct accepted A/B remainder unknown, not certified, not zero. War Room 2022–2023 source remains blocked on unavailable `6 war room.zip` bytes. No miner consumed SHA advanced.


---

## Run153 — 2026-11-28 — MAIN HQ Tofu ↔ Ghoulie Wall recurrence

- **Full census:** 30 active miner branches (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked identities, 21 historical refs absent, 0 new, 0 advanced, 0 stale `last_seen_sha` mismatches. Five remain review-overdue: Photo Submissions, QOTD Officers, August Reunion, BACKROOM, and Main HQ.
- **Assigned recovery:** `archive-miner/aug-2026-living-ensemble-hourly` at HEAD = consumed `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`. Checkpoint-first Run28 review included findings, receipts, rabbit holes, site candidates, people overlay, timeline, manifest, and integration state. Momo / Anansa / Fire Legacy is already on both current readers; no duplicate. **27 file-level handoffs remain**.
- **Assigned recovery:** `archive-miner/main-hq-hourly` at HEAD = consumed `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`. Checkpoint-first review of 16:45 and 17:45 candidates, findings, receipts, open questions, manifest, and integration state. The 16:45 Tofu ↔ Ghoulie Wall recurrence was added from Baby Lyssa's side; Tofu's own reader already had the complementary angle. Yelik garden prehistory and Zhēnxī speedrun were already present. The 17:45 Rummy/Rumfection and BubblesSenpai material was already represented; no duplicate. **39 file-level handoffs remain** (Run150's verified baseline was 41; two additional candidate files were classified). Distinct accepted A/B remainder remains unknown / not certified / not zero.
- **MAIN reader:** `src/content/people/baby-lyssa.md`, commit `c7c1c368983ad43b3e5008f54b37b405934cd428`; production run [46198018385](https://github.com/bossmugen/underlords/actions/runs/46198018385), job `141143566701`, success. 303 Astro pages built; 304 HTML files and 10,377 internal links verified; `/people/baby-lyssa/index.html` generated. Cloudflare production's live marker matched the exact reader commit.
- **WIKI reader:** `src/data/dossier-snapshots/baby-lyssa.md`, commit `b83d8dd287b4a29045632b96c700dcbd726c1415`; build [46198040486](https://github.com/bossmugen/underlords-wiki/actions/runs/46198040486), job `141143638829`, success (647 pages / 26,165 internal references); Pages deployment [46198040528](https://github.com/bossmugen/underlords-wiki/actions/runs/46198040528), deploy job `141143758744`, report job `141143828841`, success with exact `pages_build_version`.
- **WIKI structure:** Tofu added to Baby Lyssa's `relatedPeople` and a structured Relationships row. Existing `ghoulie-wall-record-to-tenancy-2021` Episode retained; no duplicate Episode. Tofu's dossier was not changed because it already carries the Tofu-side story.
- **Receipts:** `862430435141615616`, `862430483709952011`, `862430501959499787`, `887988427956584448`, `887988529420992512`, `887988852466253855`, `887989266926419968`, `887989346014212127`, `887989354650300467`, `887989404109533214`. Attachments `862430434986164274` and `887988427725889556` remain individually source-blocked/uninspected; Tofu is POSTED BY only.
- **Additional anti-starvation:** Club-Only 2021–2026 checkpoint and cumulative handoffs reviewed at HEAD = consumed `e45fb11c9239e236231bb65645dfd0285bc0078b`; eleven locked A/B findings remain with canonical owners, later target-room locality is blocked. Club-Only 2020 checkpoint and 2026-08-27 findings/receipts/rabbit-holes/people/site-candidates/open questions reviewed at HEAD = consumed `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`; Danny/Carlene/B-chan remain with assigned owner, Feli ↔ Mugs remains unresolved. QOTD Officers checkpoint and current handoffs reviewed at HEAD = consumed `c51cd1914f65cb8ae65b850b1d0da85ffccb94ed`; DyingFox is already integrated and the native Officers/Voice ZIP remains source-blocked.
- **Consumption:** no miner `last_consumed_sha` advanced; selected heads already equaled consumed SHAs. No raw archives were re-mined. August Reunion and Main HQ remain open.
- Detailed record: [Run153](integration-state/run-153-2026-11-28-ghoulie-tofu-wall.md).


## Run154 — 2026-11-28 — Photo Submissions backlog review (no reader change)

- Full census: 30 active miner branches (26 `archive-miner/*`, 4 `archive-miner-*`); 51 tracked identities; 21 historical refs absent; 0 newly discovered, advanced, or stale active heads. Five review-overdue families remain: Photo Submissions, QOTD/Officers, August Reunion, Backroom Deals, and Main HQ.
- Assigned Photo branch `archive-miner-photo-submissions-2021` was read directly at HEAD/last_seen/last_consumed `d45d441feca0110e9495f49b13df9666982bb45c`. Checkpoint and current cumulative handoffs were rechecked; no miner delta. Candidate accounting remains 28/28 named files classified, 34/34 previously mapped headings, 14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded, 0 unrepresented file-level text-safe A/B; the two aggregate handoffs `site-candidates.md` and `site-candidates-hourly.md` remain open, and the distinct accepted A/B remainder is still unknown / not certified / not zero.
- Run151's WolfPhenix person-first scene remains present in the WIKI dossier `src/data/dossier-snapshots/wolfphenix.md` and the existing structured Episode `wolfphenix-ansun-uwu-stalker-entry-2021`. HamitteY and the early-repeat LEXI/Laila/Miihi chronology remain present in their dossiers. No new Cast, Relationship, or Episode gap was found; no WIKI reader file changed.
- Source holds remain: January winner→poster bridge (receipt `795646309440815114`); missing reply parents `835940038549569627` and `872535327926009928`; uninspected original media `835598011547516950` and `850373606083919892`; Type-X context `897041554089332737`; Mërcy stable identity `907472763281887304`; event-channel visibility and unsupported MADE BY / CAPTURED BY / FEATURING credits. Do not infer missing pixels, identity, audience, or maker credit.
- Anti-starvation: Club-Only 2021–2026 checkpoint and current findings/receipts/rabbit-holes/site-candidates reviewed at HEAD/consumed `e45fb11c9239e236231bb65645dfd0285bc0078b`; 11 locked A/B findings remain with their canonical owners, later target-room retrieval is still locality/2020-biased. QOTD/Officers checkpoint and handoffs reviewed at HEAD/consumed `c51cd1914f65cb8ae65b850b1d0da85ffccb94ed`; DyingFox is already integrated, Barista/IMG_9928 remain with the assigned owner, and the native Officers/Voice ZIP is source-blocked. Club-Only 2020 checkpoint and latest 0046 handoffs reviewed at HEAD/consumed `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`; Danny/Carlene/B-chan remain with their assigned owner and Feli↔Mugs remains unresolved.
- No WIKI reader paths changed; no duplicate prose or Episode added. The pre-Run154 WIKI reader head `548cc20816a9fca425fee66f9cd9c7abd764b339` had a successful Astro build (run `46198427673`) and Pages deployment (run `46198427683`) with exact `pages_build_version`. This ledger-only commit passed Astro build run `46200038637` / job `141149943134` and Pages deployment run `46200038642` / deploy job `141150076265` / report job `141150130523`; the deployment log records exact `pages_build_version = 62a0c7d25f1a1e4b2f5bb55256a64ea297978909`.
- No miner `last_consumed_sha` advanced: every selected branch HEAD already equaled its consumed SHA. No raw archives were re-mined. Photo Submissions remains open; this review does not declare the family consumed or exhausted.


## Run157 — 2026-11-28 — Gilli's harem bit, episode extension

- **Source owner:** `archive-miner/main-hq-hourly`, HEAD/last_seen/last_consumed `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`. The source delta was already branch-consumed; this was publication-debt reconciliation, not a new miner delta.
- **WIKI reader change:** extended the existing `scar-gilli-harem-wall-2021` Episode in `src/data/integrator-episodes.ts`. Added the same-day escalation receipts `877915968641327184` (Gilli), `877917745038118912` (Ansun), `877925997540950027` (Marian), `877926461716177027` (Gilli), and `878023478601715764` (Scar); cast now includes Marian. The episode remains one communal joke, not a real relationship map. No duplicate Episode was created.
- **MAIN complementary change:** `src/content/people/gilli.md` gained a person-first `Petty Crimes` section and a backstage claim. MAIN gets Gilli's lived experience of being dragged into the fake accusation; WIKI keeps the structured scene chronology. Prose is not mirrored.
- **WIKI reader commit (final correction):** `36b01c42903362d6c9de1a2e8f249c2fe918319c` (supersedes intermediate `e459bfd16689cab05ac432ef82272e16735bbc50`).
- **WIKI build:** run `46203264237`, build job `141160055727` — success.
- **Pages deployment:** run `46203264227`, deploy job `141160164399` — success; `pages_build_version` exactly `36b01c42903362d6c9de1a2e8f249c2fe918319c`; live URL `https://bossmugen.github.io/underlords-wiki/`.
- **MAIN verification:** final commit `85b4cc6fa85c45d7873885b49c9bf40e2971b47d`, production run `46203261055`, job `141160045967` — success; the workflow reports the exact live production marker matched the Git commit, with 130 public person Markdown bodies and 10,378 internal hrefs across 304 generated pages.
- **Main HQ reconciliation:** reviewed `site-candidates-2026-08-25-1852-addendum.md`, `site-candidates-2026-08-25-1945.md`, `site-candidates-2026-08-25-2045.md`, `site-candidates-2026-08-26-1845.md`, and `site-candidates-2026-08-26-1910.md), with their findings, receipts, and open-question deltas. Gilli's harem bit was the only reader gap found in this batch. Baby Lyssa/Tony, Inner Anthos, Tae/Ansun/Mugen micro-lore, Ren/Wall origin, Fame/Han/Eos, Aeshleen, permission labels, and the exact 2025 public disband announcement were already represented on the appropriate readers. Rummification and Mia/Momo image binaries remain separately source-blocked.
- **August Reunion:** checkpoint and Run17–28 candidates rechecked against current readers; no new August reader gap. 27 file-level handoffs remain; distinct accepted A/B remainder remains unknown/not certified/not zero. Gilli media and Pebble identity remain held.
- **Anti-starvation:** Club-Only 2021–2026 checkpoint-first continuation found no new A/B delta; 11 locked findings retain their canonical owners and later target-room locality remains blocked. Backroom pass61 checkpoint/candidates were reviewed; Panda/Eos WALTZ and Candy WINTER were already integrated, and the remaining family stays with its assigned owner. No raw archives were re-mined.
- **Consumption:** no selected miner SHA advanced because each selected HEAD already equaled its `last_consumed_sha`. Main HQ and August remain open; this is not a family-close report.


## Run158 — 2026-11-28 — BACKROOM Anayss battle-briefing dress-code Episode

- **Full MAIN miner census:** 30 active refs (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked identities, 21 historical refs absent, 0 newly discovered, 0 advanced heads, 0 pending_review. Five review-overdue families remain: Photo Submissions, QOTD/Officers, August Reunion, BACKROOM, and Main HQ.
- **Assigned source:** `archive-miner/backroom-deals-2026-08-24`, HEAD / last_seen / last_consumed `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Read checkpoint first, then manifest, miner instructions, base `site-candidates.md` Pass1–2, `findings.md`, `receipts.md`, and Pass61 checkpoint/findings/receipts/rabbit-holes/people/site-candidates. No raw archive was re-mined.
- **Candidate:** `site-candidates.md#Battle Dress Code`; `receipts.md#Contest fashion/stripper language`; receipts `890022112847355905`, `890757214166483025`, `892559436030300170`, `893281612089921566`, `895110804741980160`, `895827982428553308`, `910320565007552542`, `910329276786692116`.
- **MAIN comparison:** `src/content/people/anayss.md` already carries the full person-first story; current MAIN blob matches verified production commit `85b4cc6fa85c45d7873885b49c9bf40e2971b47d`. No MAIN reader edit.
- **WIKI reader change:** added Episode `anayss-battle-briefing-dress-code-2021` to `src/data/integrator-episodes.ts` and linked it in `src/data/dossier-snapshots/anayss.md`. The Cast dossier keeps the compact character read; the Episode supplies the dated, searchable sequence.
- **WIKI reader commit:** `99861860d885d5b24dc1a249897fb595b7f295a5`.
- **Astro build:** run `46203459243`, job `141160665299`, SUCCESS.
- **Pages deployment:** run `46203459236`; build `141160705623`, deploy `141160822018`, report `141160875140`, all SUCCESS. Exact reader commit has `wiki-build` and `wiki-preview` statuses SUCCESS; target `https://bossmugen.github.io/underlords-wiki/`.
- **Dedupe:** Pass1/2 Spank Mugs Booty, bot-servants close reminders, and Sewer Ten already have Episode owners. Speeling Bee and Alabama chronology remain in Sewer Ten. No duplicate Episode or mirrored MAIN prose.
- **Holds:** UL REJECT SCRIPT remains source-blocked (truncated preview only; full document/function and channel visibility unresolved); War Room 2022–2023 remains blocked on unavailable `6 war room.zip`; Pass61 media remains individually uninspected. Feli↔Mugs remains unresolved.
- **Additional recovery:** Club-Only 2020 checkpoint/current findings/site candidates/open questions reread at HEAD=consumed `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`; Danny/Carlene/B-chan remain with their assigned publication owner; no new delta. Club-Only 2021–2026 remains current through `e45fb11c9239e236231bb65645dfd0285bc0078b` from the prior recovery pass; target-room locality remains blocked.
- **Consumption:** no miner SHA advanced; selected heads already equaled consumed SHAs. BACKROOM remains review-overdue / pending-reconciliation; 61 numbered passes, 60 candidate files, and 240 headings do not establish a distinct accepted A/B remainder. That count remains unknown / not certified / not zero.

## Run161 — 2026-11-29 — Snow's self-file speedrun (MAIN-only reader repair)

- **Source family:** Main HQ `archive-intake/main-hq-2022-2026-tail-20260819/`; candidate `site-candidates-2026-08-25-0645.md`, findings `hourly-findings-2026-08-25-0645.md`, receipts `receipt-delta-2026-08-25-0645.md`; Wall receipts `890297461095141456`, `890297467734724608`, `890297649884966923`.
- **WIKI comparison:** the existing Episode `snow-self-files-wall-shame-2020-2021` in `src/data/integrator-episodes.ts` already contains the September 22, 2021 self-file and HamitteY's true reply to the attachment. No duplicate WIKI reader prose was added.
- **MAIN comparison:** the Snow person file remains `publication: review`. Rather than expose its review-gated personal background, MAIN's public Wall exhibit `src/lib/wall-archive-exhibits.ts#self-aware` now includes the September 22 speedrun as part of the existing self-filing story. The attachment remains text-only and undescribed; POSTED BY Snow, image/maker/capturer uninspected.
- **MAIN publication (final):** reader commit `3394d1c8a13ba8f2e6d9a5a7031543da72a54f15`; the earlier `fb3df057efac33550653f1b3a28041f28d73e4bf` commit was superseded by a transcript-integrity cleanup that removed a synthetic attachment placeholder, leaving only the two actual text messages. Workflow run `46205545169`, job `141167273661`, **SUCCESS**; 303 pages built, 130 public person bodies verified, and 10,378 internal hrefs passed. The production job confirmed the live marker matched the exact final commit; deployment `https://f6ddc48b.underlords.pages.dev`.
- **WIKI reader change:** none. This ledger entry records the existing Episode owner and why no duplicate was written. The WIKI dossier also remains `publication: review`.
- **Branch review:** August Reunion Run28 checkpoint/overlay and selected early candidate handoffs; Main HQ checkpoint plus 06:45, 11:45, 13:45, 14:45 and 22:10 candidates; Club-Only 2021–2026 checkpoint continuation; QOTD Officers checkpoint-first anti-starvation review. Selected miner heads already equaled their consumed SHAs; no consumed SHA advanced.
- **Outstanding:** August 27 file-level handoffs and Main HQ 34 file-level handoffs remain; the distinct accepted A/B remainder is still unknown / not certified / not zero. Gilli's image, the Anthos original screenshot, Pebble identity, Namo media, Main HQ Gabu Health Mafia exact source chain, and native Officers/Voice ZIP remain individually held. This run does not close either assigned family.



## Run163 — 2026-11-29 — Photo Submissions COLORS pre-launch mood-board Episode

- **Assigned source family:** Photo Submissions, branch `archive-miner-photo-submissions-2021`, intake `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/`. HEAD / `last_seen_sha` / `last_consumed_sha` remain `d45d441feca0110e9495f49b13df9666982bb45c`; no miner delta and no raw archive re-mining.
- **Checkpoint-first source review:** `checkpoint.md`, `manifest.md`, `findings.md`, `receipt-index.md`, `media-index.md`, `integration-state.md`, `site-candidates.md`, and `site-candidates-hourly.md`. The accepted cumulative scene is in `site-candidates.md` under `Ansun was helping build the mood board before Colors even opened` and `The Colors mood board was communal before the contestants ever got the starting gun`.
- **Scene:** April 2, 2021 — Ansun posts an `Example Photos` header and two blank-caption images at 09:03:24 and 09:04:56; Anayss, Gilli, and Ren add example/reference uploads to the same pre-launch cluster. Mugen opens COLORS on April 5. The source handoff does not expose the April 2 message IDs in its receipt index; no IDs or image-maker/capturer/featured credits were invented.
- **MAIN comparison:** `src/lib/photo-submissions-overrides.ts` already carries the shared mood-board paragraph in its Photoshoot production-history narrative. No MAIN reader edit or copied prose.
- **WIKI reader repair:** added Episode `colors-prelaunch-example-photos-mood-board-2021` to `src/data/integrator-episodes.ts`. The Episode gives the structured, searchable chronology and Cast links for Ansun, Anayss, Gilli, Ren, and Mugen. It is not a prose mirror of MAIN.
- **Reader commit:** `dec327a0f153b1f294e3de2accf0f7696d4270ff`. Exact-commit Astro build `46210190627`, job `141181953417`, SUCCESS; build log explicitly generated `/episodes/colors-prelaunch-example-photos-mood-board-2021/index.html`; built-site audit passed 650 HTML files and 26,290 internal references.
- **Concurrent WIKI update:** commit `e9f5883149bff606fbe355bfaa8aee8470f49253` added a separate BACKROOM Phantom tutoring episode while this run was in progress. It did not modify `src/data/integrator-episodes.ts`; our Episode remained present. Latest descendant build `46210227781`, job `141182065170`, SUCCESS. Pages deployment `46210227765`, deploy job `141182212006`, report job `141182292441`, SUCCESS; exact `pages_build_version` = `e9f5883149bff606fbe355bfaa8aee8470f49253`.
- **Candidate accounting:** 28/28 individual Photo candidate files classified; 34/34 cumulative headings accounted for; 1 scene repaired on WIKI in this run; 2 aggregate handoffs (`site-candidates.md`, `site-candidates-hourly.md`) remain open; 3 source/provenance holds and 1 superseded heading remain. Distinct accepted A/B remainder remains unknown / not certified / not zero. Family remains `pending_publication / review_overdue`; do not close or advance consumption based on this Episode.
- **Surface split:** WIKI-only Episode because MAIN already owned the narrative and WIKI lacked this April 2–5 COLORS pre-launch scene as a structured Episode. No duplicate MAIN text.


## Run164 — 2026-11-28 — Photo cumulative handoff recheck (no new reader gap)

- **Full miner census:** 30 active branches (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked identities, 21 historical refs absent remotely, 0 newly discovered, 0 advanced, 0 stale `last_seen_sha` values. Five branches remain review-overdue: Photo Submissions, QOTD/Officers, August Reunion, BACKROOM, and Main HQ. No miner branch was merged or cherry-picked.
- **Assigned Photo branch:** `archive-miner-photo-submissions-2021`, intake `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/`; HEAD / `last_seen_sha` / `last_consumed_sha` remain `d45d441feca0110e9495f49b13df9666982bb45c`. Read `checkpoint.md` first, then the two cumulative handoffs `site-candidates.md` and `site-candidates-hourly.md`, current integration state, and open questions. The branch compare against its saved SHA is identical; no new miner delta and no raw archive re-mining.
- **Current Photo candidate accounting:** 28/28 named files classified; 34/34 cumulative headings accounted for (23 in `site-candidates.md`, 11 in `site-candidates-hourly.md`); prior disposition remains 14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded. Run163's April 2–5 COLORS mood-board Episode is now separately recorded as integrated on WIKI; the disposition counts have not been silently reclassified. Both aggregate handoffs remain open; distinct accepted A/B remainder remains unknown / not certified / not zero. The single pending publication inventory item remains the cumulative handoff reconciliation.
- **Cross-surface verification:** MAIN `src/lib/photo-submissions-overrides.ts` already contains the April 2–5 COLORS pre-launch mood-board story and the broader Photoshoot production-history narrative. WIKI `src/data/integrator-episodes.ts#colors-prelaunch-example-photos-mood-board-2021` contains the structured Episode with Ansun, Anayss, Gilli, Ren, and Mugen. No duplicate prose and no WIKI reader-path change in Run164.
- **Exact remaining Photo holds:** winner→poster/result bridge receipt `795646309440815114`; missing reply parents `835940038549569627` and `872535327926009928`; original media bytes `835598011547516950` and `850373606083919892`; richer Type-X context `897041554089332737`; Mërcy stable identity/context `907472763281887304`; unresolved `🤳｜ul-photoshoot-event` audience/visibility; and unsupported MADE BY / CAPTURED BY / FEATURING credits. These are narrow source/provenance holds, not permission to infer pixels, identity, or authorship.
- **Recovery continuation:** Club-Only 2021–2026 checkpoint-first continuation remains at HEAD / consumed `e45fb11c9239e236231bb65645dfd0285bc0078b`; the 11 locked A/B findings retain their existing owners and later target-room locality remains blocked. Club-Only 2020 checkpoint and 2026-08-27 candidate/open-question handoffs remain at HEAD / consumed `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`; Danny's Daily-Pack Dungeon Scheme, Carlene's Aether visitor rail, and B-chan's thin intake remain with their assigned publication owner; Feli↔Mugs remains unresolved.
- **Additional anti-starvation review:** BACKROOM branch `archive-miner/backroom-deals-2026-08-24`, HEAD / consumed `9c143a7c146af4fc90de4b258bee1c848a2818a0`; checkpoint, Pass61 checkpoint, and Pass61 site candidates reviewed. Panda/Eos WALTZ and Candy WINTER are not copied into this Photo-owned run; the War Room 2022–2023 source remains blocked on unavailable `6 war room.zip` bytes. No duplicate publication.
- **Reader changes:** MAIN none; WIKI none. This entry is integration-ledger metadata only. Photo, Club-Only 2021–2026, Club-Only 2020, and BACKROOM consumed SHAs did not advance because each selected branch was already consumed through its current HEAD. Photo remains pending publication / review-overdue; do not mark the family exhausted or consumed.
- **Build/deployment:** this ledger commit is expected to trigger the normal WIKI build/Pages workflow. Record the exact resulting build, deployment, and `pages_build_version` after the workflow completes; do not infer success from the GitHub commit alone.


### Run164 ledger verification — 2026-11-28

- WIKI integration-ledger commit: `ef7f25a7e02464752c15e3cd7c2c54acc94dd959`.
- Astro build run [46212457247](https://github.com/bossmugen/underlords-wiki/actions/runs/46212457247), job `141188973057`, **SUCCESS**. The exact commit also reports `wiki-preview: success` at `https://bossmugen.github.io/underlords-wiki/`.
- Run164 changed only `INTEGRATION_STATE.md`; no reader source or route changed. The latest separately verified Pages deployment remains `pages_build_version = f0df5b4f9994370f7d42c7888249fb9a58bf72a7` from Run163, which includes the COLORS Episode. No new Pages deployment version was reported for this ledger-only commit; do not describe `ef7f25a` as a new live reader deployment.


## Run166 — 2026-11-29 — August Reunion + Main HQ reader reconciliation

- **Branch census:** 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked identities, 21 historical refs absent remotely; 0 new branches, 0 HEAD advances, 0 stale `last_seen_sha` values. The full census was persisted on MAIN before this review. No miner branch was merged or cherry-picked.
- **Assigned source branches:** `archive-miner/aug-2026-living-ensemble-hourly` HEAD / consumed `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`; `archive-miner/main-hq-hourly` HEAD / consumed `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`. Both were unchanged. The August intake still has 27 file-level handoffs; Main HQ still has 34. The distinct accepted A/B remainder for each remains unknown / not certified / not zero.
- **WIKI comparison:** the current Cast dossiers already contain the selected Run17–28 material checked this run, including Cele's beach-heels scene, Oyasumi's pre-Officer TankHead94 chronology, Nelph's early profile rail, New/Newmal's intake and Xuseio tribute, and Persephone / SaraBunny / Seth's entry-to-reunion chronology. Main HQ Oyasumi / Snow / Ren / Noether / Rummy / Key / Woohyuk dossiers already contain the reviewed candidate material. No new WIKI Episode, Cast dossier, or Running Gag was missing in the checked set; no duplicate prose was added.
- **Held:** Main HQ `site-candidates.md#Gabu — Health Mafia / nickname vandalism while sick` remains source-blocked. The base `receipt-index.md` contains no matching receipt; `findings.md` contains no exact message IDs or speaker chain; the raw HQ transcript is not accessible in this runtime. No health detail or unattributed nickname sequence was published. Existing Namo / Tofu-Ghoulie media holds and August Gilli / Anthos / Pebble holds remain individually scoped.
- **WIKI reader changes:** none. No WIKI reader build or Pages deployment was triggered by this comparison. The latest verified live Pages version remains `f0df5b4f9994370f7d42c7888249fb9a58bf72a7` (Run163/164 reconciliation; build run `46210555553`, Pages deployment run `46210555563`, job `141183193023`). The intervening BACKROOM Pages version `e9f5883149bff606fbe355bfaa8aee8470f49253` was also built/deployed, then superseded by `f0df5b4`. Subsequent ledger-only commits `ef7f25a7e02464752c15e3cd7c2c54acc94dd959`, `732774ee7b8e0d5fc16da47b449cc433ddec0ccb`, and this Run166 commit do not change reader bytes.
- **Consumption:** no consumed SHA advanced. Both assigned branches remain `review_overdue / pending_publication`; neither family is closed. The Club-Only 2021–2026 and Club-Only 2020 recovery checkpoints were also reread; both are unchanged and retain their assigned owners / unresolved retrieval boundary.
- **Disposition:** no safe unrepresented text-only A/B item was found in the selected candidate handoffs. Continue the remaining 27 August and 34 Main HQ file-level handoffs; do not report either family exhausted.

## Run167 — 2026-11-28 Photo Submissions no-gap recheck

- The MAIN integrator completed a fresh 30-branch census: 26 `archive-miner/*`, 4 `archive-miner-*`, 51 tracked identities, 21 historical refs absent remotely, 0 new/advanced/stale refs. Five branches remain review-overdue; none of the four branches reviewed in this run advanced beyond its consumed SHA.
- Primary Photo Submissions branch `archive-miner-photo-submissions-2021` remains at `d45d441feca0110e9495f49b13df9666982bb45c`. The checkpoint and both cumulative handoffs were read directly on that branch. 28/28 named candidate files and 34/34 headings remain accounted for; 14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded; 0 unrepresented file-level text-safe A/B; 2 cumulative handoffs remain open. Distinct accepted A/B remainder remains unknown / not certified / not zero.
- WIKI's existing Cast/dossier owners and structured Episodes were compared with the assigned candidate family. HamitteY, LEXI/Laila/Miihi, Lena/Tamika/Crystalia, Nhou, Han, Ansun, Sye, Ren/Gilli, and Cookie/crop entries already have their appropriate structured owners. The Colors pre-launch mood-board Episode remains `colors-prelaunch-example-photos-mood-board-2021`; no second Episode or duplicated dossier prose was added.
- **WIKI reader paths changed in Run167: none.** This run updates only the integration ledger. The MAIN reader also had no reader-source change. The COLORS scene remains intentionally represented differently: fuller narrative on MAIN, structured Episode on WIKI.
- Source holds remain individual: winner→poster bridge `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; inaccessible original media `835598011547516950` / `850373606083919892`; Type-X context `897041554089332737`; Mërcy stable identity/context `907472763281887304`; event-channel audience/visibility; and unsupported image credits. Do not infer media content or MADE BY / CAPTURED BY / FEATURING.
- Active Club-Only 2021–2026 and Club-Only 2020 checkpoints were reread; the eleven locked 2021–2026 A/B findings keep their owners, Danny/Carlene/B-chan remain with the assigned 2020 publication owner, and Feli↔Mugs remains unresolved. The overdue August Reunion Run28 handoff was also checked; Momo/Anansa/Fire Legacy already has reader ownership, while Gilli media and Pebble identity remain held.
- MAIN current reader production commit `12ec7c183e77e8dcb43a30b8ac3747ae67bb0f3e` passed run `46214218234` / job `141194484454`. The formerly pending concurrent Ricochet commit `f3cc0fc2acd62b83f540cf33b767cf0badd1df24` passed run `46212537332` / job `141189229909`.
- Current WIKI build/preview before this ledger append: build `46214456599` / job `141195244434` SUCCESS; preview `46214456664` / jobs `141195244824`, `141195378961`, `141195431704` SUCCESS. The last separately verified production Pages version remains `f0df5b4f9994370f7d42c7888249fb9a58bf72a7` from run `46210555563`; later ledger/preview runs did not create a new production Pages version.
- No miner consumed SHA advanced. Photo remains `pending_publication / review_overdue`; the two aggregate handoffs are not closed and the family is not declared exhausted.
- Detailed candidate filenames, receipt IDs, reader owners, and exact dependencies are recorded in MAIN's [Run167 report](https://github.com/bossmugen/underlords/blob/master/archive-intake/INTEGRATION_RUN_167_2026-11-28_PHOTO_PUBLICATION_DEBT_RECHECK.md) and [Photo publication inventory](https://github.com/bossmugen/underlords/blob/master/archive-intake/PHOTO_SUBMISSIONS_PUBLICATION_INVENTORY.md).

### Run167 verification addendum — final exact commits

- The Run167 WIKI state-ledger commit was `e7468a98d8e0b7083b47cc13daa2264fc0a01b75`. Its exact build [46214951085](https://github.com/bossmugen/underlords-wiki/actions/runs/46214951085), job `141196807192`, passed; its preview [46214951103](https://github.com/bossmugen/underlords-wiki/actions/runs/46214951103), jobs `141196807262` (build), `141196930084` (deploy), and `141196989315` (report), all passed.
- The last production GitHub Pages version remains `f0df5b4f9994370f7d42c7888249fb9a58bf72a7`, from Pages run `46210555563` (deploy job `141183193023`, report job `141183250283`). Run167 changed only this integration ledger, not reader source; no new production Pages deployment was expected or claimed.
- MAIN exact-master production is now verified through `7b0c96dac32314def3993ccfba027dc86ee52458`, run [46214950241](https://github.com/bossmugen/underlords/actions/runs/46214950241), job `141196804696`, SUCCESS. This was a concurrent Backroom ledger correction; Run167 made no MAIN reader edit.
- No WIKI reader path changed and no miner consumed SHA advanced. Photo Submissions remains pending publication with two cumulative handoffs open and no certified family closure.

### Run167 final ledger verification — 2026-11-29 UTC

- Current WIKI main ledger commit `052fc98eb5c47d76887152d60d4ae00efadab102` passed build [46215098430](https://github.com/bossmugen/underlords-wiki/actions/runs/46215098430), job `141197288483`, and preview [46215098405](https://github.com/bossmugen/underlords-wiki/actions/runs/46215098405): build `141197288700`, deploy `141197410282`, report `141197470788`; all **SUCCESS**.
- The latest production Pages version is still `f0df5b4f9994370f7d42c7888249fb9a58bf72a7` from Pages run `46210555563`. The Run167 ledger-only changes did not trigger or claim a new production Pages deployment.
- MAIN current exact-master production commit `5ef5e9b2ed0609270a16fe821e23fb19a934f2b2` passed run [46215123505](https://github.com/bossmugen/underlords/actions/runs/46215123505), job `141197365527`, **SUCCESS**. This is a concurrent Backroom ledger update; Run167 still changed no MAIN reader path.
- No WIKI reader path changed; no miner consumed SHA advanced; Photo Submissions remains pending with two cumulative handoffs open.


## Run170 — 2026-11-29 — August Reunion + Main HQ publication-debt repair

- **Full MAIN branch census:** 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked identities, 21 historical refs absent remotely, 0 newly discovered refs. MAIN census/state commits: inventory `51011eb29049109553c7305072e6ddb1209a2d82`; branch-state `724d1bdece0bc4317060ac8ac226a4f607d47326`. All active `last_seen_sha` values refreshed; no `last_consumed_sha` changed.
- **Assigned branches:** August Reunion `archive-miner/aug-2026-living-ensemble-hourly` HEAD / consumed `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`; Main HQ `archive-miner/main-hq-hourly` HEAD / consumed `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`. Both unchanged. Checkpoints were read first. Main HQ handoffs reviewed: `site-candidates-2026-08-25-0745.md`, `0845.md`, `0945.md`, `1045.md`, with each matching findings/receipt handoff. Selected August Run11/13/14/15 candidate and receipt handoffs were compared against both readers; no new gap found there.
- **MAIN reader commit:** `54d4eb728c694d9cc890df8b4e8db204158988c0`.
  - `src/pages/lore/light-mode.astro`: expanded the Wall's light-mode prosecution from the August 2020 curse through the 2024 dark-side callback, keeping the generic source meme distinct from UL's local vocabulary.
  - `src/content/people/eos.md`: folded the February 2022 wrong-account mishap into the existing Marian/Eos fake-household story; POSTED BY Marian remains distinct from the uninspected screenshots.
  - `src/content/people/illien.md`: expanded the Tumbleweed noodle map construction into the live sequence: Ren requests the noodle edge, Illien chooses the subtype, Anthos adds it, and the later-edited pinned map preserves the label. The October 19 map edit is not backdated to September 29.
- **MAIN production verification:** [run 46217122529](https://github.com/bossmugen/underlords/actions/runs/46217122529), job `141203647587`, **SUCCESS**. Source verification, Astro build (303 pages), built-output checks, Cloudflare deploy, and exact live production commit marker all passed for `54d4eb7`. Existing 37 local-source media assets remain unavailable; no media-dependent item was published.
- **WIKI reader commit:** `60fb1b28a6ea933b55324efa6eabd948c0d44df0`.
  - `src/data/integrator-gags.ts#light-mode-punishment`: expanded the structured Running Gag chronology to 2020–2024.
  - `src/data/dossier-snapshots/eos.md` + `src/data/integrator-episodes.ts#marian-eos-panda-household-litigation-2021-2022`: added the Panda caretaker → wrong-account → repeat proposals → imaginary children → divorce counter-dossier relationship arc as a searchable Episode and Cast relationship. No literal marriage, parenthood, or guardianship.
  - `src/data/dossier-snapshots/nobu.md#Petty-Crimes`: added the January 2024 Nyaa customer-service scene; one joke, not a recurring catboy identity.
  - `src/data/dossier-snapshots/illien.md`: structured the live noodle-category construction and later terminology correction.
- **WIKI build / Pages preview:** Astro build [46217264632](https://github.com/bossmugen/underlords-wiki/actions/runs/46217264632), job `141204081728`, **SUCCESS**. GitHub Pages preview [46217264645](https://github.com/bossmugen/underlords-wiki/actions/runs/46217264645) completed after rerunning the cancelled build job: build `141204402696`, deploy `141204510066`, report `141204582889`, all **SUCCESS**. Exact `pages_build_version` = `60fb1b28a6ea933b55324efa6eabd948c0d44df0`; `wiki-preview: success` points to `https://bossmugen.github.io/underlords-wiki/`. This repository's verified workflow is the GitHub Pages preview; no separate Cloudflare production workflow is present here.
- **Duplicates combined / no duplicate prose:** Yumi's trash-anime shift and the Suzi break scene already exist on MAIN and WIKI; Cookie/Tofu's 2021 DM annex already has a WIKI Episode; Nhou's coffee-enema callback and Illien's premium lunch scene already have person-page owners; Nobu's nube/cloud detail and Kitsune's deputy-wallet caption already have their existing reader owners. The new Illien map-construction context deepens the existing person read rather than creating a second Tumbleweed page.
- **Held:** WOO/Nobu TRAITOR remains unresolved; Gabu old-man slots and Gabu Health Mafia remain unresolved/source-blocked; Marian's divorce exhibits, Gilli's adjacent light-mode attachment, and other original media remain uninspected. No image pixels, MADE BY, CAPTURED BY, or FEATURING credits inferred. No private officers-only material published.
- **Additional anti-starvation review:** Photo Submissions branch `archive-miner-photo-submissions-2021`, HEAD / consumed `d45d441feca0110e9495f49b13df9666982bb45c`; checkpoint, cumulative site-candidates, and open-questions read directly. 28/28 named files and 34/34 headings remain accounted for; 14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded; 0 unrepresented text-safe A/B; 2 aggregate handoffs open. Another integrator owns this family; no reader edit or SHA advance. Club-Only 2021–2026 and Club-Only 2020 checkpoints were freshly rechecked in Run169 and remain at their consumed HEADs.
- **Remaining publication debt:** Main HQ now has 30 file-level handoffs; August Reunion remains 27. These are file counts, not distinct accepted A/B counts. Accepted A/B remainder remains **unknown / not certified / not zero**. Both assigned branches remain `review_overdue / pending_publication`; neither is closed. Five branches are review-overdue: Photo Submissions, QOTD Officers, August Reunion, Backroom Deals, and Main HQ. No miner branch was merged/cherry-picked and no consumed SHA advanced.
- **Execution note:** the local shell could not reach GitHub to clone either repository; GitHub Actions were the available source/build/deploy verification path. No local build is claimed.


## Run172 — 2026-11-29 — August Reunion + Main HQ publication-debt repair

- **WIKI reader comparison:** no reader edit was needed. The structured Wall-history Episode already exists at `src/data/integrator-episodes.ts#wall-throwback-shames-2021-2022`. This run added the missing narrative chronology to MAIN's `src/pages/archive/wall.astro`; the WIKI did not receive duplicate prose.
- **MAIN exact production verification:** reader commit `46b032e5f81b591c1c90bd88f56710ce27881687`; production workflow [46218710014](https://github.com/bossmugen/underlords/actions/runs/46218710014), job `141208477395`, **SUCCESS**. Astro build, dist checks, Cloudflare deployment, and the exact live-production marker all passed.
- **WIKI current reader head before this ledger append:** `e89ab72a917b526e11e2ccc56368572551700d03`. Its build [46218692109](https://github.com/bossmugen/underlords-wiki/actions/runs/46218692109) and Pages preview [46218692127](https://github.com/bossmugen/underlords-wiki/actions/runs/46218692127) passed for that head. No new production Pages version is claimed by this run; the WIKI reader itself was unchanged.
- **Full MAIN branch census:** 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked identities, 21 historical refs absent remotely, 0 new, 0 advanced, 0 stale, 0 pending-review, 5 review-overdue. The five overdue branches remain Photo Submissions, QOTD Officers, August Reunion, Backroom Deals, and Main HQ.
- **Branches reviewed checkpoint-first:** August Reunion `archive-miner/aug-2026-living-ensemble-hourly` at `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`; Main HQ `archive-miner/main-hq-hourly` at `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`; Club-Only 2021–2026 `archive-miner/club-only-2021-2026-hourly` at `e45fb11c9239e236231bb65645dfd0285bc0078b`; Club-Only 2020 `archive-miner-clubonly-2020-hourly` at `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`. The 2020 checkpoint and 00:46 findings/receipts/rabbit-holes/people/site-candidates were reviewed: Danny, Carlene, and B-chan text-safe A candidates remain with their assigned 2020 publication owner; Feli↔Mugs remains unresolved; missing .z02–.z07 keep the 2021 split archive blocked. No consumed SHA advanced.
- **Held:** Main HQ Gabu Health Mafia still lacks exact message IDs and a complete speaker chain; raw Main HQ transcript/ZIP is inaccessible. WOO/Nobu TRAITOR remains image-blocked. August Gilli media remains uninspected and Pebble identity remains unresolved. No private/officers-only content or uninspected media was published.
- **Backlog remains open:** 27 August file-level handoffs and 30 Main HQ file-level handoffs remain; these are not distinct accepted A/B counts. Accepted A/B remainder remains **unknown / not certified / not zero**. No family-level closure is claimed.
- **Detailed report:** MAIN `archive-intake/INTEGRATION_RUN_172_2026-11-28_AUGUST_WALL_THROWBACK.md`.

- **WIKI state-ledger verification:** ledger commit `cf7fb78d098395312fbabd11d24a3de053210fb3` built in run [46219054888](https://github.com/bossmugen/underlords-wiki/actions/runs/46219054888), job `141209559099`, and deployed through Pages run [46219054868](https://github.com/bossmugen/underlords-wiki/actions/runs/46219054868), deploy job `141209659611`, report job `141209707982`; all **SUCCESS**. Exact `pages_build_version` is `cf7fb78d098395312fbabd11d24a3de053210fb3`; live URL: https://bossmugen.github.io/underlords-wiki/. This is a state-only deployment, not a WIKI reader-content change.


## Run173 — 2026-11-28 — BACKROOM Wall / Snow's VC loophole

- **Full MAIN branch census:** 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked identities, 21 historical refs absent remotely, 0 newly discovered, 0 advanced, 0 stale, 0 pending-review. Five branches remain review-overdue: `archive-miner-photo-submissions-2021`, `archive-miner-qotd-officers-20260824`, `archive-miner/aug-2026-living-ensemble-hourly`, `archive-miner/backroom-deals-2026-08-24`, and `archive-miner/main-hq-hourly`.
- **Assigned source:** BACKROOM branch `archive-miner/backroom-deals-2026-08-24`, HEAD / last_seen / last_consumed `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Read the base checkpoint and Pass61 checkpoint first, then Pass16 `site-candidates-pass-16.md`, `findings-pass-16.md`, and `receipts-pass-16.md`. This was publication-debt review of already-consumed intake, not a new miner delta.
- **Accepted scene:** Pass16's Snow / Wall anti-archive exchange. Receipts: `747571578975289454` (Pride's early `greatest hits` label, image held); `765960665801687070` (Mugen's DMs line); `773643330105245717`, `773643428893556746`, `773643501048168448`, `773643515661778974`, `773643522972057621`, `773644023415046194` (Snow's VC loophole and the room's immediate typed counter-prosecution).
- **MAIN:** no reader edit. `src/content/people/snow.md` already carries the person-first account of the November 4 exchange, including the roughly twenty-second turn from VC escape hatch to typed Wall joke. Current MAIN production remains exact commit `46b032e5f81b591c1c90bd88f56710ce27881687`, workflow [46218710014](https://github.com/bossmugen/underlords/actions/runs/46218710014), job `141208477395`, SUCCESS; live URL [underlords.pages.dev](https://underlords.pages.dev/).
- **WIKI:** extended the existing `src/data/integrator-episodes.ts#snow-self-files-wall-shame-2020-2021` Episode rather than creating a duplicate. It now includes Snow's `best material in vc` line, Anthos's `all u do in vc is monch`, the typed Wall follow-up, Zoshaa's `ONE(1) FREEZIE` callback, and the existing February/September evolution. Cast adds Anthos and Zoshaa. Reader commit `14e6ce6620a32054463414280d7f94e45587e6a0`.
- **WIKI verification:** Astro build [46221010779](https://github.com/bossmugen/underlords-wiki/actions/runs/46221010779), build job `141215524949`, SUCCESS. GitHub Pages deployment [46221010773](https://github.com/bossmugen/underlords-wiki/actions/runs/46221010773), deploy job `141215636327`, report job `141215706096`, SUCCESS. Exact commit statuses `wiki-build: success` and `wiki-preview: success`; deployed URL https://bossmugen.github.io/underlords-wiki/.
- **Attribution conflict deliberately held:** BACKROOM Pass16 labels the prompt/follow-up account Sota/Sou; the August Reunion handoff used by the WIKI's review-only Snow dossier labels the prompt Shiya. The public Episode therefore leaves that interlocutor unnamed. No identity merge or correction was made. Snow's own line and the room's typed response remain publishable without resolving that conflict.
- **Dedupe / media holds:** Gilli–Anayss pet-name/WALTZ material is already present on both readers. Ansun's `poster child of UL greatest hits` trigger image and Wolf Phenix's `Ansun uwu` image remain individually source-blocked pending visual inspection. No image content or maker/capturer/featured-person credit was inferred.
- **Recovery / anti-starvation:** Club-Only 2021–2026, Club-Only 2020, and Photo Submissions checkpoints were re-read directly on their miner branches. Their current heads match consumed heads; no new A/B and no consumed-SHA advances. Club-Only 2021–2026 remains at the known target-room locality limit; Club-Only 2020's Danny/Carlene/B-chan candidates remain with their assigned owner and Feli↔Mugs remains unresolved. Photo Submissions is exhausted at its current archive boundary; reopen only on its documented triggers.
- **BACKROOM remains open:** 61 passes / 60 candidate files / 240 headings; 16 candidate files were inspected in this run, leaving 44 not yet inspected at file level. Distinct accepted A/B remainder remains **unknown / not certified / not zero**. This one Episode repair does not consume or close the family; no miner branch was merged and no consumed SHA advanced.



## Run174 — 2026-11-29 — Photo Submissions COLORS duplicate Episode cleanup

This is a WIKI-only reader-quality repair of an already-covered Photoshoot scene. The April 2–5 COLORS pre-launch mood-board sequence had been indexed twice under two Episode IDs. The stable existing entry now owns the whole sequence; no new incident or A/B finding is claimed.

- **Full MAIN census:** 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked identities, 21 historical/missing remote refs, 0 newly discovered, 0 active HEAD advances. Five remain review-overdue: Photo Submissions, QOTD Officers, August Reunion, Backroom Deals, and Main HQ.
- **Assigned source:** `archive-miner-photo-submissions-2021`, HEAD / last_seen / last_consumed `d45d441feca0110e9495f49b13df9666982bb45c`. Checkpoint was read first, then manifest, findings, 00:10 findings/receipts/people addendum, people/motifs/timeline, rabbit holes/open questions, receipt/media indexes, both cumulative site-candidate handoffs, Aug. 26/27 integrator handoffs, and the Oct. 30 exhaustion audit. No raw archive was re-mined and no miner delta advanced.
- **Exact candidate handoffs:** `site-candidates.md` → “Ansun was helping build the mood board before Colors even opened” and “The Colors mood board was communal before the contestants ever got the starting gun”; `site-candidates-hourly.md` rechecked. Apr. 2 `Example Photos` header and two blank-caption uploads are timed 09:03:24 / 09:04:56; Mugen opens COLORS on Apr. 5. The current receipt/media indexes do not provide Apr. 2 message IDs, so none are invented.
- **MAIN comparison:** `src/lib/photo-submissions-overrides.ts` and `src/content/people/ansun.md` already carry the narrative; Ren, Han, and Gilli reader files were also checked. Those current MAIN blobs match live production commit `46b032e5f81b591c1c90bd88f56710ce27881687`. MAIN production [46218710014](https://github.com/bossmugen/underlords/actions/runs/46218710014), job `141208477395`, SUCCESS; log confirms the exact live marker. No MAIN reader path changed.
- **WIKI reader change:** `src/data/integrator-episodes.ts`. Kept `colors-moodboard-before-opening-2021`, folded the more precise timestamped communal sequence into its logline, and removed duplicate `colors-prelaunch-example-photos-mood-board-2021`. Reader commit `f805d5de9af3d460358de3510be5c03648027294`. Current WIKI head `4e102ad532ffdc1da39b65b0dafc3d7a1bfea5ed` retains the fix and includes separate concurrent Mia/Mimi identity and SaraBunny work; those changes are not attributed to this Photo pass.
- **WIKI build / output audit:** build [46221187538](https://github.com/bossmugen/underlords-wiki/actions/runs/46221187538), job `141216030796`, SUCCESS; 651 pages built; audit passed **651 HTML files / 26,336 internal references**. Canonical `/episodes/colors-moodboard-before-opening-2021/` generated; duplicate route absent. The current descendant also passed build [46221494513](https://github.com/bossmugen/underlords-wiki/actions/runs/46221494513), job `141216975296`, SUCCESS.
- **WIKI Pages deployment:** first verified descendant [46221187555](https://github.com/bossmugen/underlords-wiki/actions/runs/46221187555) completed build `141216522485`, deploy `141216657289`, report `141216722733`, all SUCCESS; exact version `08c6d515c0ac42b44c367c01972bc4759065b0fe`. Current WIKI head [4e102ad](https://github.com/bossmugen/underlords-wiki/commit/4e102ad532ffdc1da39b65b0dafc3d7a1bfea5ed) then passed Pages preview [46221494481](https://github.com/bossmugen/underlords-wiki/actions/runs/46221494481), build `141216975334`, deploy `141217064203`, report `141217123399`, all SUCCESS; exact `pages_build_version` = `4e102ad532ffdc1da39b65b0dafc3d7a1bfea5ed`. Live Pages target: https://bossmugen.github.io/underlords-wiki/.
- **Candidate accounting unchanged:** 28/28 named files classified; 34/34 cumulative headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B; two aggregate handoffs remain open; distinct accepted A/B remainder remains **unknown / not certified / not zero**.
- **Held:** winner→poster bridge `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; original media `835598011547516950` / `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; unresolved Photoshoot event-channel visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits. No private or uninspected media was published.
- **Anti-starvation:** Club-Only 2021–2026 `archive-miner/club-only-2021-2026-hourly` checkpoint and accumulated handoffs reviewed at HEAD / consumed `e45fb11c9239e236231bb65645dfd0285bc0078b`; eleven locked A/B findings retain their canonical owners, while target-room retrieval remains blocked. QOTD Officers `archive-miner-qotd-officers-20260824` checkpoint/site-candidates/open-questions reviewed at HEAD / consumed `c51cd1914f65cb8ae65b850b1d0da85ffccb94ed`; DyingFox remains with its assigned owner and native Officers/Voice remains source-blocked. No consumed SHA advanced.
- **Disposition:** WIKI-only dedupe because MAIN already owns the narrative and WIKI had two structured entries for the same scene. Photo remains `review_overdue / pending_publication`; the two aggregate handoffs and all source holds remain open. This repair does not close the Photo family or advance its consumed SHA.


## Run175 — 2026-11-29 — August Reunion detail repair + Mia/Mimi identity boundary

This pass continued the assigned AUGUST REUNION + MAIN HQ family. It also corrected a hard identity contradiction in the WIKI Cast seed and dossier. The WIKI remains a structured reference surface; the MAIN site keeps the person-first story.

- **Full MAIN miner census:** 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked identities, 21 historical/missing remote refs, 0 newly discovered, 0 stale `last_seen_sha`, 0 pending-review branches, 5 review-overdue branches. Overdue: August Reunion, Main HQ, Backroom Deals, Photo Submissions, and QOTD Officers. No miner branches were merged.
- **August Reunion intake:** `archive-miner/aug-2026-living-ensemble-hourly` at HEAD / consumed `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`. Read the intake checkpoint, Run17–28 checkpoint/site-candidate handoffs, and selected findings/receipts. The still-missing visual detail was Moon's sleepy-glass-frog screenshot: source `hourly-2026-08-26-run17-site-candidates.md`, `hourly-2026-08-26-run17-findings.md`, `hourly-2026-08-26-run17-receipts.md`; message `1537275152788881408`, attachment `1537275152054886541` (`image0-fac9849b4b6f8527.jpg`). WIKI dossier `src/data/dossier-snapshots/moon.md` now describes the small green glass frogs and keeps POSTED BY Moon separate from unresolved creator/CAPTURED BY. Reader commit `3f1a85`; final descendant `ad25be9ec6a75cdebbb351555c0ab4ccf05d7500` passed Astro build run [46221892769](https://github.com/bossmugen/underlords-wiki/actions/runs/46221892769), job `141218262590`, and Pages deployment run [46221892754](https://github.com/bossmugen/underlords-wiki/actions/runs/46221892754), deploy job `141218373473`, report job `141218443733`. Exact `pages_build_version` = `ad25be9ec6a75cdebbb351555c0ab4ccf05d7500`; preview is live at https://bossmugen.github.io/underlords-wiki/.
- **SaraBunny:** Run27 candidate `hourly-2026-09-30-run27-site-candidates.md` and receipts `hourly-2026-09-30-run27-receipts.md` already had a basic May 25, 2021 Lobby check-in on both readers. WIKI dossier `src/data/dossier-snapshots/sarabunny.md` now carries the exact self-identification as `SaraBunny` / `Underlords`, stable account `250001036251627520`, and the four original message IDs `846796029756178452`, `846796109144784906`, `846796371104890910`, `846796610578677820`. The existing claim was enriched rather than duplicated. Reader commit `4e102ad532ffdc1da39b65b0dafc3d7a1bfea5ed`; build run [46221494513](https://github.com/bossmugen/underlords-wiki/actions/runs/46221494513), job `141216975296`, and Pages run [46221494481](https://github.com/bossmugen/underlords-wiki/actions/runs/46221494481), deploy job `141217064203`, report job `141217123399`, succeeded with exact `pages_build_version` `4e102ad532ffdc1da39b65b0dafc3d7a1bfea5ed`.
- **Hard identity correction:** WIKI `src/data/wiki.ts` had incorrectly listed `Mimi` and `Opalite Honey` as Mia aliases; `src/data/dossier-snapshots/mia.md` also assigned Mimi's February 4, 2024 mature Lobby welcome to Mia. Both errors are corrected. Mia retains Maho/Miaka; Mimi / Opalite Honey / `༯` (stable account `783389804079349800`) remains separate from Mia / Maho / Miaka / `.miaxxx` / `m x` (stable account `439628808545632256`). The February welcome remains on Mimi's existing Cast record. MAIN `src/content/people/mia.md` already had the correct separation, so this was WIKI-only. Same reader commit/build/deploy as the SaraBunny correction above.
- **MAIN cross-check:** MAIN `src/content/people/moon.md` received the person-first glass-frog detail in the existing Friend-Shaped Wildlife section; its claims note preserves POSTED BY / creator / CAPTURED BY boundaries. Reader commit `a3123c31b7170f1dae830c8baa450c825aae5faa`; production run [46221839617](https://github.com/bossmugen/underlords/actions/runs/46221839617), job `141218053399`, succeeded. Astro built 303 pages; public-person-file verification covered 130 biographies; internal-link verification passed 10,388 hrefs across 304 generated pages; Cloudflare production marker matched the exact commit. Deployment preview: https://189e877e.underlords.pages.dev. Current MAIN master `c1cafee68f09dad35b7b33d6be98d3ac36fc8367` is a later state-only descendant; the live reader blob is unchanged.
- **MAIN HQ intake:** `archive-miner/main-hq-hourly` at HEAD / consumed `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`. Read `checkpoint.md`, base `site-candidates.md`, `site-candidates-2026-10-30-2224.md`, findings, receipt index, open questions, and the exhaustion report. Checked text-safe candidates (Oyasumi, Nelph, Anayss, Yelik, Ren's police cards, Noether returns, Snow's pokeofficer bit, Rummy's BLING/stink-off scenes, Kaede, etc.) are already represented by their canonical MAIN/WIKI owners. Gabu Health Mafia remains source-blocked because exact receipt IDs/speaker chain and raw HQ transcript bytes are unavailable. Namo comedy-duo GIF remains source-blocked because the binary is uninspected and performer identity is unresolved.
- **No duplicate prose:** Momo's Milo typo, Oyasumi's No Molestar misread, #freesnow, Alkey's bag-cart, Cele's beach heels, DyingFox's 2020 arrival, MariaMoon's prehistory, Akuma/Sebno, Nelph, Xephy, Hishiro, Seth, Persephone, and the already-published reunion corrections were checked against existing owners; no duplicate paragraphs or event ledgers were added.
- **Recovery / anti-starvation:** Club-Only 2021–2026 checkpoint and Club-Only 2020 checkpoint were read directly on their miner branches. Their current heads equal consumed heads; no new delta. Club-Only 2021–2026 remains blocked by target-room locality / missing split volumes; Club-Only 2020's Danny/Carlene/B-chan candidates remain with their assigned owner and Feli↔Mugs remains unresolved.
- **Open inventory:** 27 August and 30 Main HQ file-level handoffs remain. Distinct accepted A/B remainder is **unknown / not certified / not zero**. Gabu Health Mafia and Namo GIF remain individually blocked; the August Gilli media/identity holds remain separate from the text-safe glass-frog repair. No miner consumed SHA advanced; both assigned branches were already consumed through current HEAD, and neither family is closed.
- **Publication split:** the Moon scene is on both surfaces with different roles (MAIN narrative, WIKI Episode/media note). SaraBunny's exact self-intro was WIKI-only enrichment because MAIN already carried the fuller biography. Mia/Mimi correction was WIKI-only because MAIN was already correct. No WIKI prose was copied from MAIN.


### Run175 final MAIN production verification addendum

The MAIN Moon bio received a final voice cleanup after the initial glass-frog reader commit. Follow-up reader commit `e23cef1b03575d433bb86de418dd7103b5b5b6ad` removed the remaining public-facing non-handling caveat; the attribution boundary remains in claims/source metadata. MAIN production run [46222325450](https://github.com/bossmugen/underlords/actions/runs/46222325450), job `141219602630`, completed SUCCESS. Astro built 303 pages; the public-person verifier passed 130 biographies; internal links passed 10,388 hrefs across 304 generated pages; Cloudflare's live production marker matched exact commit `e23cef1`. Deployment preview: https://5b066317.underlords.pages.dev. The WIKI content remains at deployed Pages version `217837e4bb2c99cc17cc8c63fc359934507cce82`.
