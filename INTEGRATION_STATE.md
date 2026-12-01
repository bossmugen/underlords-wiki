# WIKI integration — 2026-12-01 Run345 — August Reunion + Main HQ Cast completion

### Source and reconciliation
- Full census was persisted first on MAIN: 138 repository branches, 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`), 0 new, 0 advanced, 0 missing. No miner branch was merged.
- August Reunion: `archive-miner/aug-2026-living-ensemble-hourly` at HEAD / consumed SHA `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`. Checkpoint read first; then Run18 site candidates, findings, receipts, rabbit holes, Run19/20/21 candidate cross-check, Run28 checkpoint/candidates, cumulative site candidates, people index, manifest, and integration state. The #freesnow incident was already present in MAIN Oyasumi and the WIKI Snow dossier, but Oyasumi's own Cast story omitted his part.
- Main HQ: `archive-miner/main-hq-hourly` at HEAD / consumed SHA `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`. Checkpoint read first; then the 06:45 site candidate, findings, receipt delta, cumulative candidates, people index, manifest, and integration state. The handoff is cross-room Lobby/Wall genealogy, not relabeled raw Main HQ evidence.
- Additional anti-starvation review: Club-Only 2021–2026 checkpoint, site candidates, and open questions; Club-Only 2020 checkpoint, site candidates, open questions, integration state, and manifest; BACKROOM Pass61 checkpoint, candidates, findings, and receipts. The two Club-Only lanes remain with their separate publication owner; BACKROOM Pass61 Panda/Eos WALTZ and Candy WINTER are already covered. No consumed SHA advanced.

### Reader repairs — WIKI only
- `src/data/character-biographies-oyasumi.ts`: folded Oya's one-off `#freesnow` defense into his existing evidence-cop section. MAIN Oyasumi and WIKI Snow already carry the custody scene; this makes Oya's role in it visible on his own page. It remains one reunion-morning bit, not a recurring movement.
- `src/data/character-biographies-gilli.ts`: extended the existing Spicy Hotpot section backward to the 2020 Lobby `HI JOSH!` greeting, then connected it to the 2021 Wall callback. The same stable account self-identifies as Joshx; no origin-of-friendship or closeness claim.
- `src/data/character-biographies-tofu-1602.ts`: deepened the existing reciprocal Wall paragraph with the 2021 bee-spam charge and 2024 exact-reply screenshot counterattack; the watermelon opinion now includes the immediate double-down. This is person texture / Petty Crimes, not a new Episode or house motif.
- MAIN already carries all three person-level scenes in `src/content/people/oyasumi.md`, `gilli.md`, `tofu.md`, and `cookie.md`; no duplicate MAIN prose was added. Existing structured dossier/Episode owners were retained.

### Build and production verification
- WIKI reader commit: `ce6e5c672064eaedc256877a2f54f39b60d99f5e`. Two concurrent Gabu-only descendant commits followed; the final descendant `cf4491ff1776f8704f367217236fcec5bc5ea5bc` contains all three reader changes.
- Astro build run `46629276641`, job `142579193271`: SUCCESS. 667 pages built; `audit:built` passed with 667 HTML files and 27,031 internal references.
- GitHub Pages run `46629276624`: build job `142579239075`, deploy job `142579549693`, report job `142579685799`: all SUCCESS. `preview=false`; exact `pages_build_version` `cf4491ff1776f8704f367217236fcec5bc5ea5bc`; artifact `15478976672`, digest `sha256:ec82e1e3d54b0ffb3bddcf47bf4433b0ca97608fa6d0588e4c9daed6e0427899`; production URL `https://bossmugen.github.io/underlords-wiki/`.
- Downloaded the deployed Pages artifact and inspected `characters/oyasumi/index.html`, `characters/gilli/index.html`, and `characters/tofu/index.html`; all three new paragraphs are present. No image pixels or media attribution were inferred.
- WIKI metadata/state commit `c6d50ac5d6f993365f799e6620e2def978fd610c` passed metadata build run `46629825755` / job `142581090621`: SUCCESS. Pages remains the exact reader build `cf4491ff1776f8704f367217236fcec5bc5ea5bc` because this was metadata-only.

### Surface split, remaining debt, and holds
- MAIN reader paths unchanged because those person-first scenes were already present. MAIN metadata/ledger commit `dc6b0583ca913dbd94099e40ce42c4e6a1bcc049` passed production run `46630603847` / job `142583914840; 306 pages, 132 substantive person bodies, 10,545 internal hrefs, 89 ledger entries; exact live marker matched at `https://407b8fec.underlords.pages.dev`. WIKI-only changes close the missing visible Cast layer; the same source remains structured differently in dossiers/Episodes.
- August remains **25/27** file-level handoffs in the central inventory versus **26/27** in the branch checkpoint note; preserve the discrepancy. Main HQ remains **15/47** file-level handoffs. Distinct accepted A/B candidate remainder remains **unknown / not certified / not zero**; the earlier unitemized “six person/episode candidates” count is not silently converted into a fabricated family-wide total.
- Source-only holds remain: Gilli's April 2021 screenshot; Cookie's 2021 bee-spam screenshot; Cookie/Tofu's 2024 counter-screenshots; Gilli's Chicken screenshot; missing August Mugen-slide originals; Main HQ raw ZIP / unresolved speaker joins. Club-Only target-room retrieval and 2020 `.z02–.z07` / Feli–Mugs pinned-artifact dependencies remain with their owners.
- No family was marked exhausted. No miner `last_consumed_sha` advanced.


### BACKROOM addendum — Gabu's front desk, told like Gabu

- **Source:** `archive-miner/backroom-deals-2026-08-24` at HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Read the miner-branch `checkpoint.md` first, then `checkpoint-pass-52.md`, `site-candidates-pass-52.md`, `findings-pass-52.md`, and `receipts-pass-52.md`. Candidate: `site-candidates-pass-52.md#Gabu — small site-safe person expansion`; linked attribution correction: `#Cen`. Receipts: `885628704556982332` (Gabu's prompt), `885628789193838613` (Ceen's fields), `885629306565443674` (Gabu's welcome / role / map), `896927530597097533` (NightLife), `900473087999496212` (Scary).
- **Cross-surface comparison:** MAIN `src/content/people/gabu.md` and canonical `src/content/people/ceen.md` already carried the scene in person-first form; no MAIN reader edit. WIKI already had the structured Ceen dossier and Episode `cen-gabu-lobby-nightlife-scary-2021`, plus Ceen's side of the relationship. The remaining gap was Gabu's visible Cast narrative: the old paragraph read like source housekeeping and spent its space explaining what the scene did not prove.
- **WIKI reader repair:** Rewrote the active September 2021 section in `src/data/character-biographies-run406.ts`. Gabu now greets Ceen, asks for the fields with `plsss tks!`, assigns the Discord role, hands over the server map, and Ceen's later return is a small callback. This is a Gabu page about how she handles people, not a second Episode or a copy of the MAIN paragraph. The temporary lower-priority `run39` overlay was removed after the first artifact inspection showed it was not the active resolver path.
- **Verification:** WIKI reader commit `d00176d44477aedd869316e1e8a643a5b3825199`; final deployed descendant `cf4491ff1776f8704f367217236fcec5bc5ea5bc`. Astro build `46629276641` / job `142579193271` — SUCCESS. Pages run `46629276624`: build `142579239075`, deploy `142579549693`, report `142579685799` — all SUCCESS; `preview=false`; exact Pages version `cf4491ff1776f8704f367217236fcec5bc5ea5bc`; artifact `15478976672`, digest `sha256:ec82e1e3d54b0ffb3bddcf47bf4433b0ca97608fa6d0588e4c9daed6e0427899`. Built artifact: 667 HTML pages / 27,031 internal references; `characters/gabu/index.html` contains the rewritten section and no longer contains the old handoff-caveat paragraph. WIKI ledger entry is in `ops/site-integration-ledger.json` commit `12ea4f61a1db75bafe772d337c5ac264e9485d4f`.
- **MAIN production comparison:** MAIN master `7cb2a149d9c4c2464d07d71a4fd7e056f02b7d9c` is one metadata-only commit ahead of production commit `94033813cfa810634c6d01eb8846ab9b6e6cb147`; compare showed only `archive-intake/INTEGRATOR_BRANCH_STATE.json` changed. Production run `46626147958` / job `142568281269` succeeded and its log confirms the exact live marker for `9403381`. No MAIN public paths changed.
- **Publication boundary:** WIKI-only Cast-narrative repair. No duplicate Episode, no second Ceen dossier, no inferred formal role title, no claim about in-game admission chronology. The two uncaptioned NightLife/Scary attachments remain visually uninspected; no image contents or MADE BY / CAPTURED BY / FEATURING attribution is inferred.
- **BACKROOM remains open:** 57/60 file-level handoffs dispositioned; three exact-media holds remain (Cen NightLife/Scary attachments, Celeana trigger image, Tae roach-casualty screenshot). Pass36 `IMG_8410.png`, unavailable six-file `war room.zip`, and Pass53/55/56 Officers Only material remain separately blocked/withheld. Distinct accepted A/B remainder is still `unknown_not_certified_not_zero`; BACKROOM `last_consumed_sha` remains null.
- **Anti-starvation:** Re-read Club-Only 2021–2026 and Club-Only 2020 checkpoints at their already-consumed current HEADs; no new delta. Also reviewed Birthday/PR/VC checkpoint first, then its September 22 scheduler-correction finding/receipt, consolidated site candidates, rabbit holes, and manifest. No new A/B promoted; scheduler-execution parity/provenance questions and publication remain with the separate Birthday/PR/VC owner. Its baseline remains incomplete and `last_consumed_sha` stays null.

---

# WIKI integration — 2026-12-01 Main HQ / August backlog repair

### Source and reconciliation
- Source: `archive-miner/main-hq-hourly` at HEAD / consumed SHA `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`; checkpoint read first, followed by `site-candidates-2026-08-26-1345.md`, `hourly-findings-2026-08-26-1345.md`, and `receipt-delta-2026-08-26-1345.md`.
- Moon / Ryo: added the April 12, 2023 breathing-clause / `Yummy soul` sequence to the active person-first Cast narrative in `src/data/character-biographies-moon-person-first.ts`. Receipts: `1095812143309398016`, `1095812167623770183` (the true reply), `1095812236074815651`, `1095812257381875732`. The structured dossier claim already existed; this repairs the visible Cast story. The active module is the `moon-person-first` override selected by the current narrative resolver, not the lower-priority legacy `character-biographies-moon.ts` file.
- Ren: added the 2021-10-06 lunch / `comit trouble, cause chaos` line to `src/data/character-biographies-ren.ts`, folding it into Ren's care style rather than creating an Episode. Receipt: `895388387714953327`. The native typo is preserved.
- Gilli: folded the 2021-05-04 `DRINK WATER OR I'LL BURY YOU` line into `src/data/character-biographies-gilli.ts` as a person-level care / mock-enforcement habit. Receipt: `839317723020656690`. MAIN already had the line; this is WIKI Cast narrative completion, not a duplicate public paragraph.

### Build and production verification
- Astro build run `46566373691`, job `142366247021`, SUCCESS. Astro built 664 pages; `audit:built` passed with 664 HTML files and 26,917 internal references.
- Pages run `46566373654`; build job `142366247355`, deploy job `142366492127`, report job `142366604724`; all SUCCESS. `preview=false`; exact `pages_build_version` = `bfc74ae7c337ddc96571739a25d63eb164b8c3cd`; artifact `15448066222`, SHA-256 `ef722de830b3424ad8ce2b1290c10058e82177f4c0601476b4b25e58be130c00`; environment `https://bossmugen.github.io/underlords-wiki/`.
- Downloaded artifact inspection: `characters/moon/index.html`, `characters/ren/index.html`, and `characters/gilli/index.html` all contain the new narrative passages. No duplicate Episode or standalone route was created.

### Surface split and holds
- MAIN already carried Moon's soul joke and Gilli's hydration threat, so those two changes are WIKI-only Cast narrative repairs. Ren's lunch line was missing from visible prose on both surfaces, so Ren was updated on MAIN and WIKI.
- Moon's five DarkAsrai attachments on parent `1095811977072365659` remain uninspected; Gilli Chicken message `1018988741899071498` / attachment `1018988741597085817` remains source-blocked, with `she`, `Chicken`, `us`, and the game mechanics unresolved. No visual description or maker/capturer attribution.
- MAIN reader commit `29eab454adc09170f0559613c5357b05342d2f80` passed production run `46566370221` / job `142366235614`; exact Cloudflare live marker matched. MAIN Ren route `/people/ren/` was built and the roster route audit passed.
- Main HQ now 15/47 file-level handoffs remain; accepted A/B remainder is unknown / not certified / not zero. August remains 25/27 central versus 26/27 branch-note discrepancy. No miner `last_consumed_sha` advanced; no miner branch was merged.

Detailed cross-surface disposition and anti-starvation notes are in the MAIN publication inventory and the Run320 integration report.

---

Run797 — PHOTO SUBMISSIONS: Ansun Cast-narrative repair (2026-11-30)

### Census and branch review
- Full branch census: 30/30 active miner refs (26 slash-style, 4 hyphen-style) across 138 repository refs; 0 new, 0 advanced, 0 missing. No miner branch was merged.
- Photo branch archive-miner-photo-submissions-2021 was read directly at HEAD d45d441feca0110e9495f49b13df9666982bb45c, equal to last_consumed_sha; no miner delta.
- Club-Only 2021–2026 and Club-Only 2020 checkpoints were re-read at their consumed HEADs; no deltas. Daycare was reviewed checkpoint-first from a null baseline through its final handoffs; its Gilli paid voice-effect-tool Petty Crimes candidate remains with the separate Daycare owner and its consumed cursor remains null.

### Reader repair
- Accepted candidate: Ansun's April 2 COLORS pre-opening Example Photos setup (09:03:24 and 09:04:56; Anayss, Gilli, and Ren add reference uploads before the April 5 opening) plus Ansun's October 4 NightLife pre-launch image at 09:05 between Mugen's 09:03 sample and 09:09 opening.
- Exact NightLife receipt: 894617321711210547. The cumulative handoff did not surface exact April 2 message IDs; none were invented. Ren's September 12 Example Photos Credits to Ansun header remains the explicit credit.
- MAIN src/content/people/ansun.md already carried both scenes; no MAIN reader prose was duplicated. MAIN ledger commit 9602333f56090f2436c4ec226fcaa1c422c4bdf9 passed production run 46547842065/job 142303178810; the exact live production marker matched.
- WIKI Cast narrative was missing the scenes even though the structured dossier and Episodes already existed. Folded them into the existing creative-credit section in src/data/character-biographies-ansun.ts. The first two artifact checks exposed resolver precedence; the final explicit override in src/data/character-page-data.ts, with the dedicated module retained in src/data/character-biographies-all.ts, makes the person-first biography the rendered Cast story.
- WIKI reader commit 4def1f62c9c2c5f96cfae9834e2951594338beb7; Astro build 46547464342/job 142301881379 SUCCESS; Pages run 46547464039, deploy 142302087533 and report 142302211585 SUCCESS; preview=false; exact pages_build_version 4def1f62c9c2c5f96cfae9834e2951594338beb7; artifact 15440300210. Generated characters/ansun/index.html contains the new paragraph. Existing Episodes colors-moodboard-before-opening-2021 and ansun-nightlife-prelaunch-image-2021 remain; no new Episode or image attribution was added.

### Photo family remains open
- 28/28 named candidate files classified; 34/34 cumulative headings dispositioned: 14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded.
- 0 unrepresented file-level text-safe A/B headings; 2 aggregate handoffs remain open; accepted A/B remainder remains unknown/not certified/not zero.
- Held dependencies: winner→poster bridge 795646309440815114; missing reply parents 835940038549569627 and 872535327926009928; inaccessible original media 835598011547516950 and 850373606083919892; Type-X context 897041554089332737; Mërcy identity/context 907472763281887304; event-channel audience/visibility; unsupported media credits.
- No Photo consumed-SHA advance: HEAD was already consumed. This repair completes one Cast layer, not the family.

### Surface split
- MAIN: reader page unchanged; integration ledger updated and production verified.
- WIKI: Ansun Cast narrative plus resolver/guard paths updated and verified.
- WIKI-only reader change because MAIN already carried the scenes and WIKI already had the structured Episodes/dossier; no identical prose mirrored.

---

Run295 — BACKROOM Pass42 Cast-narrative repair (2026-11-30)

### Census and branch-aware intake
- Prefix census refreshed **30/30** miner refs: **26** `archive-miner/*`, **4** `archive-miner-*`; 0 new, missing, or advanced heads. The last all-ref census recorded 138 repository refs.
- BACKROOM branch `archive-miner/backroom-deals-2026-08-24` remains at `9c143a7c146af4fc90de4b258bee1c848a2818a0`; `last_consumed_sha` remains **null**. This was a targeted publication-debt repair, not a full one-time baseline completion.
- Pass42 was reviewed checkpoint-first from `checkpoint-pass-42.md`, then `site-candidates-pass-42.md`, `findings-pass-42.md`, and `receipts-pass-42.md` on the miner branch. No miner branch was merged.

### Reader repair
- Tae/Sota receipt IDs: `946594818614788096`, `946595539112321064`, `946595875495489577`, `946595965199065129`, `946596138033774652`, `946596349007257601`.
- MAIN `src/content/people/tae.md` already contained the scene and is live on exact production commit `1ab45b798b3007dae154c82efe15feb013d74396` (run **46505996991**, job **142156268627**, exact Cloudflare live-marker verification).
- WIKI's dossier `src/data/dossier-snapshots/tae.md` and Episode `tae-sota-wall-context-dignity-2022` already existed, but the Cast narrative did not. Folded the exchange into the existing Screenshot Court section of `src/data/character-biographies-tae.ts`; no new Episode and no duplicate dossier claim.
- Reader commit `be4eb7e9a83380371aad627134932eaae5098e43`; Astro build **46507348948** / job **142161056700** succeeded. Pages run **46507348898** / deploy job **142161447457** / report job **142161680463** succeeded with `preview=false`, exact Pages version `be4eb7e9a83380371aad627134932eaae5098e43`, artifact **15421930551**.
- The subsequent WIKI Pages deployment on head `2532202407998cf2ef9e53400c0598b55a5d2526` also succeeded (build **46509487234**, Pages **46509487110**, artifact **15421249346**, `preview=false`) and includes the Tae reader commit as an ancestor.
- The three attached screenshots remain visually uninspected. The roleplay context is described without repeating the historical real-age claim. No maker/capturer/featured-person credit is inferred.

### Dedupe and unresolved material
- Pass42 Key self-audit (`946484073768054815`) and Gilli's direct `OG wall of shamer here uwu` reply (`946563974328119307`) were already present on MAIN/WIKI; no duplicate prose. Mugen's `Litrally started it` (`946556605019856976`) still lacks a resolved antecedent and is not treated as Wall-origin proof.
- Cross-surface checks of Pass43–50 found their text-safe people/scenes already covered on current readers: Suzi voice expectation, Kiro's unserious Wall bit, Torr's Table-kun line, Nhou/Lexi/FUSKAmeme, SaraBunny/Syveon, Valantina, Persephone/Marsy, Ten, Corpse.Inc/Zoshaa/Laila, and Rummy's eleven 2021 Photoshoot submissions. No duplicate reader prose was added.
- Kiro/HicUUOOOOGH remains the user-confirmed identity. The Pass43 `Who's kiro` exchange is preserved as a joke, not used to undo that lock.
- Existing holds remain separate: Ceen NightLife/SCARY original media; Celeana trigger image; Tae roach-casualty screenshot. Pass36 IMG_8410, unavailable War Room ZIP bytes, and Pass53/55/56 Officers Only material remain blocked/withheld.
- BACKROOM remains **57/60** file-level handoffs dispositioned with **3** exact-media holds. Distinct accepted A/B remainder remains **unknown / not certified / not zero**. Do not mark the family exhausted or advance its null consumed SHA from this one reader repair.

### Anti-starvation review
- Whiskey and Club-Only checkpoint rechecks were also recorded by the current recovery stream; the Whiskey null-cursor baseline remains incomplete and its other-owner candidates are not published here. Club-Only 2021–2026 and 2020 remain at their already-consumed HEADs with no delta.

### Surface summary
- MAIN reader paths changed: **0** (already present/live). WIKI reader paths changed: **1** — `src/data/character-biographies-tae.ts`.
- WIKI reader commit and build/deploy results are recorded above. No BACKROOM miner consumed SHA advanced.

---

# Run255 — 2026-11-29 — Photo Submissions: Marsy Cast biography repair

## Branch census and source review
- Full main-repository census: 138 remote branches; 30 active miner refs (26 archive-miner/ and 4 archive-miner-); no missing or advanced refs against the previous census.
- Primary source: archive-miner-photo-submissions-2021 at d45d441feca0110e9495f49b13df9666982bb45c. Its checkpoint, both cumulative candidate handoffs, the 28 named candidate files, and the existing publication inventory were rechecked. No new miner delta.
- Candidate: site-candidate-2026-08-25-1545-marsy-new-year-worries.md; posted message 797940012574179338; attachment 797940011956699143.
- Main-site cross-check: src/content/people/marsy.md already contains the person-first Lobby/Wall welcome and the January caption. Run254's copy repair at 1f100209db556301ceff77b9c97b0af7063273eb removed public archive-caveat prose and tightened Petty Crimes; exact Cloudflare live-marker workflow 46358294509 / job 141647433536 succeeded. Current master 54479dd54019a551757441381d130c9e7bab5229 is later only by intake-state commits.

## WIKI reader repair
- The searchable Cast entry was already added by 0c1b7d905528172edc3eb71cf9316a2f85afaf8a, and the structured dossier already existed at src/data/dossier-snapshots/marsy.md. The actual gap was that no rich character-bios module existed and marsy was not in richRequired; the route would fall back to generic copy.
- Added src/data/character-bios-run255-photo-marsy.ts and added marsy to the richRequired set in src/data/character-page-data.ts. The new WIKI copy is distinct from MAIN: a short Lobby-to-Wall orientation beat, then the caption's pivot from NEW YEAR, NEW YOU to new memories and a release of worries. No new Episode was needed.
- Reader commit: 3f87afbfc407a89f48e3a9bce2f0dbbf0d2246ae.
- Astro build run 46364993551 / job 141668529028: success.
- GitHub Pages workflow 46364993605: build job 141668572717, deploy job 141668722556, report job 141668840181; all succeeded. Commit status wiki-build and wiki-preview both success; preview target https://bossmugen.github.io/underlords-wiki/. Exact pages_build_version was not exposed by the available connector.
- No local repository checkout was present, so repository Actions supplied the build/deploy verification. Direct page fetch was unavailable; no claim of separately inspected live HTML is made.

## Publication-debt status — still open
- 28/28 named candidate files classified; 34/34 cumulative headings dispositioned: 14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded.
- 0 unrepresented file-level text-safe A/B headings remain; 2 cumulative aggregate handoffs remain open. Distinct accepted A/B remainder is unknown / not certified / not zero.
- Three source/provenance-blocked headings remain; exact image binaries, missing reply parents, and unsupported maker/captor/featured attribution stay blocked. The January winner-to-poster bridge remains unresolved. Do not publish uninspected media or private material.
- Marsy's WIKI rich Cast route is now integrated and verified. This closes one reader-quality gap only; it does not close the two aggregate handoffs or the Photo family.
- Photo branch last_consumed_sha remains d45d441feca0110e9495f49b13df9666982bb45c; no cursor advance. Keep status review_overdue / pending_publication.

## Additional branch review and recovery
- archive-miner/all-characters-hr-20260828 at c3286ce44de49c8bfc9c779da4f09ee353c5d5c3: checkpoint-first partial recovery review; manifest, Run109 findings, receipts, rabbit holes, site candidates, and exhaustion ledger checked. All 100/100 non-Mugen HR quarries are exhausted at the current archive boundary; Run109 explicitly makes no new public biography mutation. MAIN pages for Eos, Ansun, HamitteY, Jas and WIKI dossiers/biography modules already carry the relevant synthesis. Older Run1–108 candidate handoffs are not fully reconciled here; last_consumed_sha remains null and the branch is review_overdue.
- archive-miner/club-only-2021-2026-hourly at e45fb11c9239e236231bb65645dfd0285bc0078b and archive-miner-clubonly-2020-hourly at ed66714f8d2c18f23bbb2b951bf305f0fa913f21: checkpoint/candidate/open-question/integration-state rechecks; both heads equal their existing consumed SHAs. No new branch delta. The 2021–2026 target-room retrieval remains source-locality blocked; the 2020 Feli↔Mugs edge and missing split pieces remain unresolved. No new public changes were made on these other publication families.

## Surface split
- MAIN: no new reader path this run; existing Marsy page is already person-first and live.
- WIKI: rich Cast biography repair only, because the searchable Cast route previously lacked an archive-backed rich page.
- No identity, role, romance, image-maker, photographer, or depicted-subject claims were added.

---

# Run244 — 2026-11-29 — PHOTO SUBMISSIONS: Dean + quiet-profile copy repair

## Source and reconciliation

- Primary branch: `archive-miner-photo-submissions-2021`, HEAD / last_seen / last_consumed `d45d441feca0110e9495f49b13df9666982bb45c`. The branch was unchanged; the consumed frontier was already at HEAD.
- Checkpoint-first review then covered both cumulative handoffs, the candidate files, people index, manifest, findings, motifs, receipt index, media index, integration state, and open questions. No raw archives were re-mined.
- Exact candidate files: `site-candidate-2026-08-26-2310-dean-support-tech-bridge.md` and `site-candidate-2026-08-26-2310-quiet-profile-spines.md`.
- Dean / Beansprout / `supporttech900` / `✔️ Support Tech`: receipts `826306036632649749`, `826306043750907914`, `826306057352642591` (the March 29 identity exchange), plus Photoshoot entries `828856418080653342` (COLORS), `835356396219269200` (MAFIA), and `849485682870583316` (BEACH).
- Quiet-profile spines: Acoryuie `829140715128094720`, `835675459324870656`, `854860607747391548`, `937176973833285712`; Lilly `727964643922018324`, `727964930682126368`, `811708075354226768`; Ten `743806415860400228`, `760607629973782531`, `760607647371624549`, `811388130233679872`.

## Reader treatment

- MAIN changed `src/content/people/dean.md`, `src/content/people/acoryuie.md`, `src/content/people/lilly.md`, and `src/content/people/ten.md`.
- Dean's three blank-caption Photoshoot entries are folded into the existing Beansprout story. The stable `supporttech900` account is Dean; the public copy does not assign MADE BY, CAPTURED BY, or FEATURING credit.
- Acoryuie's quiet return pattern, Cinders/Juniper name sequence, and relationship warmth stay person-first without an invented rename/alt mechanism or archive housekeeping. Lilly's Aether introduction is not promoted into an in-game UL membership claim; her participatory social style and ordinary eggplant-recipe care scene remain the story. Ten's legacy joke and return pattern remain character texture, not a résumé.
- WIKI reader files did not need a duplicate rewrite. The structured Cast dossiers for Dean, Acoryuie, Lilly, and Ten already carry their reference treatment; `dean-beansprout-supporttech-photoshoot-2021` already carries the Dean identity bridge and three-round sequence as a WIKI Episode.
- WIKI ledger entries added: `photo-dean-supporttech-bridge-main-bio-repair-run244` and `photo-quiet-profile-spines-main-copy-repair-run244`; exact current ledger commit `0d5e12bd564b186410ae0c3c3da06e502cb1dc13` records the final MAIN and WIKI live descendants.

## Verification

- MAIN reader commit: `05431240d37474a488656ec27ce4e0fd04da9558`. Production workflow [46326979532](https://github.com/bossmugen/underlords/actions/runs/46326979532), job `141547937423`, SUCCESS. The build verified 132 public person Markdown bodies as substantive, non-meta biographies; Cloudflare's live production marker matched the exact commit. Live: https://underlords.pages.dev/.
- WIKI's Photo Cast/Episode coverage was already live at base reader commit `98b47317f7ed90e408bdef213ff4d5070fc1398d` (Build [46326052836](https://github.com/bossmugen/underlords-wiki/actions/runs/46326052836), Pages [46326052824](https://github.com/bossmugen/underlords-wiki/actions/runs/46326052824), `preview=false`). Concurrent WIKI descendants then added Anthos to Dean's `relatedPeople` in `src/data/dossier-snapshots/dean.md` (`014836b207be39d81c5694753e39737a11911f95`) and tightened the structured Dean dream Episode logline in `src/data/wiki.ts` (`c7172dc15e21c44c0b487624b9f2ead3237dd34a`). Both were preserved. Build [46327937200](https://github.com/bossmugen/underlords-wiki/actions/runs/46327937200), job `141550931973`, and Pages [46327937139](https://github.com/bossmugen/underlords-wiki/actions/runs/46327937139), deploy job `141551131453`, report job `141551210151`, succeeded with `preview=false` and exact `pages_build_version` `c7172dc15e21c44c0b487624b9f2ead3237dd34a`. Run244 ledger commit `0d5e12bd564b186410ae0c3c3da06e502cb1dc13` carries the final live-version metadata; this follow-up state commit is being verified by the final Pages workflow.
- Local repository cloning was unavailable because the shell could not resolve `github.com`; the exact GitHub Actions build/deploy path was used instead.



### Run244 post-check — exact MAIN descendant and WIKI metadata deployment

- MAIN's Photo copy-repair commit `05431240d37474a488656ec27ce4e0fd04da9558` was followed by concurrent descendant `d027c140fa250e49abd6726bdb6c710782cfd347`. The only changed path in that descendant was `src/content/people/dean.md`: it expands the January/February 2021 UL dream scenes while preserving the Run244 Photoshoot paragraph. No conflict or overwrite occurred.
- MAIN production workflow [46327239277](https://github.com/bossmugen/underlords/actions/runs/46327239277), job `141548763730`, SUCCESS; Cloudflare's live production marker matched exact commit `d027c140fa250e49abd6726bdb6c710782cfd347`. The build again verified 132 substantive, non-meta public person bodies.
- WIKI Run244 state commit `f92726577414ac7cfe86953d461e0699be1efa04` passed Build [46327678131](https://github.com/bossmugen/underlords-wiki/actions/runs/46327678131), job `141550126995`, and Pages [46327678121](https://github.com/bossmugen/underlords-wiki/actions/runs/46327678121), deploy job `141550301282`, report job `141550391097`; `preview=false`, exact `pages_build_version` `f92726577414ac7cfe86953d461e0699be1efa04`. The subsequent ledger commit `29b31f08e6741a21ee018c6230864a74b4c519f2` and this state update are being verified by the final Pages workflow.



### Run244 WIKI concurrent-reader post-check

- The Photo-specific Dean Cast dossier and `dean-beansprout-supporttech-photoshoot-2021` Episode were already present at the 98b reader base; Run244 did not duplicate that prose.
- The later WIKI descendant `014836b207be39d81c5694753e39737a11911f95` adds Anthos to Dean's structured `relatedPeople`; `c7172dc15e21c44c0b487624b9f2ead3237dd34a` tightens the separate Dean dream Episode in `src/data/wiki.ts`. These concurrent changes were preserved, not authored or overwritten by Run244.
- Exact Pages production verification for `c7172dc15e21c44c0b487624b9f2ead3237dd34a`: Build run `46327937200` / job `141550931973`; Pages run `46327937139` / deploy job `141551131453`; `preview=false`; deployment log reports exact `pages_build_version`; success.



### Run244 WIKI metadata deployment checkpoint

- The preceding WIKI state commit `537e4c4f771b3ac7177fb3a46b0053d7a690eee8` passed Build [46328133658](https://github.com/bossmugen/underlords-wiki/actions/runs/46328133658), job `141551538543`, and Pages [46328133656](https://github.com/bossmugen/underlords-wiki/actions/runs/46328133656), deploy job `141551758230`; deployment log reports `preview=false` and exact `pages_build_version` `537e4c4f771b3ac7177fb3a46b0053d7a690eee8`. Success.
- The ledger was then updated in `0d5e12bd564b186410ae0c3c3da06e502cb1dc13` to record that exact WIKI live version alongside MAIN's exact live descendant `d027c140fa250e49abd6726bdb6c710782cfd347`. This final ledger/state metadata follow-up is the only remaining Pages verification step; no WIKI reader prose was duplicated.

## Remaining Photo Submissions debt

- 28/28 named candidate files are classified; 34/34 cumulative headings are dispositioned: 14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded.
- Known unrepresented file-level text-safe A/B candidates: **0**. The two cumulative handoffs remain open because the distinct accepted A/B remainder is still unknown / not certified / not zero. Do not mark the family exhausted or advance its consumed SHA.
- Remaining source/provenance dependencies include the January winner-to-poster bridge, two missing reply parents, two inaccessible original media files, Type-X context, Mërcy identity/context, Photoshoot event-channel visibility, and unsupported MADE BY / CAPTURED BY / FEATURING credits. No private officers-only material or uninspected media was published.
- Photo remains `pending_publication / review_overdue`. No Photo consumed-SHA advance.

## Anti-starvation and census

- Additional branch reviewed checkpoint-first: `archive-miner-qotd-officers-20260824`, HEAD / last_seen / last_consumed `c51cd1914f65cb8ae65b850b1d0da85ffccb94ed`. No new delta; DyingFox remains reader-covered; the native Officers/Voice challenge ZIP remains source-blocked and the QOTD aggregate-count conflict remains unresolved. No consumed-SHA advance.
- Census: 138 remote branches; 30 active miners (26 `archive-miner/*`, 4 `archive-miner-*`); 51 tracked identities, including 21 historical refs absent remotely. Zero missing state entries, new branches, advanced heads, or stale `last_seen_sha` values. Five branches remain review-overdue: Photo Submissions, QOTD/Officers, August Living Ensemble, Backroom Deals, and Main HQ.
- No miner branch was merged. Club-Only 2021–2026 and Club-Only 2020 remain at their consumed frontiers; this run kept substantive work on the assigned Photo family.
- Consumed-SHA updates: none. Photo and QOTD were already consumed through their current HEADs.


# Run239 — 2026-11-29 — PHOTO SUBMISSIONS: STALKER deadline Episode correction

## Source and reconciliation

- Source branch: `archive-miner-photo-submissions-2021`, HEAD / last_seen / last_consumed `d45d441feca0110e9495f49b13df9666982bb45c` (no branch delta).
- Exact candidates: `site-candidate-2026-08-25-0845-stalker-schedule-overrun.md` and `site-candidate-2026-08-26-2110-schedule-revisions-crosscheck.md`; cumulative owner: `site-candidates.md`.
- Supporting handoffs read: `checkpoint.md`, `site-candidates.md`, `site-candidates-hourly.md`, `receipt-index.md`, `manifest.md`, `integration-state.md`, `open-questions.md`, and the named schedule-revision candidate.
- Receipts: launch `854029437342056510`; WolfPhenix `857726839391518722`; Qin-Mu `858218763420827658`; Tofu `858525835572281363`; Anthos June 27 final-day notice `858794516618149937`; June 28 closure / July 1 results `859080523488690176`.

## Reader changes

- MAIN `src/lib/photo-submissions-overrides.ts#THE CALENDAR HAD EDITS. THE ORIGINAL POST DID NOT` already carries the fuller STALKER chronology, and `src/content/people/wolfphenix.md` already carries the `Ansun uwu` scene. No MAIN reader path changed.
- WIKI `src/data/dossier-snapshots/anthos.md` already records the public deadline correction. The structured Episode `src/data/integrator-episodes.ts#stalker-photoshoot-round-open-extension-close-2021` still compressed the change to a generic extension and omitted the public June 27 final-day receipt plus the specific June 24–26 entries.
- Rewrote that Episode as **STALKER's Deadline Moved. The Old Calendar Stayed Put.** It now records the original June 14–20 submission calendar, the June 24–26 entries, Anthos's June 27 `Last day for submissions` notice, the June 28 closure, and July 1 results. It does not claim a reason/decision-maker, judging eligibility, lateness, or media credits.
- This is intentionally WIKI-only: MAIN owns the fuller event narrative; WIKI owns the structured Episode. No duplicate person-bio paragraph was added.

## Verification

- WIKI reader commit: `d114f75acdf4db447243596e8cb9110d7ee057d2`.
- Astro/build workflow: [46321160025](https://github.com/bossmugen/underlords-wiki/actions/runs/46321160025), job `141529354408`, SUCCESS.
- Pages workflow: [46321159952](https://github.com/bossmugen/underlords-wiki/actions/runs/46321159952), deploy job `141529478893`, report job `141529555488`, SUCCESS; `preview=false`; exact `pages_build_version` `d114f75acdf4db447243596e8cb9110d7ee057d2`.
- Production URL: https://bossmugen.github.io/underlords-wiki/.

## Backlog state

- This is a copy/detail repair to an already accepted scene, not a new A/B discovery.
- Photo Submissions remains `pending_publication / review_overdue`; do not advance its consumed SHA.
- 28/28 named candidate files classified; 34/34 cumulative headings dispositioned; 14 reader-covered / 16 workflow-verified / 3 source/provenance-blocked / 1 superseded; 0 unrepresented file-level text-safe A/B; 2 cumulative handoffs remain open; distinct accepted A/B remainder remains unknown / not certified / not zero.
- Source holds remain: winner-to-poster bridge, two missing reply parents, two inaccessible original media files, Type-X context, Mërcy identity/context, Photoshoot event-channel audience/visibility, and unsupported MADE BY / CAPTURED BY / FEATURING credits.

## Anti-starvation

- QOTD/Officers checkpoint-first review at the same branch HEAD found no new delta. DyingFox material remains integrated; the native Officers/Voice ZIP is still source-blocked, and the QOTD aggregate-count conflict remains unresolved. No QOTD consumed SHA advanced.
- Club-Only 2021–2026 recovery checkpoint was also re-read; its existing eleven locked A/B findings retain their owners, with target-room retrieval still source-locality blocked. No raw archive was re-mined.

---

# Run236 — 2026-11-29 — PHOTO SUBMISSIONS: Cookie crop Episode voice repair

The Cookie/Mafia crop incident was already present in MAIN's person-first biography. WIKI's structured Episode still read like a receipt report, so this run repaired the Episode title and logline only. The new title is **The Crop Was Automatic. The Rule Was Not.** The copy keeps Cookie's automatic-crop complaint, Gilli's later no-outside-editors reminder (with her gentle `hun lol`), Cookie's `0 edit` / `looks so boring though` reaction, and the separate anonymous follow-up. It does not claim Gilli's reply is attached to the crop message; that parent remains unresolved backstage.

- Source: `archive-miner-photo-submissions-2021`, HEAD / last_seen / last_consumed `d45d441feca0110e9495f49b13df9666982bb45c`; direct compare to the branch returned identical (0 ahead / 0 behind).
- Candidate: `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates.md#Cookie vs. the crop: fix the receipt before publishing the joke`.
- Receipts: `835940155058946059`, `835940165959811103`, `835940185379438653`, `835981780900642876`, `836029703533625374`, `836029741970620456`, `836029764804149298`, `836029867464065054`; unresolved reply-parent reference `835940038549569627`.
- MAIN: `src/content/people/cookie.md` already carried the person-first scene; no reader change.
- WIKI: `src/data/integrator-episodes.ts#juicy-cookie-crop-editor-paradox-2021`; reader commit `5c2edcbb0e6931d3b84c327d863f7550f6064874`.
- WIKI build: run [46315622665](https://github.com/bossmugen/underlords-wiki/actions/runs/46315622665), job `141511725986`, success. The current-main descendant `45759961c7ee3959167f2a6875287690dc24f403` also built successfully in run [46315675967](https://github.com/bossmugen/underlords-wiki/actions/runs/46315675967), job `141511893319`.
- The first Pages deployment attempt for the reader commit (run `46315622685`) was cancelled during deploy. The later `wiki-preview` status on current main is **success**, target `https://bossmugen.github.io/underlords-wiki/`; the MAIN integration ledger confirms the exact current Pages deployment: run `46316106869`, deploy job `141513506860`, `preview=false`, and `pages_build_version=2089ff34fe17855b90eaacf400445a54399353df`. The later WIKI main metadata head `f3f6e813aff8413858fbeec464b65771a7b76c98` does not change reader bytes; the deployed 2089ff34 version includes reader commit `5c2edcbb`.
- The WIKI integration ledger entry is `photo-cookie-crop-episode-voice-repair-run236`. This is intentionally WIKI-only: MAIN already owns the person-shaped version; WIKI owns the structured Episode.

Photo Submissions remains open, not exhausted: 28/28 named candidate files classified; 34/34 cumulative headings dispositioned; 14 reader-covered; 16 workflow-verified; 3 source/provenance blocked; 1 superseded; 0 unrepresented file-level text-safe A/B; 2 cumulative handoffs (`site-candidates.md`, `site-candidates-hourly.md`) still open. The distinct accepted A/B remainder remains unknown / not certified / not zero. Original media, maker/capturer/featured credits, winner-to-poster link, missing reply parents, Type-X context, Mërcy identity, and event visibility remain held at their exact source boundaries.

---

# Run234 — WIKI ledger audit follow-up

The first Run234 WIKI build on `c9e2afecaad81a298c0c7b7f96de493e4cadd53a` failed because an integration-ledger entry lacked the required `files` array (build 46314229195/job 141507299224; paired Pages deployment 46314229237 skipped). The follow-up commit `d329c53894c36e8d6c2136539b70ef6b546d808f` repaired the schema in `ops/site-integration-ledger.json` only. All 27 entries now validate. Build 46314341692/job 141507661542 passed; Pages deployment 46314341675/job 141507790768 and report job 141507859004 succeeded with `preview=false`, exact Pages build version `d329c53894c36e8d6c2136539b70ef6b546d808f`. No reader prose changed in this repair.

See [the WIKI ledger audit follow-up report](integration-state/run-234-2026-11-29-wiki-ledger-audit-followup.md) for the exact failure, correction, and verification.

---

# Run234 — MAIN HQ / August Reunion: Yelik visible-copy repair

See [the Main HQ / August Reunion subrun report](integration-state/run-234-2026-11-29-main-hq-yelik-visible-copy.md) for exact source candidate filenames, receipt IDs, reader paths, commits, build/deployment runs, and remaining candidate counts.

MAIN now carries the May 18 Lobby welcome in Yelik's person-first biography; the source was already present in WIKI's structured dossier and character biography, so WIKI received no duplicate reader prose. MAIN production run 46313510505/job 141505037609 succeeded and confirmed the exact live master commit. WIKI's existing reader version ad5df97d2005431f575145ef1128d26af7ba4c19 passed build 46311941395 and Pages deployment 46311941475 with preview=false. The later Sniper participation sub-item remains source-blocked because 1031454284446978118 is only Mugen's system proposal, not Yelik's person-specific assignment.

The assigned families remain open: 26 August Reunion and 24 Main HQ file-level handoffs remain; distinct accepted A/B remainder unknown / not certified / not zero. No miner consumed SHA advanced.

---

# Run234 — 2026-11-29 — BACKROOM: Hami price-list verification

See [the Run234 verification report](integration-state/run-234-2026-11-29-backroom-hamito-verification.md) for exact source handoffs, receipt IDs, reader paths, commits, and the remaining publication debt.

Run233's July 8 Hamcito sequel is now verified on both production surfaces. MAIN's Noether reader commit `96ae8e8e6ef8088eeb10b6402005d723693cfb1e` is included in exact Cloudflare production commit `b2bd743efd77b47a048eea1a2edc202ed4597531` (workflow 46311769176/job 141499529523; live marker matched). WIKI's Noether dossier/Episode reader commit `b3d204e860e2f78d9790cd640e65e9db9da88c60` is included in exact Pages deployment version `ad5df97d2005431f575145ef1128d26af7ba4c19` (build 46311941395/job 141500150850; `preview=false` deployment 46311941475/job 141500297231; report job 141500361293). The exact price/game referent remains unresolved backstage; the public copy preserves Anayss as the speaker reporting Hami's answer.

No WIKI reader page changed in Run234. Pass35 Cele/Tae text and the checked Pass36–44 text-safe candidates were already represented on their existing WIKI Cast/Episode owners. Their uninspected images remain separate source holds.

BACKROOM remains open: 56/60 file-level handoffs dispositioned, 4 remain; 61 numbered passes / 240 headings; distinct accepted A/B remainder unknown / not certified / not zero. Do not mark the family consumed from this verification.

---

# Run233 — 2026-11-29 — BACKROOM: Hamcito price-list sequel

See [the Run233 integration report](integration-state/run-233-2026-11-29-backroom-hamito-price.md) for exact source handoffs, receipt IDs, reader paths, commit SHAs, verification status, and remaining candidate count.

The July 8 price/cooking-state sequel was missing from both current readers. MAIN now folds it into Noether's person-first biography; WIKI extends the structured Noether Cast dossier and the existing `noether-hamcito-food-court-2021-2022` Episode. The exact game/price referent remains unresolved backstage. Anayss reports Hami's answer; no direct Hami quote, literal harm, or commerce is claimed.

- Source: BACKROOM Pass35 `site-candidates-pass-35.md#Hamcito mock price list — HOLD / lore expansion`; receipts `994941235829678110`, `995007992120496208`, `995129902749728908`, with July 7 context receipts `994781869201707119`, `994782107131969607`, `994782339211202633`, `994782614244294717`, `994782662965342328`.
- MAIN reader commit: `96ae8e8e6ef8088eeb10b6402005d723693cfb1e`.
- WIKI dossier commit: `9c0e5b638f538570e4cac6989c67aed29a55e0f7`; Episode commit: `b3d204e860e2f78d9790cd640e65e9db9da88c60`.
- WIKI verification: reader build run `46310652041` / job `141496039699` succeeded and its `wiki-preview` status passed. Current WIKI state commit `a616ea9549f2886d31025553f0b906ab11d9a2a6` built successfully in run `46311765742` / job `141499519157; its `wiki-preview` status also passed for the public Pages URL. The build log confirms the sync/site-audit/Astro/built-output pipeline and 657 pages. An intermediate report-only preview attempt was cancelled by the superseding state update; the current state build/preview succeeded. Exact `pages_build_version` / `preview=false` marker was not exposed, so no separate production-version claim is made.
- MAIN verification remains pending: no combined status checks, Cloudflare production run ID, or exact live marker exposed for the MAIN reader commit.
- Candidate remains `pending_verification` overall until MAIN production is confirmed.

- BACKROOM remains overdue: 56/60 candidate files dispositioned; four candidate-level holds remain at this checkpoint, including Hami pending verification and three other items (Cen media, Celeana trigger image, Tae roach screenshot). Distinct accepted A/B remainder remains unknown / not certified / not zero.
- No miner consumed SHA advanced. Club-Only 2021–2026 and 2020 recovery checkpoints were reviewed; no new branch delta.

---


# Run 232 — 2026-11-29 — Photo Submissions / Anayss person-first repair

## Census and branch review

- Full MAIN miner census: **30 active refs** (26 `archive-miner/*`, 4 `archive-miner-*`), **51 tracked identities**, **21 historical refs absent remotely**, 0 new active refs, 0 stale `last_seen_sha` values.
- Review-overdue branches remain: `archive-miner-photo-submissions-2021`, `archive-miner-qotd-officers-20260824`, `archive-miner/aug-2026-living-ensemble-hourly`, `archive-miner/backroom-deals-2026-08-24`, and `archive-miner/main-hq-hourly`.
- Direct branch handoffs reviewed: Photo Submissions `d45d441feca0110e9495f49b13df9666982bb45c`; Club-Only 2021–2026 `e45fb11c9239e236231bb65645dfd0285bc0078b`; Club-Only 2020 `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`; QOTD Officers `c51cd1914f65cb8ae65b850b1d0da85ffccb94ed`.
- Each reviewed branch was already consumed through its current HEAD. No new intake delta and no consumed-SHA advance. Review timestamps and file frontiers were updated on MAIN. No raw archives were re-mined.

## Photo Submissions reconciliation

- Read the Photo branch checkpoint first, then its cumulative `site-candidates.md` / `site-candidates-hourly.md`, integration state, receipt index, manifest, integrator handoffs, people addendum, and selected person-candidate files directly from the miner branch.
- Coverage count remains **28/28 named candidate files classified**, **34/34 cumulative headings dispositioned**, **0 unrepresented file-level text-safe A/B candidates**, **2 aggregate handoffs still open**, **3 source/provenance holds**, and **1 superseded heading**. The distinct accepted A/B remainder remains **unknown / not certified / not zero**. Keep `photo-cumulative-handoffs-open-run163` at `pending_publication`; do not mark the family exhausted.
- The next named candidate checked was `site-candidate-2026-08-25-0545-anayss.md`: Anayss posted the Beach `Example Photos` divider (849378136923832320), Gilli opened the round 48 seconds later (849378339021520957), and Anayss posted her own Beach entry four days later (850859310183088128). This chronology was already represented on both readers; no duplicate scene or image was added.
- MAIN received a person-first resynthesis in `src/content/people/anayss.md`: the September 2020 mutual-confusion scene and Tumbleweed family-map joke now sit alongside the existing Gabu coffee/care and battle-briefing callbacks as a lived relationship pattern. Visible anti-fanon / romance caveats and meta image-description copy were removed.
- WIKI received the complementary structured change in `src/data/dossier-snapshots/anayss.md`: the Gabu relationship moved into the Relationships section with the mutual-confusion, Tumbleweed, and recurring check-in details; the creative-work section no longer duplicates it, and the Noether meetup prose no longer carries a visible romance caveat.
- Existing reader coverage was rechecked for Lena, Tamika, Crystalia, Nhou, Dean, ACORYUIE, Lilly, Ten, LEXI, Laila, Miihi, Ren/Anthos and other named candidates. No missing text-safe A/B person or scene was found in this pass. No image binary, pixel description, or maker/capturer/featured credit was published.

## Other recovery lanes

- Club-Only 2021–2026: eleven locked A/B findings retain their canonical owners; later target-room retrieval remains locality-biased toward 2020. No new A/B delta.
- Club-Only 2020: Danny, Carlene, and B-chan remain thin-profile candidates with their assigned publication owner; the Feli↔Mugs Tumbleweed edge remains unresolved. No new delta.
- QOTD Officers: DyingFox migration, handle-origin, ordinary-life, and Gilli-care material was rechecked and is already integrated; no duplicate. Native Officers/Voice source ZIP remains blocked at raw content-bearing access.

## MAIN reader verification

- Changed: `src/content/people/anayss.md`; reader commit **1c7d8fe95ddb70f0bbafbd461fb53c898846210a**.
- `UL Production Build + Deploy` run **46310715600**, job **141496236561**: source verifiers passed, Astro built **305 pages**, built-output checks passed, Cloudflare production deployment succeeded, and the live marker matched exact commit `1c7d8fe95ddb70f0bbafbd461fb53c898846210a`.
- Deployment URL: https://fc975f08.underlords.pages.dev
- Build reported **37 curated local-source assets absent from the production checkout**. This text-only repair required none; source-bound media stays blocked.

## WIKI reader verification

- Changed: `src/data/dossier-snapshots/anayss.md`; reader commit **5c7a3cb497332a46990145fb76962c3b84675fe0**.
- `Build Underlords Wiki` run **46310753634**, job **141496354325**: Astro build succeeded.
- `Deploy Underlords Wiki Preview` run **46310753617**, deploy job **141496524719** and report job **141496602465**: production deployment succeeded (`preview: false`); `pages_build_version` exactly matched `5c7a3cb497332a46990145fb76962c3b84675fe0`.
- Live URL: https://bossmugen.github.io/underlords-wiki/

## Consumption and surface split

- No miner `last_consumed_sha` advanced: all four reviewed branches were already at their consumed frontier. Photo remains `review_overdue` / `pending_publication` because two aggregate handoffs and the uncertified accepted A/B remainder remain open.
- Both public surfaces changed, using different prose and structures. No finding was published to only one surface.
- Exact Photo candidate file and receipt IDs are recorded above; the family remains open and must not be rotated away as exhausted.

---

# Run 231 — 2026-11-29 — Photo Submissions: Ren/Anthos example-board chronology

## Branch census and review

- MAIN census: **30 active miner refs** (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked identities, 21 historical refs absent remotely, 0 new active refs, 0 missing state entries, 0 stale `last_seen_sha` values. Five review-overdue families remain: Photo Submissions, QOTD Officers, August Reunion/Living Ensemble, BACKROOM, and Main HQ.
- Photo Submissions branch `archive-miner-photo-submissions-2021`: HEAD / `last_seen_sha` / `last_consumed_sha` `d45d441feca0110e9495f49b13df9666982bb45c`. Checkpoint-first; read the cumulative hourly candidate handoff and receipt index. No miner delta and no consumed-SHA advance.
- Club-Only 2021–2026 `e45fb11c9239e236231bb65645dfd0285bc0078b` and Club-Only 2020 `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`: checkpoint-first recovery continuation. Both were already consumed through HEAD; no new delta or SHA advance.
- QOTD Officers `c51cd1914f65cb8ae65b850b1d0da85ffccb94ed`: checkpoint and integration-state anti-starvation review. DyingFox's school/food/name correction is already integrated; native Officers/Voice ZIP remains source-blocked and the 2023 aggregate-count conflict remains unresolved.

## Photo Submissions reconciliation

- Candidate: `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates-hourly.md#Ren and Anthos have a tiny repeat assembly line`, cross-checked against `receipt-index.md`.
- Receipts: Anthos Jan. 6 `Example Photos` `796489628907208704`; Ren Jan. 6 `Example Photos` `796493388856688670`; Anthos `Official Submissions for photos` `796495347044057098`; Feb. 15 repeat `810917283755982878` / `810917505274347530`.
- The receipt index makes the order clear: Anthos posted her own example block first, Ren added another, and Anthos marked `Official Submissions for photos` eight minutes after Ren's post. On Feb. 15, Ren's examples were followed by Anthos's divider 53 seconds later.
- MAIN's channel narrative had made Ren sound like the first and only reference-board contributor. It is corrected in `src/lib/photo-submissions-overrides.ts#EXAMPLES FIRST, CONTESTANTS SECOND`. This is a copy repair to an accepted A/B candidate, not a new archive discovery.
- WIKI reader paths `src/data/dossier-snapshots/ren.md` and `src/data/dossier-snapshots/anthos.md` already contained the structured chronology from reader commit `193282e96584c8f87b758181953d05cee5b7415b`. No WIKI biography duplication or extra Episode was added; MAIN keeps the room-level scene while WIKI keeps searchable Cast/relationship structure.
- No image was published and no MADE BY / CAPTURED BY / FEATURING credit was inferred. POSTED BY remains distinct.

## Verification

- MAIN `bossmugen/underlords`: reader commit `fd160d42222ca4d997b9875fd31e0573aa141bc5`; current exact production commit `d05b66b4f4c05467485d661d25d397a5750ea6f3`; workflow [46308529039](https://github.com/bossmugen/underlords/actions/runs/46308529039), job `141489351744`: **SUCCESS**, exact Cloudflare live marker matched. Astro built 305 pages; 10,471 internal hrefs across 306 generated HTML files; 132 public person bodies passed. Deployment URL: https://e45bbb14.underlords.pages.dev
- WIKI current reader commit remains `193282e96584c8f87b758181953d05cee5b7415b`; current live Pages descendant at the time of review was `7e770d11379236305a884765afd98eea9b1cc231`. Build [46307345858](https://github.com/bossmugen/underlords-wiki/actions/runs/46307345858), job `141485613208`: **SUCCESS**. Pages deployment [46307345926](https://github.com/bossmugen/underlords-wiki/actions/runs/46307345926), deploy job `141485750655`, report job `141485810955`: **SUCCESS**; log confirms `preview: false` and exact `pages_build_version` `7e770d11379236305a884765afd98eea9b1cc231`. Live URL: https://bossmugen.github.io/underlords-wiki/
- MAIN's first three Run231 attempts exposed invalid destinations in the existing Run229 MAIN integration ledger: `/lore/running-bits`, WIKI-only `/characters/gabu`, and WIKI-only `/episodes/tumbleweed`. They were corrected to MAIN `/people/gabu` and `/tropes/running-bits`; the Tumbleweed Episode remains WIKI-only. The final exact-master build above passed.

## Publication debt remains open

- **28/28** named candidate files classified; **34/34** cumulative headings mapped (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded).
- **0** unrepresented file-level text-safe A/B; **2** aggregate handoffs remain open (`site-candidates.md`, `site-candidates-hourly.md`); distinct accepted A/B remainder remains **unknown / not certified / not zero**.
- Still held: winner→poster bridge `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; inaccessible originals `835598011547516950` / `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel visibility; unsupported media credits. Keep the family `pending_publication / review_overdue`; do not advance the Photo branch's consumed SHA.

## Consumption

No miner `last_consumed_sha` advanced. Photo, both Club-Only recovery branches, and QOTD were already consumed through current HEAD. The two Club-Only recoveries remain open for future evidence/dependency resolution; QOTD remains with its assigned owner.

---

# Run 231 — Main HQ Platelet exemption repair — 2026-11-29

## Reader repair
- MAIN's Platelets role page now carries the September 8 Wall exemption exchange and Gilli's September 18 “Warm milk for the Platelets” countdown.
- WIKI's Running Gags index records the category's own hospitality joke, and Featured Quotes indexes Rich's “She might had said kids are but not the platelets” line. This is a reference entry, not a second copy of the MAIN narrative.
- Source: Main HQ 07:45 candidate/findings/receipt handoffs; receipts 885197878774071326, 885197919995695224, 885224143107268638, 885224285118025798, 888933641521070082.

## Dedupe and holds
- Noether/HamitteY's February dessert war and July 7 Anayss recognition were already on MAIN Noether and WIKI Noether/HamitteY. No duplicate.
- The 07:45 Slice consent counterrail was already integrated in Run230.
- Akariel's “my ign is still Zyrcant” self-ID conflicts with the hard Akariel ≠ Zyrcant lock. No alias merge or public identity edit.
- The five-cent auction attachment 861035395004235797 remains individually source-blocked because its binary was not available for inspection.

## Verification
- WIKI reader commit: 7e770d11379236305a884765afd98eea9b1cc231.
- Astro build: 46307345858 / job 141485613208 — SUCCESS.
- Pages deployment: 46307345926; deploy job 141485750655 and report job 141485810955 — SUCCESS.
- Exact pages_build_version: 7e770d11379236305a884765afd98eea9b1cc231.
- Live URL: https://bossmugen.github.io/underlords-wiki/

## Assigned-family status
- Main HQ file-level handoffs: 24/47 remain. August Reunion: 26/27 remain. Total: 50 file-level handoffs; distinct accepted A/B remainder remains unknown / not certified / not zero.
- No miner consumed SHA advanced. Branch HEADs already equalled their consumed SHAs; five review-overdue families remain open.
- Full run report: integration-state/run-231-2026-11-29-main-hq-platelet-exemption.md.

---

# Run 227 — BACKROOM Pass09 Mugen-side care repair — 2026-11-29

## Branch census and review
- MAIN census: **30 active miner refs** (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked identities, 21 historical refs absent remotely, 0 new active refs, 0 missing entries, 0 active `last_seen_sha` mismatches. Five review-overdue families remain: Photo Submissions, QOTD Officers, August Reunion/Living Ensemble, BACKROOM, and Main HQ.
- BACKROOM branch `archive-miner/backroom-deals-2026-08-24`: HEAD / `last_seen_sha` / `last_consumed_sha` `9c143a7c146af4fc90de4b258bee1c848a2818a0`. No new miner delta; this was a reader-coverage repair of an accepted Pass09 handoff.
- Checkpoint-first anti-starvation reviews: Club-Only 2021–2026 (`e45fb11c9239e236231bb65645dfd0285bc0078b`), August Reunion/Living Ensemble (`fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`), and Club-Only 2020 (`ed66714f8d2c18f23bbb2b951bf305f0fa913f21`). All were already consumed through HEAD; no new delta or consumed-SHA advance.

## Reader repair
- MAIN changed `src/content/people/mugen.md`: Mugen's early practical care toward Gilli is folded into the existing “She notices who stays” character read. The page now carries the late-Sept. 26 / just-after-midnight Sept. 27 headache check-in, the Oct. 1 driving check-in, and Gilli in Mugen's related-person links.
- WIKI changed `src/data/character-biographies-mugen.ts` and `src/data/dossier-snapshots/mugen.md`: a compact Cast relationship detail is added alongside Mugen's Acts-of-Service self-description, with a searchable claim and Gilli relationship link.
- Gilli's complementary story already lives in MAIN `src/content/people/gilli.md` and WIKI `src/data/character-biographies-gilli.ts`. The same receipts are used from different person-centered angles; no duplicate paragraph or new Episode was added.

## Source and receipts
- `archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-09.md`
- `archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-09.md`
- `archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-09.md`
- Exact receipts: `759669857268006912`, `759675893282635817`, `761202459917680661`, `761202543971532820`.

## Verification
- MAIN reader commit `10ab92333a0d147b7fe032c1a47bfa5c822d76cf`: [workflow 46301193715](https://github.com/bossmugen/underlords/actions/runs/46301193715), job `141466292698`, SUCCESS. Cloudflare production confirmed the exact live marker for commit `10ab923`.
- WIKI reader commit `002c86f93f38817ece2fe26c3279d497f672d15c`: build [46301139837](https://github.com/bossmugen/underlords-wiki/actions/runs/46301139837), job `141466118099`, SUCCESS. GitHub Pages deployment [46301139886](https://github.com/bossmugen/underlords-wiki/actions/runs/46301139886): build `141466118555`, deploy `141466259091`, report `141466331652`, SUCCESS; `pages_build_version` exactly matches `002c86f`. Live URL: https://bossmugen.github.io/underlords-wiki/.
- An initial MAIN attempt `a449a689` failed because the new claim was inserted into the string-only `antiFanon` list. The claim was moved into `claims`; corrected commit `10ab923` passed the full verifier, Astro build, built-output checks, Cloudflare deploy, and exact live-marker check.

## Holds and remaining work
- Pass09 Nai Family/Winter images remain uninspected; text-only creative-return arc is already represented. No image description or creator/photographer credit was added.
- Stalker winner/result remains unrecovered; do not repeat keyword variants. Next useful method is chronological inspection around 2021-07-01 in likely result/public channels.
- The assigned War Room 2022–2023 raw ZIP remains inaccessible/expired in this runtime; no substitute evidence was mislabeled as War Room material.
- Four candidate-level BACKROOM holds remain: Cen media (Pass51/52 receipts `896927530597097533`, `900473087999496212`); Celeana trigger image (Pass35 receipts `850499110141558814`, `850498788299636747`); Hami price mechanic (Pass35 receipts `994941235829678110`, `995007992120496208`, `995129902749728908`); Tae roach screenshot (Pass35 receipts `870839877246275625`, `870839877002993684`). Their exact media/referent dependencies remain individual holds.
- File-level BACKROOM inventory remains **56/60 dispositioned; 4 file-level handoffs remain**. The four candidate-level holds are not certified as a one-to-one mapping to those four files. Distinct accepted A/B remainder remains **unknown / not certified / not zero**. Do not close the family.

## Consumption
- No `last_consumed_sha` advanced. All reviewed branches already equaled their consumed SHA. BACKROOM remains review-overdue while the four file-level handoffs and broader accepted A/B remainder remain unreconciled.

---
# Run 222 — BACKROOM early-care + Sewer Ten contest-stakes repair — 2026-11-29

## Branch census and intake review
- Main repository census: **30 active miner branches** (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked branch identities including 21 historical refs. Every active branch had a state entry; no missing entries or `last_seen_sha` mismatches.
- Primary BACKROOM branch: `archive-miner/backroom-deals-2026-08-24`, HEAD / `last_seen_sha` / `last_consumed_sha` `9c143a7c146af4fc90de4b258bee1c848a2818a0`. No new miner delta; this was publication-debt repair.
- Additional anti-starvation review: `archive-miner-photo-submissions-2021`, HEAD / `last_seen_sha` / `last_consumed_sha` `d45d441f9b14a9d7a9b1d8e5b16c2f0e` (see main branch state for full SHA). Its checkpoint remains exhausted at the current source boundary; no new delta. Publication ownership stays with its assigned integrator.

## Reader repairs
- **Gilli Cast:** `src/data/character-biographies-gilli.ts` now folds Mugen's 2020-09-26/27 `hydrate bb` and 2020-10-01 `be safe bb` check-ins into Gilli's Early UL story. This gives the later hydration routine a lived early reversal without claiming Mugen created or handed off a formal role.
- **Sewer Ten Episode:** `src/data/integrator-episodes.ts#sewer-ten-photoshoot-morning-2021` now connects the Jan. 4 public `Could you be the face of Underlords next poster?` pitch and Dec. 29 judging schedule to the Jan. 14 meeting. The public promise and judging window are the stakes; the conversation still ends before the finished poster appears.
- MAIN already carried the Gilli care scene in `src/content/people/gilli.md` and the poster pitch/schedule in `src/content/records-events.json#events/photoshoot-contest-2021`; no duplicate MAIN prose was added. These are WIKI-only reader repairs because the structured Cast narrative and Episode were missing the respective connective story.

## Sources and reconciliation
- Pass09: `site-candidates-pass-09.md`, `findings-pass-09.md`, `receipts-pass-09.md`; receipts `759669857268006912`, `759675893282635817`, `761202459917680661`, `761202543971532820`.
- Pass11: `site-candidates-pass-11.md`, `findings-pass-11.md`, `receipts-pass-11.md`; receipts `793566824985264139`, `795646309440815114`, `799298612009369620`, `799299656525938708`, `799302512766746625`, `799305288981151744`, `799305737062187029`, `799306348461293589`, `799306447850045502`.
- Audited previously unreferenced candidate handoffs Pass08, 09, 11, 12, 19, 23, 24, 25, 26, 27, and 28 against both readers. The other text-safe material was already represented; uninspected media and unresolved identities remain held.
- Pass61: Panda's `with my only @Eos` WALTZ entry (receipt `864701966230880266`) and Candy's Lobby-to-WINTER chronology (receipts `834467359061311498`, `834467816999616563`, `834467865012076604`, `919512145027301406`) are already present on MAIN and WIKI. No duplicate added. The raw 2022–2023 War Room ZIP backing is expired/unavailable; that family remains source-blocked.
- No image was inspected and no MADE BY / CAPTURED BY / FEATURING credit was added.

## Verification
- WIKI reader commit: `66225db755d3ec0b71d7f6a2aaa21b6e774b5b8e`.
- Astro build: [46291625160](https://github.com/bossmugen/underlords-wiki/actions/runs/46291625160), job `141436295359`, SUCCESS.
- GitHub Pages deployment: [46291625139](https://github.com/bossmugen/underlords-wiki/actions/runs/46291625139), build job `141436356992`, deploy job `141436467681`, report job `141436526293`, SUCCESS. `wiki-build` and `wiki-preview` statuses are SUCCESS for the exact reader commit; public URL: https://bossmugen.github.io/underlords-wiki/.
- MAIN reader files unchanged. Production commit `035ecfc893f61f6516d65f4261876e6058ce2aad` passed [46288969322](https://github.com/bossmugen/underlords/actions/runs/46288969322), job `141427969595`, SUCCESS. Current master `ece2c06fb00560df6cba212cf9827a9f948c9386` is ahead only by archive-intake state, not public reader files.

## Backlog and consumption
- BACKROOM file-level handoff inventory moves from 45/60 to **56/60 dispositioned** after this audit; **4 file-level handoffs remain**. Distinct accepted A/B candidate remainder remains unknown / not certified / not zero; family remains open and review-overdue.
- BACKROOM and Photo Submissions `last_consumed_sha` values remain unchanged because both branch HEADs already equal their consumed SHAs. The review timestamps and notes are updated; no family is marked consumed or exhausted.
- Other overdue branches remain named in the main state: QOTD Officers, August Reunion/Living Ensemble, Main HQ, Photo Submissions, and BACKROOM.

---

## Run 210 — 2026-11-29 — Main HQ / Torr Table-kun Cast repair

- **Full MAIN branch census:** 138 refs across two pages; 30 active miner branches (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked identities, 21 historical refs absent remotely, 0 new active refs / 0 active SHA mismatches. Five overdue families remain: Photo Submissions, QOTD Officers, August Reunion, Backroom Deals, Main HQ.
- **Assigned Main HQ source:** `archive-miner/main-hq-hourly`, HEAD / last_seen / last_consumed `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`; checkpoint-first review of `site-candidates-2026-08-25-1445.md`, `hourly-findings-2026-08-25-1445.md`, and `receipt-delta-2026-08-25-1445.md`. Torr's May 30, 2023 Table-kun line (Wall receipt `1113019535117787166`) was absent from both reader surfaces.
- **WIKI reader paths:** updated `src/data/character-biographies-torr.ts` with a concise Petty Crimes scene and `src/data/character-torr.ts` with the exact quote + Table-kun tag. WIKI commits `bfbbccc5bfd4fbe8f95988c65e16deff4ef28708` and `8c86e83712f6d5b2d64af55b6002db0cb703333e`. The current head `683dfe06805da60fa546cd0e4cd4f0e4c6030947` is a three-commit descendant and contains both changes.
- **Build / Pages verification:** WIKI build [46271981242](https://github.com/bossmugen/underlords-wiki/actions/runs/46271981242) succeeded; Pages deployment [46271981286](https://github.com/bossmugen/underlords-wiki/actions/runs/46271981286) succeeded. Deploy log confirms `preview: false`, `pages_build_version=683dfe06805da60fa546cd0e4cd4f0e4c6030947`, and live target https://bossmugen.github.io/underlords-wiki/.
- **MAIN counterpart:** created the richer person-first `src/content/people/torr.md` and archive-era Staff index entry in `src/lib/roster.ts`; reader commit `3cb33837cad5cbd5e8d0be87b3063a58ec80d95a`. MAIN production run [46271882554](https://github.com/bossmugen/underlords/actions/runs/46271882554) passed all verification and Cloudflare live-marker checks; exact production marker matched `3cb3383`. WIKI is intentionally not a prose mirror: it keeps the structured Cast quote / Petty Crimes form.
- **No duplicate Episode / motif:** one Table-kun scene does not earn a separate Episode or Culture entry. Four reactions are retained as the room's response; no image or media attribution is involved.
- **Other Main HQ candidate dispositions:** Baby Lyssa's recurrence was already represented. Feli's O/P keyboard defense remains source-blocked pending inspection of `1091691306721493042` / `1091691307006689300`; Anjou-statue scene remains source-blocked pending the four uninspected attachments `1091849596461928518`, `1091849596717760552`, `1091849596956844142`, `1091849597170765904`. No visual claims were published.
- **Assigned backlog remains open:** Main HQ 28 file-level handoffs; August Reunion 27. Accepted A/B remainder remains unknown / not certified / not zero. August Run28 Momo Anansa / Fire Legacy material already exists on both surfaces; no duplicate. Gilli media and Pebble identity remain held.
- **Recovery / consumption:** Club-Only 2021–2026 and 2020 checkpoint-first recovery reviews found no new delta; 11 locked 2021–2026 A/B findings retain their canonical owners; Danny/Carlene/B-chan remain with their assigned publication owner; Feli↔Mugs unresolved; .z02–.z07 absent from the 2020 intake. No raw archive re-mined and no miner `last_consumed_sha` advanced.

## Run 198 — 2026-11-29 — Photo Submissions / Crystalia MAIN biography copy repair

- **Shared MAIN census:** 138 repository branches enumerated across two pages; 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked identities, 21 recorded historical refs absent remotely, 0 new active refs, 0 active SHA mismatches. Five overdue publication families remain: Photo Submissions, QOTD Officers, August Reunion, Backroom Deals, and Main HQ.
- **Photo source:** read directly from `archive-miner-photo-submissions-2021` at HEAD / `last_seen_sha` / `last_consumed_sha` `d45d441feca0110e9495f49b13df9666982bb45c`, checkpoint first. Reviewed `checkpoint.md`, both cumulative candidate handoffs, integration state, handoffs, people/receipt/media indexes, open questions, and the October 30 exhaustion audit. No miner delta; no consumed-SHA advance.
- **MAIN reader repair:** `src/content/people/crystalia.md` was revised from the existing candidate `site-candidates.md#Crystalia gets a weaker but still useful entry-adjacent spine`. Receipts available in the candidate/current claims: `808952044291227658`, `808952593152999434`, `812217820729311255`. The biography's visible archive-report caveats were removed; attribution and uncertainty remain backstage in claims / antiFanon. Reader commit `89a3cc05bfc2338fd4a7afc8b6c1bc8837b9ab31`; exact MAIN production run [46271882554](https://github.com/bossmugen/underlords/actions/runs/46271882554), job `141374420206`, succeeded on live commit `3cb33837cad5cbd5e8d0be87b3063a58ec80d95a`.
- **WIKI reader result:** no reader file changed. `src/data/dossier-snapshots/crystalia.md` already carries the structured Lobby welcome, Lonely submission, Wall summons, Raja/Discord split, and relationship notes. No mirrored biography prose or unnecessary Episode was added. Current WIKI main `3cfc38e558ca3b86f59452c2cbdc16981ae542fd` passed Build run [46270322112](https://github.com/bossmugen/underlords-wiki/actions/runs/46270322112) and Pages deployment [46270322089](https://github.com/bossmugen/underlords-wiki/actions/runs/46270322089).
- **Candidate deduplication:** Suzimasu's FESTIVAL title-card, Han's tentative Popstar → Winter return, Ansun's NightLife pre-launch image, DarkAsrai/Aizzy Popstar, Grimlee's four-round recurrence, and Ren's seven-date Example Photos chronology already have their MAIN/WIKI owners. No duplicate copy was added. The Ansun 09:03 / 09:05 message IDs remain unstated; only the 09:09 opening receipt `894617321711210547` is explicit in the current candidate.
- **Other branches reviewed:** `archive-miner/club-only-2021-2026-hourly` at consumed HEAD `e45fb11c9239e236231bb65645dfd0285bc0078b` (eleven locked A/B findings retain their owners; later retrieval remains 2020-biased) and `archive-miner-qotd-officers-20260824` at consumed HEAD `c51cd1914f65cb8ae65b850b1d0da85ffccb94ed` (DyingFox/Gilli care and Petty Crimes already integrated; native Officers/Voice ZIP source-blocked). Neither had a delta.
- **Photo remainder:** 28/28 named candidate files classified; 34/34 cumulative headings dispositioned; 0 unrepresented file-level text-safe A/B; 2 cumulative handoffs (`site-candidates.md`, `site-candidates-hourly.md`) remain open; distinct accepted A/B remainder remains unknown / not certified / not zero. Keep the family `pending_publication` / `review_overdue`.
- **Source holds:** missing reply parents `835940038549569627` and `872535327926009928`; inaccessible/uninspected media for additional pixel-level claims; unsupported MADE BY / CAPTURED BY / FEATURING credits; no assigned results/poster source for the January winner-to-poster bridge; unresolved direct self-ID/status answers remain unresolved.
- **Surface split:** the Crystalia cleanup is MAIN-only because the visible copy issue was in the MAIN biography; WIKI already had the structured dossier and reference notes.
- **Consumption:** no consumed SHA advanced. The three reviewed branch heads were already consumed through current HEAD.
- **Reader changes:** MAIN `src/content/people/crystalia.md`; WIKI none.

---

## Run 209 — 2026-11-29 — BACKROOM / Aeshleen's Wall welcome

- **Full MAIN branch census:** 138 remote refs across two REST pages; 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`); 21 historical refs absent remotely; 0 new active refs and 0 active SHA mismatches. Five overdue families remain: August Reunion, BACKROOM, Main HQ, Photo Submissions, QOTD Officers.
- **BACKROOM branch:** `archive-miner/backroom-deals-2026-08-24`, HEAD / `last_seen_sha` / `last_consumed_sha` `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Passes 28, 29, 37, 39, 40, and 58 checkpoint-first handoffs compared against both readers. Pass28 greetings, Pass29 Bee Movie/Tofu, Pass39 Rummy semicolon, Pass40 Tumbleweed/entrance exam, Pass58 Akariel scenes, and Pass37 Snow callback were already represented; identity/media holds preserved.
- **Accepted Aeshleen repair:** Pass37 `site-candidates-pass-37.md#Aeshleen / Wall — From Council self-intro to Wall evidence in ~93 seconds`; receipts `835473435022983239`, `835473570783428638`, `835473825474805770`, `835473960783183872`, `835473989060263936`, `835799818898112512`. MAIN `src/content/people/aeshleen.md` and WIKI Cast `src/data/dossier-snapshots/aeshleen.md` already contained the person story. WIKI lacked a structured Episode, so `src/data/integrator-episodes.ts` now adds `aeshleen-wall-name-speedrun-2021` at `/episodes/aeshleen-wall-name-speedrun-2021/`.
- **WIKI build/deploy:** reader commit `10679f17b4e294668413ea422db75402d7e4ca4a`; Astro build [46271331612](https://github.com/bossmugen/underlords-wiki/actions/runs/46271331612), job `141372693023`, SUCCESS; built output includes the exact Episode route. Pages run [46271331594](https://github.com/bossmugen/underlords-wiki/actions/runs/46271331594), build/deploy/report jobs `141372693460` / `141372827236` / `141372893602`, all SUCCESS. Deploy log confirms `preview: false` and `pages_build_version=10679f17b4e294668413ea422db75402d7e4ca4a` at `https://bossmugen.github.io/underlords-wiki/`.
- **MAIN:** no reader path changed. Current master `5b03b175c423ba1afd7a088a05f390cb882df92b` is four archive-intake-only commits ahead of production reader commit `799886a3c1a808bfd77e905261c08e7c335dafc1`; run [46269610515](https://github.com/bossmugen/underlords/actions/runs/46269610515), job `141367354358`, confirms the exact live marker.
- **Other branches:** Club-Only 2021–2026 checkpoint + cumulative findings/receipts/rabbit-holes/site-candidates reviewed at HEAD `e45fb11c9239e236231bb65645dfd0285bc0078b`, no new delta; Club-Only 2020 checkpoint reviewed at HEAD `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`, Danny/Carlene/B-chan remain with assigned owner and Feli↔Mugs unresolved; Photo Submissions checkpoint + cumulative handoffs reviewed at HEAD `d45d441feca0110e9495f49b13df9666982bb45c`, no new delta and publication remains with its assigned integrator.
- **Remaining BACKROOM debt:** 44/60 handoff files now have explicit file-level references; 16 remain unreferenced/unreviewed. Distinct accepted A/B remainder remains unknown / not certified / not zero. BACKROOM remains overdue/open; no consumed SHA advanced. No image, maker, capturer, featured-person, or unresolved identity claim was promoted.
- **Surface split:** MAIN keeps the full person-first story; WIKI gets the structured Episode. No copied biography prose.

## Run 197 — 2026-11-29 — Photo Submissions / Ansun NightLife pre-opening image

- **Full MAIN branch census:** 30 active miner branches (26 `archive-miner/*`, 4 `archive-miner-*`) across 51 tracked identities; 21 recorded refs absent remotely; 0 new refs and 0 active SHA mismatches. Five overdue active families remain: Photo Submissions, QOTD Officers, August Reunion, Backroom Deals, Main HQ.
- **Assigned Photo branch:** `archive-miner-photo-submissions-2021`, HEAD / `last_seen_sha` / `last_consumed_sha` `d45d441feca0110e9495f49b13df9666982bb45c`. Checkpoint-first review and both cumulative candidate handoffs; no new branch delta and no consumed-SHA advance.
- **Accepted scene published:** `site-candidates.md#Ansun also appears in the NightLife pre-launch image sequence — but keep the yellow tape on it`. Receipt ID explicitly available: `894617321711210547` for Mugen's 09:09 opening. The candidate gives 09:03 / 09:05 timestamps but no IDs for those posts.
- **MAIN:** `src/content/people/ansun.md` already carries the person-first NightLife preflight read; no MAIN reader path changed. Current master `2ddaea4b52a5ba1c5bfa20791453de466dbe9269` passed production run [46250690062](https://github.com/bossmugen/underlords/actions/runs/46250690062), job `141308011482`; live marker matched exact master.
- **WIKI:** changed `src/data/dossier-snapshots/ansun.md` (folded into the existing art-department story) and `src/data/integrator-episodes.ts` (new Episode `ansun-nightlife-prelaunch-image-2021`). Reader commit `456a4f19ae39bc4de28f6dd4e83538eadff7005f`; Astro build [46253076685](https://github.com/bossmugen/underlords-wiki/actions/runs/46253076685), job `141315481457`, SUCCESS; Pages [46253076679](https://github.com/bossmugen/underlords-wiki/actions/runs/46253076679), deploy job `141315595199`, report job `141315661022`, SUCCESS; exact `pages_build_version=456a4f19ae39bc4de28f6dd4e83538eadff7005f`.
- **Other branch reviews:** club-only 2021–2026 checkpoint / integration state read at HEAD and consumed `e45fb11c9239e236231bb65645dfd0285bc0078b`, no delta; QOTD Officers latest checkpoint / integration state read at HEAD and consumed `c51cd1914f65cb8ae65b850b1d0da85ffccb94ed`, no delta.
- **No duplicate / holds:** MAIN already had the scene; WIKI had an inferred frontmatter claim but no visible Episode. No new image attribution. The 09:03 / 09:05 message IDs remain unavailable in the handoff; sample status remains inference from timing.
- **Photo family remains open:** 28/28 named files classified; 34/34 aggregate headings dispositioned; 0 unrepresented file-level text-safe A/B in the classified set; two aggregate handoffs remain open; distinct accepted A/B remainder unknown / not certified / not zero. No family-level completion claim; photo consumed SHA unchanged.
- **WIKI-only publication:** the source's main biography read already existed on MAIN; the missing reader surface was the structured WIKI Cast/Episode representation.


### Run 197 addendum — Grimlee pending-verification closeout

- Closed stale MAIN publication-inventory item `photo-grimlee-voice-repair-run184` as `integrated_verified`. Source: `site-candidates-hourly.md#Grimlee was quietly in this thing for months`; receipts `864030989507624960`, `872752786582937600`, `878410496716443678`, `917748209730875403`.
- MAIN reader commit `f216f71aef362f39ad1bb63d2986bcdaa4fb5189` is present in current production master `2ddaea4b52a5ba1c5bfa20791453de466dbe9269`; production run [46250690062](https://github.com/bossmugen/underlords/actions/runs/46250690062), job `141308011482`, confirms the exact live marker.
- WIKI dossier `b428f30f5554ade4dcecf5ff347873eeb5bf72fc` and Episode `82cc1eb880966814cf744ababe8e2b6be9084880` are present in the current WIKI Pages deployment. Build [46253400851](https://github.com/bossmugen/underlords-wiki/actions/runs/46253400851) / job `141316514625`; Pages [46253400884](https://github.com/bossmugen/underlords-wiki/actions/runs/46253400884), deploy job `141316662532`, report job `141316725684`; exact `pages_build_version=6168c768fbd58652bfe8853746963976115ef0d5`.
- This is verification closeout only: no reader bytes changed for Grimlee in Run197. Photo family remains `pending_publication`; two cumulative handoffs remain open and accepted A/B remainder remains unknown / not certified / not zero.

## Run 183 — 2026-11-29 — Photo Submissions / LEXI entry-context verification + copy repair

- **Full MAIN branch census:** 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`) across 51 tracked identities; 21 recorded refs are absent remotely. All 30 active refs matched `last_seen_sha`; 0 new refs, 0 active SHA mismatches. Five overdue active families remain: Photo Submissions, QOTD Officers, August Reunion, Backroom Deals, and Main HQ. The 21 missing-remote refs remain pending because no current HEAD/intake can be read.
- **Assigned Photo branch:** `archive-miner-photo-submissions-2021`, intake `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/`; HEAD / `last_seen_sha` / `last_consumed_sha` `d45d441feca0110e9495f49b13df9666982bb45c`. Checkpoint-first review confirms the quarry is exhausted at the current boundary; prior queued handoffs still require integration. No new miner delta and no raw archive re-mining.
- **Exact candidate files reconciled:**
  - `site-candidate-2026-08-27-0010-early-repeat-entry-context.md` — LEXI, _-Laila-_, and 程瀟 Miihi (Milk). Lobby and Photo Submissions receipts: `798420339910377504`, `805668415489835008`, `811621070733049886`, `818519188774977577`, `800197411184050256`, `800197418440327239`, `805686930972737556`, `812055517882613810`, `818481503155650623`, `769955396320231434`, `769955774154801173`, `769955847752777728`, `805842449753833482`, `812025598058561578`, `819449931655807026`.
  - `site-candidate-2026-08-27-0010-hamittey-entry-to-flowers.md` — HamitteY / Wichita / Underlords / 23 → Flowers. Receipts: `800632487029112863`, `800632681950871552`, `800632847504769055`, `819966871330750494`.
- **MAIN reader:** checked `src/content/people/{hamittey,lexi,laila,miihi}.md`; changed only `src/content/people/lexi.md`. The entry/status boundary and repeat participation were already present. The edit removes defensive public caveats and lets the LoliParadise/S8 arrival, the three Photo Submissions returns, and the reciprocal Meowk/Alkey goodbye read as one person story. Source metadata still keeps historical age withheld, no inferred in-game transfer, POSTED BY ≠ MADE BY/CAPTURED BY/FEATURING, and no romance inference.
- **WIKI reader:** checked `src/data/dossier-snapshots/{hamittey,lexi,laila,miihi}.md`; changed only `src/data/dossier-snapshots/lexi.md`. The WIKI version is a structured Cast / Relationships / Episodes / Quotes reference, not copied MAIN prose. Existing four-entrant Episode remains the chronology owner; no duplicate Episode or image credit.
- **MAIN build/deploy:** reader commit `2ddaea4b52a5ba1c5bfa20791453de466dbe9269`; production workflow [46250690062](https://github.com/bossmugen/underlords/actions/runs/46250690062), job `141308011482`, SUCCESS. Astro built 303 pages; all seven built-output verification groups passed, including 10,398 internal hrefs across 304 generated HTML pages. Cloudflare production live marker matched exact commit `2ddaea4`.
- **WIKI build/deploy:** reader commit `f4944d8e524901f41797dd89042023d7ab0bf569`; build [46250760027](https://github.com/bossmugen/underlords-wiki/actions/runs/46250760027), job `141308229104`, SUCCESS; Pages deployment [46250760049](https://github.com/bossmugen/underlords-wiki/actions/runs/46250760049), build/deploy/report jobs `141308229298`, `141308361288`, `141308447922`, all SUCCESS. Exact `pages_build_version` matched `f4944d8`.
- **File-level disposition:** both 2026-08-27 candidates are now `integrated_workflow_verified` against current MAIN and WIKI readers. The 28/28 named-file classification count is unchanged. The 34 aggregate headings remain 14 reader-covered / 16 workflow-verified / 3 source-or-provenance-blocked / 1 superseded; 0 unrepresented file-level text-safe A/B candidates; 2 aggregate handoffs remain open; distinct accepted A/B remainder remains unknown / not certified / not zero.
- **Held Photo boundaries:** January winner→poster bridge `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; uninspected original media `835598011547516950` / `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; unresolved `🤳｜ul-photoshoot-event` audience/visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits. Keep each candidate-specific; do not withhold unrelated text-safe people.
- **Anti-starvation reviews:** Club-Only 2021–2026 branch `archive-miner/club-only-2021-2026-hourly` was checkpoint-first reviewed through current HEAD `e45fb11c9239e236231bb65645dfd0285bc0078b`; its 11 locked A/B findings remain with their canonical owners, no new delta. QOTD Officers branch `archive-miner-qotd-officers-20260824` was checkpoint-first reviewed through current HEAD `c51cd1914f65cb8ae65b850b1d0da85ffccb94ed`; DyingFox's A/B person/care/Petty Crimes handoff remains with its assigned owner, while the native Officers/Voice ZIP is still source-blocked and the 2023 QOTD count conflict remains unresolved. Neither branch advanced beyond its existing consumed SHA.
- **Cursor discipline:** no miner `last_consumed_sha` advanced; Photo remains `review_overdue / pending_publication`. This is a two-candidate file-level verification closeout, not family completion. No miner branch was merged.
- **Surface split:** MAIN keeps the richer person biography; WIKI keeps the structured Cast reference. No identical prose was mirrored and no content was intentionally withheld from either surface.

## Run 182 — 2026-11-29 — Photo Submissions / Grimlee verification closeout

- **Full MAIN branch census:** 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`) across 51 tracked branch identities; 21 explicitly recorded historical refs remain missing remotely. WIKI has zero miner branches. All 30 active MAIN refs matched their recorded `last_seen_sha`; no newly discovered refs or active SHA mismatches. Five overdue active families remain: Photo Submissions, QOTD Officers, August Reunion, Backroom Deals, and Main HQ. The 21 missing-remote refs remain pending because no branch HEAD/intake is available to inspect.
- **Assigned Photo branch:** `archive-miner-photo-submissions-2021`, intake `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/`; HEAD / `last_seen_sha` / `last_consumed_sha` `d45d441feca0110e9495f49b13df9666982bb45c`. Checkpoint read first, then the cumulative candidate handoffs, integration state, open questions, manifest, and relevant people/media handoffs directly on the miner branch. No new intake delta; no raw archive re-mined.
- **Exact candidate reconciled:** `site-candidates-hourly.md#Grimlee was quietly in this thing for months`; receipts `864030989507624960` (WALTZ), `872752786582937600` (DUSK TIL DAWN), `878410496716443678` (POPSTAR), `917748209730875403` (WINTER). This was a copy-quality repair, not a new A/B finding or a new personality/role/media-credit claim.
- **MAIN reader:** `src/content/people/grimlee.md`, commit `f216f71aef362f39ad1bb63d2986bcdaa4fb5189`. Production workflow [46234836101](https://github.com/bossmugen/underlords/actions/runs/46234836101), job `141258467679`, SUCCESS. Astro built 303 pages; all seven built-output checks passed, including 10,394 internal hrefs across 304 generated HTML pages. Cloudflare deployed the exact validated commit and confirmed live marker `f216f71`. Current MAIN master `372dc9b1d916f80fd488da65692610af4afd4d7d` has only archive-intake report/state commits after that reader commit; no public reader bytes changed.
- **WIKI reader:** `src/data/dossier-snapshots/grimlee.md` commit `b428f30f5554ade4dcecf5ff347873eeb5bf72fc`; `src/data/integrator-episodes.ts#grimlee-four-rounds-no-caption-2021` commit `82cc1eb880966814cf744ababe8e2b6be9084880`. Build runs [46234837887](https://github.com/bossmugen/underlords-wiki/actions/runs/46234837887) and [46234840289](https://github.com/bossmugen/underlords-wiki/actions/runs/46234840289) succeeded. Pages run [46234840283](https://github.com/bossmugen/underlords-wiki/actions/runs/46234840283) succeeded with exact `pages_build_version=82cc1eb880966814cf744ababe8e2b6be9084880`.
- **Current WIKI production:** current `main` is `df0fd2aee9fdc598a794828ca018c7e230cd329a`; Build [46235747315](https://github.com/bossmugen/underlords-wiki/actions/runs/46235747315) and Pages deployment [46235747292](https://github.com/bossmugen/underlords-wiki/actions/runs/46235747292) succeeded. The deploy log confirms exact `pages_build_version=df0fd2aee9fdc598a794828ca018c7e230cd329a`. The two commits after the Grimlee Episode commit update only `INTEGRATION_STATE.md`; the dossier and Episode remain in the deployed tree.
- **Surface ownership:** MAIN owns the person-first biography; WIKI owns the structured Cast dossier and Episode. No identical prose was mirrored. Grimlee is now `integrated_verified` on both surfaces.
- **Photo family is not exhausted:** 28/28 named candidate files and 34/34 cumulative headings are dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B candidates; 2 aggregate handoffs remain open (`site-candidates.md`, `site-candidates-hourly.md`). Distinct accepted A/B remainder remains unknown / not certified / not zero. The source-blocked winner/poster bridge, missing reply parents, original media, Type-X/Mërcy context, event-channel visibility, and unsupported MADE BY / CAPTURED BY / FEATURING credits remain blocked. Photo stays `review_overdue / pending_publication`; its consumed SHA does not advance without a new intake delta.
- **Anti-starvation recovery:** `archive-miner/club-only-2021-2026-hourly` was reviewed checkpoint-first at HEAD / consumed `e45fb11c9239e236231bb65645dfd0285bc0078b`; findings, deep-mining findings/receipts, rabbit holes, site candidates, open questions, and integration state were checked. Eleven locked A/B findings retain their existing owners; target-file locality / 2020-biased chunks still block later target-room retrieval. No new delta or raw archive re-mining; no public reader change and no consumed-SHA advance.

## Run 181 — 2026-11-29 — August Reunion / Main HQ publication-debt reconciliation

- **Full branch census:** MAIN has 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`) across 138 total branches; WIKI has zero miner branches. No new miner refs. MAIN's 21 historical missing-remote refs remain explicitly tracked.
- **MAIN reader-quality repair:** `src/content/people/persephone.md` removes the repeated explanation of Persephone's post-submission apology while keeping the two Photo Submissions dates, reaction counts, and the seventeen-second follow-up. `src/content/people/seth.md` removes the visible archive-meta caveat and keeps Seth's intentionally thin 2022 Lobby → 2026 animal-answer trail. Both are MAIN-only prose edits; no new identity, role, age, image subject, or personality claim was added. MAIN reader commit: `e4771f5361a09ebdd083c324f392395dd926ad68`.
- **August Reunion Run 27 reconciliation:** directly read `checkpoint.md`, Run 28 overlay, and `hourly-2026-09-30-run27-site-candidates.md`, findings, receipts, and rabbit holes on `archive-miner/aug-2026-living-ensemble-hourly` at HEAD `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`. The three named candidates are Persephone, SaraBunny, and Seth. SaraBunny was already integrated/verified in Run175. Persephone and Seth were already present on both public surfaces; this pass deduplicated the source handoff against those existing owners and made the two MAIN prose repairs above.
  - **Persephone receipts:** `814186151400964096`, `818477226198433834`, `888298487588990997`, `888298560267886622`, `1537905577949270097`, `1537905834259124254`, `1537905848343601233`.
  - **Seth receipts:** `1024664665646694410`, `1024665227821854901`, `1024667712070373507`, `1537066867259080855`.
  - **Exact candidate files:** `hourly-2026-09-30-run27-site-candidates.md`, `hourly-2026-09-30-run27-findings.md`, `hourly-2026-09-30-run27-receipts.md`, `hourly-2026-09-30-run27-rabbit-holes.md`.
  - **WIKI already owns the structured treatment:** `src/data/dossier-snapshots/persephone.md`, `src/data/dossier-snapshots/seth.md`, `src/data/cast-run1617-august-reunion-people.ts`, and `src/data/integrator-episodes.ts#persephone-festival-apology`. No duplicate WIKI prose or Episode was added.
- **August remaining work:** Run 28's Momo Anansa / Fire Legacy prehistory is already integrated per the existing recovery directive; do not repeat it. One complete Run 27 candidate handoff is now reconciled, reducing the recorded file-level remainder from 27 to 26. This is not a family-exhaustion claim: distinct accepted A/B remainder remains unknown / not certified / not zero. Uninspected Photo Submissions binaries and the original Momo pre-edit text remain source-blocked.
- **Main HQ reconciliation:** read the current checkpoint, base `site-candidates.md`, latest `hourly-findings-2026-10-30-2224.md`, `site-candidates-2026-10-30-2224.md`, receipt delta, open-question delta, and integration state directly on `archive-miner/main-hq-hourly` at HEAD `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`. The checkpoint marks the quarry exhausted at the current archive boundary (2026-10-31); the raw Main HQ transcript is not mounted. All 16 base candidate headings were compared with current MAIN/WIKI owners: text-safe candidates are already represented; Gabu Health Mafia remains receipt-pending/source-blocked; Mugen/Sye Plutonian still lacks the exact message ID; the Namo comedy-duo GIF remains uninspected. Yelik's latest Lobby-to-Sniper handoff is already represented and was not duplicated.
- **Anti-starvation reviews:** `archive-miner-qotd-officers-20260824` checkpoint + latest DyingFox handoff reviewed at HEAD `c51cd1914f65cb8ae65b850b1d0da85ffccb94ed`; DyingFox's care/handle/Petty Crimes material already has its existing owner. `archive-miner/club-only-2021-2026-hourly` checkpoint, accumulated findings, site candidates, open questions, and integration state reviewed at HEAD `e45fb11c9239e236231bb65645dfd0285bc0078b`; eleven locked A/B findings retain their existing owners and the transcript corpus is complete at its current boundary. `archive-miner-clubonly-2020-hourly` checkpoint and latest Danny/Carlene/B-chan handoff reviewed at HEAD `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`; those thin profiles remain with their assigned publication owner and Feli↔Mugs remains unresolved. No raw archives were re-mined.
- **MAIN verification:** production workflow [46230224286](https://github.com/bossmugen/underlords/actions/runs/46230224286), job `141244160093`, SUCCESS. Astro built 303 pages; all seven built-output checks passed, including 130 public person Markdown bodies and 10,394 internal hrefs across 304 generated HTML pages. Cloudflare live production marker matched exact `e4771f5`; preview `https://0859aabc.underlords.pages.dev`.
- **WIKI verification before this state-only update:** current reader commit `1b42e6c4d0485b26a53f9b22af8bb6189d9dc8d2` passed Astro build [46229805002](https://github.com/bossmugen/underlords-wiki/actions/runs/46229805002) and Pages deployment [46229805017](https://github.com/bossmugen/underlords-wiki/actions/runs/46229805017), both SUCCESS. The WIKI state update itself is state-only; its descendant build/Pages verification is recorded in the MAIN integration ledger.
- **Consumption:** no miner branch had an unconsumed delta at HEAD; reviewed branches' `last_consumed_sha` remain unchanged and equal current HEAD. No branch family is marked exhausted by this pass. Main HQ and August Reunion remain publication-debt work queues; the Club-Only 2021–2026 transcript is complete but retains separate source/media questions.

## Run 180 — 2026-11-29 — BACKROOM Pass36 Ansun Cast narrative fold

- **Assigned BACKROOM branch:** `archive-miner/backroom-deals-2026-08-24`, HEAD / `last_seen_sha` / `last_consumed_sha` `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Checkpoint-first comparison covered Pass21–38, Pass40 and Pass53. Pass21–38 text-safe scenes already had canonical MAIN/WIKI owners; Pass40's Tumbleweed lookup is already in MAIN `src/content/records-tropes.json` and WIKI `tumbleweed-family-tree-returns-2026`. No duplicate scene was added.
- **Exact source candidate:** `archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-36.md` — Ansun's May 2022 first-shame retrospective; supporting `findings-pass-36.md` and `receipts-pass-36.md`. Receipts: `973669323992346624`, `973669463058681896`, `973670119530188800`, `973670794263674910`, `973676124162895912`.
- **MAIN comparison:** `src/content/people/ansun.md` already folds Ren's imaginary first-shame award into Ansun's person-first Wall story. No MAIN reader change.
- **WIKI comparison:** `src/data/integrator-episodes.ts#wall-shame-ranking-war-2022` already owns the structured Episode and `src/data/dossier-snapshots/ansun.md` already carries the structured claim. The visible Cast narrative `src/data/character-biographies-ansun.ts` lacked the 2022 retrospective in its existing Wall reputation section. Added it to **“Shame goes in. Fame comes out.”** as connective character texture, not a year-by-year event paragraph.
- **WIKI reader commit:** `45c4f3b867e02874e2b0f1d1f305a96b2b0e8e0e`. Build run [46230299714](https://github.com/bossmugen/underlords-wiki/actions/runs/46230299714), job `141244384561`, SUCCESS. Pages preview/deployment run [46230299710](https://github.com/bossmugen/underlords-wiki/actions/runs/46230299710): build job `141244384800`, deploy job `141244479179`, report job `141244543551`, all SUCCESS. Deploy log confirms exact `pages_build_version` `45c4f3b867e02874e2b0f1d1f305a96b2b0e8e0e`; environment URL `https://bossmugen.github.io/underlords-wiki/`.
- **Surface split:** WIKI-only Cast narrative enrichment. MAIN already contained the person-level read; WIKI Episode and structured dossier were already present. No identical prose was mirrored.
- **Pass53 safety disposition:** its Raja officer rebuild, officer-room permissions incident, Noether/Ame/Chubi profile material, and Rummy Agent assignment originate in the explicitly Officers Only `🎮-dr-game-hq` source. They remain withheld from public MAIN and WIKI. Pass55 JAG private material remains withheld; Pass56 raw War Room source remains blocked on unavailable ZIP bytes.
- **Anti-starvation:** `archive-miner/club-only-2021-2026-hourly` checkpoint reread first at HEAD/consumed `e45fb11c9239e236231bb65645dfd0285bc0078b`; no delta, later target-room retrieval remains blocked by target-file locality / 2020-biased chunks. `archive-miner-clubonly-2020-hourly` checkpoint reread first at HEAD/consumed `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`; Danny/Carlene/B-chan remain with their assigned owner, Feli↔Mugs unresolved, and this intake still lacks `.z02`–`.z07`. `archive-miner/main-hq-hourly` checkpoint reread first at HEAD/consumed `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`; its quarry is marked exhausted at the current archive boundary, with raw Main HQ bytes unavailable. No raw archives were re-mined and no consumed SHA advanced.
- **BACKROOM remains open:** 61 numbered passes / 60 site-candidate handoff files / 240 headings are not a distinct accepted-A/B count. The family-wide accepted A/B remainder remains unknown / not certified / not zero. Visual holds, private-only candidates, unresolved identity/context, and raw-source access blocks remain individually tracked; this one Cast repair does not consume or exhaust the family.


## Run 179 — 2026-11-29 — Photo Submissions / Nhou visible-copy repair

- **Assigned Photo branch:** `archive-miner-photo-submissions-2021`, HEAD / last_seen / last_consumed `d45d441feca0110e9495f49b13df9666982bb45c`. Checkpoint was read first; findings, receipts, rabbit holes, people index/addenda, motifs, timeline, manifest, both cumulative candidate handoffs, integration state, open questions, and the Oct. 30 exhaustion audit were rechecked directly on the miner branch. No miner delta; no raw archive re-mining.
- **Reader-quality repair (MAIN-only):** MAIN `src/content/people/nhou.md` removed the visible anti-fanon sentence “This does not make Mugs his actual senpai.” The surrounding K-On! / `Mugs chan senpai` riff and its joke remain. The anti-fanon boundary stays in backstage claim metadata, not in the public narrator. Reader commit `10c336c7e7aa3d68009d12d1919cea8dccf293a4`; production run [46227903876](https://github.com/bossmugen/underlords/actions/runs/46227903876), job `141236986979`, SUCCESS. Astro built 303 pages; the built-site checks verified 130 public person Markdown bodies and 10,394 internal hrefs across 304 generated HTML pages. Cloudflare's live production marker matched exact commit `10c336c`; preview `https://408a6d09.underlords.pages.dev`.
- **WIKI comparison:** `src/data/dossier-snapshots/nhou.md` already carries the structured Lonely self-reaction scene and its uncertainty naturally; no anti-fanon sentence or missing Cast/Episode route needed repair. The hydration role object is already in Gabu's WIKI dossier. No WIKI reader source changed. Pre-Run179 WIKI main / Pages build version `1ec1a449213f644390503bc79741acdb1578a25d`; Astro build [46227594746](https://github.com/bossmugen/underlords-wiki/actions/runs/46227594746) and Pages deployment [46227594786](https://github.com/bossmugen/underlords-wiki/actions/runs/46227594786) both SUCCESS; deploy log confirms exact `pages_build_version` `1ec1a449213f644390503bc79741acdb1578a25d`. This Run179 entry is a WIKI state-only update; its own descendant build/Pages result is recorded below after verification.
- **Photo candidate reconciliation:** `site-candidate-2026-08-26-2210-nhou-self-poop-reaction.md`, receipt `812921630560092200`, is already represented in MAIN Nhou and WIKI Nhou; no duplicate scene was added. `site-candidate-2026-08-25-0745-hydration-role-metadata.md` (role `830076779921145921`, Tae submission `900770811525361705`) is already represented in MAIN's hydration department/Gabu story and WIKI Gabu dossier. LOVE, launch genealogy, Gabu/Saber runbook, newcomer chronology, quiet-profile spines, early-repeat entry, Sye, and HamitteY also retain their existing canonical owners.
- **Candidate accounting unchanged:** 28/28 named candidate files classified; 34/34 cumulative headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B; 2 aggregate handoffs remain open (`site-candidates.md`, `site-candidates-hourly.md`); distinct accepted A/B remainder remains unknown / not certified / not zero. The mining quarry is exhausted at the current archive boundary, but the publication family is NOT exhausted and stays `pending_publication / review_overdue`.
- **Exact holds:** January winner→poster bridge `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; inaccessible original media `835598011547516950` / `850373606083919892`; additional Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; unresolved `🤳｜ul-photoshoot-event` audience/visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits. Existing Type-X/Mërcy Cast indexing is not permission to infer these missing contextual/provenance edges.
- **Anti-starvation:** `archive-miner/club-only-2021-2026-hourly` checkpoint, integration state, and site candidates reviewed at HEAD / consumed `e45fb11c9239e236231bb65645dfd0285bc0078b`; eleven locked A/B findings retain their canonical owners, target-room locality remains blocked, no delta. `archive-miner-clubonly-2020-hourly` checkpoint, site candidates, and open questions reviewed at HEAD / consumed `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`; Danny/Carlene/B-chan remain with their assigned owner, Feli↔Mugs remains unresolved, and this intake's split chain lacks `.z02`–`.z07` even though project context says the complete chain exists in another chat. No raw archives re-mined.
- **Branch consumption:** no `last_consumed_sha` advanced. Photo remains at `d45d441f`; Club-Only 2021–2026 remains at `e45fb11c`; Club-Only 2020 remains at `ed66714f`. No family-level completion claim.

# Underlords Wiki Integration State

## Run178 — 2026-11-29 — BACKROOM POPSTAR deadline revision; WIKI owner already present

- **Source branch:** `archive-miner/backroom-deals-2026-08-24`; HEAD / `last_seen_sha` / `last_consumed_sha` `9c143a7c146af4fc90de4b258bee1c848a2818a0`. No miner delta; this was accepted-candidate publication-debt repair, not raw-archive re-mining.
- **Exact source candidate:** `archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-13.md#POPSTAR — late entries will be disqualified → actually, deadline moved`; supporting `findings-pass-13.md` and `receipts-pass-13.md`.
- **Receipts:** `878341833955115048` (Anthos Aug. 20 cutoff + late-entry warning), `878599948969599007` (Mugen Aug. 21 last-day reminder still showing Aug. 22), `879366584458698843` (Gilli Aug. 23 countdown with Aug. 23 noon SVT), `879411671125352568` (Anthos close).
- **WIKI comparison:** `src/data/integrator-episodes.ts#popstar-deadline-moved-2021` already contains the structured Aug. 20–23 Episode. `src/data/dossier-snapshots/persephone.md` already carries the Festival apology scene and the 2026 reunion return. No duplicate WIKI reader prose or Episode was added.
- **MAIN comparison:** `src/content/records-events.json#events/photoshoot-contest-2021` lacked the deadline-change scene; `src/content/people/gilli.md` already described her Photo Submissions operations but not the Aug. 23 countdown. MAIN repaired both owners in commits `b9f2b3ed2f53ea7e7d511da643a0b0bad646e66d` and `2092546245d78fd490bfa55a18d1c73245e5eeeb`. The exact production run is being verified before the inventory is marked integrated.
- **Surface choice:** MAIN-only reader edit. WIKI's structured Episode already supplied the searchable reference view; its Cast dossiers did not need another copy of the same event.
- **WIKI verification before this state update:** current main `b3327aa6ffc40870b8c2db9c3a6163161ed7c80e` passed Astro build [46226123266](https://github.com/bossmugen/underlords-wiki/actions/runs/46226123266) and Pages preview [46226123221](https://github.com/bossmugen/underlords-wiki/actions/runs/46226123221), both SUCCESS, exact `pages_build_version` `b3327aa6ffc40870b8c2db9c3a6163161ed7c80e`. The Run178 WIKI state commit `08cae87857ce67fc609a15c9ab0508ada89860bb` passed Astro build [46227455582](https://github.com/bossmugen/underlords-wiki/actions/runs/46227455582), job `141235590953`, SUCCESS; 652 pages built and built-site audit passed 652 HTML files / 26,381 internal references. Pages preview [46227455584](https://github.com/bossmugen/underlords-wiki/actions/runs/46227455584), build job `141235633168`, deploy job `141235725964`, report job `141235796237`, all SUCCESS; exact `pages_build_version` = `08cae87857ce67fc609a15c9ab0508ada89860bb`.
- **Ledger:** `ops/site-integration-ledger.json` now records `backroom-popstar-deadline-moved-2021` as integrated on the existing Episode route. No WIKI reader source changed.
- **Consumption:** no branch cursor advance; BACKROOM remains open, review-overdue, and pending reconciliation. The 44/60 file-level remainder is retained until the full 60-file inventory is reconciled; distinct accepted A/B remainder remains unknown / not certified / not zero.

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

- **Source:** `archive-miner-photo-submissions-2021`, HEAD / last_seen / last_consumed `d45d441feca0110e9495f49b13df9666982bb45c`. The checkpoint, manifest, integration state, open questions, media/people/receipt indexes, findings, cumulative candidate handoffs, and integrator handoffs were reviewed directly on the branch. No raw archive was re-mined.
- **Candidate reconciliation:** 28/28 named candidate files classified; 34/34 cumulative headings mapped (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded). There are 0 unrepresented file-level text-safe A/B candidates in that classified set. The two cumulative handoffs `site-candidates.md` and `site-candidates-hourly.md` remain open; the distinct accepted A/B remainder is unknown / not certified / not zero. This is not family closure.
- **MAIN/WIKI dedupe:** Cookie's Mafia correction aftershocks are already in the MAIN Cookie biography / Photo Submissions event owner and the WIKI `juicy-cookie-crop-editor-paradox-2021` Episode. Ren's Relax custom-emote caption, Ghostt's Scary `worryShrug`, Syv's Scary caption, Marsy's New Year caption, Anayss's Beach example-to-entry movement, and the existing Sye / Grimlee / Yochan9 / Persephone / early-repeat / HamitteY owners are already represented on their canonical readers. No duplicate Cast entry, Episode, or report-style paragraph was added.
- **WIKI reader paths changed:** none. Checked `src/data/integrator-episodes.ts`, `src/data/cast.ts`, `src/data/cast-run1615-photo-submissions-grimlee.ts`, and `src/data/dossier-snapshots/grimlee.md`, along with the existing Photo Submissions Cast/Episode owners.
- **Current WIKI verification:** current `main` SHA `53e01abb1c48dceb2e40bb14a38c5dd0f679f474` passed Astro build [46167634313](https://github.com/bossmugen/underlords-wiki/actions/runs/46167634313) and Pages deployment [46167634299](https://github.com/bossmugen/underlords-wiki/actions/runs/46167634299). Both workflow runs target the current `main` SHA.
- **MAIN companion verification:** current public-content commit `6bb6de16706a5cdb8648e4a2f1c85fc672babd3a` passed exact-master production run [46169276499](https://github.com/bossmugen/underlords/actions/runs/46169276499), including live-commit confirmation. The later census commit changes only `archive-intake/INTEGRATOR_BRANCH_STATE.json`; no public `src/` file changed.
- **Holds:** January winner→poster requires an assigned results/poster source; missing reply parents `835940038549569627` and `872535327926009928` remain unavailable; original media `835598011547516950` / `850373606083919892` remains inaccessible for safe pixel inspection; Type-X context, Mërcy stable identity, event visibility, and unsupported media credits remain bounded/held.
- **Anti-starvation:** Club-Only 2021–2026 and Club-Only 2020 checkpoints were reread first; both branches were already consumed through current HEAD, with no new delta. No consumed SHA advanced.
- **Family status:** `pending_publication / review_overdue`; 0 unrepresented file-level text-safe A/B, 2 aggregate handoffs open, 3 source/provenance-blocked headings, 1 superseded heading, and the distinct accepted A/B remainder remains unknown / not certified / not zero.

The detailed dual-surface report is [MAIN Run128](https://github.com/bossmugen/underlords/blob/master/archive-intake/INTEGRATION_FINAL_2026-11-28_RUN128_PHOTO_RECONCILIATION.md).


### Run 128 post-commit verification addendum

The Run128 WIKI integration-state commit `9c749968363640624ad3ff09e6d3912673bf21ae` itself passed Astro build run [46171491006](https://github.com/bossmugen/underlords-wiki/actions/runs/46171491006) and GitHub Pages deployment run [46171491016](https://github.com/bossmugen/underlords-wiki/actions/runs/46171491016). Both target that exact state commit; build, deploy, and report jobs completed successfully. This is integration-state documentation only. No WIKI Cast, Episode, dossier, or other reader source path changed; the last reader-content commit remains `53e01abb1c48dceb2e40bb14a38c5dd0f679f474`.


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


## Run176 — 2026-11-29 — Main HQ Tumbleweed live-edit completion

- **Direct miner source:** `archive-miner/main-hq-hourly`, HEAD / consumed `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`. Checkpoint first, then `site-candidates-2026-08-25-1145.md`, `hourly-findings-2026-08-25-1145.md`, `receipt-delta-2026-08-25-1145.md`, and `open-questions-2026-08-25-1145-delta.md`.
- **Exact receipts:** `760568346004815941`, `760568459489968159`, `760568486472187925` (Ansun's `inside anthos head` / `3 alter anthos`, Anthos's `aight bet`, later-edited `inner ànthos` map label); `760574335156092939`, `760574361786384395` (Ansun's `rooks is my heir amd grandchild`, Ren's `There ya go`).
- **MAIN comparison:** `src/content/people/anthos.md` already tells the live Inner Anthos scene; `src/content/people/ansun.md` already folds the Rooks fake-succession joke into Petty Crimes. No duplicate MAIN prose.
- **WIKI Cast comparison:** `src/data/dossier-snapshots/anthos.md` and `src/data/dossier-snapshots/ansun.md` already carry the structured claims. The existing Episode `tumbleweed-family-tree-returns-2026` was missing the actual live-edit scene. It is now extended in `src/data/integrator-episodes.ts`; Rooks was added to the Episode cast. The map's kinship/succession language remains joke taxonomy, not literal family or formal office.
- **WIKI-only reader repair:** reader commit `d28062e0bd5af15599385fe92aa12f801418cd4b`. Build run [46223501809](https://github.com/bossmugen/underlords-wiki/actions/runs/46223501809), job `141223249059`, SUCCESS; 118 committed Cast dossiers / 81,687 narrative words / 1,152 receipt claims, 651 pages built, and built-site audit passed for 651 HTML files / 26,338 internal references. Pages run [46223501802](https://github.com/bossmugen/underlords-wiki/actions/runs/46223501802), deploy job `141223356267`, report job `141223414292`, SUCCESS; exact `pages_build_version` = `d28062e0bd5af15599385fe92aa12f801418cd4b`. Live Pages URL: https://bossmugen.github.io/underlords-wiki/.
- **Other 11:45 candidates deduplicated:** Keep Talking and Nobody Explodes is already on MAIN Snow and WIKI Snow/Episode; Shiki's bot-action pile-on is already in both person pages; Akamin's skating / Snow's imaginary bar / planned Dragon Raja Twitch throwback are already on both person pages. No duplicate paragraphs or new episodes.
- **MAIN live verification:** no MAIN reader bytes changed this run. Current production reader commit `e23cef1b03575d433bb86de418dd7103b5b5b6ad` passed production run [46222325450](https://github.com/bossmugen/underlords/actions/runs/46222325450), job `141219602630`; Astro built 303 pages, public-person verification passed 130 biographies, internal-link verification passed 10,388 hrefs across 304 generated pages, and the Cloudflare live marker matched the exact commit. Current MAIN master `354706f34ef197e7000ab6f198d121aa1bac2e6e` is a later state-only descendant.
- **Remaining assigned publication debt:** Main HQ has 29 file-level handoffs after classifying the 11:45 file; its distinct accepted A/B remainder remains unknown / not certified / not zero. Gabu Health Mafia stays source-blocked (no exact IDs/speaker chain; raw HQ ZIP unavailable); Namo's comedy-duo GIF stays source-blocked until the binary is inspected and the second performer is resolved; WOO/Nobu TRAITOR remains unresolved. August Reunion remains 27 file-level handoffs; Gilli media and Pebble identity remain held. Neither family is closed.
- **Recovery / anti-starvation:** Club-Only 2021–2026 and Club-Only 2020 checkpoint-first handoffs were reread at HEAD = consumed; no new delta. Eleven locked 2021–2026 A/B findings retain canonical owners; later target-room locality remains blocked. Danny/Carlene/B-chan 2020 candidates remain with their assigned owner; Feli↔Mugs remains unresolved. Photo Submissions checkpoint was also checked; its two aggregate handoffs remain open with its assigned integrator.
- **Census / consumption:** 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked identities, 21 historical refs absent remotely, 0 newly discovered, 0 pending-review, 5 review-overdue families (Photo Submissions, QOTD Officers, August Reunion, Backroom Deals, Main HQ). No miner branches were merged. No `last_consumed_sha` advanced because each reviewed HEAD already equalled its consumed SHA.

### Run178 verification addendum

- **MAIN reader commit:** `2092546245d78fd490bfa55a18d1c73245e5eeeb`; production [46227361405](https://github.com/bossmugen/underlords/actions/runs/46227361405), job `141235318580`, SUCCESS. Astro built 303 pages; all `verify:dist` checks passed, including 130 public person biographies and 10,394 internal hrefs across 304 generated HTML pages; Cloudflare's live production marker matched the exact Git commit. Production: https://underlords.pages.dev/ (preview: https://45702915.underlords.pages.dev).
- **WIKI existing reader owner:** `src/data/integrator-episodes.ts#popstar-deadline-moved-2021`; current reader head `b3327aa6ffc40870b8c2db9c3a6163161ed7c80e` passed build [46226123266](https://github.com/bossmugen/underlords-wiki/actions/runs/46226123266) and preview [46226123221](https://github.com/bossmugen/underlords-wiki/actions/runs/46226123221). The Run178 state/ledger descendant `08cae87857ce67fc609a15c9ab0508ada89860bb` also passed build/preview as recorded above. No WIKI reader source changed.


### Run179 WIKI state verification addendum

The Run179 WIKI state commit `99191ecbd48b3587ce345a80acd613c556cf4db2` passed Astro build [46228279556](https://github.com/bossmugen/underlords-wiki/actions/runs/46228279556), job `141238137307`, SUCCESS. GitHub Pages run [46228279497](https://github.com/bossmugen/underlords-wiki/actions/runs/46228279497) completed build, deploy, and report jobs `141238137343`, `141238254099`, and `141238317996`, all SUCCESS. The deploy log reports exact `pages_build_version` `99191ecbd48b3587ce345a80acd613c556cf4db2`; the live Pages URL is https://bossmugen.github.io/underlords-wiki/. No WIKI reader source changed.


### Run181 additional Photo Submissions integration — 2026-11-29

- **Assigned source:** MAIN miner branch `archive-miner-photo-submissions-2021`, HEAD / `last_seen_sha` / `last_consumed_sha` `d45d441feca0110e9495f49b13df9666982bb45c`; checkpoint-first review, no miner delta.
- **Exact candidate:** `site-candidate-2026-08-25-1645-persephone-festival-apology.md`; image post `888298487588990997`, separate follow-up `888298560267886622` (“my submission ^^ sorry if it’s not perfect lol”), earlier Flowers entry `818477226198433834`.
- **Cast owner:** `src/data/dossier-snapshots/persephone.md` already carried the person-first story. No new dossier or duplicate prose.
- **Episode repair:** existing `src/data/integrator-episodes.ts#persephone-festival-apology` had visible archive-report caveats in the logline. Rewrote only the logline so the separate follow-up, seventeen-second timing, `^^`, and `lol` carry the scene. Media-maker/capturer/featured-person uncertainty remains in the gallery/source layer.
- **WIKI reader commit:** `1b42e6c4d0485b26a53f9b22af8bb6189d9dc8d2`; build [46229805002](https://github.com/bossmugen/underlords-wiki/actions/runs/46229805002), job `141242851289`, SUCCESS; 652 pages / 26,381 internal references. Pages [46229805017](https://github.com/bossmugen/underlords-wiki/actions/runs/46229805017), deploy `141242965979`, report `141243030873`, SUCCESS; exact `pages_build_version` `1b42e6c4d0485b26a53f9b22af8bb6189d9dc8d2`.
- **MAIN owner:** `src/content/people/persephone.md` and `src/lib/photo-submissions-overrides.ts` already had the fuller scene. Another integrator concurrently tightened MAIN's Persephone paragraph (`546b228e009169876e2eaae1d732e25f35a36359`) and Seth's archive-meta wording (`e4771f5361a09ebdd083c324f392395dd926ad68`); MAIN production [46230224286](https://github.com/bossmugen/underlords/actions/runs/46230224286), job `141244160093`, SUCCESS, exact live marker `e4771f5`. Those edits are not attributed to this WIKI pass.
- **Surface choice:** WIKI-only Episode repair; MAIN already has the rich biography. No new Episode, no duplicate character paragraph, no new A/B finding.
- **Other review:** QOTD Officers checkpoint/candidates checked at HEAD/consumed `c51cd1914f65cb8ae65b850b1d0da85ffccb94ed`; native Officers/Voice ZIP and `IMG_9928.png` source remain blocked. Club-Only 2021–2026 checkpoint checked at HEAD/consumed `e45fb11c9239e236231bb65645dfd0285bc0078b`; eleven locked A/B findings retain owners; later target-room locality remains blocked.
- **Census:** 30 active miner refs (26 slash / 4 hyphen), 51 tracked identities, 21 historical refs absent remotely, 0 new/advanced/stale, 0 pending-review, 5 review-overdue. No miner branch merged.
- **Photo remainder:** 28/28 named candidate files classified; 34/34 cumulative headings dispositioned; 14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded; 0 unrepresented file-level text-safe A/B; 2 cumulative handoffs open; distinct accepted A/B remainder unknown / not certified / not zero. Winner→poster bridge, reply parents, original media, Type-X, Mërcy context, event visibility, and image credits remain held.
- **Consumption:** no `last_consumed_sha` advanced; Photo remains `review_overdue / pending_publication`. This is not family closure.


# WIKI Integration Run 183 — 2026-11-29 — Photo Submissions / Aizzy Cast dossier copy repair

## Result

The accepted DarkAsrai→Aizzy Photoshoot scene was already represented on both surfaces. The WIKI Aizzy Cast dossier had drifted into a near-copy of MAIN's narrative and exposed archive housekeeping in visible copy. The final version is a compact structured reference: caption, relationship link, dated Episode locator, and one Gallery / media note. Source IDs, attribution limits, and uninspected-media caveats remain in frontmatter metadata.

## Source

- Branch: `archive-miner-photo-submissions-2021`, HEAD / last_seen / last_consumed `d45d441feca0110e9495f49b13df9666982bb45c`.
- Intake: `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates-hourly.md`.
- Candidate: “DarkAsrai takes Aizzy to the ferris wheel for Popstar”.
- Receipt: `877411249099538502`; the caption names Aizzy / `aizzy92016` / stable account `536863103342608385`.

## Cross-surface disposition

### MAIN

- `src/content/people/rose.md` already folds the scene into Rose's person-first biography.
- `src/content/people/aizzy.md` already provides the concise person route.
- No MAIN reader path changed. Current MAIN production reader commit remains `e4771f5361a09ebdd083c324f392395dd926ad68`; [run 46230224286](https://github.com/bossmugen/underlords/actions/runs/46230224286), job `141244160093`, SUCCESS with exact live-marker confirmation.

### WIKI

Changed only `src/data/dossier-snapshots/aizzy.md`.

- Removed the visible anti-fanon sentence from the summary.
- Replaced the near-verbatim MAIN paragraph with a structured Cast reference.
- Removed the visible Source notes section; provenance, source ID, stable account ID, POSTED BY distinction, and uninspected-media caveat remain in frontmatter claims / antiFanon metadata.
- Kept the existing Cast route, Rose relationship, POPSTAR Episode, and a minimal Gallery / media note. No new claim, relationship label, Cast row, Episode, or media attribution.

Final reader commit: `8dc1c8339fcb26e2719d9ca20d395e6e2d43755b` (supersedes the first Run183 copy pass `60b88a65a2f9059075c30515558d918bc6f2d9a7`).

- Astro build [46233311338](https://github.com/bossmugen/underlords-wiki/actions/runs/46233311338), job `141253728113`: **SUCCESS**.
- Pages deployment [46233311340](https://github.com/bossmugen/underlords-wiki/actions/runs/46233311340): build job `141253728114`, deploy job `141253817205`, report job `141253867526`: all **SUCCESS**; run head SHA matched final reader commit.
- Live route: https://bossmugen.github.io/underlords-wiki/characters/aizzy/.

## Photo family accounting

- 28/28 named candidate files classified.
- 34/34 cumulative headings mapped: 14 reader-covered / 16 workflow-verified / 3 source/provenance-blocked / 1 superseded.
- 0 unrepresented file-level text-safe A/B candidates in the classified set.
- 2 aggregate handoffs remain open: `site-candidates.md` and `site-candidates-hourly.md`.
- Distinct accepted A/B remainder remains **unknown / not certified / not zero**.

Exact holds: winner→poster bridge `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; uninspected original media `835598011547516950` / `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel audience/visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits.

Photo remains `review_overdue / pending_publication`; no consumed SHA advances and no family-level completion is claimed.



## Run184 — 2026-11-29 — Photo Submissions / Grimlee voice repair (verification pending)

- **Source branch:** `archive-miner-photo-submissions-2021`, HEAD / last_seen / last_consumed `d45d441feca0110e9495f49b13df9666982bb45c`. Checkpoint-first review; no miner delta and no raw archive re-mining.
- **Exact candidate:** `site-candidates-hourly.md`, heading “Grimlee was quietly in this thing for months”. Receipts: `864030989507624960`, `872752786582937600`, `878410496716443678`, `917748209730875403`.
- **MAIN:** `src/content/people/grimlee.md` received a person-first copy cleanup and the exact `Petty Crimes` section casing. Reader commit `f216f71aef362f39ad1bb63d2986bcdaa4fb5189`.
- **WIKI:** `src/data/dossier-snapshots/grimlee.md` now keeps the structured Cast/Episodes treatment without visible source-housekeeping or uninspected-media caveats. `src/data/integrator-episodes.ts#grimlee-four-rounds-no-caption-2021` has a revised title/kind/logline and no “quiet participation” personality inference. Dossier commit `b428f30f5554ade4dcecf5ff347873eeb5bf72fc`; Episode commit `82cc1eb880966814cf744ababe8e2b6be9084880`.
- This was a **copy-quality repair of an already represented scene**, not a new A/B finding. MAIN's existing Photo Submissions override already carries the NightLife live-rule patch; no duplicate event text was added.
- **Verification is pending:** source rereads confirm the exact changes, but the connector returned empty combined-status lists and exposes PR-triggered workflow runs only; push-triggered Actions runs and the live Pages/Cloudflare commit could not be queried from this runtime. No build/deploy success is claimed. Keep the publication inventory item pending verification and do not advance the Photo miner consumed SHA until build and live deployment are confirmed.
- **Photo family remains open:** 28/28 named candidate files classified; 34/34 cumulative headings dispositioned (14 reader-covered / 16 workflow-verified / 3 source/provenance-blocked / 1 superseded); 0 unrepresented file-level text-safe A/B; 2 aggregate handoffs remain open; distinct accepted A/B remainder unknown / not certified / not zero.
- **Anti-starvation:** Club-Only 2021–2026 and Club-Only 2020 checkpoint-first candidate reviews found no new delta; their current HEADs equal consumed SHAs. Eleven locked 2021–2026 A/B findings retain existing owners; Danny/Carlene/B-chan remain with their assigned owner; Feli↔Mugs remains unresolved.
- **Full census:** 30 active miner refs (26 slash / 4 hyphen), 51 tracked identities, 21 historical refs absent remotely, 0 newly discovered, 0 advanced; five review-overdue families remain. No consumed SHA advanced.



### Run184 verification addendum

- Reader commit `82cc1eb880966814cf744ababe8e2b6be9084880`: Astro build succeeded in run [46234840289](https://github.com/bossmugen/underlords-wiki/actions/runs/46234840289), job `141258481521`; the **Build Astro wiki** step passed. The `wiki-preview` status is also success, targeting `https://bossmugen.github.io/underlords-wiki/`.
- This does **not** expose a separate production Pages deployment/build version for the reader commit. The WIKI ledger commit `f1ae5c95c095131ad57579f19362fefdefad2275` has a successful Astro build in run [46235520294](https://github.com/bossmugen/underlords-wiki/actions/runs/46235520294), job `141260560776`.
- MAIN commit `f216f71aef362f39ad1bb63d2986bcdaa4fb5189` still has no combined-status checks; Cloudflare live commit remains unverified.
- Keep the publication inventory item `photo-grimlee-voice-repair-run184` at `pending_verification`; do not advance the Photo miner consumed SHA until both production surfaces are confirmed.


## Run195 — 2026-11-29 — BACKROOM Pass15 publication / Grimlee verification closeout

- **Full MAIN branch census:** 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`) across 138 remote branches; 51 tracked identities; 21 historical refs absent remotely; 0 newly discovered, 0 advanced vs `last_consumed_sha`, and 0 stale `last_seen_sha`. Five active overdue families remain: Photo Submissions, QOTD Officers, August Reunion, Backroom Deals, and Main HQ. WIKI has no miner branches.
- **Assigned BACKROOM branch:** `archive-miner/backroom-deals-2026-08-24`, HEAD / `last_seen_sha` / `last_consumed_sha` `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Checkpoint first, then base manifest/findings/receipts/rabbit holes and Pass15 checkpoint, site candidates, findings, receipts, and rabbit holes. No new miner delta; this was publication-debt repair.
- **Exact candidates:** `site-candidates-pass-15.md#The deadline was a live object` and `#Happy first birthday. Also maybe goodbye.`; receipts `907316247161614426`, `909510461127557131`, `910920971366588527`, `917558535850692649`, `922775957285257247`.
- **MAIN reader:** `src/content/records-events.json#events/photoshoot-contest-2021` gained the FAMILY public-calendar change and the Dec.6/Dec.21 conditional endpoint chronology. Commit `68a9d0b2b6a68b10395e0e0f680a9962c9d02cca`; production workflow [46248054115](https://github.com/bossmugen/underlords/actions/runs/46248054115), job `141299623287`, SUCCESS. Exact master commit built 303 pages, passed built-output checks including 10,398 internal hrefs, deployed to Cloudflare, and matched the exact live marker.
- **WIKI reader comparison:** no reader edit. `src/data/integrator-episodes.ts#gabu-photoshoot-saber-runbook-2021` already owns the structured FAMILY/Saber scene; `#photoshoot-first-anniversary-last-shoot-2021` already owns the anniversary/conditional endpoint. The Gabu/Mugen Cast dossiers already carry the person-level context. MAIN therefore owns the new public event chronology; WIKI keeps its searchable Episode form.
- **WIKI current branch verification before this ledger update:** main `f04a06c9c959f5560a4dc1be1a1bc883f701e077`; Astro build [46246088430](https://github.com/bossmugen/underlords-wiki/actions/runs/46246088430), job `141293469412`, SUCCESS; Pages deployment [46246088440](https://github.com/bossmugen/underlords-wiki/actions/runs/46246088440), deploy job `141293606319`, SUCCESS; exact `pages_build_version` matched `f04a06c9c959f5560a4dc1be1a1bc883f701e077`.
- **Existing pending-verification repair:** Run184's Grimlee copy-quality item is now verified rather than left stale. MAIN `src/content/people/grimlee.md` commit `f216f71aef362f39ad1bb63d2986bcdaa4fb5189` passed production workflow [46234836101](https://github.com/bossmugen/underlords/actions/runs/46234836101), job `141258467679`, with exact live-marker confirmation. WIKI dossier `b428f30f5554ade4dcecf5ff347873eeb5bf72fc` and Episode `82cc1eb880966814cf744ababe8e2b6be9084880` passed builds [46234837887](https://github.com/bossmugen/underlords-wiki/actions/runs/46234837887) / [46234840289](https://github.com/bossmugen/underlords-wiki/actions/runs/46234840289) and Pages deployment [46234840283](https://github.com/bossmugen/underlords-wiki/actions/runs/46234840283), with exact `pages_build_version=82cc1eb880966814cf744ababe8e2b6be9084880`. The later current-main Pages deployment above also contains that reader change. Mark the inventory item `integrated_verified`; no new reader edit was made for Grimlee in this run.
- **Anti-starvation recovery:** Club-Only 2021–2026 checkpoint/site-candidates/findings/rabbit holes were reread directly on `archive-miner/club-only-2021-2026-hourly`; its eleven locked A/B findings retain existing owners and target-file locality still blocks later retrieval. Club-Only 2020 checkpoint and current Danny/Carlene/B-chan handoff were reread on `archive-miner-clubonly-2020-hourly`; those people remain with their assigned publication owner, and Feli↔Mugs remains unresolved. No consumed SHA advanced.
- **Remaining BACKROOM debt:** 44/60 site-candidate files remain at the last reconciled count; distinct accepted A/B remainder remains unknown / not certified / not zero. FAMILY extension reason and SVT/CST interpretation remain unresolved; Mugen's endpoint is conditional, not a permanent-shutdown claim.
- **Consumption:** no miner `last_consumed_sha` advanced. All reviewed branch HEADs already equaled their recorded consumed SHAs.


## Run196 — 2026-11-29 — Photo Submissions / Grimlee verification closeout

- This is a **verification-ledger update only**; no WIKI Cast dossier or Episode copy changed in this pass. The previously edited Grimlee reader owners remain `src/data/dossier-snapshots/grimlee.md` (dossier commit `b428f30f5554ade4dcecf5ff347873eeb5bf72fc`) and `src/data/integrator-episodes.ts#grimlee-four-rounds-no-caption-2021` (Episode commit `82cc1eb880966814cf744ababe8e2b6be9084880`).
- Current WIKI `main` before this ledger write: `cc97bf749c90b2e2d7d8e29aeaf9f8ea563c98c5`. The current Pages deployment for that head is run [46246088440](https://github.com/bossmugen/underlords-wiki/actions/runs/46246088440), job `141293606319`; deploy log confirms exact `pages_build_version=cc97bf749c90b2e2d7d8e29aeaf9f8ea563c98c5`. Its Astro build run is [46246088430](https://github.com/bossmugen/underlords-wiki/actions/runs/46246088430), job `141293469412`, success.
- MAIN production currently serves exact commit `68a9d0b2b6a68b10395e0e0f680a9962c9d02cca`; production run [46248054115](https://github.com/bossmugen/underlords/actions/runs/46248054115), job `141299623287`, passed the build/deploy/live-marker step. This contains the already-edited MAIN Grimlee biography `src/content/people/grimlee.md` from reader commit `f216f71aef362f39ad1bb63d2986bcdaa4fb5189`.
- Exact source candidate: `site-candidates-hourly.md#Grimlee was quietly in this thing for months`; receipts `864030989507624960`, `872752786582937600`, `878410496716443678`, `917748209730875403`. This was a copy-quality/person-first repair of an already represented four-round scene, not a new A/B finding.
- The next reviewed relationship candidate, `site-candidate-2026-08-25-1145-waltz-participants-as-partners.md`, is already represented differently on both surfaces: MAIN `src/content/people/eos.md` folds Eos's April MAFIA entry and Marian's July `with my only @Eos` caption into the existing lived Marian/Eos relationship section; WIKI Episode `photoshoot-waltz-entrants-become-partners-2021` records the Eos/Marian and Ren/Tae crossovers, including Tae's later SCARY entry. Receipts `835588639068782633`, `864701966230880266`, `865078249850929162`, `900770811525361705`. No duplicate Episode or biography paragraph was added.
- Ceen was also checked as a possible missing named person: MAIN `/people/cen` redirects to canonical `/people/ceen`; the Ceen biography is present. WIKI `cast-base.ts` has the `ceen` Cast entry, `dossier-snapshots/ceen.md` is present, and Episode `cen-gabu-lobby-nightlife-scary-2021` already covers the Lobby-to-Photoshoot return. No missing Cast record.
- Photo family remains open: 28/28 named candidate files classified; 34/34 cumulative headings dispositioned (14 reader-covered / 16 workflow-verified / 3 source/provenance-blocked / 1 superseded); 0 unrepresented file-level text-safe A/B in the classified set; 2 aggregate handoffs remain open; distinct accepted A/B remainder remains unknown / not certified / not zero. Holds remain: winner-to-poster bridge `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; uninspected original media `835598011547516950` / `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel audience/visibility and unsupported MADE BY / CAPTURED BY / FEATURING credits.
- Photo miner HEAD and last_consumed_sha remain `d45d441feca0110e9495f49b13df9666982bb45c`; no cursor advance and no family-level completion claim. The Grimlee verification item is now eligible to close in MAIN's publication inventory after the current MAIN and WIKI deployment checks.
- Reviewed this pass at 2026-11-29T09:40:41.323Z.


## Run 197 verification correction — WIKI ledger path audit

- The first Run197 metadata-ledger commit `8d2af4d9607245d3559802a077ef1bfaa6bde196` failed WIKI `audit:site`: the new Grimlee ledger row incorrectly placed MAIN-only `src/content/people/grimlee.md` in the WIKI `files` array. The exact error was: `Ledger photo-grimlee-voice-repair-run184 points to missing file: src/content/people/grimlee.md`.
- The Astro route generation itself had passed in the prior reader commit; the metadata build failed before deployment. The previously verified WIKI Pages version remains `6168c768fbd58652bfe8853746963976115ef0d5`.
- Corrected the WIKI ledger schema: `files` now lists only WIKI-owned dossier/Episode paths; the MAIN path is stored separately as `main_reader_path`. This is a metadata-only correction; no reader content is changed or reverted. The corrected commit remains pending its own build/Pages verification.


## Run 199 — 2026-11-29 — Photo Submissions / Grimlee verification closeout

- This run made **no WIKI reader-content change**. The Grimlee four-round no-caption story is already on both surfaces and its exact reader output is now verified live. Source candidate: `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates-hourly.md#Grimlee was quietly in this thing for months`. Receipts: `864030989507624960`, `872752786582937600`, `878410496716443678`, `917748209730875403`.
- WIKI reader owners: `src/data/dossier-snapshots/grimlee.md` (reader commit `b428f30f5554ade4dcecf5ff347873eeb5bf72fc`) and `src/data/integrator-episodes.ts#grimlee-four-rounds-no-caption-2021` (reader commit `82cc1eb880966814cf744ababe8e2b6be9084880`). Astro build run `46253400851`, job `141316514625`, succeeded. Pages run `46253400884`, deploy job `141316662532`, report job `141316725684`, succeeded; the deploy log confirms exact `pages_build_version=6168c768fbd58652bfe8853746963976115ef0d5`.
- MAIN reader owner: `src/content/people/grimlee.md`, reader commit `f216f71aef362f39ad1bb63d2986bcdaa4fb5189`. The exact live MAIN production deployment is commit `2ddaea4b52a5ba1c5bfa20791453de466dbe9269`, run `46250690062`, job `141308011482`; the build, deploy, and exact live-marker check all succeeded.
- Current WIKI main before this state update was `f5e0a1460d9d20588fc074b71fdf17999124ceaf`; the current live Pages version `6168c768fbd58652bfe8853746963976115ef0d5` is an ancestor of that branch. The only WIKI paths changed after that Pages version are `INTEGRATION_STATE.md`, the Run197 integration report, `ops/site-integration-ledger.json`, and `src/data/dossier-snapshots/snow.md`; Grimlee's dossier and Episode did not change after the deployed version. The latest current-main `wiki-build` check (run `46254014660`) succeeded, but no Pages deployment for the newer current-main head is claimed here.
- Run197's metadata-only ledger correction is present on current WIKI main: the MAIN-only biography path is stored as `main_reader_path`, while `files` contains only WIKI-owned paths. Its earlier audit failure was the exact cross-repository-path error recorded above. The latest current-main build succeeded; its separate Pages deployment remains unverified. This does not block closing the already deployed Grimlee reader item.
- The MAIN publication inventory can now close `photo-grimlee-voice-repair-run184` as `integrated_verified`. This is a verification closeout, not a new A/B finding and not a new WIKI scene.
- Photo family remains `pending_publication / review_overdue`: 28/28 named candidate files classified; 34/34 cumulative headings mapped (14 reader-covered / 16 workflow-verified / 3 source/provenance-blocked / 1 superseded); 0 unrepresented file-level text-safe A/B; 2 aggregate handoffs remain open; distinct accepted A/B remainder remains **unknown / not certified / not zero**. Keep the family open.
- No miner `last_consumed_sha` advanced. Photo HEAD remains `d45d441feca0110e9495f49b13df9666982bb45c`; Club-Only 2021–2026 remains `e45fb11c9239e236231bb65645dfd0285bc0078b`; Club-Only 2020 remains `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`.

## Run 200 — 2026-11-29 — BACKROOM Pass22 Snow / Wall archivist-bait Episode expansion

- **Source branch:** `archive-miner/backroom-deals-2026-08-24`, HEAD / `last_seen_sha` / `last_consumed_sha` `9c143a7c146af4fc90de4b258bee1c848a2818a0`. The miner branch was read directly; no branch merge or raw-archive re-mining.
- **Exact candidate:** `archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-22.md#Candidate 3 — Snow / Wall`; supporting `checkpoint-pass-22.md`, `findings-pass-22.md`, `receipts-pass-22.md`, and `rabbit-holes-pass-22.md`.
- **Receipt IDs:** `766861274872545300`, `766861682391252992`, `766861777865932812`, `766862398890967050`, `766862463697420308`.
- **MAIN:** `src/content/people/snow.md` already contains the full person-first October 16 scene and its contradiction with Snow's later anti-Wall tactics. No MAIN reader edit.
- **WIKI:** expanded existing Episode `snow-self-files-wall-shame-2020-2021` in `src/data/integrator-episodes.ts`; its date now begins October 16, 2020, and its structured logline adds Snow knowingly supplying Sycee/Kuki/ana with Wall material, Anayss's habituation, Sye's race-to-post comment, Snow's Ana/Ansun comparison, and Juicy Cookie's `both` verdict. Reader commit `f5e0a1460d9d20588fc074b71fdf17999124ceaf`.
- **Verification:** Astro build [46255623571](https://github.com/bossmugen/underlords-wiki/actions/runs/46255623571), job `141323456021`, SUCCESS. Pages deploy [46255623563](https://github.com/bossmugen/underlords-wiki/actions/runs/46255623563), deploy job `141323602565`, report job `141323668826`, SUCCESS. Deploy log confirms exact `pages_build_version=f5e0a1460d9d20588fc074b71fdf17999124ceaf`; live URL https://bossmugen.github.io/underlords-wiki/.
- **Surface split:** MAIN owns the richer Snow biography; WIKI owns the searchable Episode chronology. WIKI's Snow Cast dossier already carried a claim/narrative treatment, so no duplicate dossier prose was added.
- **Safety / holds:** preserve `Sycee`, `Kuki`, `ana`, and `Sye` as the source labels; do not identify Kuki, invent Snow's missing triggering remark, infer a formal Wall role, or treat the scene as universal content-farming. No maker/captor/featured-person attribution is added.
- **Dedupe:** Pass22 Celeana's STALKER caption/repeated Photoshoot participation is already on MAIN and WIKI. Pass23 Korea/Woohyuk WALTZ is already in the MAIN Photoshoot owner and WIKI Episode. Pass25 Tofu's `Breaking Raja logic` and Syv's SCARY caption are already in MAIN/WIKI. No duplicate text added for those.
- **BACKROOM debt:** family remains `review_overdue / pending_reconciliation`; 61 numbered passes / 60 site-candidate handoff files / 240 headings are known, but the distinct accepted A/B remainder is still unknown / not certified / not zero. Last reconciled file-level count remains 44/60 uninspected; no family completion claim and no consumed-SHA advance.
- **Anti-starvation:** directly reviewed the August 2026 reunion branch checkpoint, Run28 overlay, Run28 site-candidates/findings/receipts/rabbit-holes, and current Momo MAIN/WIKI pages. Momo's Anansa/Fire Legacy prehistory is already on both readers; no duplicate. The branch HEAD equals its consumed SHA; its 26 file-level handoffs and accepted A/B remainder remain open with its assigned owner.
- **MAIN deployment note:** no MAIN reader bytes changed in this run. Current production commit `2ddaea4b52a5ba1c5bfa20791453de466dbe9269` passed workflow `46250690062`. Current MAIN master `27ef8a6f1b7158ee0ab009067d9d5423ec35f48a` is five commits ahead and includes concurrent public JAG changes in `src/lib/jag-archive-receipts.ts` and `src/pages/lore/jag.astro`; no Actions run is associated with that exact master head yet. This run did not modify or claim deployment of those concurrent changes.
- **Consumption:** BACKROOM and August reunion `last_consumed_sha` values remain unchanged because their current HEADs were already consumed; the cumulative publication families remain open.


## Run 201 — 2026-11-29 — Main HQ Snow JAG dossier enrichment

- **Source branch:** `archive-miner/main-hq-hourly`, HEAD / `last_seen_sha` / `last_consumed_sha` `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`. Read directly from the miner branch; no branch merge or raw-archive re-mining.
- **Exact candidate:** `archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1545.md`, with `hourly-findings-2026-08-25-1545.md`, `receipt-delta-2026-08-25-1545.md`, and `open-questions-2026-08-25-1545-delta.md`. Supporting receipts: Snow `741453146529857618` (Charge 8 / Public records offenses) and `741476655830401114` (Charge 14 / Dragon Raja game-child joke).
- **MAIN:** `src/content/people/snow.md` already contains the richer person-first JAG treatment, including the three public-record chat types and the Charge 14 punchline. No MAIN reader edit; current MAIN master at review was `a0131c7ff93b0d30e6919c0342027cda618023e7`, and Snow's reader blob remained `4d7abc47a72b13e99120f67bd49606eece0ed792`.
- **WIKI:** extended the existing August 2020 section in `src/data/dossier-snapshots/snow.md` with the specific public-record clause and the self-voiding Dragon Raja game-child charge. Reader commit `d84dddf23b316e45e7955ae25274075267ec7a69`. Astro build run [46260452010](https://github.com/bossmugen/underlords-wiki/actions/runs/46260452010), job `141338667897`, SUCCESS; the commit's `wiki-preview` status is SUCCESS at https://bossmugen.github.io/underlords-wiki/.
- **WIKI ledger:** added `main-hq-snow-jag-public-records-2020-run201` to `ops/site-integration-ledger.json`, commit `99e6cb78411e5b87864c90bd23fd15d9644b58d8`. Its Astro build run [46261074606](https://github.com/bossmugen/underlords-wiki/actions/runs/46261074606), job `141340659403`, SUCCESS; the commit's `wiki-preview` status is SUCCESS at the same live Pages URL.
- **Surface split:** this is intentionally WIKI-only narrative enrichment. MAIN already owns the fuller Snow biography; WIKI now gives the structured Cast dossier the concrete charge wording and game-specific joke without copying MAIN prose or creating a duplicate Episode.
- **Dedupe / holds from the same candidate file:** Nemo/Namo's `YES NAMO SANG IT` and Cele's Marie-Kondo/`:smug:` beat are already represented. Keep Nobu's `comedy duo` partner/trigger unresolved; keep Anayss's `IMG_7176.jpg` / `IMG_7179.jpg` people uninspected; keep Mia/Momo's Apr. 9 parent unrecovered. Gilli's two screenshots and Cele's trigger screenshot remain uninspected; no song title, image description, or invented relationship was added.
- **Backlog:** one Main HQ file-level handoff was fully classified; Main HQ falls from 29 to 28 remaining file-level handoffs. August Reunion remains at 27. Both families stay open; the distinct accepted A/B remainder is still unknown / not certified / not zero.
- **Consumption:** no miner SHA advanced. Main HQ and August Reunion HEADs already equalled their consumed SHAs. The full census found 30 active miner branches across 51 tracked branch entries; all discovered active branches already had entries and current `last_seen_sha` values.



## Run 205 — 2026-11-29 — Photo Submissions / Ren's seven-date Example Photos chronology

- **Full MAIN branch census:** 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`) across 51 tracked identities; 21 recorded refs absent remotely; 0 new active refs. Five active families remain overdue: Photo Submissions, QOTD Officers, August Reunion, Backroom Deals, Main HQ.
- **Assigned Photo branch:** `archive-miner-photo-submissions-2021`, HEAD / `last_seen_sha` / `last_consumed_sha` `d45d441feca0110e9495f49b13df9666982bb45c`. Checkpoint-first review; both cumulative candidate handoffs remain open. No new miner delta and no consumed-SHA advance.
- **MAIN publication:** `site-candidates-hourly.md#Ren quietly becomes one of the people keeping the visual brief alive`. The previous MAIN paragraph mentioned only the August 1/15 pair; `src/content/people/ren.md` now folds in all seven recurring `Example Photos` dates: Jan 6, Feb 15, Apr 18, May 10, Jul 4, Aug 1, Aug 15. Receipts: `796493388856688670`, `810917283755982878`, `833465934517501963`, `841462092493881364`, `861301163228135434`, `871516826079731712`, `876519248116219915`; August paired Gilli posts `871516734203527198` / `876518547826819121`; POPSTAR opening `876863548733679695`.
- **MAIN build/deploy:** reader commit `f71cabcb0e6c197bb1cb5d67d86114c8fd8cf4d8`; Production Build + Deploy run [46261485903](https://github.com/bossmugen/underlords/actions/runs/46261485903), job `141341964589`, SUCCESS. Astro built 303 pages; public-person verification passed for 130 biographies; internal-link verification passed 10,401 hrefs across 304 generated HTML pages; Cloudflare live marker matched exact commit `f71cabc` at https://underlords.pages.dev/people/ren/.
- **WIKI comparison:** `src/data/dossier-snapshots/ren.md` already carried the seven-date Cast chronology in reader commit `3349abd1f307baa9e65bfda704d87f1882e0cc99`; the existing `gilli-ren-august-example-photos-2021` Episode separately carries the August pair. Current WIKI head before this ledger update, `33b7b5d784dc890f97f88ef99f60d6f06f083741`, had successful Build run `46261223084` and Pages preview run `46261223066`, both exact-head. No WIKI reader prose was copied or changed.
- **WIKI ledger:** cross-surface item `photo-ren-seven-date-example-photos-main-bio-run205` added to `ops/site-integration-ledger.json`; ledger commit `4a6bf4a4bec48f2465021bcd416d04b3adac45da`. Its post-commit WIKI build/Pages verification is pending this run's Actions check.
- **Anti-starvation / recovery:** also read the QOTD/Officers branch's latest checkpoint and DyingFox handoffs; the migration, Gilli care/adoption, handle origin and Petty Crimes are already on both readers, so no duplicate. Read the 2021–2026 Club-Only checkpoint plus cumulative findings, receipts, rabbit holes, people, site candidates and open questions; its 11 locked A/B findings remain with canonical owners and later target-room retrieval is still locality-blocked. Read the 2020 Club-Only checkpoint; Danny/Carlene/B-chan remain with their assigned publication owner and Feli↔Mugs stays unresolved. Those branch HEADs already equal their consumed SHAs; no cursor advanced.
- **Photo backlog remains open:** 28/28 named candidate files classified; 34/34 headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B; 2 cumulative handoffs remain open; accepted A/B remainder remains unknown / not certified / not zero. The family stays `pending_publication` / `review_overdue`.
- **Holds:** winner→poster artifact bridge; missing reply parents `835940038549569627` / `872535327926009928`; inaccessible original media; maker/captor/featured-person credits; rules/tips origin and exact Saber setup chronology. Do not infer visual or authorship claims.
- **Surface split:** MAIN-only biography expansion because MAIN lacked the first five recurrence dates; WIKI's person-shaped Cast dossier and structured August Episode already carried the chronology. No WIKI reader duplication.
- **Consumption:** no miner SHA advanced. Photo HEAD already equalled `last_consumed_sha`; the other reviewed branch heads also equalled their consumed SHAs.


### Run 205 verification addendum — 2026-11-29

- The initial ledger entry commit `4a6bf4a4bec48f2465021bcd416d04b3adac45da` built successfully (run `46261914451`); its Pages preview attempt was cancelled when the following state commit superseded it.
- The state commit `068f992eaf2bd1f98804d72de78888bc6efabbcd` then passed Build run [46261969782](https://github.com/bossmugen/underlords-wiki/actions/runs/46261969782) and Pages preview run [46261969809](https://github.com/bossmugen/underlords-wiki/actions/runs/46261969809); the deployment log confirmed exact `pages_build_version=068f992eaf2bd1f98804d72de78888bc6efabbcd`.
- The ledger's final verification metadata update is commit `10970d72f6c1ed751deeb7895b623b7b891ebc82`. Build run [46262502282](https://github.com/bossmugen/underlords-wiki/actions/runs/46262502282), job `141345126594`, succeeded. Pages preview run [46262502289](https://github.com/bossmugen/underlords-wiki/actions/runs/46262502289) succeeded: build job `141345126802`, deploy job `141345263118`, report job `141345331517`; deployment log confirmed exact `pages_build_version=10970d72f6c1ed751deeb7895b623b7b891ebc82` at https://bossmugen.github.io/underlords-wiki/.
- No WIKI reader bytes changed. Ren's Cast dossier already contains all seven Example Photos dates; the existing August Gilli/Ren Episode remains the searchable scene owner. The publication is intentionally MAIN-only biography enrichment, not duplicated WIKI prose.


### Run 205 ledger-reference correction — 2026-11-29

- Corrected the initial ledger commit's build-job reference: `4a6bf4a4bec48f2465021bcd416d04b3adac45da` was built by job `141343287368` (run `46261914451`). Its Pages attempt was cancelled by the following state commit; the state descendant and later ledger metadata descendant were both separately built and deployed successfully.
- The ledger-reference correction commit is `7952fa7f9e49ab45fa7456e792bd8c8a396c03ed`. Build run [46262774242](https://github.com/bossmugen/underlords-wiki/actions/runs/46262774242), job `141345951610`, SUCCESS. Pages preview run [46262774301](https://github.com/bossmugen/underlords-wiki/actions/runs/46262774301) SUCCESS: build job `141345951886`, deploy job `141346045073`, report job `141346108373`. Deploy log confirms exact `pages_build_version=7952fa7f9e49ab45fa7456e792bd8c8a396c03ed` at https://bossmugen.github.io/underlords-wiki/.
- The Ren Cast dossier and Gilli/Ren Episode remain unchanged; this is integration-ledger bookkeeping only. MAIN is the only reader surface changed for the seven-date biography repair.


## Run 206 — 2026-11-29 — Main HQ person/relationship backlog repairs

- **Source branch:** `archive-miner/main-hq-hourly`, HEAD = `last_seen_sha` = `last_consumed_sha` = `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`. Checkpoint read first. The run reviewed `site-candidates-2026-08-25-0745.md`, `site-candidates-2026-08-25-0845.md`, and `site-candidates-2026-08-25-1045.md`, plus the 08:45 findings, receipt delta, and open-question handoff, directly on the miner branch. No raw archive was re-mined.
- **Nobu cloud-name scene:** source `site-candidates-2026-08-25-1045.md`; receipts `1022349819647377479`, `1022351266896158791`, `1022351301499158628`, `1022351325347991573`, `1022351352942309446`. MAIN `src/content/people/nobu.md` already carried the person-level scene. WIKI `src/data/dossier-snapshots/nobu.md` had the structured claim but not the visible dossier moment; added the one-scene cloud classification under Petty Crimes. Reader commit `7148b1d89519975c531f6fe382a04b6ab0e415c0`.
- **Cookie ↔ Tofu DM-wall relationship:** source files `site-candidates-2026-08-25-0745.md` and `site-candidates-2026-08-25-0845.md`; supporting `hourly-findings-2026-08-25-0845.md`, `receipt-delta-2026-08-25-0845.md`, `open-questions-2026-08-25-0845-delta.md`; receipts `902325689947148338` (Ren: Wall had become part of their DMs), `902339614138830869` (Cookie: `she started it`), `902342191790305360` (Tofu true-replies to Ren: `COOKIE STARTED IT.`), `904701750475378688` (Anayss catches both exposing DMs `again`). MAIN Cookie/Tofu biographies already carried the person-first story; WIKI Tofu already held the November 1 recurrence. WIKI `src/data/dossier-snapshots/cookie.md` was missing the October 25 precursor, now added as a relationship beat without reproducing private DMs. Reader commit `d4b505cb00d83de378bbfcf1339d7a9ee1204969`.
- **Dedupe / holds:** Yumi's April 2020 trash-anime curiosity and `break suzi` running-gag are already represented on MAIN and in the structured WIKI dossier; no duplicate Episode. Marian/Eos fake-household material in the 10:45 handoff is already represented on both surfaces. WOO→Nobu `TRAITOR` remains unresolved pending the original screenshot/context; the uninspected NUBE setup image is not described. No new image-maker/capturer/featured-person credits were added.
- **WIKI reader paths changed:** `src/data/dossier-snapshots/nobu.md`, `src/data/dossier-snapshots/cookie.md`. No Episode or image gallery entry was warranted for either compact person/relationship beat. MAIN reader paths unchanged because the narrative was already present there.
- **Build/deploy verification:** Nobu commit build [46262432028](https://github.com/bossmugen/underlords-wiki/actions/runs/46262432028), job `141344900856`, SUCCESS; Pages run [46262431947](https://github.com/bossmugen/underlords-wiki/actions/runs/46262431947), deploy job `141345012183`, report job `141345066330`, SUCCESS; exact `pages_build_version=7148b1d89519975c531f6fe382a04b6ab0e415c0`. Cookie commit build [46262844261](https://github.com/bossmugen/underlords-wiki/actions/runs/46262844261), SUCCESS; its first Pages attempt [46262844201](https://github.com/bossmugen/underlords-wiki/actions/runs/46262844201) was cancelled when a concurrent ledger update superseded it. The later branch head `f7ceef71332d586097f6b8978d3617fe2a617ef6` includes both reader changes and passed build [46262868820](https://github.com/bossmugen/underlords-wiki/actions/runs/46262868820), job `141346281411`, SUCCESS; Pages run [46262868817](https://github.com/bossmugen/underlords-wiki/actions/runs/46262868817), deploy job `141346425194`, SUCCESS; deployment log confirmed exact `pages_build_version=f7ceef71332d586097f6b8978d3617fe2a617ef6` at https://bossmugen.github.io/underlords-wiki/.
- **MAIN deployment:** no public MAIN reader bytes changed in this run; Cloudflare production was not triggered by archive-intake/integration-state bookkeeping.
- **Remaining debt:** Main HQ file-level candidate handoffs 29 → 26 after classifying the 07:45, 08:45, and 10:45 files (three files, one deduplicated Cookie/Tofu evidence family plus the separate Nobu scene; not three independent new findings). Distinct accepted A/B remainder remains unknown / not certified / not zero. August Reunion remains 27 file-level handoffs; family-level A/B remainder remains unknown / not certified / not zero. Main HQ Gabu Health Mafia exact IDs/speaker chain, WOO/Nobu TRAITOR context, and source-only media remain individually held. No family is closed.
- **Consumption:** no miner `last_consumed_sha` advanced. Main HQ, August, QOTD/Officers, and Club-Only 2021–2026 HEADs already equalled their consumed SHAs. The WIKI records only its complementary reader changes; no miner branch was merged.


## Run 208 — 2026-11-29 — BACKROOM Pass31 Tumbleweed working index (MAIN-only)

- **Shared source branch:** `archive-miner/backroom-deals-2026-08-24`, HEAD = last_seen = last_consumed = `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Checkpoint-first review; no miner delta, no consumption cursor advance.
- **Exact candidate:** `archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-31.md#The Tumbleweed had a database`; supporting `checkpoint-pass-31.md`, `findings-pass-31.md`, `receipts-pass-31.md`, `rabbit-holes-pass-31.md`. Receipt IDs: `760564322182103111`, `760564355162308609`, `760569555323715584`, `760569584234659881`, `760575210842751006`, `760575224071979028`.
- **MAIN reader repair:** `src/content/records-tropes.json#tropes/running-bits` adds “THE TUMBLEWEED HAD A DATABASE”; `src/lib/archive-receipts.ts#tumbleweed-organisation-index-2020` supplies the pinned-index and live-edit receipt. MAIN reader commit `4a97b5823ecf6a5cf4358977e0c85c14938ca2fa`; receipt commit / exact production commit `ae4846c8053808c96520461c7dfcbcfd83823506`; production run `46269277940`, job `141366282375`, success with exact live-commit marker.
- **WIKI comparison:** existing `src/data/integrator-episodes.ts#tumbleweed-family-tree-returns-2026` already carries the 2020 Organisation Update / Tumbleweed maintenance, 2022 help-desk return, and 2026 reunion callback, including the unresolved Rich/Ricochet display label. No WIKI reader change; no duplicated MAIN prose.
- **Additional branch reviews:** 2021–2026 Club-Only checkpoint + cumulative findings/receipts/rabbit-holes/people/site candidates/open questions; Photo Submissions checkpoint + candidate handoff; 2020 Club-Only checkpoint + latest 00:46 findings/receipts/rabbits/site candidates. All reviewed heads already equal consumed SHAs. No changes taken from those separately owned families; Danny/Carlene/B-chan remain with their assigned owner; Feli↔Mugs stays unresolved; Photo quarry remains exhausted at its current boundary.
- **Dedupe / holds:** Pass30 Illien/Suzi material, Pass32/34 scenes, Pass54 public identity slice, Pass55 Shimoko, Pass57 Yoza, Pass59 Kahoot/Nelphie, and Pass60 Ephxs/Reiinnaa/BobaReii were already reader-covered. Pass53/55/56 officers-only material remains withheld; no private decision-chain details were published. Source-only media remains individually blocked.
- **BACKROOM remainder:** last certified file-level count remains 44/60; this run dispositioned 11 additional pass files (30, 31, 32, 34, 53–57, 59, 60), but the full file-level reconciliation is still incomplete. Distinct accepted A/B remainder remains **unknown / not certified / not zero**. Family stays review-overdue / pending-reconciliation; do not mark it exhausted or consumed.
- **WIKI ledger verification:** pending the workflow and Pages preview for this state commit; record exact run IDs and deployed version in the verification addendum after completion.


### Run 208 verification addendum — WIKI ledger commit

- State-ledger commit `765a70f46c275b1af670ea23d53dc0ad4d1ac16b` passed Build run `46269647149` / job `141367437495`, SUCCESS.
- GitHub Pages preview run `46269647195` passed: build job `141367437487`, deploy job `141367561523`, report job `141367624843`; exact `pages_build_version=765a70f46c275b1af670ea23d53dc0ad4d1ac16b` was reported at `https://bossmugen.github.io/underlords-wiki/`.
- The WIKI reader remains unchanged; the structured Tumbleweed Episode already covers the 2020–2026 map chronology. This verifies the cross-surface ledger only.


## Run 209 — 2026-11-29 — Main HQ / Rummy's charcoal-pancake hearing

- **Full MAIN branch census:** 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`) across 51 tracked identities; 21 historical refs absent remotely; 0 newly discovered, 0 active SHA mismatches, and all active refs have state entries. Five overdue families remain: Photo Submissions, QOTD Officers, August Reunion, BACKROOM, and Main HQ.
- **Assigned recovery:** `archive-miner/main-hq-hourly` at HEAD/last_seen/last_consumed `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`; checkpoint read first, then the 04:45 candidate, findings, and open-questions delta. No miner HEAD delta; no consumed-SHA advance.
- **Next text-safe gap repaired:** `site-candidates-2026-08-25-0445.md#Rummy's charcoal pancake case`; receipts `1038238275141386281` (Rummy), `1038321329318920233` (Nobu), `1038356553130057738` (Torr), `1038447540544208957` (Deleted User), `1038462304695615599` (HamitteY); Marian post `1038227442462101635`, attachment `1038227442122375168`. Torr's family `blackened` defense and the anonymous mercy reply were missing from the reader copy.
- **MAIN:** `src/content/people/rummy.md` updated: pancake hearing folded into `Petty Crimes`; the context-defense prose no longer uses the archive as visible narrator. Commit `799886a3c1a808bfd77e905261c08e7c335dafc1`. Production run `46269610515`, job `141367354358`, SUCCESS; 304 generated pages / 10,402 internal hrefs; log confirms exact live production marker `799886a3c1a808bfd77e905261c08e7c335dafc1` at `https://underlords.pages.dev/people/rummy/`.
- **WIKI:** `src/data/dossier-snapshots/rummy.md` updated with the intermediate `blackened` defense and a person-first summary; `src/data/integrator-episodes.ts#rummy-charcoal-pancake-hearing` added as a structured Episode. Reader commit `7450fcffdc718343d8b95efabd8fe0e3ec0bd606`; Build run `46269814168` / job `141367960562` SUCCESS; Pages run `46269814170` deploy job `141368136794` and report job `141368193284` SUCCESS; exact `pages_build_version=7450fcffdc718343d8b95efabd8fe0e3ec0bd606` at `https://bossmugen.github.io/underlords-wiki/`.
- **Dedupe:** BLING's `Boys Love InterNational Global` expansion, Rummy's context-defense pattern, and the basic pancake case were already present; no duplicate was added. The new detail is Torr's `they are not burnt they are blackened` line plus the anonymous `your pancake is beautiful` reply. MAIN uses a person-level Petty Crimes scene; WIKI uses a structured Episode and Cast dossier summary.
- **Source hold:** Marian's attachment remains uninspected and separately source-blocked. POSTED BY Marian is the only media attribution; no maker/capturer/featured-person or Rummy-cooked-it claim. No gallery card was created.
- **Anti-starvation:** Club-Only 2021–2026 checkpoint, cumulative site-candidates and open-questions reread; no new delta, eleven locked A/B owners unchanged, later target-room retrieval still blocked by target-file locality / 2020-biased chunks. Club-Only 2020 checkpoint, site-candidates and open-questions reread; Danny/Carlene/B-chan remain with their assigned owner, Feli↔Mugs remains unresolved, and `.z02`–`.z07` remain absent from this intake. No raw archives re-mined.
- **Remaining debt:** Main HQ 28 file-level candidate handoffs remain after classifying the 04:45 file; August Reunion remains 27. Distinct accepted A/B remainder for both families remains unknown / not certified / not zero. Main HQ base Gabu Health Mafia exact IDs/speaker chain and raw ZIP/transcript remain blocked. No family is closed.
- **Consumption:** no miner `last_consumed_sha` advanced; all reviewed branch HEADs already equalled consumed SHAs. No miner branch was merged.

## Run 215 — 2026-11-29 — Photo Submissions / Cen verification repair

- **Branch census:** MAIN enumerated all 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`) across 51 tracked identities; 21 historical refs are absent remotely. Every active branch compared against its stored `last_seen_sha`: 30 identical, 0 advanced, 0 missing state entries, 0 new refs. No miner branch was merged.
- **Assigned Photo Submissions branch:** `archive-miner-photo-submissions-2021` remains at HEAD / `last_seen_sha` / `last_consumed_sha` `d45d441feca0110e9495f49b13df9666982bb45c`. Checkpoint, cumulative candidate handoffs, Nhou's self-`💩` candidate, and the relevant MAIN/WIKI person dossiers were reconciled. The Nhou beat is already on both readers; HamitteY, LEXI, Laila and Miihi entry context is already covered. No duplicate WIKI prose or Episode was added.
- **MAIN reader repair:** Kuki's April 25 crop-rule scene had two overlapping paragraphs. The richer version under `HE SPEAKS FLUENT STUPID PICTURE` now carries the anonymous twenty-four-second follow-up; the shorter duplicate in the introduction was removed. The pooled Deleted User identity and missing true reply parent remain backstage. MAIN path: `src/content/people/cookie.md`; reader commit `2fccd08c56e68cc7fad6e32bbf5eb91f74454223`; production run `46278930696` / job `141396445219` succeeded, including exact live-commit marker verification. The live production URL is `https://98dd3e4b.underlords.pages.dev`.
- **WIKI Photo comparison:** `src/data/dossier-snapshots/cookie.md` and the structured crop/editor Episode already include the anonymous follow-up (receipt `836029867464065054`). No WIKI reader edit was necessary; the WIKI keeps the structured Episode and MAIN keeps the person-first prose.
- **Cen verification follow-up:** Run214's WIKI build had failed in `audit:site` because two new ledger entries omitted the required `files` array while supplying `source_files`. This was a ledger-schema failure before Astro compilation, not a Cen reader-code error. Added the five existing WIKI reader paths to the Cen entry's `files` array and `files: []` to the separate source-blocked media entry. The Cen entry is now `integrated_verified`; its two image attachments remain `source_blocked_uninspected`. WIKI ledger commit `0c61c488147c7ccc8837174504c2dbd69b8d756e` records the successful verification.
- **WIKI verification:** the schema-repair reader ancestor `d805d2441c392e35bad2958561b3abb927e7de51` passed Build run `46278985336` / job `141396611118`; GitHub Pages deployment run `46278985328` / deploy job `141396731960` succeeded with exact `pages_build_version=d805d2441c392e35bad2958561b3abb927e7de51`. The ledger status update is metadata-only and is being verified on its own descendant workflow.
- **Anti-starvation QOTD review:** `archive-miner-qotd-officers-20260824` checkpoint and cumulative site-candidates were reread directly at HEAD / consumed SHA `c51cd1914f65cb8ae65b850b1d0da85ffccb94ed`; Officers/Voice checkpoint also read. DyingFox/Gilli material remains integrated by its owner; Barista bouncer-form text remains with that owner; `IMG_9928.png` plus its source prompt and the native Officers/Voice ZIP remain source-blocked. No new delta or consumed-SHA advance.
- **Photo publication debt:** 28/28 named candidate files and 34/34 headings remain classified; 0 unrepresented file-level text-safe A/B candidates in that classified set; 2 cumulative handoffs (`site-candidates.md`, `site-candidates-hourly.md`) remain open. Distinct accepted A/B remainder remains unknown / not certified / not zero. Missing reply parents `835940038549569627` and `872535327926009928`, original-media access, Type-X/Mërcy context, winner-to-poster bridge `795646309440815114`, event visibility, and unsupported maker/capturer/featured credits remain held.
- **Consumption:** no miner `last_consumed_sha` advanced. Photo and QOTD branches were already consumed through their current HEADs; both remain `review_overdue` because publication/source queues are still open.

## Run 216 — 2026-11-29 — BACKROOM relationship repair

- **Full branch census:** 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`) across 51 tracked identities; 21 historical refs are absent remotely. All 30 active HEADs matched stored `last_seen_sha`; 0 new refs, 0 advanced refs, 0 stale SHA values. Five branches remain review-overdue: Photo Submissions, QOTD Officers, August Reunion, BACKROOM, and Main HQ. No miner branch was merged.
- **Assigned BACKROOM branch:** `archive-miner/backroom-deals-2026-08-24` remained at HEAD / `last_seen_sha` / `last_consumed_sha` `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Checkpoint-first review covered Pass23's checkpoint, findings, receipts, and site candidates. No miner delta; no consumed-SHA advance.
- **New reader material:** Pass23 R23-03 (2021-02-21 Wall) was missing from the existing Korea/Woohyuk thread: Woohyuk offers the room a lifeguard; KOREA answers `Coming from captain save a hoe himself~`. It now sits ahead of the already-published June 25 Ren `expose him pls` and July 15 WALTZ account-staging caption. R23-01 supplies the public WALTZ partner rule; R23-02 is the July 15 caption; R23-04 is the June 25 summons. R23-05's witness-top-up exchange was already in Woohyuk's MAIN/WIKI Petty Crimes and was not duplicated. The WALTZ image `image0-777779923831f8dc.jpg` remains uninspected; no Dark/Light visual assignment, account-authorization claim, romance inference, or image credits were added.
- **MAIN reader:** `src/content/people/korea-milk.md`; commit `31be68793a6bfcb71e84814b2611cc0571319393`. Production workflow run `46280181633`, job `141400346365`, succeeded; its exact live-commit marker matched the reader commit. Deployment URL reported by the workflow: `https://95fefddc.underlords.pages.dev`.
- **WIKI reader:** `src/data/dossier-snapshots/korea.md` and `src/data/integrator-episodes.ts`; reader commit `fa0c31c012fe407dec385769afdab628b7ac460a`. Build run `46280184523` / job `141400354866` succeeded. Pages deployment run `46280184449` / deploy job `141400477461` succeeded with exact `pages_build_version=fa0c31c012fe407dec385769afdab628b7ac460a`.
- **WIKI ledger:** added `backroom-pass23-korea-woohyuk-february-lifeguard-roast` to `ops/site-integration-ledger.json` at commit `e4a320aed2da78f31a91ccff72ace5892adc5c53`. Ledger build run `46280649969` / job `141401811648` succeeded; Pages run `46280649980` / deploy job `141401944657` succeeded with exact `pages_build_version=e4a320aed2da78f31a91ccff72ace5892adc5c53`. Live WIKI URL: `https://bossmugen.github.io/underlords-wiki/`.
- **Duplicates reconciled:** the Tumbleweed `Underlords Organisation Update` is already folded into Anthos's MAIN biography and a WIKI Episode; Feli's `O and P is CLOSE` line is already in both person pages; Hishiro's student/video-material detail is already in both readers; Shimoko already has MAIN and WIKI Cast coverage. No duplicate prose was added.
- **Held:** officers-only officer-room/JAG governance and consent material remains out of public copy; Pass24/Pass26 visual objects and the Pass23 WALTZ image remain uninspected. No private officers-only deliberation or unsupported media attribution was published.
- **Anti-starvation:** `archive-miner/aug-2026-living-ensemble-hourly` checkpoint plus Run28 findings/receipts/site-candidates were reread; Momo/Anansa/Fire Legacy material remains represented and with its assigned owner, with 27 file-level handoffs still open. `archive-miner/club-only-2021-2026-hourly` checkpoint, findings, receipts, and site candidates were reread; eleven locked A/B findings retain their owners, and later target-room retrieval remains blocked by 2020-biased source locality. `archive-miner-clubonly-2020-hourly` checkpoint reread; Danny, Carlene, and B-chan remain thin but usable rails, while Feli↔Mugs remains unresolved. No raw archive was re-mined and no consumed SHA advanced on these branches.
- **Remaining BACKROOM work:** 45/60 file-level handoffs are now explicitly reviewed/referenced; 15 remain unreferenced/unreviewed. This is file-level accounting only; distinct accepted A/B remainder remains unknown / not certified / not zero. The family remains open and review-overdue; one new scene does not close it.
- **Cen verification reconciliation:** Run215's Cen reader repair is now verified on both live surfaces; the WIKI ledger already marks the text profile `integrated_verified`. The two original image attachments remain `source_blocked_uninspected`.


## Run 217 — 2026-11-29 — Photo Submissions completeness boundary

- **Full MAIN miner census:** 30 active refs (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked identities, 21 historical refs absent remotely, 0 new active refs, 0 missing state entries, 0 active SHA mismatches. Five overdue branches remain: Photo Submissions, QOTD Officers, August Reunion, BACKROOM, and Main HQ.
- **Assigned Photo branch:** `archive-miner-photo-submissions-2021`, HEAD / `last_seen_sha` / `last_consumed_sha` `d45d441feca0110e9495f49b13df9666982bb45c`. Read `checkpoint.md` first, then both cumulative handoffs, `integration-state.md`, the October 30 exhausted handoff, and the persistent publication inventory. No branch delta; no consumed-SHA advance.
- **Photo candidate accounting:** 28/28 named candidate files classified; 34/34 cumulative headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B; 2 cumulative handoffs remain open; distinct accepted A/B remainder remains **unknown / not certified / not zero**. Keep the family `pending_publication / review_overdue`; do not mark it exhausted.
- **Cross-surface check:** MAIN Kuki, HamitteY, LEXI, Laila, and Miihi pages retain their Photo-era scenes/chronology. WIKI Kuki's `juicy-cookie-crop-editor-paradox-2021` Episode and the HamitteY, LEXI, Laila, and Miihi dossiers retain the structured counterpart. The Kuki copy consolidation from Run215 remains present; no new MAIN/WIKI reader edit or duplicate Episode was needed.
- **Photo holds:** winner→poster bridge `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; uninspected original media `835598011547516950` / `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; unresolved `🤳｜ul-photoshoot-event` audience/visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits. No pixels or unsupported credits were published.
- **Additional QOTD / Officers review:** `archive-miner-qotd-officers-20260824` at HEAD / consumed `c51cd1914f65cb8ae65b850b1d0da85ffccb94ed`; checkpoint, cumulative QOTD candidates, and Officers/Voice checkpoint reviewed. DyingFox remains with its existing owner; the Barista bouncer-form candidate remains assigned to the QOTD integrator; `IMG_9928.png` remains blocked pending pixels and source prompt; native Officers/Voice ZIP remains source-blocked. No reader edit or consumed-SHA advance.
- **Recovery continuity:** `archive-miner/club-only-2021-2026-hourly` checkpoint, site candidates, and open questions rechecked at consumed HEAD `e45fb11c9239e236231bb65645dfd0285bc0078b`; its eleven locked A/B findings retain their canonical owners and later target-room retrieval remains blocked by 2020-biased source locality. `archive-miner-clubonly-2020-hourly` checkpoint rechecked at consumed HEAD `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`; Danny/Carlene/B-chan remain with their assigned owner and Feli↔Mugs remains unresolved. No raw archives were re-mined.
- **MAIN live reader baseline:** production run [46280181633](https://github.com/bossmugen/underlords/actions/runs/46280181633), job `141400346365`, SUCCESS; exact live marker `31be68793a6bfcb71e84814b2611cc0571319393`. Current MAIN master before Run217 metadata is an archive-intake-only descendant; no public reader bytes changed.
- **WIKI baseline before this state append:** build [46280804173](https://github.com/bossmugen/underlords-wiki/actions/runs/46280804173) SUCCESS; Pages deployment [46280803809](https://github.com/bossmugen/underlords-wiki/actions/runs/46280803809) SUCCESS with `preview: false` and exact `pages_build_version=52bf69926c9093aa31550fe5e11d8cd6b8598fa4`. This Run217 state append will be verified by its own descendant build/Pages deployment.
- **Publication / consumption:** no new finding integrated, no new duplicate combined, no reader path changed, no miner consumed SHA advanced, and nothing was published to only one surface. The WIKI ledger was not changed because no new WIKI-owned candidate was accepted.


## Run 218 — 2026-11-29 — BACKROOM MAFIA closing-day episode repair

- **Full MAIN branch census:** 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked identities, 21 historical refs absent remotely, 0 new refs, 0 missing branch-state entries, 0 active SHA mismatches. Five branches remain review-overdue: Photo Submissions, QOTD Officers, August Reunion, BACKROOM, and Main HQ. No miner branch was merged.
- **Assigned BACKROOM branch:** `archive-miner/backroom-deals-2026-08-24` remains at HEAD / `last_seen_sha` / `last_consumed_sha` `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Checkpoint-first review revisited Pass17 candidate 3: Mugen's April 25, 2021 `i posted the wrong photo ;w;` (receipt `836093321813164052`). Exact source files: `site-candidates-pass-17.md`, `findings-pass-17.md`, `receipts-pass-17.md` under `archive-intake/chat-2026-08-24-backroom-batch-miner/`.
- **MAIN comparison:** `src/content/people/mugen.md` already folds the admission into her Photoshoot/visual-self-presentation story; no MAIN reader change. The current production reader baseline remains `31be68793a6bfcb71e84814b2611cc0571319393` (Run217 production check).
- **WIKI comparison/change:** `src/data/dossier-snapshots/mugen.md` already has the Cast claim. The missing structured scene was the existing Episode `gilli-anthos-mafia-photoshoot-crop-qc-2021`; `src/data/integrator-episodes.ts` now adds Mugen's separate upload mistake and adds her to the Episode cast. This is not presented as a crop violation; the message gives no reason for the wrong upload. No image attribution was added.
- **WIKI reader verification:** reader commit [`190a707d87cb1fcf5caf809e9c6d6701928aa6be`](https://github.com/bossmugen/underlords-wiki/commit/190a707d87cb1fcf5caf809e9c6d6701928aa6be); build [`46285114326`](https://github.com/bossmugen/underlords-wiki/actions/runs/46285114326) SUCCESS, build job `141415867090`; Pages deployment [`46285114323`](https://github.com/bossmugen/underlords-wiki/actions/runs/46285114323) SUCCESS, deploy job `141416014384`, report job `141416087058`, `preview: false`, exact `pages_build_version=190a707d87cb1fcf5caf809e9c6d6701928aa6be`. Live WIKI URL: https://bossmugen.github.io/underlords-wiki/.
- **Duplicates combined / already covered:** Pass24 ShiyaX/DarkAsrai text is already in MAIN and WIKI Cast; Pass25 Tofu/Syv/Ghost material is already folded into both person pages; Pass26 Nhou's `Nhouwu + duck` and Yoza's STALKER context are already represented in MAIN and WIKI; Pass59 Kahoot/Nelph and Pass60 Ephxs/account-bridge details were already present; Pass61 Candy WINTER and Panda/Eos WALTZ are already integrated. No duplicate prose was added.
- **Held:** Pass53/54 officer-room role/governance material and Pass56 decommissioning deliberation remain private/officers-only and are not public. Pass24/26 media objects and the Pass23 WALTZ image remain uninspected; no maker/capturer/featured-person credits are inferred. The `Sewer Ten` final poster and direct War Room raw access remain open source/retrieval holes.
- **Additional branch reviews:** `archive-miner/club-only-2021-2026-hourly` checkpoint and all referenced handoffs re-read at consumed HEAD `e45fb11c9239e236231bb65645dfd0285bc0078b`; its eleven locked A/B findings remain with their owners, and later target-room retrieval is still blocked by 2020-biased source locality. `archive-miner-clubonly-2020-hourly` checkpoint and latest Danny/Carlene/B-chan handoffs re-read at consumed HEAD `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`; no new delta, other integrator retains publication ownership, and Feli↔Mugs remains unresolved. QOTD/Officers checkpoint and latest DyingFox/Rummy handoffs re-read at consumed HEAD `c51cd1914f65cb8ae65b850b1d0da85ffccb94ed`; DyingFox is already integrated by its owner, and native Officers/Voice ZIP remains source-blocked.
- **BACKROOM remaining work:** 15 file-level handoffs remain unreferenced/unreviewed; distinct accepted A/B candidate remainder remains **unknown / not certified / not zero**. The family remains open and review-overdue; this one Episode repair does not close it. The separate Photo cumulative handoffs remain with their assigned integrator.
- **Consumption:** no miner `last_consumed_sha` advanced. Full census refreshed `last_seen_sha` for all 30 active branches; 4 branches had `last_reviewed_at` updated. No raw archives were re-mined.

## Run 219 — 2026-11-29 — AUGUST REUNION + MAIN HQ

- Full MAIN-repository branch census: 138 total refs across three pages; 30 active miner refs (26 slash, 4 hyphen); 51 tracked branch identities; 21 historical refs absent; no new refs, missing state entries, or active SHA mismatches. Five branches remain review-overdue: Photo Submissions, QOTD/Officers, August Reunion, Backroom, and Main HQ.
- Main HQ branch reviewed directly at HEAD e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c. Checkpoint, integration-state, 2026-08-25 17:58 site-candidate, receipt delta, findings, and open-question delta read. New scene: April 23, 2021 Wall exchange — Ren calls Anthos the solution (835224782353596426), Ansun expands it to the Father/Son/Macarena (835224913312481369), and Anthos answers with :spoopytim4: (835225023446122508). Treat it as a standalone scene; no direct callback to the September 2020 We all anthos / Inner Anthos chain is asserted.
- MAIN biography changed at src/content/people/anthos.md, reader commit e77674c28fe69a34b567ec78dc48d25939fdacc5. Cloudflare production workflow 46286453368 / job 141420073166 succeeded and confirmed the live marker matched the reader commit.
- WIKI Cast biography already contained the scene in its structured 2021 section. To avoid duplicating prose, this run added a source-backed claim to src/data/dossier-snapshots/anthos.md and Ansun's line to the Mouth Crimes quote index in src/data/wiki.ts. WIKI reader commit c1c9b966535c775233dd00053d44d11abef7bccf.
- WIKI Astro build 46286459218 / job 141420092606 succeeded. GitHub Pages deployment 46286459269 succeeded (build job 141420123362, deploy job 141420260032, report job 141420328235); exact pages_build_version c1c9b966535c775233dd00053d44d11abef7bccf. Live URL: https://bossmugen.github.io/underlords-wiki/.
- No one-exchange Episode was created; this is a quote/scene, not a multi-scene arc. The WIKI dossier claim stores the source IDs and the unresolved callback boundary; the Mouth Crimes index makes the line searchable.
- August Reunion branch HEAD fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b: Run 17/18/24 sampled candidates compared against both readers; they were already represented, so no duplicate publication. 26 file-level handoffs remain.
- Club-Only 2021–2026 branch HEAD e45fb11c9239e236231bb65645dfd0285bc0078b: checkpoint-first review; eleven locked A/B findings retain their canonical owners; later target-room retrieval remains blocked by target-file locality and 2020-biased chunks. No raw archive was re-mined and no public edit was made because this is a separate publication family with another assigned owner.
- Consumed-SHA updates: none; all reviewed branch HEADs already equalled last_consumed_sha. No miner branch was merged or cherry-picked.
- Publication inventory / branch-state updates: MAIN report and inventory commit 78e72ea8534a8c3864335b031f0af5e56b8e2c99; MAIN INTEGRATOR_BRANCH_STATE.json commit 7afc8f0ee7f9f93e6cfb36d8fdb35c243ff18c6d.
- Remaining assigned-family debt: August Reunion 26 file-level handoffs; Main HQ 28 file-level handoffs; accepted A/B remainder unknown / not certified / not zero. Original media, Pebble identity, Gabu Health Mafia, Mugen/Sye Plutonian exact-ID, and Namo GIF items remain individually blocked.


## Run223 — 2026-11-29 — BACKROOM Pass49: Corpse.Inc canonical MAIN lore owner

- **Branch census:** 30 active miner branches (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked identities, 21 historical refs absent remotely, no newly discovered/missing/stale/advanced refs. Five remain review-overdue: Photo Submissions, QOTD Officers, August Reunion, BACKROOM, and Main HQ.
- **Assigned quarry:** `archive-miner/backroom-deals-2026-08-24`, HEAD/consumed SHA `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Read the branch checkpoint first, then Pass49 and Pass35 handoffs and the existing reader owners. The branch has no new delta; its consumed SHA was already current and did not advance.
- **New reader repair — MAIN only:** Pass49's Corpse.Inc family had person-level references in Mugen/Ren/Pride/Zoshaa biographies and WIKI already had separate structured Episodes, but MAIN had no canonical lore-index owner. Added `tropes/corpse-inc` in `src/content/records-tropes.json`, route `/tropes/corpse-inc`. It distinguishes Mugen's lost in-game corpse from Pride's separate lost-body story, and includes Zoshaa's earlier advanced-bento retrieval bargain. No images or private-channel material used.
- **Source:** `archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-49.md`, `site-candidates-pass-49.md`, `findings-pass-49.md`, `receipts-pass-49.md`, `rabbit-holes-pass-49.md`. Receipts: `858064680127037481`, `858064810973724702`, `858064887895687178`, `858065134545928192`, `773639369633431632`, `773639451456831569`, `773639556544331856`, `773639584143376394`, `750406681149833337`.
- **MAIN verification:** reader commit `6349c8db02190c25f7c0768fa34aab94f7db1150`; production build/deploy run `46293266804`, job `141441442647`, success; workflow's exact-master live-marker check passed. Live URL: `https://underlords.pages.dev/tropes/corpse-inc`.
- **WIKI comparison:** no WIKI reader edit. `src/data/integrator-episodes.ts` already owns separate Mugen-loss and Pride-loss Episodes; the Mugen and Pride cases remain distinct. Current WIKI main head before this state update: `3150c6c793f599c26a4b413df35c900a4539d509`; latest build `46292185734` and Pages preview/deploy run `46292185689` both succeeded on that head.
- **Additional anti-starvation reviews:** Club-Only 2021–2026 branch `e45fb11c9239e236231bb65645dfd0285bc0078b`: checkpoint, findings, site candidates, receipts, rabbit holes, and open questions reviewed; 11 locked A/B findings retain their existing owners; later target-room retrieval remains 2020-biased. QOTD/Officers branch `c51cd1914f65cb8ae65b850b1d0da85ffccb94ed`: Officers/Voice and QOTD checkpoints plus latest DyingFox handoff reviewed; DyingFox material is already integrated by its owner; native Officers/Voice ZIP remains source-blocked. Neither branch had a new delta; no consumed SHA advanced.
- **Dedupes:** Pass35 Ren/Tae `ma bestie` / `POST ALL IT YOU WONT` is already in MAIN Tae and WIKI Tae; Pass59 Kahoot already has MAIN event and WIKI Episode owners; Pass54 Amexistir is already on both surfaces; Pass56's private decision chain remains withheld. No duplicate reader prose added.
- **BACKROOM remainder:** the latest reconciled file-level count is **56/60 dispositioned; 4 remain**. Four candidate-level holds remain: Pass51/52 Cen original media (receipts `896927530597097533`, `900473087999496212`; attachments `896927530269966366`, `900473087735234560`); Pass35 Celeana trigger image (receipts `850499110141558814`, `850498788299636747`); Pass35 Hami price mechanic (receipts `994941235829678110`, `995007992120496208`, `995129902749728908`); Pass35 Tae roach screenshot (receipts `870839877246275625`, `870839877002993684`). The Pass58 Akariel/Zyrcant identity conflict remains held separately with distinct dossiers; no identity merge. Distinct accepted A/B remainder remains unknown/not certified/not zero.
- **Publication choice:** MAIN receives the richer canonical lore owner; WIKI keeps its structured Episode records. No identical prose mirrored. No miner SHA advanced.



## 2026-11-29 — Photo Submissions cross-surface verification (MAIN integrator run 222)

- **MAIN reader repair:** src/content/people/valantina.md folds the eight beehive_k_hugss reactions and Gilli's next-morning “SUBMISSIONS CLOSE IN 3HRS!!” / August 23 cutoff into Valantina's existing person-first story. Receipts: 879227238904647712, 879366584458698843, 879411671125352568.
- **MAIN build/deploy:** commit 969fb4030661fb8e93339d415ae9211ea413c116; Actions run 46293959062 / job 141443601599 SUCCESS; Cloudflare live marker matched the exact commit.
- **WIKI comparison:** popstar-deadline-moved-2021 in src/data/integrator-episodes.ts already contains the eight reactions and revised cutoff; src/data/dossier-snapshots/valantina.md carries the Cast chronology. No WIKI reader path changed; the same source is used as a biography beat on MAIN and a structured Episode on WIKI.
- **Ansun verification repair:** the October 4 NightLife pre-opening sequence is present in MAIN ansun.md / photo-submissions-overrides.ts and WIKI ansun dossier / ansun-nightlife-prelaunch-image-2021 Episode. The 09:05 post is POSTED BY Ansun only; its reference-image role is inferred from timing; no maker/capture/featured credit. Original binary remains uninspected.
- **WIKI live reader baseline:** main 944b7f495ebd341694aa32f974ce64c428e15b72; Astro build 46293862046 / job 141443296902 SUCCESS (657 pages, 26,588 internal references); Pages run 46293861961 / deploy job 141443434738 / report job 141443499234 SUCCESS; preview=false and pages_build_version matched 944b7f495ebd341694aa32f974ce64c428e15b72.
- **Photo family remains open:** 28/28 named candidate files classified; 34/34 headings dispositioned (14 reader-covered / 16 workflow-verified / 3 source/provenance-blocked / 1 superseded); 0 unrepresented file-level text-safe A/B; 2 aggregate handoffs remain open; distinct accepted A/B remainder unknown / not certified / not zero. Keep photo-cumulative-handoffs-open-run163 pending_publication; do not advance the Photo consumed SHA.
- **Held:** January winner/poster bridge 795646309440815114; missing reply parents 835940038549569627 / 872535327926009928; uninspected media 835598011547516950 / 850373606083919892; Type-X 897041554089332737; Mërcy 907472763281887304; event-channel visibility and unsupported image credits.
- **Consumption:** no miner last_consumed_sha advanced. Club-Only 2021–2026, QOTD/Officers, and Club-Only 2020 were checkpoint-first reviewed through already-consumed heads; no new public-safe delta.


## Run 228 — 2026-11-29 — Photo Submissions / Syv SCARY caption

- MAIN `src/content/people/syv.md` received the person-first copy repair: the SCARY caption was folded into the existing “SHE CAN LURK AND STILL BE LOVED” story; the duplicate Petty Crimes retelling and repeated Ren/QOTD paragraph were removed. Source candidate `site-candidate-2026-08-25-1345-syv-scary-darkness.md`; receipts `850889189578768415` and `900109479109095494`.
- MAIN reader commit `0c37fb798fe5dc74a88887e985b27a76bddb28b2`; production run `46301740919` / job `141467958076` succeeded. Astro built 305 pages; 10,466 internal hrefs passed; Cloudflare live marker matched exact commit.
- WIKI Cast `src/data/dossier-snapshots/syv.md` and Episode `sarabunny-beach-syveon-scary-2021` already held the structured scene. The WIKI's later SCARY opening-day Episode update includes Ghostt's same-day caption contrast. No WIKI reader prose was duplicated or changed.
- WIKI current Pages version before this state entry: `958eb001170dde78fa5de85a27bb26e92fc72418`; Build `46301503704` / job `141467221758`, Pages `46301503688` / deploy job `141467378483`, report job `141467445516`; success, `preview=false`, exact Pages build version matched. This new state entry is recorded separately in `integration-state/run-228-2026-11-29-photo-syv-scary-caption-copy-repair.md`.
- Photo family remains `pending_publication`: 28/28 named candidate files classified; 34/34 cumulative headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B; 2 aggregate handoffs open; accepted A/B remainder unknown / not certified / not zero. No consumed-SHA advance.
- Full census: 30 active miner refs (26 slash, 4 hyphen), 51 tracked identities, 21 historical refs absent, 0 new refs, 0 SHA mismatches, 0 missing entries. Five overdue families remain: Photo, QOTD/Officers, August Reunion/Living Ensemble, BACKROOM, Main HQ.
- Anti-starvation reviews: QOTD/Officers, Club-Only 2021–2026, Club-Only 2020. No new deltas. QOTD aggregate count/native Officers ZIP/IMG_9928 remain blocked; Club-Only later target-room locality, missing `.z02–.z07` volumes, and Feli↔Mugs remain unresolved.
- Consumed SHA updates: none. WIKI reader paths changed: none; WIKI state/ledger only.

- Run228 WIKI ledger validation follow-up: build on `6ddc0578d3d4b025ea82e93c3a258ab20ccf6c6c` failed because the `files` field included an `#episode` fragment. Corrected to real repository paths and the canonical Episode ID/route in ledger commits `069bdebb6c74b46b293cd7bd3d0fbfad2eaee4b0` and `43069c5443dd688de0581bdcfa3cb40b515a6b29`. Final WIKI build `46302533821` / job `141470461278` and Pages deployment `46302533862` / job `141470602734` succeeded; `preview=false`; exact Pages build version `43069c54`. This was metadata-only; no WIKI reader content changed.


## Run 230 — 2026-11-29 — Main HQ / August Reunion repair

See [`integration-state/run-230-2026-11-29-main-hq-slice-consent-gabu.md`](integration-state/run-230-2026-11-29-main-hq-slice-consent-gabu.md) for source files, receipt IDs, cross-surface decisions, build/deploy run IDs, and remaining candidate counts.

Gabu's October 26, 2020 Alabama/Tumbleweed callback is now a structured WIKI Cast claim and a callback in the existing Tumbleweed Episode, Alabama Running Gag, and Quotes. MAIN carries the person-first biography and Running Bits story. The 06:45 Slice photo consent/removal rule was intentionally MAIN-only: WIKI's existing Slice location dossier already carries the exact three-part boundary. Snow and Baby Lyssa from the 05:45 handoff, and ShiyaX from the 06:45 handoff, were already represented; no duplicate prose was added.

The prior Gabu pending-verification item was missing from both current readers and is now repaired. The separate Alabama image attachment remains individually source-blocked because its binary is absent from the miner branch tree and no Reply edge connects it to the label. Rooks's target and ShiyaX's Koi identity remain unresolved; no literal relationship is inferred.

MAIN production: reader commit `6af9c1fb52a7fe31599b1e5021ca4a51346a6110`, workflow `46305096914` / job `141478515902`, exact live marker success. WIKI: reader commit `9bf6a0422dd467c4573b6a8b9f9a48d8b666e0f1`, build `46305521798` / job `141479851764`, Pages deploy `46305521868` / job `141480003665`, exact `pages_build_version` success.

Full census: 30 active miner refs (26 slash, 4 hyphen), 51 tracked identities, 21 historical refs absent remotely, no new or advanced active heads. No consumed SHA advanced. Five overdue families remain. August has 26 file-level handoffs remaining; Main HQ has 26. Distinct accepted A/B remainder is unknown / not certified / not zero.


## Run235 — 2026-11-29 — BACKROOM publication-debt reconciliation

The Pass35 Hamcito price-list sequel is now fully verified: MAIN reader `96ae8e8e6ef8088eeb10b6402005d723693cfb1e` is included in exact Cloudflare live commit `772cd575d6ccf0505635e6b8a2f690056af8c83c` (workflow 46314088965 / job 141506857335); WIKI reader `b3d204e860e2f78d9790cd640e65e9db9da88c60` is included in exact Pages version `2e9f086398216e08c9f7895dfde4a13704c07c69` (build 46314519917, deploy 46314519919, preview=false). WIKI's missing integration-ledger entry has been added. No reader copy changed.

Pass60 Moments Side Door and Pass61 Panda/Eos + Candy text-safe material were checked against current MAIN people pages and WIKI Cast/Episode owners; all were already integrated. The WIKI Episode `moments-submission-side-door-2021` remains the structured incident owner; MAIN keeps person-specific story in Ephxs, Reiinnaa, BobaReii, Panda, and Candy biographies. Attachments remain uninspected.

QOTD/Officers checkpoint-first review confirms DyingFox's September 6 handoff is already in both reader biographies; native Officers/Voice remains source-blocked. Club-Only 2021–2026 and 2020 checkpoints were reread; no new deltas. No consumed SHA advanced. BACKROOM remains review_overdue / pending_reconciliation; accepted A/B remainder remains unknown / not certified / not zero.


## Run235 follow-up — Pass59 Nelph / Win or Lose four-minute callout

The MAIN biography now folds Nelph's October 23, 2021 four-minute `Win or Lose` warning at Luxury Cruise into her existing action-first announcement story. Source: BACKROOM Pass59 `site-candidates-pass-59.md#Nelph / Nelphie thin profile`; receipt `901635188013035520`.

The WIKI Cast dossier already carried this same claim, so no duplicate WIKI reader prose or separate episode was added. The broader Kahoot chronology and August spelling-code fiasco remain with the existing WIKI Episode `ul-kahoot-2021-three-rounds` and MAIN `events/kahoot`.

MAIN reader commit `cd3a94574044e44f56a770bee6e9da7de57ce04a` passed exact Cloudflare production verification (workflow 46316488563 / job 141514438237; live marker matched). WIKI's current Pages version `2089ff34fe17855b90eaacf400445a54399353df` already includes the Nelph Cast claim (build 46316106864, preview=false deployment 46316106869). The WIKI integration ledger now records this complementary surface use.


## Run237 — 2026-11-29 — BACKROOM privacy / duplicate reconciliation

The assigned BACKROOM miner branch `archive-miner/backroom-deals-2026-08-24` was reviewed directly at HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Pass55 Shimoko and Pass57 Yoza/Qin-Mu are already represented in WIKI Cast dossiers; the public July 1 Club-Only announcement and July 2–3 aftermath are already represented by Episode `full-on-disbanding-announcement-2025`. No duplicate reader copy or new WIKI Episode was added.

Pass53 officer-room/staffing material, Pass55 JAG clauses, and Pass56 DR GAME HQ deliberation / Yassr officer onboarding are from explicitly officers-only sources and remain withheld. The Pass53 permission incident is not permission to republish the restricted room. Pass57 image attachments remain uninspected; no visual or creator/capturer/featured attribution is inferred.

No WIKI reader path changed. Current WIKI `main` reader build succeeded (run 46317099303 / job 141516430751); Pages deployment succeeded (run 46317099319 / job 141516582819, `preview=false`) with exact `pages_build_version` `fe1d174cf02d6e8fe4433b1f8cce74fda3b008cc`, matching the current main head at review time. The corresponding MAIN report is `archive-intake/INTEGRATION_FINAL_2026-11-29_RUN237_BACKROOM_PRIVACY_HOLD.md`.

The full miner census found 30 active refs (26 slash / 4 hyphen), 51 tracked identities, 21 historical refs absent, zero new/advanced/stale active heads, and five review-overdue branches. Club-Only 2021–2026 recovery and August Reunion checkpoint-first reviews found no new deltas. No consumed SHA advanced. BACKROOM remains `review_overdue / pending_reconciliation`; 57/60 file-level handoffs are dispositioned, three candidate-level media holds remain, and accepted A/B remainder remains unknown / not certified / not zero. Separate Pass36 `IMG_8410.png` and the raw War Room ZIP remain source-blocked.


### Run237 recovery addendum — 2020 Club-Only

Also reread `archive-miner-clubonly-2020-hourly` at HEAD / `last_consumed_sha` `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`: checkpoint first, then the base and dated site-candidates, latest findings/receipts/rabbit-holes/people, and integration-state handoffs. Danny, Carlene, and B-chan remain thin-profile seeds with their existing publication owner; Feli↔Mugs Tumbleweed remains unresolved. No new delta, raw archive re-mining, WIKI reader write, or consumed-SHA advance.


## Run238 — 2026-11-29 — Main HQ Stripclub visitor entry in WIKI Domains

The 2026-08-25 10:45 Main HQ handoff contains Mugen's October 5, 2021 Wall caption: `Kitsune's deputy walks in, is greeted by strippers, hands over wallet.` The MAIN culture page already carries the full scene at `src/pages/lore/the-stripclub-was-an-org-chart.astro`; no duplicate MAIN copy was added. WIKI had no Stripclub card in its structured `locations` index, so `src/data/wiki.ts` now adds the `underlords-stripclub` Domain entry. The entry keeps the scene as house fiction, not literal sex work or a real payment.

- Source branch: `archive-miner/main-hq-hourly`, HEAD / last_seen / last_consumed `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c` (no branch delta; consumed SHA unchanged).
- Source handoffs: `checkpoint.md`, `site-candidates-2026-08-25-1045.md#Kitsune deputy wallet`, `hourly-findings-2026-08-25-1045.md`, `open-questions-2026-08-25-1045-delta.md`, and `receipt-index.md` (no matching row; the exact caption and attachment metadata are in the hourly findings).
- Receipt: Mugen's caption `894874684951248937`; attachment `894874684779298856` remains uninspected. No visual contents, maker, capturer, or featured subject are inferred.
- Other 10:45 candidates: Marian/Eos fake-household material and Nobu's `nube` / `nubecita` cloud joke were already covered on both surfaces. WOO/Nobu `TRAITOR` remains unresolved: the screenshot is uninspected and the cause/target are not established.
- MAIN live check: production commit `67d2e2ddfc86da590dd4607c7e2bb7467a1443c3`, workflow [46316852517](https://github.com/bossmugen/underlords/actions/runs/46316852517), job `141515594195`, success. The exact Stripclub source page exists at that live commit. Current MAIN master is a metadata-only descendant; comparison from production to current master lists only `archive-intake/*` paths.
- WIKI reader commit: `f211871cf4559e4570be34ea6c5a096805cc83eb`; changed path `src/data/wiki.ts`. Build [46319734749](https://github.com/bossmugen/underlords-wiki/actions/runs/46319734749), job `141524814198`, success. Pages deployment [46319734734](https://github.com/bossmugen/underlords-wiki/actions/runs/46319734734), deploy job `141524947112`, report job `141525011752`, success with `preview=false` and exact `pages_build_version=f211871cf4559e4570be34ea6c5a096805cc83eb` at https://bossmugen.github.io/underlords-wiki/.
- Surface split: WIKI-only location index addition because MAIN already had the full culture scene; no duplicate Episode or mirrored prose.
- File-level backlog after dispositioning this handoff: August Reunion `26`; Main HQ `23` of `47`. Combined handoff files remaining: `49`. Distinct accepted A/B candidate remainder remains `unknown / not certified / not zero`; neither family is exhausted.
- Full census: 30 active refs (26 slash / 4 hyphen), 51 tracked identities, 21 historical refs absent, 0 new / advanced / stale active heads, 5 overdue. No miner consumed SHA advanced because reviewed branch HEADs already equalled their consumed SHAs.

## Run 240 — 2026-11-29 — Slide Into DMs cross-surface integration

- **Source family:** August Reunion, branch `archive-miner/aug-2026-living-ensemble-hourly`, HEAD / last_seen / last_consumed `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`. Checkpoint-first review; the Run13 handoff is an older accepted candidate, not a new branch delta.
- **Exact source handoffs:** `hourly-2026-08-26-run13-site-candidates.md`, `hourly-2026-08-26-run13-findings.md`, `hourly-2026-08-26-run13-receipts.md`, `hourly-2026-08-26-run13-rabbit-holes.md`.
- **Receipts:** Club Only `750388679264043120` (Ansun), `750395812588158999` (Anthos), `750395920809590894` (Anthos follow-up), `750396821381054617` (Mugen / Blake Griffin GIF); Wall `763531261053763615` (Rooks / animated `:SlideInDms:`); 2026 QOTD `1537894329438445679` (Ren); reunion stills `1537894660113178644` and `1537904483911213188` (Nobu / Anthos retrieval).
- **MAIN reader repair:** `src/content/people/mugen.md` now folds the September–October 2020 visual shorthand into the existing 2026 reunion retrieval scene; `src/content/records-tropes.json` adds `THE PHRASE GOT A BODY` under Running Bits. Backstage motif continuity is recorded in `UL_NATIVE_MOTIF_REGISTRY.md`. Commit `4456a273b7df78350c1b9e099b9ff511f32531c1`; production workflow [46322368673](https://github.com/bossmugen/underlords/actions/runs/46322368673), job `141533205633`, SUCCESS. Astro built 305 pages; source and built-output checks passed; 10,481 internal hrefs and 132 public person bodies verified; Cloudflare live marker matched the exact commit. The 37 missing local original-media targets were unrelated; this text-only repair required no media binary.
- **WIKI comparison:** `src/data/integrator-episodes.ts#slide-into-dms-six-year-callback` already contained the structured 2020→2026 Episode, including Ansun, Anthos, Mugen, Rooks, Ren and Nobu. No WIKI reader path changed and no duplicate Cast/Episode prose was added. The WIKI uses the source as a structured Episode; MAIN uses it as Mugen's lived story and a Running Bits motif.
- **Media / attribution boundaries:** the 2026 stills are visually matching to each other, not proven byte-identical to the 2020 GIFs or emoji asset. Mugen is sender/poster, not established creator or capturer; the featured person remains unidentified. No image binary was added.
- **Same-file dedupe:** the Run13 Tumbleweed resurfacing sub-item was already represented in MAIN Rummy and the WIKI Tumbleweed Episode; no duplicate.
- **Backlog:** August Reunion now has 25 of 27 file-level handoffs remaining; Main HQ has 23 of 47; combined 48. The distinct accepted A/B remainder remains unknown / not certified / not zero. Neither family is exhausted.
- **Other recovery:** Club-Only 2021–2026 and Club-Only 2020 checkpoint-first rereads found HEAD equal to last_consumed_sha; no new delta, no raw archive re-mined, no consumed-SHA advance. Their outstanding person/retrieval work remains with its existing owner.
- **Census:** 138 repository refs; 30 active miner branches (26 slash-style, 4 hyphen-style); 51 tracked identities, 21 historical refs absent remotely; 0 new, 0 advanced, 0 stale last_seen_sha; 0 pending-review; 5 overdue: Photo Submissions, QOTD Officers, August Reunion, Backroom Deals, Main HQ. No miner branch merged.
- **Consumption:** no miner `last_consumed_sha` advanced. August and Main HQ remain `review_overdue` until their remaining candidate inventories are dispositioned; one published scene does not close either family.

- **WIKI metadata verification:** state/report commit `e9dc837a88d80358a407b19f31f561db5a9964fd` passed Astro build [46322720715](https://github.com/bossmugen/underlords-wiki/actions/runs/46322720715), job `141534369989`, SUCCESS; Pages deployment [46322720729](https://github.com/bossmugen/underlords-wiki/actions/runs/46322720729), build job `141534370103`, deploy job `141534526017`, report job `141534595254`, SUCCESS, `preview=false`, exact `pages_build_version=e9dc837a88d80358a407b19f31f561db5a9964fd`. No WIKI reader path changed; the existing Episode remains live.


## Run 241 — 2026-11-29 — BACKROOM verification reconciliation

- **Assigned source family:** BACKROOM, branch `archive-miner/backroom-deals-2026-08-24`, HEAD / last_seen / last_consumed `9c143a7c146af4fc90de4b258bee1c848a2818a0`. The branch checkpoint and Pass 58–61 handoffs were reread directly; no branch delta and no consumed-SHA advance.
- **Verification repair — Hami / Noether:** the WIKI Cast dossier and Episode already contain the July 7–8 nickname, cooking-state pricing joke, and Anayss-attributed same-price ruling. Reader commit `b3d204e860e2f78d9790cd640e65e9db9da88c60` is included in exact production Pages version `4c2c16e13c042c90810f3775575fc9a970642df4`; build `46324494801`, Pages deploy `46324494850`, job `141540136585`, succeeded with `preview=false`. MAIN reader commit `96ae8e8e6ef8088eeb10b6402005d723693cfb1e` is included in Cloudflare live commit `9a0af675baed22af4f5f00e0d123ab08dcc2602d`; run `46324491183`, job `141540022538`, matched the exact live marker. The stale pending-verification record is closed; the game/price referent remains unresolved and Anayss remains the reporter of Hami's answer.
- **Ren ↔ Tae:** the July 2021 `ma bestie tae` / `POST ALL IT YOU WONT` exchange is already in MAIN's Ren and Tae biographies and WIKI's separate Cast dossier sections. MAIN commit `4bab51d55b4271d8ceb628f40e5d3cf531cdb27a` and WIKI commit `02574e8809e6d7ccfef980abfce0d96fbde385c4` are ancestors of the same exact production versions. The WIKI ledger now records the Cast treatment; no Episode or copied prose was added.
- **Pass 58–61 novelty check:** Akariel/Zyrcant remain separate under the existing hard canon split; the conflicting account bridge stays backstage. Nelph's Win-or-Lose callout, Moments side-door sequence, Candy WINTER, and Panda/Eos WALTZ are already represented. No next text-safe A/B candidate was missing from either reader.
- **Concurrent reader update, other owner:** while this pass was running, MAIN commit `9a0af675` added the June 2023 cute-emote invite bridge to Nelph's biography; WIKI commit `4c2c16e` added the same relationship detail to Nelph's Cast dossier. Both exact production deployments succeeded. This was not authored or duplicated by Run241; its source-ledger ownership remains with the concurrent integrator.
- **Reader changes by Run241:** none. MAIN remains the fuller person-first story; WIKI remains structured Cast/Episode reference. This run changes integration metadata only.
- **Remaining BACKROOM debt:** 57/60 file-level handoffs dispositioned; 3 remain, all exact-media holds: Cen original media (receipts `896927530597097533`, `900473087999496212`); Celeana trigger image (post/attachment `850499110141558814` / `850498788299636747`); Tae roach-casualty screenshot (post/attachment `870839877246275625` / `870839877002993684`). Separate blockers remain Pass36 `IMG_8410.png` (receipt `973675315169738804`) and the unavailable `6 war room.zip` bytes. Pass53/55/56 Officers Only/private HQ material remains withheld. Distinct accepted A/B remainder is still unknown, not certified, and not zero.
- **Census / anti-starvation:** 30 active miner refs (26 slash, 4 hyphen), 51 tracked identities, 21 historical refs absent, 138 remote branches total; 0 new, 0 advanced, 0 stale last_seen SHA; 5 review-overdue branches. QOTD Officers was the additional checkpoint-first anti-starvation review; its HEAD equals consumed SHA. No miner branch was merged.
- **Production at review time:** MAIN exact live marker `9a0af675baed22af4f5f00e0d123ab08dcc2602d`, run `46324491183`. WIKI exact production Pages version `4c2c16e13c042c90810f3775575fc9a970642df4`, run `46324494850`, `preview=false`. This Run241 WIKI metadata update is reader-neutral and will be checked by the ensuing Pages build/deploy.
- **Full run record:** MAIN `archive-intake/INTEGRATION_FINAL_2026-11-29_RUN241_BACKROOM_VERIFICATION_RECONCILIATION.md`.


## Run241 — Main HQ / Nelph's cute-emote invite (2026-11-29)

- Full census: 138 remote branches; 30 active miners (26 slash-style, 4 hyphen-style); 51 tracked identities; 21 historical refs absent; 0 new/advanced/stale heads; 5 overdue branches.
- Reviewed `archive-miner/main-hq-hourly` at `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`, `archive-miner/aug-2026-living-ensemble-hourly` at `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`, and both Club-Only recovery branches at their already-consumed heads. No consumed SHA advanced.
- MAIN `src/content/people/nelph.md` and WIKI `src/data/dossier-snapshots/nelph.md` now carry the June 8, 2023 LuCiel cute-emote invite scene in complementary prose. Receipts: `1116563498915344495`, `1116563963447091280`.
- MAIN reader commit `9a0af675baed22af4f5f00e0d123ab08dcc2602d`; production workflow `46324491183` / job `141540022538`; exact live marker matched. WIKI reader commit / Pages version `4c2c16e13c042c90810f3775575fc9a970642df4`; build `46324494801`; Pages deploy `46324494850`, `preview=false`.
- Cookie startup and 2FA PSA were already covered. Mean Tree attachment `791286428838658048` and cookie-pitch image `911520687640948756` remain separately source-blocked; no image contents or credits inferred.
- Main HQ 22/47 file-level handoffs remain; August Reunion 26/27. Distinct accepted A/B remainder remains unknown/not certified/not zero. Neither family is closed.
- Detailed report: `integration-state/run-241-2026-11-29-main-hq-nelph-cute-emotes.md`.



## Run 243 — 2026-11-29 — BACKROOM verification reconciliation

- Assigned source family: BACKROOM, branch archive-miner/backroom-deals-2026-08-24, HEAD / last_seen / last_consumed 9c143a7c146af4fc90de4b258bee1c848a2818a0. The checkpoint and Pass 58–61 handoffs were reread directly; no branch delta and no consumed-SHA advance.
- Hami / Noether verification repair: WIKI reader commit b3d204e860e2f78d9790cd640e65e9db9da88c60 is included in exact production Pages version e1cbbfb683376cf07a2092f879bc7dad486d65e6; build 46325424263, Pages deploy 46325424237, job 141543161434, succeeded with preview=false. MAIN reader commit 96ae8e8e6ef8088eeb10b6402005d723693cfb1e is included in Cloudflare live commit c26270d948e6bbe7eda88e5756577ac19880f7b0; run 46325530868, job 141543309701, matched the exact live marker. The stale pending-verification record is closed; the game/price referent remains unresolved and Anayss remains the reporter of Hami's answer.
- Ren and Tae: the July 2021 ma bestie tae / POST ALL IT YOU WONT exchange is already in MAIN's Ren and Tae biographies and WIKI's separate Cast dossier sections. MAIN commit 4bab51d55b4271d8ceb628f40e5d3cf531cdb27a and WIKI commit 02574e8809e6d7ccfef980abfce0d96fbde385c4 are ancestors of the exact production versions. The WIKI ledger now records the Cast treatment; no Episode or copied prose was added.
- Pass 58–61 novelty check: Akariel and Zyrcant remain separate under the hard canon split; the conflicting account bridge stays backstage. Nelph's Win-or-Lose callout, Moments side-door sequence, Candy WINTER, and Panda/Eos WALTZ are already represented. No next text-safe A/B candidate was missing from either reader.
- Concurrent reader update, other owner: MAIN commit 9a0af675 added the June 2023 cute-emote invite bridge to Nelph's biography; WIKI commit 4c2c16e added the same relationship detail to Nelph's Cast dossier. Both are included in current production. The first MAIN metadata commit failed because /characters/nelph was incorrectly listed as a MAIN route; correction commit c26270d removed the WIKI-only route and the final MAIN workflow succeeded. Run243 did not author or duplicate the Nelph content.
- Reader changes by Run243: none. MAIN remains the fuller person-first story; WIKI remains structured Cast/Episode reference. This run changes integration metadata only.
- Remaining BACKROOM debt: 57/60 file-level handoffs dispositioned; 3 remain, all exact-media holds: Cen original media (receipts 896927530597097533, 900473087999496212); Celeana trigger image (post/attachment 850499110141558814 / 850498788299636747); Tae roach-casualty screenshot (post/attachment 870839877246275625 / 870839877002993684). Separate blockers remain Pass36 IMG_8410.png (receipt 973675315169738804) and the unavailable 6 war room.zip bytes. Pass53/55/56 Officers Only/private HQ material remains withheld. Distinct accepted A/B remainder is still unknown, not certified, and not zero.
- Census / anti-starvation: 30 active miner refs (26 slash, 4 hyphen), 51 tracked identities, 21 historical refs absent, 138 remote branches total; 0 new, 0 advanced, 0 stale last_seen SHA; 5 review-overdue branches. QOTD Officers was the additional checkpoint-first anti-starvation review; its HEAD equals consumed SHA. No miner branch was merged.
- Production at review time: MAIN exact live marker c26270d948e6bbe7eda88e5756577ac19880f7b0, run 46325530868. WIKI exact production Pages version e1cbbfb683376cf07a2092f879bc7dad486d65e6, run 46325424237, preview=false. This Run243 WIKI metadata update is reader-neutral and will be checked by the ensuing Pages build/deploy.
- Full run record: MAIN archive-intake/INTEGRATION_FINAL_2026-11-29_RUN243_BACKROOM_VERIFICATION_RECONCILIATION.md.


### Run243 WIKI post-check — 2026-11-29

The Run243 WIKI metadata/report commit 38cfca9b705d20d677cbffbc6eac2538578ccb49 passed Build Underlords Wiki run 46325904418 and Pages deployment run 46325904439, deploy job 141544606311, report job 141544679573. The deployment log reports preview=false and exact pages_build_version 38cfca9b705d20d677cbffbc6eac2538578ccb49. The metadata update is live; no reader paths changed. The Hami and Ren/Tae ledger entries now reference this exact Pages version. The current MAIN live marker at this check was c26270d948e6bbe7eda88e5756577ac19880f7b0 (run 46325530868/job 141543309701).


### Run244 — 2026-11-29 — Dean dream arc / WIKI safety correction

- Source: `archive-miner/club-only-2021-2026-hourly`, `archive-intake/club-only-2021-2026-longitudinal-20260819-1857/site-candidates.md#SC-005` (“Dean's Underlords dreams / proto-fanfic”), supported by `deep-mining-findings.md` and `deep-mining-receipts.md`.
- Safe receipt IDs: `796041775176876082`, `796047928376426547`, `809828559052341289`, `809829159412695120`, `809829431660249109`, `809829588615561218`, `809829716914864140`, `809830531688693860`.
- WIKI reader paths changed: `src/data/dossier-snapshots/dean.md` (structured Anthos relationship note, claim, related-person link, and backstage age/safety lock) and `src/data/wiki.ts#dean-involuntary-fanfic` (expanded existing Episode; removed sexualized outfit/pole-dancing details). MAIN's fuller person-first biography is `src/content/people/dean.md`.
- Dean's 2020 onboarding establishes an underage category and no safe later age chronology is established, so sexualized dream details remain excluded. The dream is not a literal event; “baby Underlords” remains dream/joke language, not biological-family canon.
- MAIN reader commit `3ca4e2332383ad3f29408cef457a5df274d342e6`: production workflow [46327934077](https://github.com/bossmugen/underlords/actions/runs/46327934077), job `141551009131`, success; exact live marker matched.
- WIKI reader commit `c7172dc15e21c44c0b487624b9f2ead3237dd34a`: build [46327937200](https://github.com/bossmugen/underlords-wiki/actions/runs/46327937200), job `141551001130`, success; Pages deployment [46327937139](https://github.com/bossmugen/underlords-wiki/actions/runs/46327937139), deploy job `141551131453`, report job `141551210151`, success, `preview=false`, exact `pages_build_version=c7172dc15e21c44c0b487624b9f2ead3237dd34a`.
- BACKROOM was checked first and remains open: 57/60 file-level handoffs dispositioned; 3 exact-media holds (Cen, Celeana, Tae), separate Pass36 `IMG_8410.png`, unavailable `6 war room.zip` bytes, and accepted A/B remainder unknown/not certified/not zero. No new BACKROOM text candidate was safe to publish.
- Full branch census: 30 active miner refs (26 slash / 4 hyphen), 51 tracked identities, 21 historical refs missing remotely, 0 new/advanced/stale; 4 pending-publication branches, 1 pending-reconciliation BACKROOM, 0 pending verification, 5 review-overdue.
- Club-Only 2020 recovery also reviewed; Danny/Carlene/B-chan remain with their existing publication owner; Feli↔Mugs remains unresolved. No miner `last_consumed_sha` advanced.


### Run245 — 2026-11-29 — Photo Submissions: Laila's WIKI Cast biography

- Primary source branch: `archive-miner-photo-submissions-2021`, HEAD / consumed frontier `d45d441feca0110e9495f49b13df9666982bb45c`. Read `checkpoint.md` first, then the 00:10 findings, receipts, rabbit holes, people-index addendum, both aggregate site-candidate handoffs, the Laila / early-repeat candidate files, incident index, receipt index, manifest, open questions, integration state, and dated handoffs. The 00:10 HamitteY and early-repeat material was already present in MAIN; the early-repeat candidate's Laila portion had a WIKI presentation gap.
- Candidate family: `site-candidate-2026-08-27-0010-early-repeat-entry-context.md` and `site-candidate-2026-08-27-0010-hamittey-entry-to-flowers.md`, supported by `people-index-addendum-2026-08-27-0010.md` and `incident-index.md#LOVE-Round`.
- Laila receipts: `800197411184050256`, `800197418440327239`, `805686930972737556`, `812055517882613810`, `818481503155650623`. The stable account's Lobby welcome and LOVE / Lonely / Flowers posts are already resolved. No new identity, role, visual-style, maker, capturer, or depicted-person claim was added.
- MAIN: `src/content/people/laila.md` already has the fuller person-first biography; no MAIN reader edit was needed. The last exact MAIN production marker verified for Laila is `3ca4e2332383ad3f29408cef457a5df274d342e6`, workflow [46327934077](https://github.com/bossmugen/underlords/actions/runs/46327934077), job `141551009131`; its log confirms an exact live-marker match. A later concurrent master reader commit `ad08a4eea2c8d08232a186f42a642aa03399da39` changed `src/content/people/candy.md`. No Actions run/status for that commit was retrievable through the available GitHub interface, so the latest global MAIN production marker is not independently confirmed after it. That change belongs to the other integrator and was left untouched.
- WIKI gap found: the Cast entry, LOVE Episode, and `dossier-snapshots/laila.md` existed, but `resolveCharacterPageData` fell back to generic copy because no `character-bios*.ts` module supplied a rich Laila biography. This was a real reader-facing gap, not a missing source receipt.
- WIKI reader paths changed: `src/data/character-bios-run245-photo-laila.ts` (new structured biography), `src/data/character-page-data.ts` (Laila added to `richRequired`), and `src/data/dossier-snapshots/laila.md` (structured Cast/source note). Existing `src/data/cast-run1614-photo-submissions-early-entrants.ts` already lists Laila in archive-cast with Gilli as a relationship; existing `photoshoot-love-theme-announcement-2021` Episode already includes her. No duplicate Episode was added.
- WIKI reader commit: `5ab392d0185aaea2ccfb883868fe57ab54245352`. Build run [46329763199](https://github.com/bossmugen/underlords-wiki/actions/runs/46329763199), job `141556634484`: success. Astro emitted `/characters/laila/index.html`; 657 pages built; built-site audit passed with 657 HTML files and 26,600 internal references. Commit statuses `wiki-build` and `wiki-preview` both succeeded; preview target is [the live WIKI](https://bossmugen.github.io/underlords-wiki/). The available Actions interface did not expose a separate `pages_build_version`, so no exact Pages build-version string is claimed.
- WIKI ledger update: `ops/site-integration-ledger.json` commit `3251884afa6ed172128f3ad1f874f0ec36ab3462`; Laila WIKI repair recorded as `integrated_verified` after the successful build and preview status. This is intentionally WIKI-only: MAIN already owned the richer person story; WIKI needed the structured Cast biography.
- Anti-starvation reviews: QOTD/Officers checkpoint-first plus the 13:43 candidate handoff; DyingFox's school/food/name biography is already integrated, no new A/B candidate; native Officers/Voice ZIP remains source-blocked and the aggregate count conflict remains unresolved. Club-Only 2021–2026 checkpoint, findings, receipts, rabbit holes, and site-candidates reviewed; all 11 A/B findings remain with existing owners and Dean SC-005 was already integrated in Run244. Club-Only 2020 checkpoint reread: Danny, Carlene, B-chan remain with the other publication owner; Feli↔Mugs remains unresolved. No raw archives re-mined.
- Full census: 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked identities, 21 historical refs absent remotely, 0 newly discovered, 0 stale/missing `last_seen_sha`; five review-overdue branches remain: Photo Submissions, QOTD/Officers, August Living Ensemble, Backroom Deals, Main HQ. Four pending-publication families and one pending-reconciliation family remain.
- Photo Submissions is not exhausted: 28/28 named candidate files classified; 34/34 cumulative headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); zero unrepresented file-level text-safe A/B candidates in that classified set; two cumulative aggregate handoffs remain open and distinct accepted A/B remainder is unknown, not certified and not zero. Original media / winner-to-poster / missing-parent / Type-X / Mërcy / event-visibility / attribution holds remain item-specific.
- No miner `last_consumed_sha` advanced: all reviewed branch heads were already at their recorded consumed frontiers. Photo remains review-overdue / pending-publication until both aggregate handoffs are reconciled and the accepted A/B remainder is explicitly accounted for.


#### Run245 final WIKI post-check — 2026-11-30

The final Run245 report/metadata commit `8df2bc12a616bf20bcf7dc2b6021fdb2b76f86b6` passed Build Underlords Wiki run `46330512575`, job `141559004829`. The job emitted `/characters/laila/index.html`, built 657 pages, and passed the built-site audit (657 HTML files / 26,600 internal references). Both commit statuses `wiki-build` and `wiki-preview` succeeded; the latter points to the public Pages root. Exact `pages_build_version` remains unavailable from the exposed Actions interface. The WIKI operations ledger was updated at `24b1ed720a8f10bc3852019b723837d1c082e872` to retain the final build/preview verification. No additional reader path changed.


## Run246 — 2026-11-29 — BACKROOM / Candy Cast identity copy repair

- WIKI Cast reader path: `src/data/dossier-snapshots/candy.md`; reader commit `18f0f3a055822ac7d733a51d2069d32a6223eca1`. The canonical `— Luna` alias remains Candy's and distinct from HyaLuna; the exporter-snapshot timing limitation is backstage. No duplicated MAIN prose or Episode.
- Current WIKI production Pages version at review: `b6c2ef4c61f0184e6f7d9d03e086ea233907bacd`, an ancestor-descendant check confirms the reader commit is included. Build `46331094585` / job `141560834723`: 657 pages and 26,600 internal references, success. Pages deploy `46331094581`, deploy job `141561013234`, report job `141561082626`: success, `preview=false`, exact Pages version `b6c2ef4c61f0184e6f7d9d03e086ea233907bacd`.
- MAIN companion: `src/content/people/candy.md`, reader commit `ad08a4eea2c8d08232a186f42a642aa03399da39`, included in exact live commit `51fa9f70621ed4bb00af9d7eb8194b0433701513`; workflow `46331543565` / job `141562275632`, success, exact live marker. The Dean ledger enum was corrected from `PUBLIC TEXT ONLY` to `PUBLIC` before this final successful run.
- Source: BACKROOM Pass61 Candy front-door/WINTER candidate; receipts `834467359061311498`, `834467816999616563`, `834467865012076604`, `919512145027301406`. Panda/Eos WALTZ `864701966230880266` and Candy WINTER were already covered; no duplicate scene.
- Full census and anti-starvation: 30 active miner branches (26 slash / 4 hyphen), 51 tracked identities, 21 historical refs absent, 138 remote branches total; 0 new/advanced/stale; 5 overdue. QOTD/Officers and both Club-Only recovery branches were checkpoint-reviewed. No consumed SHA advanced; no branch merged.
- BACKROOM remains open: 57/60 file-level handoffs dispositioned, 3 exact-media holds, separate Pass36 `IMG_8410.png`, unavailable `6 war room.zip` bytes, Officers Only material withheld, accepted A/B remainder unknown/not certified/not zero.
- Detailed WIKI run record: `integration-state/run-246-2026-11-29-backroom-candy-copy-repair.md`. MAIN run record: `archive-intake/INTEGRATION_FINAL_2026-11-29_RUN246_BACKROOM_CANDY_COPY_REPAIR.md`.


## Run247 — 2026-11-29 — Photo Submissions Laila live verification

- The Run245 WIKI Cast biography for Laila is now independently verified against the exact current Pages build version: `b6c2ef4c61f0184e6f7d9d03e086ea233907bacd`. Build `46331094585` / job `141560871071` emitted `/characters/laila/index.html`, built 657 pages, and passed the 657-HTML / 26,600-reference audit. Pages run `46331094581`, deploy job `141561013234`, report job `141561082626`: success, `preview=false`, exact version matched.
- MAIN's existing person-first Laila page was present in current production commit `c1662650386c83b2aaf3eaefe86c971b7d617289`; workflow `46331699895` / job `141562800494` emitted `/people/laila/index.html` and verified the exact live marker.
- WIKI `main` head `533df18049497e059e382f23c6cdfe0196985c69` is one metadata-only commit ahead of the live Pages version; compare shows only this state file and the Run246 report changed. No reader bytes changed after the verified Laila build.
- Exact source candidate: `site-candidate-2026-08-27-0010-early-repeat-entry-context.md`; supporting `people-index-addendum-2026-08-27-0010.md` and `incident-index.md#LOVE-Round`; receipts `800197411184050256`, `800197418440327239`, `805686930972737556`, `812055517882613810`, `818481503155650623`. WIKI-only biography repair remains intentional because MAIN already has the richer person-first page.
- This is a verification repair, not a new A/B finding. Photo remains open: 28/28 files classified; 34/34 headings dispositioned (14 reader-covered / 16 workflow-verified / 3 source-blocked / 1 superseded); 0 unrepresented file-level text-safe A/B; 2 aggregate handoffs open; distinct accepted A/B remainder unknown/not certified/not zero. No consumed SHA advanced.
- Run247 full census: 138 remote refs; 30 active miners (26 slash / 4 hyphen); 51 tracked identities; 21 historical refs absent; 0 new, advanced, stale, or pending-review refs; 5 review-overdue branches. Club-Only 2021–2026 checkpoint-first recovery continuation found no new A/B; no raw archive was re-mined.


## Run249 — 2026-11-29 — BACKROOM Pass60 BobaReii Cast-index repair

- **WIKI reader paths changed:** `src/data/cast-run1626-backroom-bobareii.ts` and `src/data/cast.ts`. Existing `src/data/dossier-snapshots/bobareii.md` and `src/data/integrator-episodes.ts#moments-submission-side-door-2021` were already present. BobaReii was missing from `allCharacters` / `archive-cast`, so the existing dossier did not generate a Cast route or become a searchable Cast entry. It now does.
- **Exact source candidate:** Backroom Pass60 `site-candidates-pass-60.md#Candidate person card: BobaReii`; supporting `findings-pass-60.md`, `receipts-pass-60.md`, `rabbit-holes-pass-60.md`. Receipts: `895299124923080754`, `898155892124581929`, `898159542578319390`, `898159601067896893`.
- **Identity/privacy:** the only stable ID added is replacement account `896820613996482662`; original account ID remains unknown. No historical age, ambiguous Passerby Pro/Recruiter title, uninspected image, or maker/capturer/featured attribution was published.
- **WIKI reader commit:** `871855549639ed74bbbd580fa8aa4e5ecf1d3089`. Build `46333989471` / job `141569985407` succeeded, emitted `/characters/bobareii/index.html`, and passed the built-site audit: 658 HTML files / 26,641 internal references.
- **Current WIKI descendant:** `7937675f4b56065176b1cd4a465caf0c82013179` also passed build `46334138064` / job `141570454782`; the route was present again and the audit passed: 658 HTML files / 26,645 internal references. `wiki-preview` succeeded at `https://bossmugen.github.io/underlords-wiki/`. Exact `pages_build_version` was not exposed by the available status interface.
- **MAIN:** `src/content/people/bobareii.md` already owns the person-first story; no MAIN reader edit. The last independently verified MAIN production marker remains `c1662650386c83b2aaf3eaefe86c971b7d617289` (workflow `46331699895` / job `141562800494`). Current MAIN master has a later concurrent commit `6b44ef14da2735a6f5ad5ede29187aeff753fa6d`; its production marker was not independently confirmed here. This is intentionally WIKI-only because the missing layer was Cast indexing, not another MAIN biography.
- **Full census:** 138 remote branches; 30 active miners (26 slash / 4 hyphen); 51 tracked identities; 21 historical refs absent; 0 new / advanced / stale / pending-review refs. Five overdue branches remain: Photo Submissions, QOTD/Officers, August Living Ensemble, BACKROOM, Main HQ.
- **Anti-starvation / recovery:** checkpoint-first rechecks covered August Reunion, Club-Only 2021–2026, and Club-Only 2020 in addition to BACKROOM. Their heads equal their recorded consumed frontiers; no raw archives were re-mined. No `last_consumed_sha` advanced.
- **BACKROOM remains open:** 57/60 file-level handoffs dispositioned; 3 exact-media holds remain (Cen original media; Celeana trigger image; Tae roach-casualty screenshot). Pass36 `IMG_8410.png`, unavailable `6 war room.zip` backing bytes, and officers-only material remain separate holds. Distinct accepted A/B remainder is unknown / not certified / not zero.
- **Detailed run record:** `integration-state/run-249-2026-11-29-backroom-bobareii-cast-index.md`.


## Run250 — 2026-11-29 — BACKROOM Pass60 BobaReii exact Pages verification

- No new reader path changed. Run249's WIKI Cast-index repair is now verified against the exact current Pages deployment: `main` / Pages build version `0fb0ee92e5b1fedbe959950f9c9a74597a730bdb`. Build run `46336974453`, job `141579442729`, emitted `/characters/bobareii/index.html`; 658 HTML files / 26,649 internal references passed. Pages run `46336974427`, deploy job `141579591875`, report job `141579670860`: success, `preview=false`, exact version matched.
- MAIN's existing `src/content/people/bobareii.md` and Moments Side Door event were verified in live commit `0f2e7c0838957deaa706d43c596b21585c9170ec`; workflow `46336727329` / job `141578660838` emitted `/people/bobareii/index.html`, verified 132 person stories / 10,497 internal hrefs, and matched the exact Cloudflare live marker. MAIN reader paths were not changed.
- Exact candidate: BACKROOM Pass60 `site-candidates-pass-60.md#Candidate person card: BobaReii`; receipts `895299124923080754`, `898155892124581929`, `898159542578319390`, `898159601067896893`. WIKI Cast overlay `src/data/cast-run1626-backroom-bobareii.ts` + `src/data/cast.ts` was already published in Run249. The original account ID and Moments image attribution remain unresolved; no age, maker, capturer, featured-subject, or transfer-route claim was added.
- Pass60 Ephxs/Reiinnaa person pages and Moments Side Door Episode, plus Pass61 Panda/Eos WALTZ and Candy WINTER, are already covered on their canonical surfaces; no duplicate prose.
- Full census: 138 remote branches; 30 active miners (26 slash / 4 hyphen); 51 tracked identities; 21 historical refs absent; 0 new / advanced / stale / pending-review; 5 review-overdue branches: Photo Submissions, QOTD/Officers, August Living Ensemble, BACKROOM, Main HQ.
- Anti-starvation reviews: August Run28 checkpoint/overlay/candidates; Club-Only 2021–2026 checkpoint/findings/receipts/rabbit-holes/site-candidates; Club-Only 2020 checkpoint + Aug. 27 findings/receipts/rabbit-holes/site-candidates. Their heads already equaled consumed SHAs; no raw archives re-mined and no cursor advanced.
- BACKROOM remains open: 57/60 file-level handoffs dispositioned; three exact-media holds (Cen, Celeana, Tae), separate Pass36 `IMG_8410.png`, unavailable `6 war room.zip`, and officers-only material withheld. Distinct accepted A/B remainder remains unknown / not certified / not zero. No consumed SHA advanced.
- Detailed record: `integration-state/run-250-2026-11-29-backroom-verification.md`.


## Run251 — 2026-11-29 — Photo Submissions cumulative-handoff reconciliation

- **No WIKI reader path changed.** The assigned Photo candidate set is already represented in the structured WIKI layer; MAIN retains the richer person-first biographies and event prose. No duplicate Cast entry, Episode, or biography paragraph was added.
- Direct source branch: `archive-miner-photo-submissions-2021`, HEAD / `last_seen_sha` / `last_consumed_sha` `d45d441feca0110e9495f49b13df9666982bb45c`. Read checkpoint first, then both cumulative handoffs, exhausted handoff, integration state, open questions, receipt index, manifest, media index, people index, and the latest dated candidates.
- Candidate files rechecked: `site-candidate-2026-08-27-0010-early-repeat-entry-context.md`, `site-candidate-2026-08-27-0010-hamittey-entry-to-flowers.md`, `people-index-addendum-2026-08-27-0010.md`, `site-candidate-2026-08-26-2210-newcomers-to-photoshoot.md`, `site-candidate-2026-08-26-2110-photoshoot-event-commands.md`, `site-candidate-2026-08-26-2110-schedule-revisions-crosscheck.md`, and `site-candidate-2026-08-26-2210-nhou-self-poop-reaction.md`.
- WIKI reader owners checked: `src/data/integrator-episodes.ts`, `src/data/cast.ts`, and dossier snapshots for LEXI, Miihi, Laila, HamitteY, Lena, Tamika, Crystalia, Ren, Anthos, Gabu, Han, Nhou, Persephone, DarkAsrai, Grimlee, and WolfPhenix. The WALTZ/tips, Gabu/Saber runbook, Stalker/Family schedule revision, Nhou self-reaction, Ren/Anthos reference-photo work, Sye example-poster progression, Han contest arc, DarkAsrai/Aizzy caption, and Grimlee repeat participation are already represented in the appropriate structured dossiers or Episodes.
- Family accounting remains: **28/28** named candidate files classified; **34/34** cumulative headings dispositioned (**14** reader-covered / **16** workflow-verified / **3** source/provenance-blocked / **1** superseded); **0** unrepresented file-level text-safe A/B; **2** aggregate handoffs open. Distinct accepted A/B remainder remains **unknown / not certified / not zero**. Keep Photo pending; do not advance the miner cursor.
- Individual holds remain: January winner→poster bridge `795646309440815114`; missing reply parents `835940038549569627` and `872535327926009928`; uninspected original media `835598011547516950` and `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel audience scope; unsupported MADE BY / CAPTURED BY / FEATURING credits.
- Full census: 138 remote branches; 30 active miners (26 slash / 4 hyphen); 51 tracked identities; 21 historical refs absent; 0 new / advanced / stale / pending-review; 5 overdue. Pending-publication families remain Photo, QOTD/Officers, August Living Ensemble, Main HQ; BACKROOM remains pending reconciliation.
- Anti-starvation continuation: Club-Only 2021–2026 and Club-Only 2020 checkpoints were reread directly; both heads equal their consumed frontiers. No raw archives were re-mined and no consumed SHA advanced.
- **MAIN verification:** exact last verified live marker `0f2e7c0838957deaa706d43c596b21585c9170ec`, workflow `46336727329` / job `141578660838`, success. A later concurrent MAIN reader commit `342c31445419f697282b9791d8bdd6633be379e0` changes only `src/content/people/snow.md`; no verification status is exposed yet. Photo reader paths are unchanged from the verified marker. That Snow change belongs to the other integrator and was left untouched.
- **WIKI verification:** exact Pages version `0fb0ee92e5b1fedbe959950f9c9a74597a730bdb`; build `46336974453` / job `141579442729` success; Pages `46336974427`, deploy job `141579591875`, report job `141579670860` success with `preview=false`. WIKI main's later commits are integration-state/report metadata only; no reader bytes changed after the exact Pages version.
- No new findings integrated; no consumed SHA advanced; no material was intentionally published to only one surface.
- Detailed record: `integration-state/run-251-2026-11-29-photo-submissions-reconciliation.md`.


### Run251 repository-ledger audit

- MAIN `src/data/site-integration-ledger.json`: 48 entries, all `INTEGRATED`; no pending-publication, pending-verification, or withheld row.
- WIKI `ops/site-integration-ledger.json`: 38 entries — 17 `integrated`, 20 `integrated_verified`, and 1 `source_blocked_uninspected` (Cen original media, owned by BACKROOM); no pending-publication or pending-verification row.
- The Photo family's pending-publication / waiting-for-source / waiting-for-reconciliation items are held in MAIN's `archive-intake/INTEGRATOR_BRANCH_STATE.json#publication_inventory`, not in the reader integration ledgers. Those family-level holds remain open; no candidate was silently marked complete.

- Run251 detailed report with the exact source-candidate → receipt-ID crosswalk: `integration-state/run-251-2026-11-29-photo-submissions-reconciliation.md` (report commit `cdf07885ab42f30b43be906824daeab9cc2118fd`).


## Run253 — 2026-11-30 — Photo Submissions / Valantina Cast repair

- Source: `archive-miner-photo-submissions-2021`, `site-candidates.md#Valantina: deadline unclear, submit anyway`; receipts `879227238904647712`, `879366584458698843`, `879411671125352568`, `888631944601038908`.
- The POPSTAR/FESTIVAL chronology was already integrated through Backroom Pass46 / Photo Run222. This is a copy/structure repair, not a new A/B finding or duplicate Episode.
- WIKI reader path changed: `src/data/dossier-snapshots/valantina.md`. Added structured Relationships and Quotes; removed the public archive-report conclusion; retained the existing Episodes table, Gallery/media notes, and canonical `popstar-deadline-moved-2021` Episode. No MAIN prose was copied.
- WIKI reader commit: `ae29296b9d1916b5175057451d903482f6143c1b`. Astro build [46346992321](https://github.com/bossmugen/underlords-wiki/actions/runs/46346992321), job `141611492444`, SUCCESS. GitHub Pages workflow [46346992398](https://github.com/bossmugen/underlords-wiki/actions/runs/46346992398), deploy job `141611637145` and report job `141611714688`, SUCCESS. The workflow head SHA matched the reader commit.
- Complementary MAIN repair: `src/content/people/valantina.md`, commit `f3e10dec602b5f09f1fba805b791ce019c297701`; exact Cloudflare production workflow [46346987286](https://github.com/bossmugen/underlords/actions/runs/46346987286), job `141611476609`, SUCCESS.
- Family remains `pending_publication / review_overdue`: 28/28 named files classified; 34/34 headings dispositioned (14 reader-covered / 16 workflow-verified / 3 source/provenance-blocked / 1 superseded); 0 unrepresented file-level text-safe A/B; 2 cumulative handoffs open; accepted A/B remainder unknown / not certified / not zero. No consumed-SHA advance.
- Detailed record: `integration-state/run-253-2026-11-30-photo-valantina-copy-repair.md` (commit `db6c565b2b62c428e54e269cf5f69aae23594bf9`).



### Run254 — 2026-11-29 — BACKROOM Pass60 WIKI biography-route repair

- WIKI-only reader repair for Ephxs and Reiinnaa; MAIN already carries the fuller person-first biographies.
- Reader commit 67059e946b86892f6db3da501001e4be05c204af; build 46372579420 / job 141692610555 succeeded; Pages deploy 46372579421 / deploy job 141692867218 / report job 141692961309 succeeded.
- Concurrent WIKI HamitteY biography commits 1b1a3fa2803466836af3cc4ee3b8becf112e2c76 and 40a977470c58b9a40c2c6bb097f52ef99c8832db were preserved. Latest main head 40a977470c58b9a40c2c6bb097f52ef99c8832db also passed build 46372970005 and Pages deployment 46372969983; wiki-build and wiki-preview status contexts are success.
- Source: BACKROOM Pass60 person chronology and Pass61 novelty check; exact receipts and source filenames are in integration-state/run-254-2026-11-29-backroom-ephxs-reiinnaa-wiki-bio-repair.md and the WIKI ledger.
- MAIN pages checked and already covered: src/content/people/ephxs.md, src/content/people/reiinnaa.md. WIKI pages repaired: src/data/character-biographies-run254-backroom-visitors.ts, src/data/character-biographies-all.ts, src/data/character-page-data.ts.
- BACKROOM remains open: 57/60 file-level handoffs dispositioned; 3 exact-media holds (Cen, Celeana, Tae), separate Pass36 IMG_8410.png, unavailable 6 war room.zip, and Officers Only/private HQ material withheld. Accepted A/B remainder remains unknown / not certified / not zero.
- Pass61 Panda/Eos WALTZ and Candy WINTER were already represented; no duplicate content added. No BACKROOM consumed SHA advanced.
- Full census: 30 active refs (26 slash / 4 hyphen), 138 remote branches, 30 tracked identities, 21 historical refs absent; no new/advanced/stale heads. Five review-overdue branches after the partial All Characters HR review: All Characters HR, August Living Ensemble, BACKROOM, Main HQ, and Photo Submissions.


## Run257 — 2026-11-29 — BACKROOM Pass60/61 cross-surface verification + Raja Photobooth anti-starvation review

- Full miner census: 138 remote branches; 30 active miner refs (26 slash / 4 hyphen); 21 pending_review, 5 review_overdue, 3 recovery_reviewed_current, 1 source_blocked_reviewed_current. Review-overdue: All Characters HR, August Living Ensemble, BACKROOM, Main HQ, Photo Submissions.
- BACKROOM Pass60 Ephxs/Reiinnaa WIKI biography-route gap remains repaired in the distinct WIKI narrative module; MAIN already had person-first pages. Current WIKI production Pages version 7fea547092e78f7d65c8c10432b1e768dba17448 passed Build 46373802366 and Pages deployment 46373802345 (preview=false, exact version matched). The WIKI operations ledger was refreshed at 717aa97838c014a676dad4205c3201e0bf474a1f.
- Pass61 Panda/Eos WALTZ and Candy WINTER were checked and are already represented on both readers. No duplicate prose or second scene was added.
- BACKROOM remains open: 57/60 file-level handoffs dispositioned; three exact-media holds (Cen NightLife/Scary, Celeana trigger image, Tae roach screenshot), plus separate Pass36 IMG_8410.png, unavailable 6 war room.zip, and withheld Officers Only/private HQ material. Distinct accepted A/B remainder remains unknown / not certified / not zero. Its last_consumed_sha remains null.
- Additional branch review: archive-miner/raja-photobooth-z01-z22-2026-09-04, HEAD a85421a70c71b071f6ad152f838f05aabcb99af5. All 13 changed archive-intake paths were reviewed from merge-base 4bf6cbfeee8c47286778f100a8fdcc387988971e. No new A/B; quarry remains source-blocked pending z23+, final ZIP/central directory, transcript, or readable selected-media bytes. MAIN branch state advances last_consumed_sha to the current Raja HEAD; no miner branch was merged.
- MAIN exact live marker remains 1f100209db556301ceff77b9c97b0af7063273eb (workflow 46358294509 / job 141647433536, success); current MAIN changes are archive-intake metadata only.
- No new reader copy was safe this run. Full details and receipt IDs: integration-state/run-257-2026-11-29-backroom-cross-surface-verification.md.


### Run257 final Pages production post-check

- Current WIKI main before this state-only post-check: c2f60578a7c19f24417cc4a10b0372814dd07ec6.
- Build Underlords Wiki run 46377196160 / job 141707392475 succeeded. Astro built 658 pages; built-site audit passed with 658 HTML files and 26,649 internal references. The built output contains /characters/ephxs/, /characters/reiinnaa/, and /characters/hamittey/.
- Production GitHub Pages deployment run 46377196125 / deploy job 141707616915 / report job 141707706552 succeeded. The deploy log explicitly records preview=false, pages_build_version c2f60578a7c19f24417cc4a10b0372814dd07ec6, and artifact 15357445164.
- This final check supersedes the earlier Run257 7fea547 Pages marker in the operations ledger. The Pass60 Ephxs/Reiinnaa WIKI narratives, concurrent HamitteY narrative, and all current reader routes were present in the c2f605 build.
- The current state/report append is metadata-only; no WIKI reader file changed after the verified c2f605 reader build. Any resulting descendant Pages deployment must be checked before treating it as the latest production marker.


---

## Run258 — 2026-11-30 Photo Submissions audit and cross-surface handoff review

### Branch census and review

- Full main-site miner census: **30 active branches** (26 slash-style, 4 hyphen-style) across 138 remote refs / 2 API pages; 0 newly discovered, 0 advanced, 0 missing, 0 stale `last_seen_sha` values.
- Assigned Photo branch `archive-miner-photo-submissions-2021`: HEAD and consumed frontier remain `d45d441feca0110e9495f49b13df9666982bb45c`. Re-read the checkpoint, both cumulative candidate handoffs, integration state, manifest, and exhaustion audit directly on that branch. No delta and no consumed-SHA advance.
- Photo candidate inventory: 28/28 named files classified; 34/34 cumulative headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B headings. The two aggregate handoffs remain open and the distinct accepted A/B remainder remains unknown / not certified / not zero. The family is still `pending_publication`, not exhausted.
- WIKI ledger now includes `photo-submissions-aggregate-handoffs-open-run258` as `pending_publication`; this records the aggregate wait without pretending there is a discrete new reader edit. The 16 pre-existing Photo ledger entries remain `integrated` or `integrated_verified`.

### Photo cross-surface checks

- `site-candidate-2026-08-26-2310-quiet-profile-spines.md`: MAIN Acoryuie, Lilly, Ten person pages and WIKI dossier snapshots already carry their chronology.
- `site-candidate-2026-08-26-2210-newcomers-to-photoshoot.md`: MAIN and WIKI Lena, Tamika, Crystalia pages already carry onboarding → creative-entry chronology. Receipts include `811307210042638386`, `811307380625244212`, `819661719185129504`, `819092697377013790`, `819094043824619540`, `819094231175266315`, `820766022272811008`, `808952044291227658`, `808952593152999434`, `812217820729311255`.
- `site-candidate-2026-08-27-0010-early-repeat-entry-context.md`: MAIN/WIKI LEXI, Laila, and Miihi pages already carry the entry/repeat context; key receipts are `798420339910377504`, `805668415489835008`, `800197418440327239`, `805686930972737556`, `769955847752777728`, `805842449753833482`.
- `site-candidates.md#HamitteY`: MAIN/WIKI HamitteY pages already carry the Lobby-to-FLOWERS bridge; `800632681950871552`, `819966871330750494`.
- `site-candidate-2026-08-26-2010-photoshoot-launch-genealogy.md`: MAIN `src/lib/photo-submissions-overrides.ts` and WIKI Episode `photoshoot-contest-launch-from-poll-to-poster-2020-2021` already carry the launch genealogy; receipts `747259861523365980`, `747261485528383638`, `786703100148056065`, `793921733169905694`, `795646309440815114`, `796494831949185034`, `797596292485742612`. The winner→poster bridge remains unresolved.
- `site-candidates.md#Valantina`: MAIN Valantina bio and WIKI Cast dossier/Episode already carry the moving POPSTAR cutoff, Anthos closure, and FESTIVAL return; receipts `879227238904647712`, `879366584458698843`, `879411671125352568`, `888631944601038908`.
- No MAIN or WIKI reader path was edited in Run258. No duplicate bio prose or Episode was created.

### Exact waiting / blocked dependencies

- Winner→poster bridge `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; inaccessible media `835598011547516950` / `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; unresolved event-channel audience/visibility; no unsupported `MADE BY`, `CAPTURED BY`, or `FEATURING` credits.

### Additional anti-starvation / recovery review

- `archive-miner/meems-2020-2025`: reviewed all 8 changed intake handoffs from merge-base `a57b74c6e7431e45af26f66746dbe9a600692060` through HEAD `1f0d773ef881dd5b3fb31e82e8701a2678c8675d`; advanced `last_consumed_sha` to that HEAD. MAIN `/channels/meems` already has the Rooks attribution, Mafia-causality, and Meme Wars→Meems corrections. WIKI Cast does not yet carry the Meems-specific Torr learning, Nobu care, and Rooks/Woohyuk / Daya/Rummy relationship scenes. This is delegated to the separate Meems integrator; no reader edits were made by the Photo owner.
- `archive-miner/club-only-2021-2026-hourly`: re-read checkpoint, deep findings/receipts, rabbit holes, and site candidates. Eleven A/B locks remain; later target-room retrieval is still source-locality blocked, not evidence of absence.
- `archive-miner-clubonly-2020-hourly`: re-read checkpoint and site candidates. Existing priority A/B handoffs remain with the separate 2020 integration owner; Feli↔Mugs item-level proof and missing `.z02–.z07` remain open.

### Build / deployment and consumption

- MAIN latest successful production workflow: `46387604131`, exact live commit `1afc9487a8cf511ed6a93155e959665555f5fca4`. Current master changes in this pass are limited to `archive-intake/` state/inventory files; no public reader bytes changed and no new Cloudflare build was required.
- WIKI main advanced to `c354c39bda3566db37c5976b5eb67729734397d0` after the Run258 operational ledger/state commits; Build `46396289929` and Preview deploy `46396289972` both succeeded on that exact head. The earlier reader-content head `f1c8b1b5224deb39df3a315a009ff0e23ff76f13` also built/deployed successfully (`46378284807` / `46378284751`). The latest diff touches only `INTEGRATION_STATE.md` and `ops/site-integration-ledger.json`; no WIKI reader source changed. No separate production deployment was observed.
- Consumption updates: Meems `last_consumed_sha` advanced to `1f0d773ef881dd5b3fb31e82e8701a2678c8675d` after complete review; Photo remains at `d45d441feca0110e9495f49b13df9666982bb45c` with no advance; Club-Only 2021–2026 and 2020 cursors remain at their current heads.
- Branch-state counts after this review: 20 `pending_review`, 5 `review_overdue` (including Photo), 3 `recovery_reviewed_current`, 1 `source_blocked_reviewed_current`, and 1 `pending_publication_delegated`.
- Publication is intentionally limited to the operational waiting inventory; no new public reader content was published on either surface.

---

## Run259 — 2026-11-30: Main HQ Wall opening / Ren’s capture habit

### Assigned family and source

- Source branch: `archive-miner/main-hq-hourly` at `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`.
- Candidate: `archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-2045.md` (Wall opening, Hall of Fame / Wall of Shame framing, and the 2021 Fame audit), with `receipt-delta-2026-08-25-2045.md`.
- Receipts: `746933977511624736`, `746937809880875018`, `746937826645639209`, `747910237121413300`, `747910257187094629`, `890248339898134548`, `890248638931038258`, `890248742769406003`, `890249377589907466`, `890249410246766693`, `927030617122701352`.

### Cross-surface disposition

- MAIN already has the opening and dual-purpose Wall framing in `src/pages/archive/wall.astro` / `src/lib/wall-archive-exhibits.ts`; `src/content/people/ren.md` already carries the Hall-of-Fame and People’s-history read. No MAIN reader edit was needed.
- WIKI was missing the opening exchange from Ren’s visible Cast dossier, and the existing Wall history Episode started later. Updated `src/data/dossier-snapshots/ren.md` with the Mugen→Ren tag, Rooks thanking her for saving the material, Ren’s Hall-of-Fame / Wall-of-Shame double vision, and a link to the existing Episode. Extended `src/data/integrator-episodes-wall-20260829.ts#wall-shame-worthfull-history` with the opening and 2021 Fame audit; added Mugen, Rooks, Marian, Gilli, and Eos to the cast. No duplicate Episode was created.
- Reader commit: `55c926e90a039cefba5d0231630b1aa9563eacd9`. Build run `46409627884` succeeded (658 pages; built-site audit 26,658 internal references; `/episodes/wall-shame-worthfull-history/` emitted). Pages deploy run `46409627926` succeeded; deploy log records `preview=false` and `pages_build_version=55c926e90a039cefba5d0231630b1aa9563eacd9`. This is the current live GitHub Pages build for the WIKI.

### Backlog remains open

- The family is **not consumed**. Current file-level backlog remains August Reunion **26/27** and Main HQ **22/47**; distinct accepted A/B candidate remainder is still **unknown / not certified / not zero**. This item is one disposition inside a larger candidate file and does not close the family.
- Held: Gabu Health Mafia’s exact speaker chain remains unresolved; the Mugen/Sye Plutonian candidate still lacks the exact January 2024 message ID. No private or uninspected attachment content was published.
- Selected duplicate checks found Alkey’s bag-cart scene, Akuma/Matsu/Seb identity spine, Moon’s friend-shaped wildlife, Key/Woohyuk, Tae’s search crash, Noether/HamitteY, Nhou’s coffee-enema callback, Gilli/Spicy Hotpot, and Nobu’s nube already represented on the relevant surfaces; none was duplicated.

### Additional anti-starvation review

- `archive-miner/all-characters-hr-20260828`: checkpoint-first partial review through Run109 plus the current findings, receipts, rabbit holes, site-candidates, coverage, exhaustion, and manifest handoffs. The current checkpoint/exhaustion ledger says 100/100 non-Mugen person files are exhausted at the current archive boundary and no new A/B reader change is ready. The manifest still says 90 non-Mugen characters; this stale-count contradiction is recorded and not silently reconciled. The branch has 1,209 commits since merge-base and many intake handoffs remain outside this limited review, so its consumed SHA is not advanced; it remains `review_overdue`.


## Run259 — 2026-11-30 — BACKROOM partial recovery + branch anti-starvation review

- Full MAIN miner census: 138 remote refs; 30 active miner branches (26 slash-style / 4 hyphen-style); 0 newly discovered, 0 advanced. Census and review timestamps persisted in MAIN `archive-intake/INTEGRATOR_BRANCH_STATE.json`.
- BACKROOM `archive-miner/backroom-deals-2026-08-24` at HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`: checkpoint-first partial recovery; targeted cross-surface checks across Pass22–34 and Pass48–61 found no new text-safe reader gap. Existing owners already carry the checked person/scene material; no WIKI dossier or Episode duplication. Keep `last_consumed_sha=null`; older accepted A/B baseline is not fully reconciled.
- Remaining BACKROOM file-level work is **3/60 exact-media holds**: Cen NightLife/Scary (Pass51/52; `896927530597097533`, `900473087999496212`), Celeana trigger image (Pass35; `850499110141558814`, `850498788299636747`), and Tae roach-casualty screenshot (Pass35; `870839877246275625`, `870839877002993684`). Separate Pass36 `IMG_8410.png` / `973675315169738804`, unavailable `6 war room.zip`, and Officers Only Pass53/55/56 material remain blocked/withheld. Distinct accepted A/B remainder remains unknown / not certified / not zero.
- Additional pending-branch review: `archive-miner/birthdays-pr-vc-deep-2026-08-24-2325` checkpoint-first partial review; candidate family remains with its separate integrator, no consumed SHA advance. `archive-miner/core-rooms-events-a91f-20260824` checkpoint-first partial review; its current checkpoint marks the accessible quarry exhausted. The Mugen casino/Hwy robbery scene is user-prioritized as core, but the current accessible core-room handoff contains no verified robbery sequence or public candidate. Do not substitute the generic QOTD casino phrase or the separate Kitsune deputy-wallet episode; reopen only on new source bytes, accessible media, or a materially new evidence class.
- MAIN and WIKI reader paths edited: none. No public source changed in either repository.
- Verification: MAIN latest production commit `1afc9487a8cf511ed6a93155e959665555f5fca4` passed Actions run `46387604131`; current MAIN master changes since that deployment are intake-only. WIKI main `d025764458afe9b5b828036f6392352748e896ea` passed build run `46396561837` and Pages deployment run `46396561855`; the Pages workflow deploy job succeeded. This state-only update will trigger a fresh WIKI build/Pages deployment and must be checked before calling the new state commit deployed.
- Consumption: BACKROOM, birthdays, and core-rooms cursors remain null; no miner branch was merged. The Photo Submissions `pending_publication` aggregate remains with its separate owner and was not modified.


## Run260 — 2026-11-30 — Photo Submissions cross-surface verification + Slice handoff review

### Branch census and rotation

- MAIN full census: 138 remote refs; 30 miner branches (26 slash-style, 4 hyphen-style); 0 missing entries, 0 stale `last_seen_sha`, 0 new refs, 0 advanced miner HEADs.
- Persisted status distribution after this run: 19 `pending_review`, 5 `review_overdue`, 3 `recovery_reviewed_current`, 2 `pending_publication_delegated`, 1 `source_blocked_reviewed_current`.
- Overdue branches: `archive-miner/all-characters-hr-20260828`, `archive-miner/aug-2026-living-ensemble-hourly`, `archive-miner/backroom-deals-2026-08-24`, `archive-miner/main-hq-hourly`, `archive-miner-photo-submissions-2021`.
- Main census/consumption state is in `bossmugen/underlords/archive-intake/INTEGRATOR_BRANCH_STATE.json`. Run260 census/consumption commit: `6c82c2d3b9546ef8b11c315261da6dcb2ccadd88`; receipt-reference correction: `d09a3eaeedd1d6b01f1837607ed198cc000cd805`; final MAIN state/inventory sync: `800671ecb6c244e2c73fe9cb546aa394f0063021`.

### Assigned Photo Submissions family

- Source branch: `archive-miner-photo-submissions-2021`, HEAD / `last_consumed_sha` `d45d441feca0110e9495f49b13df9666982bb45c`. Re-read checkpoint first, both cumulative candidate handoffs, integration state, manifest, prior exhaustion handoff, and mining-pass audit directly on the branch. No branch delta; no consumed-SHA advance.
- Candidate accounting remains open: 28/28 named files classified; 34/34 cumulative headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B headings. The two aggregate handoffs remain open; distinct accepted A/B remainder is unknown / not certified / not zero. The family is not exhausted.
- `site-candidates.md#The Colors mood board was communal before the contestants ever got the starting gun`: MAIN `src/lib/photo-submissions-overrides.ts` already has the April 2 Ansun / Anayss / Gilli / Ren pre-opening reference cluster; WIKI `src/data/integrator-episodes.ts#colors-moodboard-before-opening-2021` and Ansun/Anayss Cast dossiers already carry the structured scene.
- `site-candidate-2026-08-26-2010-love-theme-resolved.md`: WIKI `photoshoot-love-theme-announcement-2021` already records Anthos's Feb. 5 and Mugen's Feb. 7 LOVE announcements plus all eight entrants. Receipts: `807324522075652176`, `807911063990566912`, `805668415489835008`, `805686930972737556`, `805735157038186536`, `805824317862051890`, `805842449753833482`, `805863441695899669`, `808039373513293834`, `808178746934034482`. MAIN's February LOVE section and repeat-participant chronology already carry the corresponding story.
- ShiyaX's Photo-caption texture is already in MAIN `src/content/people/shiyax.md` and WIKI `src/data/character-biographies-shiyax.ts`; WIKI Cast claims already exist in `src/data/cast-run1531-wall-shiyax.ts`. No duplicate paragraph or Episode.
- Exact unresolved dependencies remain: winner→poster bridge `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; inaccessible media `835598011547516950` / `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel audience/visibility; unsupported `MADE BY` / `CAPTURED BY` / `FEATURING` credits.
- No MAIN or WIKI reader path changed. No duplicate prose or Episode was created. The exact blocker is unresolved aggregate subclaim reconciliation plus the source dependencies above, not a lack of candidate interest.

### Additional anti-starvation branch review

- `archive-miner/slice-z90-final-2026-08-24-2325`: reviewed from merge-base `387458166e32c0e67735aeca504b206507778bd3` through HEAD `60fa35d698c1acbeb02490aa7067ca51fd98641d`. All 7 changed intake handoffs were reviewed: checkpoint, findings, motifs, people, rabbit holes, receipts, and site candidates. No raw archive was re-mined.
- Findings held/delegated to the separate Slice/people integrator: Em's false-birthday correction (culprit unresolved); 2022 Platelet age-out/optional retention (historical conflict; current permanent-Platelet canon wins); Platelet baby/food-extortion joke (do not resolve `Ricochet` to Rich); Snow weather-liability bit (Slice-only earliest, not global origin); Aeshleen prune-cake mini-era; Rooks engagement→wedding arc (Whiskey `|| this ||` origin unresolved; wedding-day image not default publication); WOO crochet run (grad-cap credit POSTED BY only); Tae Chef/Chief Tae self-title; Sye `SAMMICH STATUS` personal quirk.
- MAIN branch state advances the Slice review cursor through `60fa35d698c1acbeb02490aa7067ca51fd98641d` with `pending_publication_delegated`; no public edits were made by the Photo owner.
- Active Club-Only recovery checkpoints were rechecked: `archive-miner/club-only-2021-2026-hourly` and `archive-miner-clubonly-2020-hourly` remain consumed through their current heads. The 2021–2026 checkpoint still holds eleven A/B findings and source-locality retrieval blockers; 2020 still has Feli↔Mugs item-level proof and unavailable `.z02–.z07` dependencies. No new delta; no raw re-mining or duplicate publication.

### Verification and consumption

- MAIN latest successful production workflow: `46411089061`, exact live commit `76da09c4bbcb4edb5f9ea0cf0a59c50275495ce1`. Current MAIN master `800671ecb6c244e2c73fe9cb546aa394f0063021` differs from that live reader commit only in `archive-intake/` state/inventory files; no further Cloudflare reader deployment was needed.
- WIKI verified reader head: `88efb26a67eb323bbb46a5b6dec8accaac82ea65`. Build `46411286081` succeeded; Pages deployment `46411286084` succeeded. This deployed build includes the concurrent Wall Episode logline cleanup from `187fc4d83168237384b6d261f87709fa795fa1e4` and the Run260 operational state/ledger. Exact Pages `pages_build_version` marker was not independently exposed by the connector for this run.
- WIKI reader paths edited by this Photo owner: none. Concurrent WIKI commit `187fc4d83168237384b6d261f87709fa795fa1e4` trimmed archive-report caveats from `src/data/integrator-episodes-wall-20260829.ts#wall-shame-worthfull-history`; that reader edit was built/deployed in the successful `88efb26a67eb323bbb46a5b6dec8accaac82ea65` workflow above. The Run260 Photo change here is operational state/ledger only.
- Photo `last_consumed_sha` remains `d45d441feca0110e9495f49b13df9666982bb45c`; the family remains `pending_publication` / `review_overdue`, not exhausted.



## Run262 — 2026-11-30 — Photo Submissions / Anthos biography voice repair

### Full MAIN branch census

- MAIN remote refs: 138; miner branches: 30 (26 slash-style, 4 hyphen-style).
- Missing tracked miner identities: 0; stale last_seen_sha: 0; newly discovered: 0; advanced miner HEADs: 0.
- Statuses: 6 review_overdue, 18 pending_review, 3 recovery_reviewed_current, 2 pending_publication_delegated, 1 source_blocked_reviewed_current.
- Overdue: archive-miner/all-characters-hr-20260828, archive-miner/aug-2026-living-ensemble-hourly, archive-miner/backroom-deals-2026-08-24, archive-miner/main-hq-hourly, archive-miner/whiskey-longitudinal-hourly, archive-miner-photo-submissions-2021.
- No miner branch was merged into either publishing branch. MAIN census and consumption state was refreshed on master.

### Assigned Photo Submissions family

- Source branch: archive-miner-photo-submissions-2021, HEAD / last_consumed_sha d45d441feca0110e9495f49b13df9666982bb45c. Checkpoint-first re-read of checkpoint.md, site-candidates.md, site-candidates-hourly.md, integration-state.md, manifest.md, integrator-handoff-2026-10-30-exhausted.md, and mining-pass-2026-10-30-2230-exhaustion-audit.md; no branch delta and no consumed-SHA advance.
- Exact candidate: site-candidate-2026-08-26-2010-photoshoot-launch-genealogy.md. Receipts: 747259861523365980, 747261485528383638, 786703100148056065, 793566824985264139, 793921733169905694, 795646309440815114, 796494831949185034, 797596292485742612.
- MAIN reader path: src/content/people/anthos.md. Copy/voice repair folds the poster invitation into Anthos's practical Photoshoot work and removes body-level archive-report caveats; the winner→poster bridge remains unresolved backstage. MAIN reader commit 1a701ec965ca858f2177b65d10c45a3a449384fb; production run 46420601802 / job 141854463650 succeeded with exact Cloudflare live-marker confirmation.
- WIKI reader path: src/data/dossier-snapshots/anthos.md. Separate structured Cast-dossier repair; no verbatim MAIN prose and no duplicate Episode. WIKI reader commit 1b9627a9ed09b7176f9bf764be7e0d1b14cbec88; build 46420609010 / job 141854490581 succeeded; Pages deploy 46420608982 / deploy job 141854703745 / report job 141854855443 succeeded, preview=false, exact pages_build_version 1b9627a9ed09b7176f9bf764be7e0d1b14cbec88.
- This is a reader-quality repair to an already-covered candidate, not a new A/B scene or a 29th file. Candidate accounting remains 28/28 named files classified; 34/34 headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B; 2 aggregate handoffs open; distinct accepted A/B remainder unknown / not certified / not zero.
- Waiting / blocked: winner→poster 795646309440815114; missing reply parents 835940038549569627 / 872535327926009928; inaccessible media 835598011547516950 / 850373606083919892; Type-X context 897041554089332737; Mërcy identity/context 907472763281887304; event-channel audience/visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits. No private/officers-only material or uninspected image was published.
- Photo remains pending_publication / review_overdue; do not mark exhausted or advance its consumed SHA from this copy repair.

### Additional anti-starvation branch review

- archive-miner/backroom-deals-2026-08-24 at HEAD 9c143a7c146af4fc90de4b258bee1c848a2818a0: read checkpoint.md first, then checkpoint-pass-61.md, site-candidates-pass-61.md, findings-pass-61.md, receipts-pass-61.md, rabbit-holes.md, and manifest.md. Pass61 candidates: Panda/Eos WALTZ 864701966230880266 (attachment 864701965925220382, uninspected); Candy Lobby self-ID/reassurance 834467359061311498, 834467816999616563, 834467865012076604; Candy WINTER 919512145027301406 (attachment 919512144494608424, uninspected). MAIN and WIKI Panda/Candy pages already carry the scenes; no duplicate publication. War Room 2022–2023 remains source-blocked because the 6 war room.zip backing bytes are unavailable. Keep last_consumed_sha=null; the older baseline remains incompletely reconciled, and three exact-media holds plus Officers Only material remain blocked/withheld.
- archive-miner/club-only-2021-2026-hourly: checkpoint rechecked; HEAD / consumed SHA e45fb11c9239e236231bb65645dfd0285bc0078b; no delta, eleven locked A/B findings, target-room retrieval still source-locality blocked.
- archive-miner-clubonly-2020-hourly: all three intake checkpoints rechecked; HEAD / consumed SHA ed66714f8d2c18f23bbb2b951bf305f0fa913f21; no delta. Feli↔Mugs still lacks item-level/pinned-artifact proof; .z02–.z07 remain unavailable.
- No raw archive was re-mined and no additional consumed SHA advanced.

### Verification and disposition

- MAIN and WIKI reader commits above passed their respective builds and deployments. The operational ledger/state commit appended to this log is validated by the resulting current-branch workflows; no reader copy is considered published solely because a GitHub commit was accepted.
- Surface split: MAIN keeps the richer person-first Anthos story; WIKI keeps the structured Cast dossier. No verbatim prose mirror.
- No Photo consumed-SHA advance. Backroom remains partially reviewed with null consumed SHA; Club-Only 2021–2026 and 2020 remain consumed through their current heads.


### Run262 follow-up verification

- MAIN's poster-invitation wording was tightened from ambiguous 'get on it' to 'enter', so the sentence cannot imply that a particular entry became the poster. Final MAIN reader commit 4c522322e36ef3582d2ee50841b0d67fabbdf652 passed production run 46422334790 / job 141860407195 with exact Cloudflare live-marker confirmation.
- WIKI operational state/ledger commit 321ece9c8ff8a3e5131c1b6384af6f3e103b77bf passed build 46421869977 / job 141858799659 and Pages deployment 46421869612 / deploy job 141859052441 / report job 141859183947. Deployment used preview=false and exact pages_build_version 321ece9c8ff8a3e5131c1b6384af6f3e103b77bf.
- The WIKI build emitted /characters/anthos/index.html and passed the built-site audit (658 HTML files, 26,658 internal references). Existing route-conflict/orphan warnings for Key, DyingFox, Noether, Anayss, TonyTonychopper, and Torr are unrelated to Anthos and remain outside this Photo-family repair.
- The Photo family remains pending_publication / review_overdue; no consumed SHA advanced.



## Run263 — 2026-11-30 — BACKROOM / Tae roach-casualty episode

### Full branch census and rotation
- MAIN remote refs: 138; active miner refs: 30 (26 `archive-miner/*`, 4 `archive-miner-*`). Missing tracked branches: 0; stale `last_seen_sha`: 0; new branches: 0; advanced heads: 0.
- After this review: 7 `review_overdue`, 17 `pending_review`, 3 `recovery_reviewed_current`, 2 `pending_publication_delegated`, 1 `source_blocked_reviewed_current`.
- Overdue branches: `archive-miner/all-characters-hr-20260828`, `archive-miner/aug-2026-living-ensemble-hourly`, `archive-miner/backroom-deals-2026-08-24`, `archive-miner/birthdays-pr-vc-deep-2026-08-24-2325`, `archive-miner/main-hq-hourly`, `archive-miner/whiskey-longitudinal-hourly`, `archive-miner-photo-submissions-2021`.
- No miner branch was merged into either publishing repository.

### Assigned BACKROOM recovery
- Source branch: `archive-miner/backroom-deals-2026-08-24`, HEAD / `last_seen_sha` `9c143a7c146af4fc90de4b258bee1c848a2818a0`; `last_consumed_sha` remains **null**.
- Checkpoint-first targeted review covered `site-candidates-pass-13.md` through `pass-21.md`, `pass-35.md` through `pass-47.md`, plus Pass35 checkpoint/findings/receipts. The selected text-safe candidates were compared with both reader surfaces; duplicate coverage included the Moments-submission relay, Rummy's upward-look caption, Gilli/Anayss WALTZ pairing, Akane/Dreamless WALTZ entry, Dean's Wall mini-arc, Panda's lychee defense, Daya's Wall crime bit, and Syv's beach-caption sequence.
- The next still-missing reader item was Tae's July 30, 2021 roach-casualty line. MAIN already carried the text but exposed a source/media caveat in the public biography; WIKI lacked the structured episode.
- WIKI reader paths changed: `src/data/dossier-snapshots/tae.md` and `src/data/integrator-episodes.ts`. Added the structured Cast-dossier scene and searchable Episode `tae-roach-sacrifice-2021`; WIKI commit `dc4aa8ad76f8bb38ecc64109c307b86b048072ff`.
- WIKI Astro build: run [46422328832](https://github.com/bossmugen/underlords-wiki/actions/runs/46422328832), job `141860386110` — **SUCCESS**. GitHub Pages deployment: run [46422328727](https://github.com/bossmugen/underlords-wiki/actions/runs/46422328727), deploy job `141860698408`, report job `141860839299` — **SUCCESS**. Artifact `15379342671`; exact commit statuses `wiki-build=success` and `wiki-preview=success`. Live route: https://bossmugen.github.io/underlords-wiki/episodes/tae-roach-sacrifice-2021/.
- MAIN reader path changed: `src/content/people/tae.md`. Commit `7fb052a6ddea9c5a31098f87f876121492b5dce0` refined the person-first beat and added backstage receipt attribution. Its first workflow run `46422549057` was cancelled by a concurrent master push; the subsequent exact-master commit `45fe0ac8b0c5c4eaf65fd97d25e0f43fe253df0c` includes the reader change and passed Cloudflare production run [46422632067](https://github.com/bossmugen/underlords/actions/runs/46422632067), job `141861579835` — **SUCCESS**, including live-commit confirmation.
- The Tae screenshot attachment `870839877002993684` remains uninspected. No image content or exact game mechanics were described. The text-only scene is integrated; the media subcandidate remains source-blocked.
- BACKROOM remains open: 57/60 file-level handoffs dispositioned; three exact-media holds remain (Cen NightLife/SCARY, Celeana trigger image, Tae roach screenshot). Separate Pass36 `IMG_8410.png` remains a visual hold; `6 war room.zip` backing bytes are unavailable; Pass53/55/56 Officers Only material remains withheld. Distinct accepted A/B remainder remains **unknown / not certified / not zero**. Do not advance the branch consumed SHA or close the family.

### Additional anti-starvation review
- `archive-miner/birthdays-pr-vc-deep-2026-08-24-2325`: checkpoint-first partial review, followed by `manifest.md`, consolidated `site-candidates.md`, `deep-findings-2026-08-27-definitive-pass.md`, and `rabbit-holes.md`, directly on the miner branch. The current checkpoint/manifest classify the quarry as qualitatively saturated at the archive boundary; remaining scheduler-execution and provenance questions are source-blocked. This is another integrator's publication family; no reader edits or consumed-SHA advance. Status moved to `review_overdue` because it has remained pending across multiple cycles.
- `archive-miner/club-only-2021-2026-hourly` and `archive-miner-clubonly-2020-hourly` remain consumed through their current HEADs; no new delta was found. Their existing source-locality / unavailable-ZIP blockers remain open.
- No raw archives were re-mined. MAIN and WIKI used complementary treatments rather than mirrored prose. BACKROOM `last_consumed_sha` remains null; the family is not exhausted.

## Run264 — 2026-11-30 — PHOTO SUBMISSIONS / Miihi Cast narrative repair

### Full census and branch rotation
- MAIN remote refs: 138; active miner refs: 30 (26 `archive-miner/*`, 4 `archive-miner-*`). Missing tracked entries: 0; stale `last_seen_sha`: 0; new branches: 0; heads advanced since the prior census: 0.
- MAIN `archive-intake/INTEGRATOR_BRANCH_STATE.json` census/rotation commit: `e7a7b0081ccec9edda34852e895a7d3f9fe698c1`.
- After the additional branch review: 7 `review_overdue`, 16 `pending_review`, 3 `recovery_reviewed_current`, 3 `pending_publication_delegated`, 1 `source_blocked_reviewed_current`.
- No miner branch was merged into MAIN or WIKI.

### Assigned PHOTO SUBMISSIONS repair
- Source branch: `archive-miner-photo-submissions-2021`, HEAD / last_seen SHA `d45d441feca0110e9495f49b13df9666982bb45c`; no branch delta advanced. Its consumed SHA was not advanced by this copy repair.
- Source candidate: `site-candidate-2026-08-27-0010-early-repeat-entry-context.md`; supporting `people-index-addendum-2026-08-27-0010.md`, `receipts-2026-08-27-0010.md`, `checkpoint.md`.
- Person: Miihi, stable account `253897195290361856`. Receipts: Lobby `769955396320231434`, `769955774154801173`, `769955847752777728`; Photoshoot LOVE `805842449753833482`, Lonely `812025598058561578`, Flowers `819449931655807026`.
- MAIN `src/content/people/miihi.md` already carried the entry-to-Photoshoot chronology in person-first copy and is live at `45fe0ac8b0c5c4eaf65fd97d25e0f43fe253df0c` (production run `46422632067`, success); no duplicate MAIN prose was added.
- WIKI's `src/data/dossier-snapshots/miihi.md` and Cast index already carried the Lobby / three-round facts, but the actual narrative module omitted them. WIKI reader paths changed:
  - `src/data/character-biographies-miihi.ts`
  - `src/data/character-bios-run1364-miihi.ts`
  - `src/data/character-page-data.ts`
- The new WIKI section folds the Lobby welcome and LOVE → Lonely → Flowers returns into Miihi's existing character story, before the later Wall `evidence` summons. It does not create a duplicate Episode or mirror MAIN's prose. The rich Cast biography and narrative are now required so this route cannot silently fall back to generic copy.
- WIKI reader commit: `de9c60e0c33b79bc1ac81dfa79c34932a14f21d1`.
- Astro build: [run 46424909717](https://github.com/bossmugen/underlords-wiki/actions/runs/46424909717), job `141869268107` — SUCCESS. The build generated `/characters/miihi/index.html`; built-site audit passed: 659 HTML files, 26,697 internal references.
- GitHub Pages deployment: [run 46424909644](https://github.com/bossmugen/underlords-wiki/actions/runs/46424909644), deploy job `141869692748`, report job `141869845795` — SUCCESS; `preview=false`; exact `pages_build_version` `de9c60e0c33b79bc1ac81dfa79c34932a14f21d1`; artifact `15379294864`.
- WIKI operational ledger entry `photo-miihi-early-repeat-rich-cast-bio-repair-run264` was added in commit `645be460243428f38494babddd865a4fe9aa5ba0`.

### Additional anti-starvation branch review
- `archive-miner/chat-2026-08-19-2252-pr-slice-character-7f31`: one-time merge-base recovery review from `8a1cf77d5bca924d5dc8a75acaa2ebf648119f2f` through HEAD `3796ccd458b083fc0d24cec50dd7356c5a5d8bf8`. Read checkpoint first, all three changed intake paths, and referenced findings / people / open questions. The derivative handoff suggests a broader Mia-led doodle → banners / Raja posters pipeline, weekly planner artifacts, and overlap between Poster Dump and Club Media Gallery. Current MAIN/WIKI Mia pages already cover the poster-maker / communal-doodle lane; the wider claims remain delegated to the PR integrator pending raw PR split volumes and media. No public change. `last_consumed_sha` advanced to `3796ccd458b083fc0d24cec50dd7356c5a5d8bf8` with the no-publication reason recorded; status `pending_publication_delegated`.

### Photo family remains open
- Candidate accounting is unchanged: 28/28 named candidate files classified; 34/34 cumulative headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B headings; 2 aggregate handoffs remain open.
- Distinct accepted A/B remainder remains **unknown / not certified / not zero**. Do not mark this family exhausted.
- Waiting / blocked: winner→poster bridge `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; inaccessible original media `835598011547516950` / `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel audience/visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits.
- Miihi's October 2020 IGN / club / age reply did not surface; no historical role or game-club status was inferred from current exporter arrays. The three Photoshoot entries establish POSTED BY only. Miihi remains distinct from Korea/Milk. No uninspected image contents or private/officers-only material were published.

### Surface split
- MAIN keeps the richer person-first biography; WIKI keeps its structured Cast narrative / dossier. The same chronology is used differently, not copied verbatim.
- No new A/B fact or new Episode was added in Run264; this was a reader-completeness repair to an existing accepted candidate.

### Run264 post-publication ledger validation and final WIKI deployment
- The first operational-ledger commit `645be460243428f38494babddd865a4fe9aa5ba0` omitted the required `files` array on its new row. The WIKI build validator correctly rejected that row with `Integration ledger entry is missing id, status, or files.`; the subsequent state / unrelated concurrent commits also failed while the same malformed ledger row remained.
- The required `files` array is now present on `photo-miihi-early-repeat-rich-cast-bio-repair-run264` (the three WIKI reader paths). The correction is in `ed4961426226c766b04cd99cb478cc79112504b0` (`Restore required files field in integration ledger`). The current ledger scan finds no rows missing `id`, `status`, or `files`.
- Final exact-head Astro build: [run 46425648011](https://github.com/bossmugen/underlords-wiki/actions/runs/46425648011), job `141871781083` — SUCCESS. Built-site audit passed: 658 HTML files, 26,659 internal references; `/characters/miihi/index.html` generated.
- Final exact-head GitHub Pages deployment: [run 46425647985](https://github.com/bossmugen/underlords-wiki/actions/runs/46425647985) — SUCCESS; build job `141871781422`, deploy job `141872024447`, report job `141872168760`; `preview=false`; exact `pages_build_version` `ed4961426226c766b04cd99cb478cc79112504b0`; artifact `15380961732`.
- Earlier failed build runs `46425255783`, `46425327737`, `46425344831`, `46425359574`, and `46425397263` all failed at the same ledger-schema validation, not in the Miihi narrative source. The reader commit `de9c60e0c33b79bc1ac81dfa79c34932a14f21d1` had already passed its own build and Pages deploy; the corrected final deployment now includes the reader, ledger, and integration-state commits. No reader rollback was needed.



## Run264 follow-up — BACKROOM / Rich–Ricochet Fight Club attribution correction

### Full census and anti-starvation

- MAIN census persisted in `archive-intake/INTEGRATOR_BRANCH_STATE.json` commit `5c0e68f5aab80c9dc6ad4e34483ca3d47c46598d`: 138 remote refs; 30 miner refs (26 slash-style, 4 hyphen-style); 0 missing entries, new branches, stale `last_seen_sha`, or advanced heads.
- Post-review status counts: **8 review-overdue / 15 pending-review / 3 delegated / 3 recovery-current / 1 source-blocked-reviewed-current**.
- Review-overdue: `archive-miner/all-characters-hr-20260828`, `archive-miner/aug-2026-living-ensemble-hourly`, `archive-miner/backroom-deals-2026-08-24`, `archive-miner/birthdays-pr-vc-deep-2026-08-24-2325`, `archive-miner/core-rooms-events-a91f-20260824`, `archive-miner/main-hq-hourly`, `archive-miner/whiskey-longitudinal-hourly`, `archive-miner-photo-submissions-2021`.
- Pending one-time baselines: `archive-miner/birthdays-pr-vc-deep-2026-08-24-2325-temp-check`, `archive-miner/chat-2026-08-19-1857-a634`, `archive-miner/chat-2026-08-19-2312-b7d4`, `archive-miner/chat-2026-08-24-2252-pr-slice-character`, `archive-miner/chat-pr-handoffs-2026-08-24-2300`, `archive-miner/chat-pr-slice-character-e18c-hourly`, `archive-miner/daycare-2020-2026-hourly`, `archive-miner/louvre-ai-art-athenaeum-other-games-hourly`, `archive-miner/main-hq-hourly-0745-temp`, `archive-miner/main-hq-hourly-0745`, `archive-miner/main-hq-hourly-20260824`, `archive-miner/mugen-person-first-20260828-tmp`, `archive-miner/mugen-person-first-20260828`, `archive-miner/slice-2020-2021-20260824-2325`, `archive-miner-wall-hourly-20260824`.
- BACKROOM remains the assigned publication family. No miner branch was merged.

### BACKROOM Pass03–12 review

- Source: `archive-miner/backroom-deals-2026-08-24`, HEAD / last_seen `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Checkpoint-first review read `checkpoint.md`, `manifest.md`, `rabbit-holes.md`, `findings-pass-03.md`, `receipts-pass-03.md`, `site-candidates-pass-03.md`, and `site-candidates-pass-04.md`–`pass-12.md`.
- Pass03 Fight Club lifecycle is already represented by MAIN's Gilli/Anthos reader material and WIKI Episode `fight-club-to-ricochet-couch-2020-2022`. Pass03 STALKER deadline/entry/closure is already represented by MAIN event records/Anthos biography and WIKI Episode `stalker-photoshoot-round-open-extension-close-2021`. Anthos-vs-Anthos is already in MAIN Anthos biography and WIKI Anthos dossier. Pass04–12 Gabu, Gilli, Snow, Bishop/Tofu, Han/Nai, Sye/Shiya and Ren/Anthos text candidates were already covered or media-only; no duplicate Episode or report paragraph was added.
- **Identity correction:** receipt `1059017270162108416` is Ricochet / `dragonrichard`, not Rich / DragonRich. WIKI had a stale static `fight-club-upholstered` episode and a stale Rich biography passage assigning Ricochet's couch memory to Rich. The correct Ricochet episode remains; the stale duplicate was removed.
- MAIN reader paths changed: `src/content/people/rich.md`, `src/content/people/gilli.md`. Rich's biography now states the identity split naturally and keeps his own couch-potato / broom / ASMR bit separate; Gilli's WALTZ relationship beat no longer contains a defensive photo-privacy caveat.
- WIKI reader paths changed: `src/data/character-biographies-rich.ts`, `src/data/wiki.ts`. Rich's Cast narrative is now person-first around his own couch-potato behavior; the Cast logline no longer misattributes Fight Club's afterlife to him; stale static episode removed.
- WIKI operational ledger entry `backroom-fight-club-ricochet-attribution-correction-run264` added to `ops/site-integration-ledger.json`, with required `id`, `status`, and `files` fields.

### Verification

- MAIN Rich commit `6e64a7e2806bf009968a76ecd40c5def035bfd62`; Gilli commit / exact live production commit `2d59725543b623232ed701a6a8438e7e5859acb8`. Production run [46425478669](https://github.com/bossmugen/underlords/actions/runs/46425478669), job `141871234438`: **SUCCESS**; Cloudflare live marker matched exact commit. Current master descendants are intake/state only.
- WIKI reader commits `e2765d92de07bb195310a34bcb45307979e8c734`, `c19d036460cb0af8df4c59633b9275b6d0a336fd`, `95fce2bf397c47cd4628a2fa930318595c316117`. Build [46425648011](https://github.com/bossmugen/underlords-wiki/actions/runs/46425648011), job `141871781083`: **SUCCESS**, 658 HTML files / 26,659 internal references. Pages deployment [46425647985](https://github.com/bossmugen/underlords-wiki/actions/runs/46425647985), deploy job `141872024447`, report job `141872168760`: **SUCCESS**, `preview=false`, exact Pages version `ed4961426226c766b04cd99cb478cc79112504b0`.
- A concurrent Run264 Photo ledger row initially lacked `files`, causing the validator error `Integration ledger entry is missing id, status, or files.` The missing array was restored in `ed4961426226c766b04cd99cb478cc79112504b0`; this was an operational-ledger schema issue, not a reader-source failure. The subsequent exact-head build [46425884533](https://github.com/bossmugen/underlords-wiki/actions/runs/46425884533), job `141872584509`, and Pages deployment [46425884545](https://github.com/bossmugen/underlords-wiki/actions/runs/46425884545), deploy job `141872868171`, report job `141873031284`, succeeded with exact Pages version `02feae286e8fad5848c3cfadb81b52d9b6c3d74e` (artifact `15381755840`).

### Additional branch reviewed

- `archive-miner/core-rooms-events-a91f-20260824`, HEAD `0bb6c7961416f2e9511e39335fb0583087d310a1`: checkpoint-first review of checkpoint, checkpoint-delta, findings, manifest, incident-index, people-index and integration-state. No `site-candidates.md` or `rabbit-holes.md` exists at the intake root. Checkpoint says the accessible quarry is exhausted; findings do not contain a verified Mugen casino/Hwy robbery scene sequence. Keep that user-flagged story gap open for new source bytes/materially new evidence. No reader edit.

### Remaining publication debt and consumption

- BACKROOM remains **57/60** file-level handoffs dispositioned; 3 exact-media holds remain: Cen NightLife/SCARY (`896927530597097533`, `900473087999496212`), Celeana trigger image (`850499110141558814`, `850498788299636747`), Tae roach screenshot (`870839877246275625`, `870839877002993684`). Separate Pass36 `IMG_8410.png` (`973675315169738804`), unavailable `6 war room.zip` bytes, and Officers Only Pass53/55/56 material remain blocked/withheld. Distinct accepted A/B remainder remains **unknown / not certified / not zero**.
- BACKROOM `last_consumed_sha` remains **null**; Core Rooms/Events `last_consumed_sha` remains **null**. No miner branch was merged. Club-Only 2021–2026 and Club-Only 2020 remain consumed through their current heads per MAIN's latest state.
- Surface split: MAIN keeps the richer person-first Rich/Gilli biographies; WIKI keeps the structured Cast/index correction and the existing Ricochet Episode. No identical prose was mirrored.

## 2026-11-30 — Main HQ / Wall scene repair (WIKI-only; integrated and verified)

- Source branch: archive-miner/main-hq-hourly.
- Intake: archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-1445.md, hourly-findings-2026-08-26-1445.md, and receipt-delta-2026-08-26-1445.md.
- Cross-surface check: MAIN already carries the Gabu/Stripclub exchange in src/content/people/gabu.md and Rich/Ren's shirtless-VC exchange in src/content/people/rich.md. WIKI had neither receipt family in its cast dossiers or episode index.
- WIKI reader changes: src/data/dossier-snapshots/gabu.md, src/data/dossier-snapshots/rich.md, and src/data/integrator-episodes.ts. Two distinct incidents were added; they were not merged into one scene.
- Receipts: Gabu/Rich 884570250576789564, 884572371103653939, 884573446904889354; Rich/Ren 884558665024151603, 884559468929646592.
- Boundaries: Gabu's line is not treated as proof of physical conduct. The earlier Gilli attachment 884557954601349120 remains uninspected and is not described. The separate Momo 2fer1 referent remains unresolved.
- Verification: GitHub Actions build run 46427619934 / job 141878573859 SUCCESS; Pages run 46427619729 / build job 141878573323 SUCCESS / deploy job 141878838992 SUCCESS / report job 141879058097 SUCCESS. Exact pages_build_version: 141e568179d6589fb3830ddfdf30292b26488e5a. Pages deployment: https://bossmugen.github.io/underlords-wiki/. Status: integrated / verified.


## 2026-11-30 — Run266 BACKROOM Pass56 privacy correction (WIKI intentionally unchanged)

- Source branch: `archive-miner/backroom-deals-2026-08-24`, HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`.
- Exact candidate: `archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-56.md#A — Yassr / Sniperwolfxx thin profile upgrade`; supporting `findings-pass-56.md` and `receipts-pass-56.md`. Receipts remain backstage: `1298340156260094082`, `1298349229416386622`, `1298350903354593280`, `1298350976092340304`, `1298473674625650770`, `1298494422182395935`, `1306293049982455870`.
- Clearance: **WITHHELD — Officers Only**. The source is `🎮-dr-game-hq`, channel `1180696885493780581`, explicitly identified as the Officers Only room. Do not publish its Yassr onboarding or Club Clash coverage, the private decommissioning discussion, or the Mugen UL Rule #92 joke.
- MAIN had a public paragraph derived from this restricted source. It was removed from `src/content/people/yassr.md` in commit `1d57268df82e6c880d81d45acc4d3605d60c7189`. MAIN production run `46431140354`, job `141890935572`, succeeded: 305 pages built, 10,500 internal hrefs checked across 306 generated HTML files, and the Cloudflare live marker matched the exact commit. The public Club-Only Conquest / Demo Club / Scourge notices remain.
- WIKI `src/data/dossier-snapshots/yassr.md` was checked. It contains the public Club-Only event notices and the current-canon Game Officer label, but none of the restricted DR GAME HQ onboarding or Club Clash coverage. **No WIKI reader file changed; no Episode or Cast claim was added.** This is an intentional MAIN-only correction because WIKI was already clean.
- The WIKI Pages version immediately before this state update was `86f0af899ee86a356a075312b9ddff3ab6d77836`; build `46427914428` and Pages deploy `46427914418` succeeded with `preview=false`. The WIKI state/report commit `c5011e4a5917dc3a546c51a248424874c0160891` was verified by build run `46431633172` (job `141892637289`) and Pages run `46431633516` (build job `141892847653`, deploy job `141893131892`, report job `141893267857`): SUCCESS, `preview=false`, exact Pages version `c5011e4a5917dc3a546c51a248424874c0160891`, artifact `15384439351`. A separate concurrent WIKI commit `d9607d9431db8b8918802dd1737bf5cbb9f1b50a` updated the Wall episode data; its build run `46431861142` / job `141893421982` and Pages run `46431861140` / deploy job `141893698279` / report job `141893870545` succeeded, `preview=false`, current Pages version `d9607d9431db8b8918802dd1737bf5cbb9f1b50a`, artifact `15383983906`. That independent reader edit is not part of Run266.
- BACKROOM remains open and unconsumed: `last_consumed_sha=null`; 57/60 file-level handoffs dispositioned; three exact-media holds remain; distinct accepted A/B remainder is unknown / not certified / not zero. Pass53/55/56 Officers Only material remains withheld.

## 2026-11-30 — Run267 August Reunion / Wall genealogy repair (WIKI-only; integrated and verified)

- **Source branch:** `archive-miner/aug-2026-living-ensemble-hourly`, HEAD / `last_seen_sha` / `last_consumed_sha` `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`. The branch remains `review_overdue` for its remaining handoff family; this reader repair does not close or advance the family beyond its existing consumed cursor.
- **Exact candidate:** `archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/site-candidates.md#4-WALL-THROWBACK-SHAMES-DID-NOT-START-IN-2026`.
- **Receipts:** Woohyuk `820514157710671882` (2021-03-13: `are we doing throwback shames`); Key `946484073768054815` (2022-02-24: visits the Wall to count her appearances and wonders whether to be ashamed or impressed by Mugs's screenshot labor).
- **Cross-surface check:** MAIN already carries both beats in `src/pages/archive/wall.astro` and `src/lib/wall-archive-exhibits.ts`; no MAIN edit was needed. WIKI's existing `wall-shame-worthfull-history` Episode had the later evolution but omitted this early retrospective genealogy.
- **WIKI reader path changed:** `src/data/integrator-episodes-wall-20260829.ts`. Extended the existing Episode logline and added Woohyuk + Key to its cast; no duplicate Episode and no copied MAIN prose.
- **Reader commit:** `d9607d9431db8b8918802dd1737bf5cbb9f1b50a`.
- **Verification:** Build run [46431861142](https://github.com/bossmugen/underlords-wiki/actions/runs/46431861142), job `141893421982`: **SUCCESS**; built-site audit passed **660 HTML files / 26,743 internal references**, including `/episodes/wall-shame-worthfull-history/`. Pages run [46431861140](https://github.com/bossmugen/underlords-wiki/actions/runs/46431861140): build/deploy/report jobs `141893423601` / `141893698279` / `141893870545` all **SUCCESS**; `preview=false`; exact `pages_build_version` `d9607d9431db8b8918802dd1737bf5cbb9f1b50a`; artifact `15383983906`; live URL https://bossmugen.github.io/underlords-wiki/.
- **Operational ledger:** `ops/site-integration-ledger.json` entry `august-reunion-wall-throwback-shames-genealogy-run267` added in commit `a94b234621c5492f81b7cc6c3d58cb914b8d9560`.
- **Backlog remains open:** August Reunion is still **26/27** file-level handoffs; Main HQ is **22/47** per the latest branch-state note (older WIKI state still says 47 without distinguishing dispositioned vs remaining). Distinct accepted A/B remainder remains **unknown / not certified / not zero**. This is one subcandidate integrated, not a family-exhaustion claim.


## Run 268 — 2026-11-30 — Photo Submissions: HamitteY pronoun-neutrality repair

- Full miner census (MAIN): **30 active refs / 138 remote branches**, 26 slash-style and 4 hyphen-style; 0 missing entries, 0 newly discovered, 0 advanced at final refresh.
- Assigned photo source: `archive-miner-photo-submissions-2021`; checkpoint read first. `site-candidate-2026-08-27-0010-hamittey-entry-to-flowers.md` (receipts `800632681950871552`, `819966871330750494`) and `site-candidate-2026-08-27-0010-early-repeat-entry-context.md` were checked against current MAIN and WIKI. The chronology for HamitteY and the LEXI/Laila/Miihi entry context was already represented; no duplicate prose was added.
- Reader-facing correction: the MAIN biography used he/him while the active WIKI narrative used she/her and the WIKI dossier used he/him. No user-confirmed pronoun lock exists. All HamitteY narrative references now use name-only phrasing; the unresolved boundary is backstage.
- MAIN path: `src/content/people/hamittey.md`; reader commit `a8bddef7cd9fc33261434490d3861e4779fbbea9`; Cloudflare build/deploy/live-marker run `46435323743` succeeded on the exact commit.
- WIKI paths: `src/data/character-biographies-hamittey.ts`, `src/data/dossier-snapshots/hamittey.md`, legacy `src/data/character-bios-run256-photo-hamittey.ts`; reader commit `c18adb43708e468c0fa213179fb23f41d0ae6c20`; Astro build `46435900224` and GitHub Pages deploy `46435900597` succeeded. Exact commit statuses `wiki-build` and `wiki-preview` are success.
- Photo inventory unchanged: **28 named files / 34 headings** (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B; 2 aggregate handoffs remain open; accepted A/B remainder is not certified zero. Do not mark the family exhausted.
- Additional branch review: `archive-miner/chat-2026-08-19-1857-a634` was reviewed from merge-base to HEAD; the eyelash banana, Mia's low-barrier bad-art mechanism, and weekly planners remain a separate PR/Character Bible/Slice integrator's work. No public change here; consumed SHA advanced to `f27c3a994a38eb9c3ff21630f7300e66ac32f75d`.
- Club-only recovery continued checkpoint-first for 2021–2026 and 2020. No new branch delta; their A/B/media/identity backlogs remain with the separate integrator and their consumed SHAs were not changed.
- Held: HamitteY pronouns, Flowers authorship/capture/featured-person identity, two aggregate photo handoffs, source-blocked media, and unresolved PR/Character Bible/Slice details. No material was published to only one surface.


### WIKI ledger validation follow-up — 2026-11-30

The first metadata commit `07c2cdbf2c66c1371c8cfe161e31c418a183fe72` failed the WIKI `audit:site` check. Exact failure: `Ledger photo-hamittey-pronoun-neutrality-copy-repair-run796 points to missing file: src/content/people/hamittey.md`. The MAIN reader path had been placed in the WIKI ledger's repository-local `files` array.

Corrected in commit `19b702cdbd793e12450532393ef3f588bd91a098`: `files` now contains only WIKI paths; the MAIN path is stored separately in `mainReaderPaths`. The corrected commit passed Astro build run `46437928663` and GitHub Pages deploy run `46437927973`. Pages reported `preview=false`, `pages_build_version=19b702cdbd793e12450532393ef3f588bd91a098`, and deployment success at `https://bossmugen.github.io/underlords-wiki/`. The reader content itself had already passed and deployed on `c18adb43708e468c0fa213179fb23f41d0ae6c20`; the failure was limited to the WIKI ledger metadata and was corrected before finalizing this run.


## 2026-11-30 — Run269 BACKROOM / Anayss battle-briefing biography fold (WIKI-only; integrated and verified)

### Full branch census and review rotation

- MAIN census: **138 remote refs; 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`); 0 missing tracked refs, 0 newly discovered refs, 0 advanced heads** at the census. The census is persisted in MAIN `archive-intake/INTEGRATOR_BRANCH_STATE.json`.
- Assigned publication family: BACKROOM, source branch `archive-miner/backroom-deals-2026-08-24`, HEAD / last_seen `9c143a7c146af4fc90de4b258bee1c848a2818a0`. No miner delta advanced; `last_consumed_sha` remains null. The family is not exhausted.
- Read the BACKROOM checkpoint first, then the candidate/receipt handoffs and the already-published MAIN/WIKI reader owners. The root checkpoint is an older Pass12 snapshot; the current pass-specific checkpoint and integration history record the later review through Pass61. No raw archive was re-mined.

### Concrete reader repair

- Exact source candidate: `archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates.md#Battle Dress Code`; supporting `receipts.md#Contest fashion/stripper language`.
- Receipt IDs: `890022112847355905`, `890757214166483025`, `892559436030300170`, `893281612089921566`, `895110804741980160`, `895827982428553308`, `910320565007552542`, `910329276786692116`.
- MAIN already contains the full person-first scene in `src/content/people/anayss.md`; no MAIN prose was duplicated.
- WIKI already contained Episode `anayss-battle-briefing-dress-code-2021` and its Anayss dossier link, but the visible Cast biography omitted the scene. The repair folds it into the existing Anayss story rather than adding another event-ledger paragraph.
- WIKI reader path changed: `src/data/character-bios-officers-anayss-deep.ts`. The new narrative connects practical class/tower assignments with Anayss's `lovely strippers` greetings, spanking jokes, school/red/pink/kimono themes, the November `N A K E Y` call, and Gabu's immediate `LESGOO NAKEYYY`. The contrast is the character point: she can coordinate the actual fight and keep the briefing ridiculous at the same time.
- The same edit removed visible archive-report / anti-fanon caveats from the Anayss overview and history fields. Canon/provenance boundaries remain in backstage `canonNotes` and claims.
- Reader commit: `47c18c06ce02d0f47ef78758fb28b9a7c00358ff`.
- Astro build: [run 46440097384](https://github.com/bossmugen/underlords-wiki/actions/runs/46440097384), job `141922482440`: **SUCCESS**.
- GitHub Pages: [run 46440096998](https://github.com/bossmugen/underlords-wiki/actions/runs/46440096998), build job `141922482320`, deploy job `141922876246`, report job `141923045640`: all **SUCCESS**; `preview=false`; exact `pages_build_version` `47c18c06ce02d0f47ef78758fb28b9a7c00358ff`; artifact `15389187520`; `wiki-preview` status SUCCESS; live URL https://bossmugen.github.io/underlords-wiki/.
- WIKI operational ledger row: `backroom-anayss-battle-briefing-bio-fold-run269`, status `integrated_verified`. This is a WIKI biography-completeness repair, not a new Episode or a new A/B discovery.

### Remaining BACKROOM debt

- Still **57/60 file-level handoffs dispositioned**; three exact-media holds remain: Cen NightLife/SCARY original media (receipts `896927530597097533`, `900473087999496212`), Celeana trigger image (`850499110141558814`, `850498788299636747`), and Tae roach-casualty screenshot (`870839877002993684`; text-only scene is already published).
- Separate Pass36 `IMG_8410.png` visual hold (`973675315169738804`), six unavailable `war room.zip` backing bytes, and Pass53/55/56 Officers Only material remain blocked/withheld.
- Distinct accepted A/B candidate remainder remains **unknown / not certified / not zero**. Do not mark BACKROOM consumed or exhausted from this one biography fold.

### Additional anti-starvation review

- Reviewed `archive-miner/chat-2026-08-19-2312-b7d4`, HEAD `28c6d9f04338150c78342a19531d6bbf15c102b6`, from merge-base `e9d739eeca2bff747c95e3caed707aff40dc25fd`. Changed intake paths were exactly `checkpoint.md`, `open-questions.md`, and `site-candidates.md` under `archive-intake/chat-2026-08-19-2312-character-pr-slice-three-secondary-handoffs-b7d4/`; referenced findings, people, motifs, receipt index, manifest, and integration state were also read.
- The three assigned inputs are derivative Character Bible / PR / Slice handoffs. No new A/B finding emerged; the PR communal-object, Em identity, Ansun `for posterity` artifact, old-banner nostalgia, and 2026 history-film claims still need the missing primary PR/Character Bible/Slice payloads. This is delegated to the PR/Character Bible/Slice integrator; no reader edit or raw archive mining was warranted.
- MAIN branch state advances that branch's `last_consumed_sha` to `28c6d9f04338150c78342a19531d6bbf15c102b6` with the no-public-change reason recorded; status becomes `pending_publication_delegated`. This does not close the missing-source questions.
- Continued Club-Only recovery by rereading the 2021–2026 and 2020 checkpoints plus their current site-candidate handoffs. Both branches remain at their consumed HEADs; existing person/episode backlogs and retrieval/source-locality limits remain with their assigned integrator. No duplicate reader prose was added.

### Surface split

- MAIN remains the richer public Anayss biography and already carried the battle-briefing scene.
- WIKI now carries the scene inside its structured Cast narrative, alongside the existing searchable Episode. No identical prose was mirrored.
- MAIN reader files/build/deploy were unchanged this run; WIKI reader content is verified at the exact deployed Pages version above.

## 2026-11-30 — Run270 — Oyasumi's unsellable-items confession folded into the Cast story (WIKI-only)

- **Source branch:** archive-miner/aug-2026-living-ensemble-hourly, HEAD / last_seen / last_consumed fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b (no branch delta; this is publication-debt repair).
- **Exact handoffs:** archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/checkpoint.md, hourly-2026-08-26-run05-site-candidates.md, hourly-2026-08-26-run05-findings.md, and hourly-2026-08-26-run05-receipts.md.
- **Receipt:** Oyasumi, 2023-03-25 07:38 PDT, 1089196588016074903: Lol remember doing that to ansun with unsellable items; five Nusna_Yippee reactions. No true Reply edge in the retrieved snippet; original items, game mechanic, other participants, and original date/channel remain unstated.
- **MAIN cross-check:** already present in src/content/people/oyasumi.md; no MAIN reader edit.
- **WIKI reader repair:** the structured Cast dossier already carried the claim in src/data/dossier-snapshots/oyasumi.md, but the visible narrative omitted it. Folded the callback into the existing Evidence cop keeps reopening his own case paragraph in src/data/character-biographies-oyasumi.ts; no duplicate Episode and no archive-report paragraph.
- **Reader commit:** 64d271b0a994977ee08fc35056defca6b9daabb1.
- **Verification:** Astro build 46443696407, job 141935267682, SUCCESS; generated /characters/oyasumi/index.html; built-site audit passed 660 HTML files / 26,743 internal references. Pages 46443696383, deploy job 141935619191, report job 141935785490, SUCCESS; preview=false; exact pages_build_version=64d271b0a994977ee08fc35056defca6b9daabb1; artifact 15391850335; wiki-preview status SUCCESS.
- **Surface split:** WIKI-only because MAIN already had the person-first scene and WIKI already had the structured claim; the missing layer was the visible WIKI Cast narrative. No identical prose was mirrored.
- **Backlog remains open:** August Reunion 26/27 file-level handoffs; Main HQ 22/47; distinct accepted A/B remainder remains unknown / not certified / not zero. This is one subcandidate, not family completion.


## 2026-11-30 — Run271 — Sye's New Year Photoshoot scene folded into the Cast story (WIKI-only)

- **Source branch:** `archive-miner-photo-submissions-2021`, HEAD / last_seen / last_consumed `d45d441feca0110e9495f49b13df9666982bb45c`. The full branch census found no head advance; this is publication-debt repair, not a new miner delta.
- **Exact source candidate:** `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-26-1445-sye-new-year-frontstage-backstage.md`, folded with `site-candidates.md#Sye logs in for the photoshoot itself`. Receipt `796514531010019328`; attachment `796514530498576414` remains uninspected and was not shown or described.
- **MAIN cross-check:** `src/content/people/sye.md` already carried the complete person-first scene: the New Year post's hundred-tries line, its quoted sparks/new-beginnings line, and the Jan. 31 Example Photos sequence. No MAIN reader edit. Existing live production marker remains `a8bddef7cd9fc33261434490d3861e4779fbbea9`, Cloudflare run `46435323743` / job `141905653502` SUCCESS (305 pages / 10,500 internal hrefs).
- **WIKI cross-check:** `src/data/dossier-snapshots/sye.md` already contained the structured claim, but `src/data/character-biographies-sye.ts` omitted the scene from the visible Cast narrative. Added one paragraph inside Sye's existing 2021 section; no duplicate Episode, no repeated MAIN prose, and no source-report wording. The paragraph preserves the distinction between Sye posting the quoted line and its unknown original author, and between POSTED BY and image maker/capturer/featured-person credits.
- **WIKI reader commit:** `ab428d11974dc45f8ff5040ed5a5d3285aa1ba49`; Astro build `46447321888`, job `141948103218`, SUCCESS. The same-commit `wiki-preview` status is SUCCESS; the Pages workflow reports success only after both its build and deploy jobs, with `preview=false` and the deployed commit/version `ab428d11974dc45f8ff5040ed5a5d3285aa1ba49`.
- **WIKI ledger:** `photo-sye-new-year-frontstage-backstage-cast-bio-fold-run271`, `integrated_verified`; the exact reader path is `src/data/character-biographies-sye.ts`. Ledger metadata commit: `39b1bfde746015a577c31cae1b6b5a37a3263dc8`.
- **No family closure:** the Photo family remains `pending_publication`; `site-candidates.md` and `site-candidates-hourly.md` remain the two open aggregate handoffs. The 28 named files / 34 headings remain dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); the distinct accepted A/B remainder is unknown / not certified / not zero. No consumed SHA advance.
- **Additional anti-starvation review:** `archive-miner/daycare-2020-2026-hourly` checkpoint and final 2026-09-22 handoffs were read (checkpoint, final findings, receipts, people, rabbit holes, site candidates, manifest, and integration state). Its quarry is explicitly exhausted at the current archive boundary. The final Gilli older-account identity bridge and probable paid voice-effect tinkering were reconciled; that publication family belongs to the separate integrator. This was a partial recovery review of the pending branch, not a full historical-delta consumption; `last_consumed_sha` remains null and the branch stays overdue.



## 2026-11-30 — Run272 — Nhou's Lonely self-💩 scene folded into the WIKI Cast story (WIKI-only)

- **Photo source:** `archive-miner-photo-submissions-2021`, HEAD / last_seen / last_consumed `d45d441feca0110e9495f49b13df9666982bb45c`; no branch delta. Exact candidate `site-candidate-2026-08-26-2210-nhou-self-poop-reaction.md`; receipt `812921630560092200`; Nhou's stable account appears in the ten-user 💩 reaction list. Timing and intent remain unresolved.
- **MAIN:** `src/content/people/nhou.md` already contains the scene in Petty Crimes; no reader change.
- **WIKI:** the structured dossier claim and Episode already existed, but the visible Cast narrative omitted the self-reaction. Added one person-level paragraph to `src/data/character-biographies-nhou.ts#Petty Crimes`; corrected the existing `nhou-lonely-self-poop-reaction-2021` Episode in `src/data/integrator-episodes.ts` from she/her to he/him and removed its visible maker/captor caveat. No new Episode or attribution credit.
- **Reader commit:** `e8f641a85fea6ae863f32d8c81872da092921356`. Astro build [46451210403](https://github.com/bossmugen/underlords-wiki/actions/runs/46451210403) / job `141961936277` SUCCESS; full sync/site/Astro/built audit pipeline passed, with 660 HTML files and 26,743 internal references. Two pre-existing orphan-page warnings remain (`/characters/key`, `/characters/torr`). Pages [46451210423](https://github.com/bossmugen/underlords-wiki/actions/runs/46451210423) build/deploy/report jobs SUCCESS, `preview=false`, exact `pages_build_version=e8f641a85fea6ae863f32d8c81872da092921356`.
- **MAIN production:** live reader commit `a8bddef7cd9fc33261434490d3861e4779fbbea9`, Cloudflare run [46435323743](https://github.com/bossmugen/underlords/actions/runs/46435323743) SUCCESS. Current master `bd1fa32f08aa4d5c9ea78a59d4ad6a24faaaed2a` is ahead only by six intake/integration files; no public reader path changed.
- **Additional branch rotation:** `archive-miner/chat-2026-08-24-2252-pr-slice-character` reviewed checkpoint-first from merge-base `7f71452c68587e932f11ed34f2ea1b76e6679e75` through HEAD `14cbdcd0e48add122c7ab778033d65d2732dd5b1`; all four changed intake paths read. Derivative-only B residue: hand turkeys and mascots; raw PR source, IDs, dates, contributors, and binaries absent. No public edit; delegated to the separate PR/Character Bible/Slice integrator. MAIN consumed SHA advanced to that HEAD; status `pending_publication_delegated`.
- **Photo debt remains open:** 28 named files / 34 headings dispositioned; two aggregate handoffs open; three source/provenance holds; one superseded; distinct accepted A/B remainder unknown / not certified / not zero. No Photo consumed-SHA advance and no family-exhaustion claim.


### Final WIKI state deployment — Run272

- WIKI integration ledger/state commit `f0396272e7f2d9e656597f5471329f8149581206` passed Build Underlords Wiki run [46451624691](https://github.com/bossmugen/underlords-wiki/actions/runs/46451624691), job `141963398931`, and Pages run [46451625512](https://github.com/bossmugen/underlords-wiki/actions/runs/46451625512): build, deploy, and report jobs SUCCESS. The deploy job used `preview=false`; exact `pages_build_version=f0396272e7f2d9e656597f5471329f8149581206`; artifact `15395095412`; live URL https://bossmugen.github.io/underlords-wiki/.
- The WIKI operational ledger now includes the final-state verification fields for this candidate. The final state follow-up commit is separately verified by its own exact-head workflow before this run is closed.


### Nhou pronoun lock — 2026-09-20 user correction

- Mugs explicitly confirmed Nhou uses **he/him**. The 2026-08-26 Photo Submissions candidate's she/her wording is retained as source text only and does not override the correction.
- MAIN hard lock: bossmugen/underlords/CANON_LOCKS.md, commit bb1ddefa5fbf312d566580ffbd6f6219996681b8.
- WIKI backstage note: src/data/dossier-snapshots/nhou.md antiFanon. Public Cast and Episode copy use he/him; no identity is inferred from the candidate's pronouns.


## 2026-11-30 — Run273 — BACKROOM Moments Side Door voice repair

- The already-integrated `Moments Side Door` scene received a voice repair, not a new A/B finding. WIKI's existing `moments-submission-side-door-2021` Episode now tells the Ethereal/Forsaken visitor pattern without public source-housekeeping caveats.
- Reader commit `ab63a3929d02943eafbae4a982bb1afde7bcfdb4` changed `src/data/integrator-episodes.ts`. Astro build `46453132678` succeeded. The initial Pages run was superseded by a concurrent state commit; descendant `67560996f140b67eb754e7985a615985ce240270` contains the reader commit and was deployed by Pages run `46453228762` with `preview=false`, exact `pages_build_version=67560996f140b67eb754e7985a615985ce240270`, artifact `15393789687`; build run `46453228958` and `wiki-preview` status both succeeded.
- MAIN companion edits: `src/content/records-events.json`, `src/content/people/ephxs.md`, `src/content/people/reiinnaa.md`, commit `f68c967af11a3ed31a6f41eb7053176953a591ea`; Cloudflare run `46453123008` / job `141968721943` succeeded and the live marker matched the exact commit. MAIN retains richer story; WIKI retains the structured Episode.
- Full census: 30 miner refs (26 slash / 4 hyphen), 138 repository refs, 0 new/missing/advanced. One additional derivative branch was reviewed and consumed through `d039802fd101b147a421ebef0cc6c50c634e2b1c` with delegated no-public-change reason. The Barrels Gabu / `whoamii_9` attribution conflict is held for its separate owner.
- Club-Only 2021–2026 and 2020 checkpoints and accumulated handoffs were re-read; both remain at consumed HEADs (`e45fb11c9239e236231bb65645dfd0285bc0078b`, `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`). No new intake delta or raw archive re-mining.
- BACKROOM remains open: 57/60 file-level handoffs dispositioned, 3 exact-media holds; Pass36 image and unavailable `6 war room.zip` remain blocked; Pass53/55/56 Officers Only material remains withheld; distinct accepted A/B remainder is unknown / not certified / not zero. Its `last_consumed_sha` remains null.


## 2026-11-30 — Run274 — Main HQ: Anayss Otter Videos

- Full repository census: 138 remote branches; 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`); no missing miner refs. The assigned August Reunion and Main HQ branches remain overdue/open.
- Primary publication-debt repair: `archive-miner/main-hq-hourly` → `archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-25-0245.md`; receipts `752227579771224124` and `752227616878100551`. Anayss's one-off `so many otter's vids lol` admission is now a small Petty Crimes detail, not a recurring UL motif.
- MAIN reader: `src/content/people/anayss.md`, commit `a2aad87bed4118df9fec5d7c9a1df646946a757a`; production workflow [46454317760](https://github.com/bossmugen/underlords/actions/runs/46454317760), job `141972987569`, passed exact-master build/deploy/live-marker verification.
- WIKI reader: `src/data/dossier-snapshots/anayss.md`, commit `98ff2a5b92a72bd4c9db9a5ccf020b8198842246`; build [46454339535](https://github.com/bossmugen/underlords-wiki/actions/runs/46454339535), job `141973069628`, SUCCESS; Pages deploy [46454339677](https://github.com/bossmugen/underlords-wiki/actions/runs/46454339677), deploy job `141973465584`, report job `141973633408`, SUCCESS. Live route: https://bossmugen.github.io/underlords-wiki/characters/anayss/.
- No new Episode was created: this is one personal-interest detail. MAIN uses a Petty Crimes bullet; WIKI uses a structured dossier detail with different copy.
- Assigned family inventory remains open: Main HQ **22/47** file-level handoffs; August Reunion **26/27**. Distinct accepted A/B remainders remain unknown / not certified / not zero. Do not mark either family consumed or exhausted.
- Selected August Reunion candidate cross-checks found the reviewed material already represented on current readers; no duplicate prose was added. The August branch remains open.
- Identity correction preserved: the historical Momo/Mia twin candidate is resolved in the readers as Mimi/Momo, not Mia/Momo; no identity merge was introduced.
- Additional anti-starvation review: `archive-miner/louvre-ai-art-athenaeum-other-games-hourly`, checkpoint plus `saturation-audit-2026-09-22-0907.md`. The audit concludes the assigned quarry is exhausted at the current access boundary: the three raw ZIP materializations failed and the apparent Other Games ZIP was Matryoshka draft fiction, not UL data. No public change; this was checkpoint/audit-only partial review, so its `last_consumed_sha` remains null.
- No consumed-SHA advances this run: the assigned August/Main HQ branches were already consumed through their recorded HEADs; this was older publication-debt repair. Main HQ remains 22/47 and August Reunion 26/27.


### Run274 final metadata verification

- The WIKI integration-state/ledger commit `e5cedd518a0e0b1cdda82e4f3abfc177a32a1702` passed Build Underlords Wiki run [46455099791](https://github.com/bossmugen/underlords-wiki/actions/runs/46455099791), build job `141975802669`, and GitHub Pages deploy run [46455099795](https://github.com/bossmugen/underlords-wiki/actions/runs/46455099795), deploy job `141976103455`, report job `141976265414`; both build and deploy succeeded, and the `wiki-preview` commit status is SUCCESS with the live Pages target URL.
- MAIN metadata verification caught one schema mistake: commit `06f381099717aa6f6514ef8ecae54163617e2281` failed because `statuses` and `clearanceLevels` were written as objects rather than the required arrays. The arrays were restored in `ffb41cf60eefc6016d1f8f259804cfde57b41dfb`; exact-master run [46455262946](https://github.com/bossmugen/underlords/actions/runs/46455262946), job `141976394463`, then passed build/deploy/live-marker verification. The Anayss reader commit remained live; no content rollback was required.

## 2026-11-30 — Run275 — Photo Submissions / Gabu Cast biography voice repair

- **Branch census:** 30 active miner branches across 138 repository refs (26 `archive-miner/*`, 4 `archive-miner-*`); all 30 current heads matched `last_seen_sha`, with 0 new, missing, or advanced branches. Photo Submissions branch `archive-miner-photo-submissions-2021` remains at HEAD / last_seen / last_consumed `d45d441feca0110e9495f49b13df9666982bb45c`; this is publication-debt work, not a new miner delta.
- **Exact candidate:** `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-26-2110-photoshoot-event-commands.md`; receipts `904887320279396372`, `904887320883396658`, `915994853228281897`, `915994854578864148`, `915994951878340658`, `915994952721395753`, and `923268688151445544`.
- **MAIN reader repair:** `src/content/people/gabu.md` received a small voice cleanup: removed the defensive “invented mentorship title” line, the “not a secret degree” caveat, and meta wording around the scheduled/public FESTIVAL close and Photoshoot runbook. The existing person-first Gabu/Saber story remains the canonical MAIN narrative. Reader commit `99f757d86b77fb4d436b693fbc8927846603f5ba`; Cloudflare Production Build + Deploy run [46458699795](https://github.com/bossmugen/underlords/actions/runs/46458699795), job `141988666218`, SUCCESS. Built 305 pages; verified 132 public person Markdown bodies and 10,501 internal hrefs across 306 generated HTML pages. Cloudflare live production marker matched exact commit `99f757d`.
- **WIKI reader repair:** `src/data/dossier-snapshots/gabu.md` was rewritten as a person-first Cast story. It keeps the shy-to-`dumdum` progression, Bulbasaur/hydration shorthand, human-maintained Saber reminders, the FAMILY deadline handoff with Anthos, Sye's design suggestion and Gabu's quick uptake, the Barrels→Broken Contests rename, sea-animal detour, 2026 “who knows all the answers” callback, and Lobby welcome. Visible source/canon caveats and receipt-list housekeeping were removed; frontmatter claims/antiFanon/source metadata remain intact. Existing structured Episode `gabu-photoshoot-saber-runbook-2021` remains the WIKI episode owner. No new Episode, no claim Gabu programmed Saber, no appointment chronology, and no formal handover claim. The Sep.20 scheduled FESTIVAL close / Sep.24 public close dates remain visible without an invented explanation.
- **WIKI reader commit:** `04f26d4a7c08e25b811abf3cec6b1ef1a4d2deac`. Astro build [46458783346](https://github.com/bossmugen/underlords-wiki/actions/runs/46458783346), job `141988955929`, SUCCESS; 660 pages built and built-site audit passed (660 HTML files / 26,743 internal references). Pages deploy [46458783345](https://github.com/bossmugen/underlords-wiki/actions/runs/46458783345), deploy job `141989344504`, report job `141989510738`, SUCCESS; `preview=false`; exact `pages_build_version=04f26d4a7c08e25b811abf3cec6b1ef1a4d2deac`; artifact `15396563660`; live URL https://bossmugen.github.io/underlords-wiki/characters/gabu/.
- **WIKI ledger:** added `photo-gabu-runbook-cast-voice-repair-run275` as `integrated_verified` in `ops/site-integration-ledger.json` (58 entries); metadata commit `780a7a35c2be28751e2a9df628c0b0a441c8204f`. Final ledger/state descendant verification is recorded after its own build/Pages deployment.
- **No new A/B finding:** this is a voice/reader repair to an already-integrated Photo candidate. No public scene was duplicated and no new Episode was created.
- **Photo inventory remains open:** 28 named candidate files / 34 cumulative headings remain dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded). The two aggregate handoffs `site-candidates.md` and `site-candidates-hourly.md` remain open; distinct accepted A/B remainder remains unknown / not certified / not zero. Holds remain: winner→poster bridge `795646309440815114`; missing reply parents `835940038549569627` and `872535327926009928`; inaccessible original media `835598011547516950` and `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel audience/visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits. The Photo branch remains review_overdue/pending-publication and is not exhausted.
- **Additional anti-starvation review:** `archive-miner/louvre-ai-art-athenaeum-other-games-hourly` checkpoint and `saturation-audit-2026-09-22-0907.md` were re-read after the prior partial review. The newer checkpoint/audit says exhausted at the current access boundary; raw Louvre/AI Art/Athenaeum ZIP materialization failed and the apparent Other Games ZIP is Matryoshka draft fiction, not UL source. Its older `rabbit-holes.md` still says “ACTIVE — NOT EXHAUSTED”; preserve this stale-state contradiction, follow the newer checkpoint/audit, and do not reopen without a listed new-source trigger. This remains a partial baseline review: `last_consumed_sha` stays null and status is review_overdue.
- **Recovery continuation:** Club-Only 2021–2026 and Club-Only 2020 checkpoints were re-read directly on their miner branches. Both remain at consumed HEADs `e45fb11c9239e236231bb65645dfd0285bc0078b` and `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`; no new intake delta, no raw archive re-mining, and no cursor change. Target-room source-locality and Feli↔Mugs / unavailable .z02–.z07 blockers remain with their assigned integrator.
- **Consumed SHA updates:** none. Photo remains consumed through `d45d441feca0110e9495f49b13df9666982bb45c`; Louvre remains null because its historical intake-only baseline is not fully reviewed; Club-Only 2021–2026 and 2020 remain consumed through their current heads.


---

# Run276 — 2026-11-30 — BACKROOM FUSKAmeme Cast voice repair

## Source review
- Primary source branch: `archive-miner/backroom-deals-2026-08-24`, HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`. The Backroom baseline remains partial and unconsumed; `last_consumed_sha` stays `null`.
- Candidate: `archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-44.md`, supported by `findings-pass-44.md` / `receipts-pass-44.md`, receipt `842575530704371773`.
- The FUSKAmeme Cast dossier already existed, but its visible paragraph told readers that the image had not been inspected and explained why the person was retained. Rewrote the narrative as a person-first Photoshoot entrance: one May 13, 2021 upload, no caption, two custom reaction groups reaching eleven each. The image-inspection/provenance boundary remains in the Gallery/media note and frontmatter; no visual contents, maker, photographer, capturer, featured subject, or placement are inferred.
- This is a voice/completeness repair to an already-integrated candidate, not a new A/B finding or Episode.

## WIKI publication
- Reader path: `src/data/dossier-snapshots/fuskameme.md`.
- Reader commit: `db67e37da9aeac8ba6dad3a090b9501a1ca20766`.
- Astro build: [46462623460](https://github.com/bossmugen/underlords-wiki/actions/runs/46462623460), job `142002670038` — SUCCESS.
- GitHub Pages deploy: [46462623540](https://github.com/bossmugen/underlords-wiki/actions/runs/46462623540), deploy job `142002984462` — SUCCESS; `preview=false`; Pages build version `db67e37da9aeac8ba6dad3a090b9501a1ca20766`; artifact `15398812931`.
- Live route: https://bossmugen.github.io/underlords-wiki/characters/fuskameme/.

## MAIN companion change
- MAIN reader path: `src/content/people/fuskameme.md`.
- MAIN reader commit: `99a98ba4581a3a13b28eac2766c16e450bfd0a13`.
- Cloudflare production run [46462616400](https://github.com/bossmugen/underlords/actions/runs/46462616400), job `142002646054` — SUCCESS; exact live production marker matched the commit. Built 305 pages, verified 132 public person bodies and 10,501 internal hrefs across 306 generated HTML files.

## Branch review / scope
- Full miner census: 30 active refs (26 slash / 4 hyphen); no new or advanced heads. Post-review: 8 overdue, 8 delegated publication, 5 pending review, 8 recovery-current, 1 source-blocked-reviewed-current.
- Additional branch `archive-miner/chat-pr-slice-character-e18c-hourly` was reviewed from merge-base `8a1cf77...` through HEAD `dc4b48188d3e772f9da06b6eae2cbd020c02ae62`, using only changed intake handoffs. The 2026-08-28 checkpoint says no new A/B evidence; the derivative PR / Slice / Character quarry is source-exhausted at its current boundary.
- The weekly-planner practice is already present on MAIN. WIKI's WolfPhenix dossier has the planner chronology but not the full user-confirmed distributed-practice detail; that remaining WIKI completeness item is delegated to the other integrator. The branch's April 2 Poster Maker Callout labels account `783389804079349800` as Mia, but the current resolved identity correction assigns that account/callout to Mimi / Opalite Honey, not Mia. No stale attribution was published. The branch's consumed SHA advances through HEAD with a durable delegated/no-public-change reason.
- Club-Only 2021–2026 and Club-Only 2020 checkpoints were re-read. Both heads still equal their consumed SHAs; no new intake delta. The 2021–2026 source-locality retrieval blocker and the 2020 Feli↔Mugs pinned-artifact / unavailable `.z02`–`.z07` dependencies remain.

## Backlog status
- BACKROOM remains 57/60 file-level handoffs dispositioned; three exact-media holds remain. Separate Pass36 `IMG_8410.png`, unavailable `6 war room.zip` bytes, and Officers Only material remain blocked/withheld.
- Distinct accepted A/B remainder remains **unknown / not certified / not zero**. Do not mark BACKROOM consumed or exhausted from this repair.


---

# Run277 — 2026-11-30 — PHOTO Ren RELAX Cast narrative fold

## Photo Submissions publication repair
- Source branch: archive-miner-photo-submissions-2021, HEAD d45d441feca0110e9495f49b13df9666982bb45c (unchanged; consumed SHA not advanced).
- Exact candidate: archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-25-1945-ren-relax-custom-emotes.md.
- Primary receipt: 842600913633148938; attachment 842600913410457600; cross-person companion receipt 900159114997530644.
- MAIN comparison: src/content/people/ren.md already carries Ren's May RELAX custom-emote caption and the seven-date Example Photos work; no duplicate MAIN prose and no MAIN reader edit.
- WIKI comparison: src/data/dossier-snapshots/ren.md already held the structured claim and attribution boundary; src/data/integrator-episodes.ts#ren-ghostt-custom-emote-photo-captions-2021 already owns the Ren/Ghostt cross-person custom-emote pattern. The visible Cast narrative module src/data/character-biographies-ren.ts omitted Ren's own use of the visual vocabulary. Folded one short, person-first sentence into the existing quote/language section; no new Episode and no receipt-report paragraph.
- Attribution remains distinct: SAID BY Ren = two custom emotes; POSTED BY Ren = attachment; MADE BY / CAPTURED BY / identities of the two people pictured remain unresolved. The 12.7-second edit is not narrated as a personality trait because the pre-edit body is unavailable.
- WIKI reader commit: 479eff215f8caaf3ed2a75f6f4665c0cc66d04e0.
- Build 46468576154, job 142023906524: SUCCESS; 660 pages built; built-site audit passed for 660 HTML files and 26,743 internal references.
- Pages deployment 46468576215, deploy job 142024303911, report job 142024454125: SUCCESS; preview=false; artifact 15401543340; exact pages_build_version=479eff215f8caaf3ed2a75f6f4665c0cc66d04e0; live URL https://bossmugen.github.io/underlords-wiki/characters/ren/.
- This is one WIKI-only Cast narrative-completeness repair; MAIN already had the scene. No new A/B discovery, no new Episode, and no Photo-family closure.

## Additional branch review / anti-starvation
- Branch: archive-miner/slice-2020-2021-20260824-2325, merge-base 6a39067bbb9f680e05a1c5d171495411fbad765b, HEAD d779b82a7b242fb26d0a6afb360933b6dadb1a40; 5 commits ahead of merge-base.
- Inspected only changed intake handoffs after checkpoint-first review: checkpoint.md, findings-hourly-20260824-2325.md, receipt-index-hourly-20260824-2325.md, site-candidates.md. No raw archive was re-mined.
- The handoff contains strong A/B candidates for ShiyaX's WOMB EVICTION DAY and COME HITHER language; Gilli's near-drowning callback; Rooks' Bartholomew / Groper Daddy 2000 and Stitch household lore; Ren↔Tae's explicit bestie register; ShiyaX↔Ren/Rummy FATHA/DOUGHTAA fake-family language; and the Slice no-saving-without-permission consent rule, plus ShiyaX's covfefe habit and Mugen's forgotten-phone/wallet/boba anecdote.
- These are outside this run's assigned Photo publication family and belong to the separate Slice/people integrator. No WIKI reader edit was made from this branch. Keep fake-family language nonliteral; preserve unresolved Feli/family-tree genealogy and earliest-origin questions; Bartholomew image content remains uninspected; no Deleted User identity joins.
- Full changed intake delta reviewed; durable no-public-change reason is delegation to the Slice/people owner. Branch consumption is recorded in MAIN branch state through HEAD; no miner branch was merged.

## Recovery continuation and unresolved Photo inventory
- Club-Only 2021–2026 checkpoint re-read directly at its current consumed HEAD e45fb11c9239e236231bb65645dfd0285bc0078b; the target-room source-locality failure remains. No new intake delta, no raw archive re-mining, no cursor change.
- Club-Only 2020 checkpoint re-read directly at its current consumed HEAD ed66714f8d2c18f23bbb2b951bf305f0fa913f21; Danny/Carlene/B-chan additions and the Feli↔Mugs unresolved tree edge remain as recorded. No new intake delta, no raw archive re-mining, no cursor change.
- Photo family inventory remains open: 28/28 named candidate files classified; 34/34 headings dispositioned; 14 reader-covered; 16 workflow-verified; 3 source/provenance-blocked; 1 superseded. The two aggregate handoffs site-candidates.md and site-candidates-hourly.md remain open. Distinct accepted A/B remainder is unknown / not certified / not zero. Exact unresolved dependencies remain the winner-to-poster bridge, missing reply parents 835940038549569627 and 872535327926009928, inaccessible media 835598011547516950 and 850373606083919892, Type-X context, Mërcy identity/context, event-channel audience/visibility, and unsupported maker/capturer/featured-person credits.
- Photo remains review_overdue / pending_publication; do not mark the family exhausted or advance its consumed SHA because this one WIKI Cast paragraph shipped.

## Branch census
- Full census: 138 repository refs; 30 active miner refs (26 archive-miner/*, 4 archive-miner-*); 30/30 tracked identities and last_seen_sha values; no new, missing, stale, or advanced miner heads.
- After the additional Slice review, branch-state counts are 8 review_overdue, 4 pending_review, 9 pending_publication_delegated, 8 recovery_reviewed_current, and 1 source_blocked_reviewed_current.
- Overdue branches remain: All Characters, August Reunion, BACKROOM, Birthdays/PR/VC, Louvre/AI Art, Main HQ, Whiskey, and Photo Submissions.
- Consumed SHA updates: archive-miner/slice-2020-2021-20260824-2325 advanced from null to d779b82a7b242fb26d0a6afb360933b6dadb1a40 after complete changed-intake review and a durable delegated/no-public-change reason. Photo and both Club-Only cursors unchanged.


## Run279 — WIKI ledger schema repair and final verification

- The Run279 reader commit 479eff215f8caaf3ed2a75f6f4665c0cc66d04e0 and its Pages deployment had already succeeded. The subsequent operational-ledger row for Ren's RELAX Cast narrative fold initially omitted the required top-level files array.
- GitHub Actions build validation failed on metadata commits f4541936c1c87d420f5782bd37f862338850e110, c61fb08e6d07738cd4cc4154d45616b11079534a, and 49bdd44c8326749d208db64b5c75c40500474c9a with the exact error: Integration ledger entry is missing id, status, or files.
- Re-read current WIKI main and the current ledger, confirmed this was the only malformed entry, and repaired it with files = [src/data/character-biographies-ren.ts] in commit 952af703c4a9a004494e2673310bf61950889141. The ledger now has 60 entries and zero entries missing id/status/files.
- Final build 46469586491 / job 142027510986: SUCCESS; 661 pages built; built-site audit passed for 661 HTML files and 26,786 internal references.
- Final Pages deployment 46469586657 / deploy job 142028015261 / report job 142028171219: SUCCESS; preview=false; artifact 15400984693; exact pages_build_version 952af703c4a9a004494e2673310bf61950889141; wiki-build and wiki-preview statuses both success.
- The metadata repair did not change the Ren biography copy. It redeployed the same reader content with a valid operational ledger. No reader rollback was needed.


## Run280 — 2026-11-30 — August Reunion Run09 Ghoulie threshold scene (WIKI narrative + Incident)

- **Source branch:** `archive-miner/aug-2026-living-ensemble-hourly`, HEAD / last_seen / last_consumed `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`. No miner delta; this is publication-debt repair.
- **Exact source handoffs:** `archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run09-site-candidates.md` Candidate 1–3 and `hourly-2026-08-26-run09-receipts.md` R09-01–R09-05. Receipts: `820328769863942214`, `820328791925719054`, `820328829204955186`, `820328892085829661`, `820328998470680626`, `820329005218529310`, `820408470394109983`, `820408504392089680`, `820409830212108308`, `820409843197411388`, `820508486822920213`, `820508501516091432`.
- **MAIN cross-check:** `src/content/people/baby-lyssa.md` already tells the March 13 morning strip-club/customer-service scene and the same-day Rooks catch; no MAIN reader edit. `src/pages/history/index.astro` already gives the Discord guild-object creation time (April 3, 2020, 5:40 PM PDT), later channel-object dates, and the invite's `Est. Apr 2020`, while preserving March 2020 club founding as a separate clock.
- **WIKI cross-check:** `src/data/dossier-snapshots/baby-lyssa.md` already had the structured March 13 Cast claim. Its visible narrative was missing the morning scene.
- **WIKI reader paths changed:** `src/data/character-biographies-baby-lyssa.ts` (folded the morning exchange and same-day Rooks echo into the existing 'She gets dragged toward UL while still saying MAYBE?' section); `src/data/integrator-episodes.ts` (added `ghoulie-strip-club-threshold-2021`, a single Wall threshold Incident, not a durable relationship claim).
- **Reader commit:** `49bdd44c8326749d208db64b5c75c40500474c9a`. Initial build `46469380198` / job `142026777552` and Pages `46469380195` / job `142026778267` failed because the existing Run277 Ren ledger row lacked the required top-level `files` array. The failure was exact and unrelated to the new Cast/Incident syntax.
- **Ledger-schema repair / final verified commit:** `952af703c4a9a004494e2673310bf61950889141` restored the Ren row's `files` array. Build `46469586491` / job `142027510986` **SUCCESS**, 661 pages, built-site audit 661 HTML files / 26,786 internal references. Pages deployment `46469586657`, deploy job `142028015261`, report job `142028171219` **SUCCESS**, `preview=false`, artifact `15400984693`, exact `pages_build_version=952af703c4a9a004494e2673310bf61950889141`. Live WIKI route: https://bossmugen.github.io/underlords-wiki/characters/baby-lyssa/.
- **Source-blocked media subcandidate:** R09-01-image0 / attachment `820328769654620230` / archived asset `image0-c0320dcda40cd9cb.png` is absent from the miner branch tree and remains uninspected. Only this image-only subcandidate is `source_blocked`; the text-safe Ghoulie scene and same-day Rooks echo are integrated. No visual description or image was published.
- - **Media-status verification:** ledger/state commit `80f659ab13eb521a7a84e050fef8717dc84f77cb` marked only R09-01-image0 `source_blocked`; build `46471827075` / job `142035430165` SUCCESS; Pages `46471827074`, deploy `142035714052`, report `142035869306` SUCCESS; `preview=false`, exact `pages_build_version=80f659ab13eb521a7a84e050fef8717dc84f77cb`, artifact `15404355652`.
- **Main-only item:** Run09's Discord guild-object timestamp remains on MAIN History; WIKI has no History/chronology route, so no artificial Cast/Location entry was created.
- **Main HQ cross-check:** latest `site-candidates-2026-10-30-2224.md` Yelik arrival/Sniper candidate is already integrated. No duplicate MAIN/WIKI copy; Main HQ remains 22/47 file-level handoffs with distinct accepted A/B remainder unknown / not certified / not zero.
- **Backlog:** August has 27 site-candidate handoff files. Run09 is now fully dispositioned across its three subcandidates (Ghoulie threshold, same-day Rooks echo, Discord guild date). Existing inventory snapshots disagree between 25/27 and 26/27 remaining; preserve that one-file discrepancy pending reconciliation rather than silently normalizing. Distinct accepted A/B remainder remains unknown / not certified / not zero. Main HQ remains 22/47.
- **No family closure:** neither August Reunion nor Main HQ is exhausted or consumed by this single reader repair. Both miner cursors remain unchanged.


---

## Run282 — 2026-11-30 — BACKROOM Zyrcant / Akariel identity correction

### Publication repair
- **Source family:** `archive-miner/backroom-deals-2026-08-24`, current HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`.
- **Exact candidate files:** `archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-58.md`, `findings-pass-58.md`, and `receipts-pass-58.md`.
- Pass58 proposes joining Akariel™ and Zyrcant from stable account `257294164746698763`, especially Lobby message `799125366220390411` (`my ign is still Zyrcant`). This conflicts with hard user-confirmed canon: **Akariel and Zyrcant are separate people**. The source identity merge is therefore not published. The WIKI narrative had absorbed Akariel-specific Lobby/Wall/WALTZ/DUSK material into Zyrcant's biography; those scenes were removed. Voice Challenge and the October 2020 task remain unattributed pending direct author/receipt mapping rather than being assigned to either person.
- **MAIN reader path changed:** `src/content/people/zyrcant.md`. Added the previously published Mugen Server 1-to-Server 2 migration note: AOFT became UL and later merged with Syndicate; Mugen names Zyrcant alongside Apollo and Chilly. The note is a small server-history breadcrumb, not a claim that UL arrived as an inherited friend group.
- **WIKI reader paths changed:** `src/data/character-biographies-zyrcant.ts` and `src/data/dossier-snapshots/zyrcant.md`. The Cast narrative keeps Zyrcant's QOTD, return, Kahoot, old-server callback, and Amaurot role texture; the structured dossier gains the Server 1/Server 2 migration claim. Kept Kahoot receipt `865313236172537866` without inventing an ordinal placement. The earlier WIKI narrative at parent commit `2a4539f77194fb250092ba962f7ea614511783f8` is the retained source reference for the migration note; no new receipt ID for that older detail was present in this BACKROOM pass.
- **MAIN comparison:** `src/content/people/akariel.md` remains separate; the MAIN Zyrcant page now adds the migration context in its own biography voice. WIKI uses a distinct Cast narrative and structured dossier claim, not copied prose.
- **MAIN reader commit:** `269c8f363d422438cb385187b8ada0d5c441f7ec`; final production commit `679b2d4bf1be2ca45142ec0dad7d12ced0cc3150`; run [46477963957](https://github.com/bossmugen/underlords/actions/runs/46477963957), job `142057157809`, SUCCESS; live production marker matched exact commit. Built 306 pages / 10,503 internal hrefs.
- **WIKI reader commit:** `03cd991ef94bb31e60fada3ccf013c516a7e85c6`.
- **WIKI dedicated build:** run [46477689557](https://github.com/bossmugen/underlords-wiki/actions/runs/46477689557), SUCCESS.
- **WIKI Pages deployment:** run [46477689264](https://github.com/bossmugen/underlords-wiki/actions/runs/46477689264), deploy job `142056535403`, report job `142056706910`, SUCCESS; `preview=false`; exact `pages_build_version=03cd991ef94bb31e60fada3ccf013c516a7e85c6`; artifact `15407140555`; live route `https://bossmugen.github.io/underlords-wiki/characters/zyrcant/`.
- MAIN and WIKI ledger row: `backroom-pass58-zyrcant-akariel-hard-canon-correction` (integrated after both exact production deployments succeeded).

### BACKROOM inventory
- Checkpoint-first continuation: `checkpoint.md`, `checkpoint-pass-61.md`, `site-candidates-pass-61.md`, `findings-pass-61.md`, `receipts-pass-61.md`, `rabbit-holes.md`, `manifest.md`, aggregate `site-candidates.md`, and targeted candidate clusters Pass03–12, Pass48–61.
- Pass60 Ephxs/Reiinnaa/BobaReii, Pass59 Nelph/Kahoot, Pass58 Akariel/Zyrcant, Pass57 Yoza, Pass55 Shimoko, Pass54 Amexistir, and Pass61 Panda/Eos + Candy were compared against both readers. Existing reader coverage was not duplicated; Pass53/55/56 Officers Only material remains withheld.
- BACKROOM remains **57/60 file-level handoffs dispositioned**; the three exact-media holds remain Cen NightLife/Scary, Celeana trigger, and Tae roach screenshot. Separate Pass36 `IMG_8410.png`, unavailable `6 war room.zip` bytes, and Officers Only material remain blocked/withheld. Distinct accepted A/B remainder remains **unknown / not certified / not zero**. Do not consume or close the family.

### Anti-starvation and recovery
- Additional overdue branch reviewed checkpoint-first: `archive-miner/daycare-2020-2026-hourly`, HEAD `8817bf01eb43a2d0553bae20bf8339b76cc2cd5c`, merge-base `81cd9b092aae121352a616d9201dadd8b2051e95`. Read root `checkpoint.md` and the final 2026-09-22 checkpoint/findings/receipts/people/rabbit-holes/site-candidates handoffs plus manifest. The miner declares its quarry exhausted at the current archive boundary; the remaining Gilli paid voice-effect tinkering is a Daycare-owner Petty Crimes candidate, not this run's publication family. No Daycare reader edit; one-time baseline reconciliation remains incomplete, so `last_consumed_sha` stays null and the branch remains review-overdue.
- Club-Only 2021–2026 and Club-Only 2020 checkpoints were reread directly on their miner branches, followed by accumulated findings/receipts/rabbit-holes/site-candidates/open questions and the latest 2020 Danny/Carlene/B-chan handoffs. Both heads still equal their consumed SHAs; no new delta, no raw archive re-mining, no cursor change. The 2021–2026 target-room source-locality blocker and the 2020 Feli↔Mugs item-level/pinned-artifact plus unavailable `.z02`–`.z07` dependencies remain.
- Full miner census: **30 active refs** (26 `archive-miner/*`, 4 `archive-miner-*`); 30/30 tracked; 0 new, missing, stale, or advanced heads. Current statuses: 10 review-overdue, 10 pending-publication-delegated, 9 recovery-reviewed-current, 1 source-blocked-reviewed-current, 0 pending-review.
- Overdue branches: All Characters, August Reunion, BACKROOM, Birthdays/PR/VC, Daycare, Louvre/AI Art, Main HQ, Whiskey, Photo Submissions, Wall. Main HQ secondary was consumed as an empty intake delta in Run281 and is no longer overdue.
- **Consumed SHA updates:** none. BACKROOM remains null; Daycare remains null; Club-Only 2021–2026 and 2020 remain at `e45fb11c9239e236231bb65645dfd0285bc0078b` and `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`, respectively.
- Main build attempts on `269c8f3` and `3bbce57` failed on unrelated Run281 ledger issues (`/characters/sye` destination and a withheld screenshot without `reasonWithheld`). The other integrator repaired those entries; final main production build/deploy on `679b2d4` passed. No other integrator's content was edited by this run.


## Run284 — 2026-11-30 — Han's Photoshoot fake retirement folded into the WIKI Cast story

- **Assigned miner:** `archive-miner-photo-submissions-2021`, HEAD / `last_seen_sha` / `last_consumed_sha` `d45d441feca0110e9495f49b13df9666982bb45c`. The branch is unchanged; this is publication-debt repair, not a new miner finding or cursor advance.
- **Exact source headings:** `site-candidates.md#Han's one-month retirement remains a clean tiny arc` and `site-candidates-hourly.md#Han enters the contest like okay fine and then accidentally stays`. Supporting handoffs: `checkpoint.md`, `integrator-handoff-2026-10-30-exhausted.md`, `mining-pass-2026-10-30-2230-exhaustion-audit.md`, `hourly-findings-2026-08-27-0010.md`, `receipts-2026-08-27-0010.md`, `rabbit-holes-2026-08-27-0010.md`, `people-index.md`, `people-index-addendum-2026-08-27-0010.md`, `open-questions.md`, `receipt-index.md`, and `media-index.md`.
- **Receipts:** POPSTAR `878749916485283891`; FAMILY `910066620104310825`; WINTER `917785205962600458`. Han's first entry is the tentative `Ok lets give it a try`, followed five seconds later by `XD`; after NIGHTLIFE / SCARY, he calls FAMILY probably his last submission, then returns for WINTER with `still have something left hehe`.
- **MAIN comparison:** `src/content/people/han.md` already tells this as the Petty Crimes beat **Creative Retirement: 22 Days, Give or Take**. No MAIN reader edit or duplicate paragraph.
- **WIKI gap repaired:** `src/data/character-biographies-han.ts` now folds the arc into Han's existing person-first Cast narrative as **The Photoshoot retirement lasted three weeks**. Existing dossier `src/data/dossier-snapshots/han.md` and Episode `han-photoshoot-one-more-2021` were reused; no new Episode or mirrored MAIN prose.
- **Reader commit:** `b83ebda1332878e73e9b9aff186a7612f15e6ec0`. Astro build run `46480629279` SUCCESS. Pages preview/deploy run `46480629475` SUCCESS; both `wiki-build` and `wiki-preview` commit statuses succeeded on the exact reader head. Report job `142067345019` SUCCESS.
- **Photo inventory remains open:** 28/28 named candidate files classified; 34/34 cumulative headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B headings; 2 aggregate handoffs remain open; distinct accepted A/B remainder remains unknown / not certified / not zero. This copy-completeness repair does not reduce the candidate count or close the family.
- **Still blocked:** winner→poster bridge `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; inaccessible original media `835598011547516950` / `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; unresolved Photoshoot event-channel visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits.
- **Disposition:** WIKI-only reader repair because MAIN already carried the story and WIKI already had the structured Episode/dossier but not the visible Cast narrative. Photo remains `pending_publication / review_overdue`; no consumed SHA advances.


## Run285 — 2026-11-30 — BACKROOM Pass57 Yoza reader repair

- **Assigned miner:** `archive-miner/backroom-deals-2026-08-24`, HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`. The source candidate is `archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-57.md`; supporting handoffs are `checkpoint-pass-57.md`, `findings-pass-57.md`, `receipts-pass-57.md`, and `people-index-pass-57.md`.
- **Receipts:** Lobby `858213570532737044`, `858213623759765514`, `858213646202044447`, `858214084313612319`; STALKER `858218763420827658` (attachment `858218762905059338`); WALTZ `862475078327336980`, `862475248473210940` (attachment `862475077789941802`). Both images remain uninspected.
- **Why this was not a duplicate:** Pass57 had previously been marked reader-covered. MAIN did have a Yoza page, but it falsely said Akariel was also known as Zyrcant. WIKI had a dossier file named `yoza.md` while the active Cast id was `qin-mu`, so the dossier did not populate the reader route; its imported Cast helper also still combined Akariel / Zyrcant. This was a real cross-surface repair, not another receipt paragraph.
- **MAIN:** `src/content/people/yoza.md` is now a person-first Lobby → STALKER → WALTZ biography with a proper Petty Crimes section. The false Akariel/Zyrcant alias is gone. Reader commit `b12596977f3d912c2544e43d3f287b9a3b90ceb6` passed [production run 46481163002](https://github.com/bossmugen/underlords/actions/runs/46481163002), job `142068539321`; the build produced 305 pages and verified 10,503 internal hrefs across 306 generated HTML files. The subsequent state/ledger commit `a6461aa655c8f0a79f98de013c74f98292f9262d` passed [production run 46482392216](https://github.com/bossmugen/underlords/actions/runs/46482392216), job `142072892275`; Cloudflare's live production marker matched the exact commit.
- **WIKI:** the active Cast helper and base Cast record now use Yoza as the display name, with Qin-Mu / YozoraYagami aliases; relationships name Akariel and Mugen separately. The dossier was rekeyed to `dossier-snapshots/qin-mu.md`; the old `yoza.md` snapshot was removed. A person-first Cast narrative with relationships, quotes, and Petty Crimes was added and made required, and Episode `yoza-lobby-to-stalker-2021` makes the arrival arc searchable. Reader commit `5ee32ef1bc00b3e14b614cd4186ec5a135c0d672` passed [build run 46481587890](https://github.com/bossmugen/underlords-wiki/actions/runs/46481587890), job `142070061058`; 662 pages built, including `/characters/qin-mu/` and `/episodes/yoza-lobby-to-stalker-2021/`. [Pages run 46481587754](https://github.com/bossmugen/underlords-wiki/actions/runs/46481587754) passed; deploy job `142070408472`, report job `142070599907`, `preview=false`, exact `pages_build_version=5ee32ef1bc00b3e14b614cd4186ec5a135c0d672`, artifact `15408140931`.
- **Other branch reviews:** Daycare at `8817bf01eb43a2d0553bae20bf8339b76cc2cd5c` was reviewed checkpoint-first through its final 2026-09-22 10:02 handoffs. Its quarry is exhausted; Gilli's paid voice-effect tinkering remains a probable B-level Petty Crimes candidate delegated to the Daycare owner. Club-Only 2021–2026 and Club-Only 2020 checkpoints were reread at their current consumed heads; no delta.
- **Full miner census:** 138 repository refs; 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`); 30/30 tracked, 0 newly discovered, 0 missing, 0 advanced. Statuses: 10 review-overdue, 10 pending-publication-delegated, 9 recovery-reviewed-current, 1 source-blocked-reviewed-current, 0 pending-review.
- **Backroom debt remains open:** 57/60 file-level handoffs dispositioned; 3 exact-media holds remain (Cen NightLife/SCARY `896927530597097533` / `900473087999496212`; Celeana trigger `850499110141558814` / `850498788299636747`; Tae roach screenshot `870839877246275625` / `870839877002993684`). Separate Pass36 `IMG_8410.png` `973675315169738804`, unavailable 6 `war room.zip` bytes, and Pass53/55/56 Officers Only material remain blocked or withheld. Distinct accepted A/B remainder is still **unknown / not certified / not zero**.
- **Consumption:** no consumed SHA advanced. BACKROOM and Daycare remain `last_consumed_sha=null`; Club-Only 2021–2026 and 2020 remain at `e45fb11c9239e236231bb65645dfd0285bc0078b` and `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`. One verified scene does not close or consume the BACKROOM family.


### Run285 metadata ledger verification correction

- The first Run285 WIKI state/ledger commit `aa0c64987891bfff1b8121efff7ad89c1ef784b8` failed [Build Underlords Wiki run 46482787621](https://github.com/bossmugen/underlords-wiki/actions/runs/46482787621) and [Pages run 46482787229](https://github.com/bossmugen/underlords-wiki/actions/runs/46482787229). Exact error: `Ledger backroom-pass57-yoza-person-first-canon-repair-run285 points to missing file: src/data/dossier-snapshots/yoza.md (deleted)`.
- Cause: the ledger's `files` array treated a deleted path as a live file. The reader commit `5ee32ef1bc00b3e14b614cd4186ec5a135c0d672` had already passed its own Astro build and Pages deployment; this failure was in the metadata ledger audit, not the Yoza reader content.
- Correction: remove the deleted `yoza.md` path from the active `files` array. The rename to `qin-mu.md` and removal of the old path remain documented in the narrative note and source-change record. Follow-up metadata correction commit 9a7cc809ef00d711ba55df35f334ae1ad0ea9e63 passed Build Underlords Wiki run 46483018922/job 142075103905 and Pages run 46483018673 (build job 142075103492, deploy job 142076236929, report job 142076474129). Deployment used preview=false, exact pages_build_version 9a7cc809ef00d711ba55df35f334ae1ad0ea9e63, artifact 15408308275. The active ledger files list now contains only extant paths; the old yoza.md deletion remains documented.


## Run286 — 2026-11-30 — BACKROOM Ghoulie ↔ Panda Cast relationship repair

- **Source:** `archive-miner/backroom-deals-2026-08-24` at `9c143a7c146af4fc90de4b258bee1c848a2818a0`; intake read directly from `archive-intake/chat-2026-08-24-backroom-batch-miner/`. Root checkpoint read first, then Pass27 checkpoint/findings/receipts/site-candidates. Pass61 checkpoint/findings/receipts/people-index/rabbit-holes/site-candidates were also checked for newer accepted material.
- **Pass27 receipts:** `850529949764419614`, `850530007591026738`, `862431231978766367`, `862431406012629042`, `862431450477494282`, `862431535348449300`, `862431599744385064`; September self-filing callback `885359004728049695`, `885359019974340638`, `885359256193364009`, `885359294772555817`, `885363732761423932`.
- **MAIN comparison:** `src/content/people/baby-lyssa.md` and `src/content/people/panda.md` already carry the person-first return/kitchen/self-filing scene. No duplicate MAIN prose or public path change.
- **WIKI gap repaired:** the existing self-filing Episode and Panda dossier claim were already present, but the active Cast relationship graph did not link Ghoulie and Panda reciprocally and Baby Lyssa's dossier lacked the June/July relationship claim. Added mutual Cast links and lived notes in `src/data/cast-run1628-backroom-ghoulie-panda.ts` via `src/data/cast.ts`; updated `src/data/dossier-snapshots/baby-lyssa.md` and `panda.md`. Restored a missing Tofu claim text heading whose evidence/date/source/note fields had been orphaned under the previous claim. Tofu's attached media remain uninspected.
- **WIKI reader commit:** `ef9d8c70943b6bf5cfae596b32330b0603aff6b5`. Build run `46486681008`, job `142088005645`, SUCCESS. `npm run build` ran `sync:dossiers` (119 dossiers; 81,986 narrative words; 1,176 receipt claims), `audit:site` (passed with two unrelated orphan-page warnings: `/characters/key`, `/characters/torr`), Astro (662 pages), and `audit:built` (662 HTML files; 26,833 internal references). The commit's `wiki-build` and `wiki-preview` status checks both succeeded; Pages target `https://bossmugen.github.io/underlords-wiki/`. The separate Pages workflow run/artifact IDs were not surfaced by the available status payload; the success status is attached to the exact reader commit.
- **No new Episode:** the existing Wall self-filing Episode remains the canonical event record. This change is WIKI-only because MAIN already carries the full story and WIKI needed searchable, reciprocal Cast relationships rather than another copy of the narrative.
- **Additional branch review:** Daycare `archive-miner/daycare-2020-2026-hourly` at `8817bf01eb43a2d0553bae20bf8339b76cc2cd5c`: root checkpoint and final 2026-09-22 10:02 handoffs reviewed. Gilli's paid voice-effect tinkering remains a probable B-level Petty Crimes candidate delegated to the Daycare owner. Full one-time baseline remains incomplete (large historical delta/compare cap); no consumed SHA advance. Status remains review-overdue.
- **Full census:** 138 repository refs; 30 miner refs (26 slash-style, 4 hyphen-style); 30/30 tracked; 0 new, missing, or advanced heads. Census persisted on MAIN master before deep review.
- **BACKROOM debt:** 57/60 file-level handoffs dispositioned; 3 exact-media holds remain (Cen NightLife/SCARY `896927530597097533` / `900473087999496212`; Celeana trigger `850499110141558814` / `850498788299636747`; Tae roach-casualty `870839877246275625` / `870839877002993684`). Separate Pass36 `IMG_8410.png` `973675315169738804`, unavailable `6 war room.zip`, and Pass53/55/56 Officers Only material remain blocked/withheld. 61 numbered passes / 60 candidate files / 240 headings are not a distinct accepted A/B count; that remainder remains **unknown / uncertified / not zero**.
- **Consumption:** no consumed SHA advanced. BACKROOM and Daycare remain `last_consumed_sha=null`; Club-Only 2021–2026 and 2020 remain at their already-consumed heads. This WIKI repair does not consume or exhaust the BACKROOM family.


## Run287 — 2026-11-30 — Main HQ: Gilli's Pond → DyingFox

- **Source:** `archive-miner/main-hq-hourly` at `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`; checkpoint-first review of `site-candidates-2026-08-26-0145.md`, `hourly-findings-2026-08-26-0145.md`, and `receipt-delta-2026-08-26-0145.md` under `archive-intake/main-hq-2022-2026-tail-20260819/`.
- **Receipts:** `763958467207102494` and `1005656275528454184`. The stable DyingFox account is rendered as `DyingFox(Gilli's Pond)`; this links the `Pond` entry in Gilli's April 2023 Emotional Support Collection to DyingFox at the display-name layer. The nickname's origin, assigner, and date remain unresolved; no literal ownership, kinship, or closeness rank is inferred.
- **MAIN:** `src/content/people/gilli.md`, reader commit `cfa4a13a07ee90cb072a3a6898389183d006a9a7`; production run `46488913040`, job `142095849325` passed. Build produced 306 HTML pages and 10,505 internal hrefs; Cloudflare's production marker matched the exact master commit.
- **WIKI:** `src/data/dossier-snapshots/gilli.md`, reader commit `dd8039bdb8e1a46575999932eeaed9b60726ba7e`; build run `46488918893`, job `142095869448` passed (662 HTML pages, 26,833 internal references). Pages run `46488918833`, deploy job `142096185132`, report job `142096365714`; preview=false; exact `pages_build_version` equals the reader commit; artifact `15411246271`. Live page: https://bossmugen.github.io/underlords-wiki/characters/gilli/.
- **Surface distinction:** MAIN folds the detail into Gilli's existing profile/relationship story. WIKI uses a structured Cast claim plus a `relatedPeople` link. No new Episode: this is a nickname/relationship detail, not a standalone incident.
- **Dedupe:** Anthos↔Rooks comfort, Ansun hydration takeover, and Ansun Wall Shame/Fame from the same candidate file were already present on their canonical reader owners. No duplicate prose was added.
- **Backlog:** this Main HQ file is fully dispositioned; 21/47 file-level handoffs remain. Accepted A/B remainder is not certified and is not zero. August Reunion remains 25/27 in the central inventory vs 26/27 in the branch note; discrepancy preserved.
- **Consumption:** no miner `last_consumed_sha` advanced. Full census refreshed all 30 `last_seen_sha` values; no branch was merged. Additional checkpoint-first review covered Daycare and both Club-Only recovery branches; their cursors remain unchanged.


### Run287 WIKI ledger verification and correction

- The first WIKI metadata commit `d15feb69b78894c118123de8b8dacd436f6e642b` failed the `audit:site` check because its `files` array incorrectly included the MAIN-only path `src/content/people/gilli.md`. The failure was isolated to the ledger metadata; the reader commit `dd8039bdb8e1a46575999932eeaed9b60726ba7e` had already passed build and Pages deployment.
- Corrected the ledger in `64697cf641594a19a256967bc569caa857e8ea96`: `files` now contains only the WIKI-local `src/data/dossier-snapshots/gilli.md`; `publicRoutes` contains only `/characters/gilli/`, with MAIN's `/people/gilli/` recorded separately as `mainPublicRoutes`.
- Corrected metadata build `46490368661`, job `142101041772`: success. `sync:dossiers` rebuilt 119 committed character dossiers (82,027 narrative words, 1,177 receipt claims); `audit:site` passed with two pre-existing orphan warnings (`/characters/key`, `/characters/torr`); built-site audit passed 662 HTML files and 26,833 internal references.
- Corrected Pages deployment `46490368600`: deploy job `142101339762` success, report job `142101502158` success, preview=false, `pages_build_version=64697cf641594a19a256967bc569caa857e8ea96`, artifact `15411417047`, environment `https://bossmugen.github.io/underlords-wiki/`.
- The failed `d15feb69` metadata build/deploy was not treated as success; it was corrected and the corrected metadata build/deploy is verified. The reader content remains live and no revert was needed.


## Run288 — 2026-11-30 — Photo Submissions publication-debt re-audit; no new WIKI reader gap

- **Assigned source:** `archive-miner-photo-submissions-2021`, HEAD / `last_seen_sha` / `last_consumed_sha` `d45d441feca0110e9495f49b13df9666982bb45c`. Direct checkpoint-first review; no branch delta and no consumed-SHA advance.
- **Newer handoffs checked:** `site-candidate-2026-08-27-0010-hamittey-entry-to-flowers.md` and `site-candidate-2026-08-27-0010-early-repeat-entry-context.md`, with their 00:10 findings, receipts, people-index addendum, cumulative handoffs, integration state, manifest, open questions, and exhaustion audit.
- **Receipts:** HamitteY `800632681950871552` / `800632847504769055` and Flowers `819966871330750494`; LEXI `798420339910377504`; Laila `800197411184050256` / `800197418440327239`; Miihi `769955396320231434` / `769955774154801173` / `769955847752777728`; the corresponding LOVE/Lonely/Flowers posts are already indexed in the existing Cast dossiers.
- **WIKI comparison:** HamitteY's structured Cast dossier and rich-bio history already carry Wichita / Underlords / age-23 self-report and Flowers participation; LEXI's dossier already carries the dated LoliParadise / S8 self-report and repeat run; Laila's dossier + rich Cast bio carry the Lobby welcome and three-round sequence; Miihi's dossier + visible narrative carry the Oct. 2020 welcome and LOVE/Lonely/Flowers returns. The WIKI's separate dossier/narrative architecture remains complementary to MAIN; no duplicate prose or Episode was added.
- **WIKI reader paths edited:** none. MAIN reader paths edited: none. The next missing text-safe person/scene was not present in the classified set; no safe unrepresented reader item was available to publish.
- **Candidate accounting:** 28/28 named candidate files classified; 34/34 cumulative aggregate headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B. The two aggregate handoffs `site-candidates.md` and `site-candidates-hourly.md` remain open; distinct accepted A/B remainder remains unknown / not certified / not zero. Photo remains `pending_publication / review_overdue`, not exhausted.
- **Exact holds:** winner→poster bridge `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; inaccessible original media `835598011547516950` / `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel audience/visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits.
- **Branch census / anti-starvation:** 138 repository refs; 30 miner branches (26 slash-style, 4 hyphen-style), all 30 tracked and current; 0 new, missing, stale, or advanced heads. Wall's checkpoint was also read (terminal through rail 16879; no Category-1/2 route; raw media unavailable), but only a partial null-cursor recovery review was completed and its consumed SHA remains null. Club-Only 2021–2026 and 2020 checkpoints were rechecked at their already-consumed heads; no delta.
- **Surface verification at review time:** WIKI main `47e65864f42b912ac8b3f46942824cf2be83c6ad` had successful build `46490719356` and Pages deploy `46490719395`; the preceding WIKI changes were integration-state/ledger metadata only. MAIN reader commit `cfa4a13a07ee90cb072a3a6898389183d006a9a7` passed production run `46488913040` / job `142095849325`; later MAIN changes were archive-intake state/report only at this point. The metadata commits for this Run288 review will be verified by their own exact-head workflows.
- **Disposition:** no WIKI reader commit, no duplicate Episode, no new A/B, no media-credit expansion, and no Photo consumed-SHA advance. Keep the aggregate waiting row open until the two cumulative handoffs are reconciled to a defensible candidate remainder or their individual dependencies are resolved.


### Run288 final exact-head verification

- WIKI state/ledger metadata commit `f4dc97d1bc0f0cea9f82e5fbde8b35dff7946429` passed **Build Underlords Wiki** run `46491556394` (build job `142105190582`) and **Deploy Underlords Wiki Preview** run `46491556366` (build job `142105345294`, deploy job `142105651186`, report job `142105827545`); all jobs succeeded. This is the current WIKI main head at the time of this note. No reader-facing WIKI path changed; the two Photo aggregate handoffs remain pending.
- MAIN state/inventory/ledger metadata commit `19dd384398e0d5f97cafe9969d9f88d7e902c714` passed **UL Production Build + Deploy** run `46491480353`, job `142104926738`; exact-master checkout, verify/build/deploy, and live-commit confirmation all succeeded. No MAIN reader-facing page changed in Run288.
- No miner cursor advanced: Photo remains consumed through `d45d441feca0110e9495f49b13df9666982bb45c`; Wall remains null-consumed pending full recovery-baseline review; both Club-Only checkpoints remain at their existing consumed SHAs.


### Concurrent WIKI update observed after Run288

- Another integration advanced WIKI main from `01802808ea79ad85e9442d3032e0e19f64db30d2` to `6f026bf348016c39a676ab780e3f2f497717dba1`, changing only `src/data/character-biographies-gilli.ts`. This Gilli biography work is outside the assigned Photo Submissions family and was not edited by Run288.
- Exact-head WIKI build `46492424445` succeeded; Pages deployment `46492424644` succeeded (build job `142108254810`, deploy job `142108602057`, report job `142108917762`). Current WIKI main/deployed reader commit at this observation is `6f026bf`.
- The Photo aggregate waiting row, source holds, and consumed SHA are unchanged; no Photo reader page or episode was added.


## Run290 — 2026-11-30 — Main HQ Gilli / Spicy Hotpot relationship narrative

- WIKI-only reader repair: `src/data/character-biographies-gilli.ts` now folds the Spicy Hotpot Wall summons, the 28-mention notification avalanche, Gilli laughing along, and the earlier hydration threat into one person-first relationship section. MAIN `src/content/people/gilli.md` already carried the full story; WIKI `src/data/dossier-snapshots/gilli.md` already had the structured Cast claim, so no duplicate claim or Episode was created.
- Source handoff: `archive-miner/main-hq-hourly` → `site-candidates-2026-08-25-0545.md` + `hourly-findings-2026-08-25-0545.md`; receipts `832127093286502400`, `832127117155893269`, `885376581143519263`, `885376660394881024`, `889015818749366282`, `889016098341666816`, and hydration reminder `845753541066489926`. No Reply edge is invented; both attachments remain uninspected.
- WIKI reader commit `6f026bf348016c39a676ab780e3f2f497717dba1`; build `46492424445` / job `142108254810` SUCCESS; Pages run `46492424644`, deploy job `142108602057`, report job `142108917762` SUCCESS; `preview=false`; exact `pages_build_version` matches the reader commit; artifact `15411184748`.
- Dedupe: Ansun Wall Fame and Moon lunar-omniscience are already on both reader owners. Tofu's underlying offense remains receipt-pending. Rummy's separate light-mode handoff was not changed in this pass.
- Main HQ file-level handoffs: **20/47 remain** after classifying the 05:45 handoff; distinct accepted A/B remainder remains unknown / not certified / not zero. August remains 25/27 central vs 26/27 branch-note discrepancy. Neither family is closed.
- Full census: 138 refs, 30 active miner branches (26 slash / 4 hyphen), 0 new / missing / advanced; all `last_seen_sha` refreshed. Main HQ, August, and Club-Only 2021–2026 were reviewed at already-consumed HEADs; no `last_consumed_sha` advanced.
- Full per-run record: `INTEGRATION_STATE_RUN_290_AUGUST_MAIN_HQ_GILLI_SPICY.md`.


### Run290 anti-starvation follow-up — Daycare

- Re-read the root checkpoint first, then the final 2026-09-22 10:02 Daycare checkpoint/findings/receipts/people/rabbit-holes/site-candidates/integration-state handoffs directly on `archive-miner/daycare-2020-2026-hourly`, HEAD `8817bf01eb43a2d0553bae20bf8339b76cc2cd5c`.
- The Daycare quarry is exhausted at its current accessible boundary. The Gilli older-account identity is already resolved; the probable paid voice-effect / VC tinkering candidate remains delegated to the Daycare publication owner. No WIKI reader change was made by this pass. The full null-cursor baseline remains incomplete, so `last_consumed_sha` stays null and the branch remains `review_overdue`.
- Run290 therefore reviewed four branches: Main HQ, August Reunion, Club-Only 2021–2026, and Daycare. The first three were already at consumed HEADs; Daycare remains a partial baseline review with no cursor advance. The full MAIN branch-state ledger lists 10 `review_overdue` and 10 `pending_publication_delegated` branches; the detailed list is in the MAIN Run289 report.


### Run290 Club-Only recovery — SC-010 Gilli → Rummy “Tummy”

- Direct branch: `archive-miner/club-only-2021-2026-hourly`, HEAD / consumed `e45fb11c9239e236231bb65645dfd0285bc0078b`. Read `checkpoint.md` first, then cumulative findings, open questions, receipt index, deep-mining findings/receipts, rabbit holes, site candidates, manifest, and integration state directly on the miner branch.
- SC-010 receipts: `837428937562914868` (2021-04-29, “RUMMY TUM TUMMY”), `1079094153176154202` (2023-02-25, “We'll miss you Tummy”), `1217489651124797560` (2024-03-13, “It never been blue Tummy”).
- MAIN `src/content/people/rummy.md` already had the person-first multi-year relationship read. WIKI dossier `src/data/dossier-snapshots/rummy.md` and Cast biography `src/data/character-biographies-rummy.ts` now carry a structured claim plus a distinct WIKI narrative section. The wording keeps “Tummy” as Gilli's recurring nickname for Rummy, not a canonical alias or relationship rank.
- WIKI reader commit `4616e523b81c48468cc8d429134dba0399054b7c`; build `46494570569` / job `142115863955` SUCCESS; Pages `46494571070`, deploy job `142116182772`, report job `142116349130` SUCCESS; `preview=false`; exact `pages_build_version` matched; artifact `15413771449`. Build produced 119 dossiers / 82,027 narrative words / 1,178 receipt claims; 662 pages; built audit passed 662 HTML files / 26,833 internal references.
- This is a WIKI-only publication because MAIN already owns the full story. SC-010 is integrated; the other ten Club-Only candidate slots still require candidate-by-candidate cross-surface reconciliation and are not assumed unpublished or complete. No consumed SHA changed.


### Run290 Club-Only 2020 sibling recheck

- Re-read the root checkpoint on `archive-miner-clubonly-2020-hourly`, HEAD / consumed SHA `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`; no new branch delta. Danny/Carlene/B-chan chronology and the Feli↔Mugs Tumbleweed hold remain with the separate 2020 integration owner. Feli↔Mugs still requires item-level/pinned-artifact evidence; `.z02–.z07` remain unavailable. No WIKI reader edit, raw archive re-mining, or consumed-SHA change. The 2020 sibling remains separate from the complete 2021–2026 corpus.


### Run290 Main HQ follow-up — 04:45 Rummy / Rich dark-mode probation

- Direct miner handoff: `archive-miner/main-hq-hourly` → `site-candidates-2026-08-25-0445.md` and `hourly-findings-2026-08-25-0445.md`. Rich/Rummy receipts: `1037522036379111447`, `1037540309510393906`, `1050948571643515000`, `1294301478542118923`, `1294333582164234321`, `1294496149339635733`; 2021 white-screen prelude `877716913311064064`.
- MAIN `src/content/people/rummy.md` already narrates the full multi-year campaign. WIKI's relationship section previously stopped at the 2022 orders and `l i g h t`; it now includes the 2024 `dark side` callback, Rummy's “months ago” admission, and Rich's `:BONK:`. The WIKI dossier claim was expanded to the 2021–2024 arc and tagged `dark-mode-probation`.
- WIKI reader commit `4a85c572e9d9baa6ab22bf7dc76962268d29ffd0`; build `46495697423` / job `142119900583` SUCCESS; Pages `46495697407`, build job `142119902425`, deploy job `142120262782`, report job `142120458286` SUCCESS; `preview=false`; exact `pages_build_version=4a85c572e9d9baa6ab22bf7dc76962268d29ffd0`; artifact `15413592850`.
- The other 04:45 subcandidates (Rummy context defense, charcoal pancake, Oyasumi evidence-caption voice, homethey_ visual defense) were already represented on both reader owners. This closes the 04:45 handoff file; Main HQ file-level remainder moves from 20/47 to 19/47. Distinct accepted A/B remainder remains unknown / not certified / not zero.


## Run291 — 2026-11-30 — Main HQ Aeshleen coping / Anthos pat narrative repair

- **Source:** `archive-miner/main-hq-hourly` at HEAD `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`; direct intake `archive-intake/main-hq-2022-2026-tail-20260819/`. Read the branch checkpoint first, then `site-candidates-2026-08-26-1845.md`, `hourly-findings-2026-08-26-1845.md`, and `receipt-delta-2026-08-26-1845.md`.
- **Receipts:** coping / Anthos response `837000068724424704`, `837000310882304080`, `837000511298863104`, `837000560657301545`, `837000594794872942`. The same file's Aeshleen nickname/entrance, Wonho/Lyssa exchange, and Wall permission-label receipts were separately cross-checked; the nickname and Wonho material were already on the Cast reader, and the permission labels already lived on MAIN's Wall archive page.
- **WIKI reader repair:** `src/data/character-biographies-aeshleen.ts` now connects Aeshleen's April 2021 **`making jokes is my way to cope`** to Anthos's **`eli pat @aεsh¡!`**, then to Aeshleen's 2023 **`my way of coping is bad jokes`** self-review. This is folded into the existing coping section, not a new receipt-shaped paragraph. The private bereavement details were not published. MAIN's existing `src/content/people/aeshleen.md` was revised in parallel with a different, site-native treatment.
- **MAIN verification:** reader commit `eb5c78d607aa1aee0d64eac355356f2650f454c7`; Cloudflare Production Build + Deploy run `46499448287`, job `142133124395` SUCCESS; log confirms the exact live production marker matched commit `eb5c78d`. The subsequent MAIN metadata/inventory commit `14d00981817b90a7dfc3c8d82384ae6aad52c574` changed only `archive-intake/` state/inventory files, so no Cloudflare production workflow was triggered; the exact live production reader commit remains `eb5c78d607aa1aee0d64eac355356f2650f454c7`, already verified by run `46499448287`.
- **WIKI verification:** reader commit `69ab82c91b5f61521b1499680674bcbaeee1c905`; build run `46499453101`, job `142133140906` SUCCESS; Pages deployment run `46499453169`, build job `142133141659`, deploy job `142133474657`, report job `142133622528` SUCCESS. `preview=false`, exact `pages_build_version` matches the reader commit, artifact `15416166752`, environment `https://bossmugen.github.io/underlords-wiki/`.
- **Surface split:** the permission-label examples stay on MAIN's Wall archive/provenance page; they are not a WIKI Cast dossier fact or separate Episode. No identical prose was mirrored.
- **Backlog:** the 18:45 Main HQ handoff file is fully dispositioned; Main HQ now 18/47 file-level handoffs remain. The accepted A/B remainder remains unknown / not certified / not zero. August Run28 was rechecked and its Momo/Anansa/Fire Legacy material was already reader-covered; August remains 25/27 central inventory versus 26/27 branch-note discrepancy, preserved. No miner `last_consumed_sha` advanced.
- **Additional review / recovery:** Club-Only 2021–2026 and 2020 checkpoints were re-read at their consumed HEADs with no new delta. `archive-miner/all-characters-hr-20260828` checkpoint, Run109 site-candidates/findings/rabbit-holes/exhaustion ledger were partially reviewed; its 100/100 canonical non-Mugen HR quarries are exhausted at the current source boundary and Run109 warrants no public mutation. Its null `last_consumed_sha` remains null because the full historical intake baseline was not completed; status remains `review_overdue`.
- **Census:** 138 repository refs; 30 miner refs (26 `archive-miner/*`, 4 `archive-miner-*`); 0 new, missing, or advanced refs. No miner branch merged; no consumed SHA changed.


---

## Run292 — 2026-11-30 — BACKROOM Pass41 Ghoulie / Lilly

**Source:** `bossmugen/underlords` miner branch `archive-miner/backroom-deals-2026-08-24`, intake `archive-intake/chat-2026-08-24-backroom-batch-miner/`. Read checkpoint first, then `checkpoint-pass-41.md`, `site-candidates-pass-41.md`, `findings-pass-41.md`, `receipts-pass-41.md`, `rabbit-holes.md`, and `manifest.md` directly from the miner branch. No miner branch was merged.

### Cast reader repairs

- **Ghoulie / Baby Lyssa:** corrected the March 24 challenge attribution. Sota says `if you keep going you can outdo me Ghoulie`; Ghoulie answers `wanna bet?`; Ansun follows with `BET its our wall of FAME baby`. The April 22 `why am i always here` / `Girl its like you live here😟` exchange is Ghoulie and Tae. Updated the WIKI dossier claim and Cast narrative so the speakers remain distinct. The hour in Gilli's `less then an hour` remains unexplained and is not converted into a join/first-Wall clock.
- **Lilly:** folded the Tumbleweed `(simp)` → October 8 simping-police irony into her existing Cast narrative. Anthos's Sep. 29 joke-taxonomy entry (`760564322182103111`) and Lilly's Oct. 8 line to Danny (`763956701102997546`) now read as one person-level callback, followed by Ansun's welcome (`763956714671439922`) and Lilly's `heheheheh thank you` (`763956734557421578`). This is not literal romance or a moderation role.

**Source files:** `checkpoint-pass-41.md`, `site-candidates-pass-41.md`, `findings-pass-41.md`, `receipts-pass-41.md`.

**Ghoulie receipts:** `824393327595880479`, `824393363838861332`, `824501922379595786`, `824502021343150101`, `824502085885755412`, `824502141905010718`, `834951061424832562`, `834952870038208574`.

**Lilly receipts:** `760564322182103111`, `763956701102997546`, `763956714671439922`, `763956734557421578`.

**WIKI reader paths changed:**
- `src/data/dossier-snapshots/baby-lyssa.md`
- `src/data/character-biographies-baby-lyssa.ts`
- `src/data/character-biographies-lilly.ts`

**WIKI reader commit:** `57b713fb86e4ee5b72781f2ba1d0cdf60645af32`.  
**Build:** run `46502671620`, job `142144559863`, success; 662 pages and built-site audit passed with 26,833 internal references.  
**Pages deployment:** run `46502671712`, build job `142144682972`, deploy job `142145012698`, report job `142145193099`; all success. `preview=false`, exact `pages_build_version=57b713fb86e4ee5b72781f2ba1d0cdf60645af32`, artifact `15418308162`, live URL `https://bossmugen.github.io/underlords-wiki/`.

### MAIN companion repair

MAIN keeps the longer Ghoulie Wall-residency story in `src/content/people/baby-lyssa.md`, with the Sota/Ansun/Tae speakers corrected. MAIN already carried Lilly's `(simp)` callback; no duplicate MAIN Lilly paragraph was added. MAIN reader commit `fea41eed57bab51e4891aaf1c05c9a2a8440c3fc`; production run `46502525705`, job `142144045672`, success with exact live marker.

### Remaining / withheld

- BACKROOM remains **57/60 file-level handoffs dispositioned; 3 remain unresolved**. The accepted A/B remainder is **unknown / not certified / not zero**; do not close the family or advance its null consumed SHA.
- Pass41 Mugen image `unknown-1e2d9569ed2afeca.png` / attachment `824393215565365278` remains uninspected. Pass41 Tofu From → To screenshots remain source-blocked pending accessible exact bytes; the text handoff did not provide the binary or a safe visual description.
- Existing Cen NightLife/SCARY, Celeana trigger, Tae roach-casualty, Pass36 IMG_8410, unavailable six `war room.zip` bytes, and Pass53/55/56 Officers Only holds remain separate. No Officers Only material was published.
- Pass41's Moments-submission mechanism and Drink Water/Eat Food Reminder role-creation chronology remain unresolved.

### Anti-starvation / recovery

- Daycare checkpoint and final 2026-09-22 10:02 handoffs re-read. Gilli's probable paid voice-effect-tool tinkering remains delegated to the Daycare owner; no WIKI change.
- Club-Only 2021–2026 checkpoint and cumulative findings/receipts/rabbits/site-candidates re-read at HEAD = consumed SHA `e45fb11c9239e236231bb65645dfd0285bc0078b`; no new intake delta. Eleven A/B locks remain; candidate-family publication audit stays with its assigned owner.
- Club-Only 2020 checkpoint re-read at consumed HEAD `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`; Feli↔Mugs still depends on an item-level/pinned-artifact answer.

No consumed SHA advanced. No new WIKI Episode was warranted; MAIN narrative and WIKI Cast/dossier remain complementary rather than mirrored.


## Run293 — 2026-11-30 — Ghostt NightLife → Scary Cast narrative fold

- **Source:** `archive-miner-photo-submissions-2021` at HEAD / last_seen / last_consumed `d45d441feca0110e9495f49b13df9666982bb45c`; checkpoint read first. Candidate: `site-candidate-2026-08-25-1445-ghostt-scary-worryshrug.md`.
- **Receipts:** NightLife `895202127616569365`; Scary `900159114997530644`.
- **Reconciliation:** MAIN `src/content/people/ghostt.md` already tells both scenes; no MAIN reader edit. WIKI `src/data/dossier-snapshots/ghostt.md` already has the structured claims, and the existing `ren-ghostt-custom-emote-photo-captions-2021` Episode already carries the cross-person caption pattern. The visible Cast narrative had the Scary emote/reaction beat but omitted the October 5 image-only NightLife lead-in. Folded both into the existing Wall-mode section of `src/data/character-biographies-ghostt.ts`; no new Episode, no duplicated dossier prose.
- **WIKI reader verification:** reader commit `10b881a6a71ab2669bf069b481b14d69c0ed6912`; Astro build `46503436907` / job `142147262250` SUCCESS. GitHub Pages run `46503437214`; build job `142147262568`, deploy job `142147591728`, report job `142147796213` SUCCESS; `preview=false`, exact `pages_build_version=10b881a6a71ab2669bf069b481b14d69c0ed6912`, artifact `15418652334`. Live reader: https://bossmugen.github.io/underlords-wiki/characters/ghostt/.
- **No new A/B:** this is a reader-completeness repair to an already accepted source candidate. No image contents, maker/captor/featured identity, romance, or contest placement inferred. MAIN remains reader-covered; no MAIN reader path changed.
- **Photo backlog remains open:** 28/28 named candidate files classified; 34/34 cumulative headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B. Two aggregate handoffs remain open; distinct accepted A/B remainder remains unknown / not certified / not zero. Holds: winner→poster `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; inaccessible media `835598011547516950` / `850373606083919892`; Type-X `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel visibility; unsupported MADE BY / CAPTURED BY / FEATURING. Photo remains `review_overdue` / pending-publication; consumed SHA unchanged.
- **Anti-starvation review:** `archive-miner/all-characters-hr-20260828` checkpoint, Run109 findings/receipts/rabbit-holes/site-candidates/coverage ledger/exhaustion ledger/manifest were reviewed directly. Run109 closes 100/100 canonical non-Mugen HR quarries at the current source boundary and explicitly warrants no public mutation. The branch compare from merge-base `12d92d67998e247380bcb61c01b93d2277a22d45` reports 1,209 commits ahead; compare output was capped at 300 changed files (292 intake), so the full historical baseline remains incomplete and `last_consumed_sha` stays null; branch remains review-overdue. Club-Only 2021–2026 checkpoint was re-read at consumed HEAD `e45fb11c9239e236231bb65645dfd0285bc0078b`; Club-Only 2020 at consumed HEAD `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`. Neither has an advanced delta; no raw archive was re-mined.
- **Census:** 138 repository refs; 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`); 30/30 tracked, 0 new/missing/advanced. No miner branch merged and no consumed SHA advanced.


## Run294 — Photo Submissions reader-completeness repair (2026-11-30)

### Full branch census and review
- Full repository census: **138** refs across REST pages 1–2; **30** active miner refs (**26** `archive-miner/*`, **4** `archive-miner-*`). All 30 active identities are tracked; **0** new, missing, or advanced miner heads. Current census frontier was persisted on MAIN before intake review.
- Assigned branch: `archive-miner-photo-submissions-2021`, HEAD / last_seen / last_consumed `d45d441feca0110e9495f49b13df9666982bb45c`. Checkpoint-first review; no branch delta and no consumed-SHA advance.
- Cross-surface audit retained the current family accounting: **28/28** named candidate files classified; **34/34** cumulative headings dispositioned (**14** reader-covered, **16** workflow-verified, **3** source/provenance-blocked, **1** superseded); **0** unrepresented file-level text-safe A/B; **2** aggregate handoffs still open; distinct accepted A/B remainder remains **unknown / not certified / not zero**.

### Reader repair
- Source: `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates.md#Suzimasu titles the shot before he drops it`.
- Accessible receipt: image post `888475643845685258`; the preceding title-card message ID is not separately surfaced in the aggregate handoff.
- MAIN `src/content/people/suzimasu.md` already carries the September 17, 2021 title-card sequence. WIKI `src/data/dossier-snapshots/suzimasu.md` already had the structured claim, Episodes entry, and Gallery note, but the visible Cast narrative omitted it.
- Added the beat to the existing RUNNING GAG section in `src/data/character-biographies-suzimasu.ts`. This is a WIKI-only narrative-completeness repair; no new Episode, no copied MAIN prose, and no image-content or maker/captor/featured-person inference.
- Reader commit: `2ab5ab55911bd8630a6cb3c6177b58a94172d2e2`.
- Astro build run **46507646729** / job **142162115956**: **success**.
- GitHub Pages run **46507646966** / build job **142162117010** / deploy job **142162414869** / report job **142162595383**: **success**; status context `wiki-preview` is **success** on the exact reader commit and targets `https://bossmugen.github.io/underlords-wiki/`. The Pages workflow deploys the production GitHub Pages artifact despite its historical “Preview” name.
- WIKI ledger row `photo-suzimasu-festival-title-card-cast-fold-run294` is recorded as `integrated_verified` in `ops/site-integration-ledger.json`. Ledger commit `1741fee8649b76fb77a4701b644f9e5333865780` passed build **46508366067** and Pages deployment **46508366059** (build job **142164642899**, deploy job **142164940112**, report job **142165119092**); both exact-commit status contexts succeeded.

### Additional anti-starvation review
- Reviewed `archive-miner/whiskey-longitudinal-hourly` checkpoint-first, continuing in `archive-intake/whiskey-room-2020-2021-through-h2-z21-2026-08-19-2314-pdt/`. ShiyaX's September 17 handoff describes the affectionate invitation + practical room-routing pattern, plus a context-limited “Ron Weasley” self-joke. This belongs to the separate Whiskey publication owner, so no Photo-owner publication was made. The full null-cursor baseline remains incomplete (merge-base `08aaca907fe1f8620167b00505eb53cccc0f6ed1`; compare reports 436 ahead / 9,739 behind and caps changed files at 300). Keep `last_consumed_sha: null`, status `review_overdue`; do not claim this branch consumed.
- ShiyaX handoff receipt set includes `816679099262697532`, `820408470394109983`, `820408504392089680`, `820410551732666408`, and `820410578048647169`. MAIN already includes the 500-carton lampshade / carpenter detail; this Photo run did not change ShiyaX pages.

### Surface and consumption close
- MAIN reader paths changed: **0**. The MAIN production workflow last verified current reader commit `1ab45b798b3007dae154c82efe15feb013d74396` in run **46505996991**; this run made no MAIN reader edit. MAIN master has since advanced with metadata/concurrent work; no new MAIN production deployment is claimed for this Photo repair.
- WIKI reader paths changed: **1** — `src/data/character-biographies-suzimasu.ts`. WIKI dossier and structured Episode were already correct.
- New A/B discoveries: **0**; this was a previously accepted candidate's missing visible Cast-narrative fold. Duplicate Episodes/prose added: **0**.
- Conflicts/rabbits held: January winner→poster bridge `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; inaccessible original media `835598011547516950` / `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel audience/visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits.
- Photo `last_consumed_sha` remains `d45d441feca0110e9495f49b13df9666982bb45c`. The family remains pending-publication / review-overdue; **2** aggregate handoffs remain open. Do not mark the family exhausted based on this one repair.
- No miner branch was merged or cherry-picked. No consumption cursor advanced.
- State/ledger follow-through: WIKI state commit `1e66c72d4bc6b76d15ca6b13f3c2993c09dc64d4` built successfully (run `46508717597`) but its Pages run `46508717890` was cancelled by a concurrent WIKI push. The concurrent Rummy Cast commit `aa70a58f7a5a9e97e1b959c349bcdab1f2f8f6f0` then built (run `46508734296`) and deployed (Pages run `46508734220`) successfully, carrying the Run294 state text. This correction is metadata-only; final state verification is the exact current-head build/Pages run after this correction.
- Final Run294 WIKI state verification: state commit `20af3027d1d3f80ef33906d0b7bb58792fc501e9` passed Astro build **46509055302** / job **142167117697** and GitHub Pages deployment **46509055534** (deploy job **142167428241**, report job **142167575863**). Both exact-commit status contexts `wiki-build` and `wiki-preview` are **success**; `preview=false`. The current WIKI main/live Pages commit at this verification is `20af3027d1d3f80ef33906d0b7bb58792fc501e9`.
- Club-Only recovery checkpoints were also re-read at current consumed heads: `archive-miner/club-only-2021-2026-hourly` HEAD/consumed `e45fb11c9239e236231bb65645dfd0285bc0078b`; `archive-miner-clubonly-2020-hourly` HEAD/consumed `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`. Neither branch advanced; no raw archive was re-mined and no consumed SHA changed. The 2021–2026 lane retains its existing 11 locked A/B findings; Danny, Carlene, B-chan remain with their separate publication owner; Feli↔Mugs remains unresolved.

# Run295 — Main HQ / Rummy Cast biography repair (2026-11-30)

## Branch census and assigned family

- Main-site census: 138 repository branches across REST pages 1–2; 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`); 0 new refs and 0 advanced HEADs. Full `last_seen_sha` refresh persisted on `bossmugen/underlords@master` before this review.
- Assigned branches read directly: `archive-miner/aug-2026-living-ensemble-hourly` and `archive-miner/main-hq-hourly`. Neither branch was merged.
- August checkpoint-first comparison: Run27 Persephone / SaraBunny / Seth, Run26 Tae / Nelph, and Run25 New/Newmal are already reader-covered on the appropriate surfaces. No duplicate prose was added.

## Main HQ — Rummy person-story repair

**Source intake:** `archive-intake/main-hq-2022-2026-tail-20260819/` on `archive-miner/main-hq-hourly`.

**Files read:** `checkpoint.md` first; `manifest.md`; `integration-state.md`; `site-candidates-2026-08-25-0345.md`; `hourly-findings-2026-08-25-0345.md`; `receipt-delta-2026-08-26-0345.md`; `open-questions-2026-08-25-0345.md`; `open-questions-2026-08-26-0345-delta.md`.

**Receipts integrated into the WIKI narrative:** `973671748769812510` (homethey_ defends Rummy with `LEAVE RUMMY ALONE`); `1261939531209248831` (homethey_ announces the BL-series error); `1273451792826372187` (`rummy U STINK`); `927328382033727519` (Syv quotes Rummy's context defense); `1046359093734023209`, `1046359386278338640`, `1046359448253382747` (Cookie's `:dyinginside:` → `Rummy moments xD` → tag). `1262144146639163513` (Moon's exact BLING expansion) was already present and was not duplicated.

**MAIN:** `src/content/people/rummy.md` already contains the richer person-first treatment; no MAIN prose change.

**WIKI:** changed `src/data/character-biographies-rummy.ts`. The existing homethey_ relationship beat now includes the August 2024 `rummy U STINK` reversal; the existing `PETTY CRIMES` paragraph now carries Syv's context callback and Cookie's one-off `Rummy moments xD` wording. No new Episode or Running Gag was manufactured.

**WIKI reader verification:** commit `aa70a58f7a5a9e97e1b959c349bcdab1f2f8f6f0`; Astro build run `46508734296`, job `142165970670`, success. Built output: 662 pages; `audit:built` passed with 26,833 internal references. GitHub Pages run `46508734220`: build job `142166083363`, deploy job `142166511194`, report job `142166661396`, all success; `preview=false`; artifact `15422585253`; exact `pages_build_version=aa70a58f7a5a9e97e1b959c349bcdab1f2f8f6f0`; live URL `https://bossmugen.github.io/underlords-wiki/`. Live HTML fetch was unavailable from this runtime, but the Pages deployment itself reported success for the exact commit.

## Held material and remaining publication debt

- The Plague Inc. line (`1087234156745986128`) remains a strong possible mutation of Rummy's contagion/spelling joke, but the March 19 parent context is still missing. It was not promoted as a proven spelling callback.
- The 2022 Rich parent (`973671664267165696`) behind `LEAVE RUMMY ALONE` remains unresolved; the visible defense→prosecution pattern is still safe to describe without intimacy labels.
- August family: 25 file-level handoffs remain; accepted A/B candidate remainder is still **unknown / not certified / not zero**. Main HQ: 18/47 file-level handoffs remain; accepted A/B candidate remainder is still **unknown / not certified / not zero**. The 03:45 Main HQ handoff remains open for its unresolved Plague Inc. context; its other Rummy items are now dispositioned as already-present or integrated.
- Existing exact-media / source-blocked items remain blocked; no private officers-only material or uninspected binary was published.

## Anti-starvation review

- `archive-miner/daycare-2020-2026-hourly`: root `checkpoint.md` read first, then the final 2026-09-22 10:02 checkpoint/findings/receipts/people/rabbit-holes/site-candidates, manifest, and integration-state. Quarry is exhausted at the current boundary. Gilli's probable paid voice-effect-tool tinkering remains a Petty Crimes candidate delegated to the Daycare owner. No reader change; full one-time null-cursor baseline remains incomplete, so `last_consumed_sha` stays null and the branch remains `review_overdue`.
- Club-Only 2021–2026 and Club-Only 2020 remain at their already-consumed current HEADs; no new branch delta.

## Consumption

- August and Main HQ: `last_consumed_sha` already equals each current branch HEAD; review timestamps/notes will be refreshed on MAIN after this deployment.
- Daycare: no cursor advance; `last_consumed_sha=null` because the historical one-time baseline remains incomplete.
- No miner branch was merged. No new MAIN reader page was required; this was intentionally WIKI-only because the MAIN biography already carried the story while the WIKI Cast narrative was missing the two callbacks.

## Run295 Rummy verification close — WIKI metadata commit

- WIKI metadata/state commit `11c522a613e5e0978d32e61b12c6686caf80b2a2` passed Astro build run `46509744919`, job `142169532565` (662 HTML files; built-site audit passed with 26,833 internal references).
- GitHub Pages run `46509744764` passed build job `142169532166`, deploy job `142169864552`, and report job `142170090528`; `preview=false`; exact `pages_build_version=11c522a613e5e0978d32e61b12c6686caf80b2a2`; artifact `15423205873`; live URL `https://bossmugen.github.io/underlords-wiki/`.
- The Rummy ledger row now separates the Rummy-specific source candidates from other 03:45 receipt/open-question deltas that were read but concern Snow/shared-braincell/Mean Tree/Nelph. `IMG_1535.png` is separately source-blocked; the text-safe Cast repair remains published.



# Run296 — 2026-11-30 — BACKROOM Pass44 LEXI Cast narrative fold

## Census and branch review

- MAIN census persisted at commit `ab5ff5d14a155161aa3602740fe2fa8c0c36dfd4`: 138 repository refs; 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`); 30/30 tracked, 0 newly discovered, 0 missing, 0 advanced.
- Assigned BACKROOM branch read directly at HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Root `checkpoint.md` read first, followed by Pass61 checkpoint/findings/receipts/rabbit-holes/site-candidates, Pass44 checkpoint/findings/receipts/site-candidates, `manifest.md`, `people-index.md`, `incident-index.md`, miner definitive instructions, and canon confirmations. No miner branch was merged.
- Pass44 text-safe LEXI candidate: `site-candidates-pass-44.md` / `findings-pass-44.md` / `receipts-pass-44.md`; supporting `checkpoint-pass-44.md`. Direct POSTED BY LEXI receipts: `805668415489835008`, `811621070733049886`, `818519188774977577`; attachment IDs `805668415121522749`, `811621069680017408`, `818519188368785418` remain visually uninspected.
- Pass61 Panda/Eos WALTZ and Candy WINTER were already reader-covered; no duplicate. Pass44 Nhou New Year and FUSKAmeme were already covered. The three public Moments labels remain a confirmed convention with unresolved mechanism; no proxy/import procedure was invented.

## Reader repair

- MAIN `src/content/people/lexi.md` already carried the repeat-submission chronology; no MAIN reader edit.
- WIKI `src/data/dossier-snapshots/lexi.md` already had the structured claim and LOVE→Lonely→Flowers Episodes list. The visible Cast narrative module omitted the repeated creative-participation beat.
- Added one person-first paragraph to the existing `MUGEN OPENS THE DOOR; LEXI MAKES HERSELF AT HOME` section in `src/data/character-biographies-lexi.ts`. No new Episode, no copied MAIN prose, no visual description, and no MADE BY / CAPTURED BY / FEATURING inference.
- WIKI reader commit `be70807bb1842662eb48c0a098d693cf29bb9ed0`: Astro build run `46512000976`, job `142177530823`, success; Pages run `46512000778`, build job `142177529945`, deploy job `142177846681`, report job `142178018171`, success; exact Pages build version `be70807bb1842662eb48c0a098d693cf29bb9ed0`, artifact `15421754624`, `preview=false`.
- WIKI ledger commit `919b2edde26f08851e54dff248151c740568db95` passed Astro build `46512405685` / job `142178922994` and Pages run `46512405774` (build job `142178922530`, deploy job `142179253938`, report job `142179442027`), all success; exact Pages build version `919b2edde26f08851e54dff248151c740568db95`, artifact `15423717322`, `preview=false`. Ledger row: `backroom-pass44-lexi-photoshoot-cast-fold-run296`.
- MAIN production remains live on exact commit `044940ddd2c69af85bf774a8314042e829e1af50`, run `46510734653`, job `142173025765`, success. No MAIN public reader source changed in this run.

## Anti-starvation and recovery checkpoints

- `archive-miner/daycare-2020-2026-hourly` reviewed checkpoint-first at HEAD `8817bf01eb43a2d0553bae20bf8339b76cc2cd5c`: root checkpoint plus final 2026-09-22 10:02 checkpoint/findings/receipts/people/rabbit-holes/site-candidates. Quarry is exhausted at its current source boundary; Gilli's probable paid voice-effect-tool tinkering remains delegated to the Daycare publication owner. One-time null-cursor baseline is incomplete; keep `last_consumed_sha=null`, `review_overdue`.
- Club-Only 2021–2026 and Club-Only 2020 root checkpoints were re-read directly at their existing consumed heads `e45fb11c9239e236231bb65645dfd0285bc0078b` and `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`; no new branch delta and no cursor change. The 2021–2026 lane retains its 11 locked A/B findings; no raw archive was re-mined.

## BACKROOM remainder and consumption

- BACKROOM remains `review_overdue` with `last_consumed_sha=null`; this targeted Cast repair does not complete the one-time baseline or close the family.
- File-level accounting remains **57/60 dispositioned**; three exact-media holds remain: Cen NightLife/SCARY (`896927530597097533`, `900473087999496212`), Celeana trigger (`850499110141558814`, `850498788299636747`), and Tae roach-casualty (`870839877246275625`, `870839877002993684`). Separate Pass36 `IMG_8410.png` (`973675315169738804`), unavailable `6 war room.zip` backing bytes, and Pass53/55/56 Officers Only material remain blocked/withheld.
- Distinct accepted A/B candidate remainder remains **unknown / not certified / not zero**. No family-exhaustion claim. No raw archive re-mining and no miner-branch merge.
## Run298 — Photo Submissions cross-surface publication-debt review

Reviewed: 2026-11-30T21:16:56.093Z

### Branch census (authoritative MAIN control state)

138 repository refs; 30 active miner refs (26 archive-miner/* and 4 archive-miner-*); 30/30 tracked; 0 newly discovered, missing, or advanced heads. Statuses: 10 review_overdue, 10 pending_publication_delegated, 9 recovery_reviewed_current, 1 source_blocked_reviewed_current, 0 pending_review. The Run297 summary's 28-active count is superseded by this full current census.

### Photo Submissions

Miner branch archive-miner-photo-submissions-2021 was read directly at HEAD d45d441feca0110e9495f49b13df9666982bb45c, equal to last_consumed_sha. Checkpoint was read first, followed by site-candidates.md, site-candidates-hourly.md, open-questions.md, media-index.md, rabbit-holes-2026-08-27-0010.md, integrator-handoff-2026-10-30-exhausted.md, mining-pass-2026-10-30-2230-exhaustion-audit.md, and the latest candidate files.

Exact candidates cross-checked: site-candidate-2026-08-27-0010-early-repeat-entry-context.md; site-candidate-2026-08-27-0010-hamittey-entry-to-flowers.md; site-candidate-2026-08-26-2210-newcomers-to-photoshoot.md. The LEXI/Laila/Miihi/HamitteY chronology and Lena/Tamika/Crystalia newcomer spine are already on MAIN and in WIKI structured Cast dossiers / visible narrative modules. Existing Episodes and dossier claims remain canonical; no duplicate Episode or mirrored MAIN prose was added.

Candidate accounting remains 28/28 named files classified and 34/34 headings dispositioned: 14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded; 0 unrepresented file-level text-safe A/B. Two aggregate handoffs remain open. Distinct accepted A/B remainder is unknown / not certified / not zero. Do not mark the family exhausted.

Exact open dependencies: winner→poster receipt 795646309440815114 (no result/artifact bridge); missing reply parents 835940038549569627 and 872535327926009928; original media 835598011547516950 and 850373606083919892 not visually inspected; Type-X context 897041554089332737; Mërcy identity/context 907472763281887304; event-channel audience/visibility and unsupported MADE BY / CAPTURED BY / FEATURING credits remain blocked. The waiting ledger row remains pending_publication.

### Anti-starvation / recovery reviews

All Characters HR branch archive-miner/all-characters-hr-20260828: checkpoint, Run109 candidate handoff, and open questions reviewed; Eos/Ansun stability pass only; null-cursor baseline remains incomplete.

Louvre branch archive-miner/louvre-ai-art-athenaeum-other-games-hourly: checkpoint, saturation audit, integration state, site candidates, and rabbit holes reviewed. Current source-access boundary is exhausted; no materially different source route. Preserve the stale ACTIVE rabbit-holes wording as a historical contradiction, not as a reason to reopen. Null cursor remains unconsumed.

Club-Only 2021–2026 and Club-Only 2020 checkpoints and accumulated handoffs were re-read at their current consumed HEADs; no new delta. Club-Only retains 11 locked A/B findings with their publication owners. Club-Only 2020 retains Danny/Carlene/B-chan handoffs and unresolved Feli↔Mugs item-level/pinned-artifact dependency; .z02–.z07 remain unavailable.

### Reader surfaces / verification

MAIN reader paths changed: none. Main metadata commit 9021375219bc670b300dc29e9d8c39347feb36a2 is awaiting its exact-master production workflow at the time of this WIKI state write (run 46514967999). The previously verified live reader commit 044940ddd2c69af85bf774a8314042e829e1af50 passed production run 46510734653/job 142173025765.

WIKI reader paths changed: none. Current WIKI main before this state write was 2f401fb99003e4f80014b99a6cbdf87a0a1adc4b; its preceding Build run 46512831210/job 142180435715 and GitHub Pages deploy run 46512831394 (deploy job 142180808810, report job 142180986177) succeeded.

Consumed SHA updates: none. Photo remains d45d441feca0110e9495f49b13df9666982bb45c. All Characters HR and Louvre remain null-cursor. Club-Only 2021–2026 and 2020 remain at their consumed HEADs.

One-surface-only publication: none. This is a no-reader-change publication-debt review, not a family-exhaustion declaration.
### Run298 final verification follow-up

Verified: 2026-11-30T21:19:11.152Z

MAIN metadata/report commit 9021375219bc670b300dc29e9d8c39347feb36a2 passed UL Production Build + Deploy run 46514967999/job 142187970551: exact-master checkout, Verify, Astro build, Cloudflare deploy, and exact live-marker confirmation all succeeded.

WIKI metadata/report commit cf0ac7f1702194551926f5f700701ff25d0cd745 passed Build Underlords Wiki run 46515097823 and Pages deploy run 46515098029. The wiki-build and wiki-preview commit statuses are success; the GitHub Pages deployment step completed successfully.

Neither surface changed reader-facing files. These commits updated integration state, ledgers, and reports only. Photo remains pending_publication with two aggregate handoffs open and no consumed-SHA advance.

MAIN has since received a second state/report-only verification record commit ba71924217afef3d34726615b3725688f39a0869; its exact-master production workflow is being verified separately.
### Run298 final follow-up — complete verification and branch-name correction

Verified: 2026-11-30T21:21:22.483Z

MAIN follow-up metadata/report commit ba71924217afef3d34726615b3725688f39a0869 passed exact-master production run 46515431349/job 142189625371 (SUCCESS; exact live marker confirmed).

WIKI follow-up metadata/report commit a7e91ab8f6b47d8f274a80fc4e69d25d07b6a65a passed Build run 46515495305 and GitHub Pages deploy run 46515495381 (SUCCESS; wiki-build and wiki-preview statuses success).

Final census: 138 repository refs; 30 active miner refs (26 slash / 4 hyphen); 30/30 tracked; 0 new/missing/advanced. Overdue/backlog branches: archive-miner/all-characters-hr-20260828; archive-miner/aug-2026-living-ensemble-hourly; archive-miner/backroom-deals-2026-08-24; archive-miner/birthdays-pr-vc-deep-2026-08-24-2325; archive-miner/daycare-2020-2026-hourly; archive-miner/louvre-ai-art-athenaeum-other-games-hourly; archive-miner/main-hq-hourly; archive-miner/whiskey-longitudinal-hourly; archive-miner-photo-submissions-2021; archive-miner-wall-hourly-20260824. Delegated publication-owner branches: archive-miner/chat-2026-08-19-1857-a634; archive-miner/chat-2026-08-19-2252-pr-slice-character-7f31; archive-miner/chat-2026-08-19-2312-b7d4; archive-miner/chat-2026-08-24-2252-pr-slice-character; archive-miner/chat-pr-handoffs-2026-08-24-2300; archive-miner/chat-pr-slice-character-e18c-hourly; archive-miner/meems-2020-2025; archive-miner/mugen-person-first-20260828-tmp; archive-miner/slice-2020-2021-20260824-2325; archive-miner/slice-z90-final-2026-08-24-2325.

The correct overdue Photo branch name is archive-miner-photo-submissions-2021 (hyphen style); the correct Wall branch name is archive-miner-wall-hourly-20260824 (hyphen style).

MAIN has since received final census/report metadata commit 02c69ee335eb010c691bd17063445821d3023e2f; its exact-master production workflow is being verified separately. No reader-facing files changed.


### Run299 — Main HQ July 2025 disband announcement repair

Verified: 2026-11-30T21:36:42Z (MAIN reader/deployment); WIKI reader audit completed against main 81ffda3a4b177913f03891f04290e01171f95b8f.

The assigned Main HQ candidate `site-candidates-2026-08-26-1910.md` is now fully dispositioned. MAIN's `src/content/records-2025-2026.json` replaces the generic July 1–3 paraphrase with Sye/Life's exact 11:16:28.879 PDT announcement, final edited wording, end-of-July amends window, and the separate Discord/in-game-club clarification. Receipts: `1389671015268880404`, `1389671013374820455`, `1390122898029613148`, `1390132618357215262`, `1390547681876148227`. MAIN commit `a9e61a79a7ca1e9704bfbc80f9f843e5ef4d865d`; production workflow `46518396332`, job `142200160562`, succeeded: 305 pages built, 10,506 internal hrefs across 306 generated HTML pages verified, Cloudflare deployment completed, and the live production marker matched the exact commit.

WIKI reader files were intentionally unchanged. `src/data/integrator-episodes.ts` already contains the complete July 1–3 public-disband Episode with the exact line, amends window, companion Discord clarification, and aftermath; `src/data/character-biographies-sye.ts` and `src/data/dossier-snapshots/sye.md` already carry Sye's person-first angle and the announcement/shutdown-date boundary. No duplicate prose was added. The current WIKI main commit `81ffda3a4b177913f03891f04290e01171f95b8f` had already passed Build run `46515893316` and Pages preview deploy run `46515893207` before this state-only update.

Run299 also checked selected August Reunion Run17–28 candidate handoffs against both reader surfaces; the sampled Alkey, Moon, Cele, Momo, #FreeSnow, Persephone, SaraBunny, and Seth material was already represented or integrated. No duplicate publication. Preserve the central August count 25/27 versus branch checkpoint 26/27 discrepancy; accepted A/B remainder is still unknown/not certified/not zero. Main HQ now has 17/47 file-level handoffs remaining; exact accepted A/B remainder remains unknown/not certified/not zero. Gabu Health Mafia's exact speaker/message chain, Mugen/Sye Plutonian exact message ID, raw HQ ZIP, and Aesh nickname origin remain held.

Anti-starvation continuation: Daycare checkpoint-first review confirms the quarry is exhausted at its accessible boundary; Gilli's paid voice-effect/tool tinkering remains a probable B-level Petty Crimes candidate with the Daycare publication owner. Club-Only 2021–2026 retains eleven locked A/B findings and RH-001–010; Club-Only 2020 retains Danny/Carlene/B-chan chronology and the Feli↔Mugs item-level/pinned-artifact hold. Those branches remain at their consumed HEADs; no raw archives were re-mined and no consumed SHA was advanced.


## Run300 — BACKROOM Pass20/27: Baby Lyssa and Eos (2026-11-30)

- Source branch: `archive-miner/backroom-deals-2026-08-24`, HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`.
- Candidate files: `site-candidates-pass-20.md` and `site-candidates-pass-27.md`; supporting findings/receipts: `findings-pass-20.md`, `receipts-pass-20.md`.
- Receipt `862419333966987274`, public Wall, 2021-07-07. Pass20/27 are derivative handoffs for the same evidence family; one publication only.
- WIKI reader paths: `src/data/dossier-snapshots/baby-lyssa.md` and `src/data/character-biographies-baby-lyssa.ts`. The Cast dossier now records Eos as the person Lyssa teasingly says is “too vanilla to shame me”; the visible biography folds the joke into Lyssa's awareness that Wall coverage depends on willing witnesses. No global personality verdict, no new Episode, no image description.
- Reader commit: `45c76c2c53ae83679bb2a170fcc9febeae174f05`.
- Build run `46520945129`: success. Main-branch Pages deployment run `46520944961`, deploy job `142209539968`: success; artifact `15426816868`. Built artifact inspection confirmed the new text in `characters/baby-lyssa/index.html`. Target: `https://bossmugen.github.io/underlords-wiki/characters/baby-lyssa/`.
- MAIN companion: `src/content/people/baby-lyssa.md`, commit `f84f03aaa7dbf56a11b0d7bd4c7b3b266422e929`; Cloudflare production run `46520873742`, job `142208976160`: exact master commit deployed and live marker matched.
- Backroom `last_consumed_sha` remains null. This is a reader-gap repair, not completion of the miner's one-time baseline.


## Run301 — BACKROOM Pass40 Tumbleweed afterlife (2026-11-30)

- Branch reviewed on MAIN's miner workspace: `archive-miner/backroom-deals-2026-08-24`, HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Full repository census: 138 refs; 30 miner refs (26 slash / 4 hyphen); 0 new, missing, stale, or advanced.
- WIKI cross-surface comparison: the May 31, 2022 Tumbleweed family-tree lookup is already represented in the structured Episode `tumbleweed-family-tree-returns-2026` in `src/data/integrator-episodes.ts`. That file's blob is unchanged from verified WIKI reader commit `45c76c2c53ae83679bb2a170fcc9febeae174f05`; Build run `46520945129` succeeded, Pages deployment run `46520944961` succeeded (`preview=false`, artifact `15426816868`), and the built artifact included the shared episode source. No WIKI reader edit or duplicate prose was necessary. WIKI main then advanced concurrently to `ec0d8a76eedb07a16408ad0f1b05be2d7ac7d1cb` with five reader files changed (`character-biographies-anthos.ts`, `character-biographies-dean.ts`, `character-biographies-narrative.ts`, `character-biographies-run39.ts`, `character-page-data.ts`). That separate Photo Cast repair was subsequently verified by Build `46525086648` and Pages deployment `46525086813` (artifact `15429600769`; built output verified). This BACKROOM pass made no WIKI reader edit. WIKI ledger entry `backroom-pass40-tumbleweed-family-tree-episode-run301` is now `integrated_verified`, recording the existing Tumbleweed Episode and its successful Build `46520945129` / Pages `46520944961` without claiming a new WIKI reader change. The WIKI state/ledger head `85936e416c38b32056b38457932d18fb32a30b41` itself has `wiki-build` run `46525856097` and `wiki-preview` status success, targeting `https://bossmugen.github.io/underlords-wiki/`; this was a metadata-state verification, not a new reader edit.
- MAIN's person-first Anthos biography had the 2020 maintenance story but omitted the 2022 practical-use callback. MAIN reader commit `6f9e12c98e2c498f4e0431154fc348cbe5d0eb23`, path `src/content/people/anthos.md`, adds that afterlife in the biography. The displayed `Rich/Ricochet` speaker label remains unresolved; no identity was assigned.
- MAIN production verification remains pending: the runtime could not resolve GitHub for a local checkout/build; GitHub combined status returned no checks and the commit workflow wrapper returned no push runs; the live `underlords.pages.dev` route was inaccessible to the available verifier. The candidate is pending_verification, not integrated, until the exact live production commit/build is confirmed.
- BACKROOM remains open and unconsumed: 57/60 file handoffs dispositioned, 3 exact-media holds, distinct accepted A/B remainder unknown/not certified/not zero, `last_consumed_sha=null`. No WIKI reader path changed.
- Recovery/anti-starvation: Club-Only 2021–2026 and 2020 checkpoints were re-read at their already-consumed HEADs with no delta; Daycare's root checkpoint and final 2026-09-22 10:02 handoffs were re-read, quarry exhausted at accessible boundary, Gilli voice-effect/tool candidate delegated, null baseline not consumed.


## Run 301 — Photo Submissions visible Cast repair (2026-11-30)

- **Reader commit:** `ec0d8a76eedb07a16408ad0f1b05be2d7ac7d1cb` on `main`.
- **Build / Pages:** Astro build run [46525086648](https://github.com/bossmugen/underlords-wiki/actions/runs/46525086648) succeeded; Pages deployment run [46525086813](https://github.com/bossmugen/underlords-wiki/actions/runs/46525086813) succeeded. Artifact `15429600769` was unpacked and the generated Cast HTML checked for the four inserted passages. The `wiki-preview` status is success and points to the public GitHub Pages URL.
- **Why this was missed:** the Cast route prefers a resolved narrative; when one exists, `[id].astro` does not render the rich bio overview/history. Earlier checks counted hidden helper/dossier material as if it were visible Cast prose. This pass checked the actual resolved modules and generated HTML.
- **Cast narrative folds:**
  - Dean — `src/data/character-biographies-dean.ts`; three captionless Colors / Mafia / Beach entries under `✔️ Support Tech` are now part of the Beansprout story. Source: `site-candidate-2026-08-26-2310-dean-support-tech-bridge.md`; receipts 826306036632649749, 826306043750907914, 826306057352642591, 828856418080653342, 835356396219269200, 849485682870583316.
  - HamitteY — `src/data/character-biographies-run39.ts`; the Jan 17 Lobby self-ID (`Wichita / Underlords / 23`), Mugen's welcome/tour, and Mar 12 Flowers post now sit in the rendered biography. Source: `site-candidate-2026-08-27-0010-hamittey-entry-to-flowers.md`; receipts 800632487029112863, 800632681950871552, 800632847504769055, 819966871330750494.
  - Gabu — `src/data/character-biographies-narrative.ts` (inherited by the resolved run39 narrative); pinned `Photoshoot Event commands`, reusable templates, and the 23.520-second date correction now deepen her lived calendar-maintenance role. Source: `site-candidate-2026-08-26-2110-photoshoot-event-commands.md`; receipts 904887320279396372, 904887320883396658, 915994853228281897, 915994854578864148, 915994951878340658, 915994952721395753, 923268688151445544.
  - Anthos — `src/data/character-biographies-anthos.ts`; Mugen's December planning and Anthos's Jan 4 poster invitation / Jan 6 rules-and-prizes / Jan 9 first formal contest are folded into her recurring contest-operator story. Source: `site-candidate-2026-08-26-2010-photoshoot-launch-genealogy.md`; receipts 786703100148056065, 793921733169905694, 793566824985264139, 795646309440815114, 796494831949185034, 797596292485742612, 747261485528383638.
- `src/data/character-page-data.ts` now requires narratives for Dean, Gabu, and HamitteY; Anthos was already required. Existing structured Episodes remain the searchable chronology: Dean Beansprout/Support Tech; HamitteY Lobby-to-Flowers; Gabu/Saber runbook; Photoshoot Contest launch. No new Episode, no image binary, no poster outcome, and no maker/capture/featured credit was inferred.
- MAIN pages for all four people already carried the person-first material; no MAIN reader edit was needed. This is a WIKI-only visible Cast repair, not copied MAIN prose.
- Photo family remains open: 28/28 named candidate files classified; 34/34 headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B; 2 aggregate handoffs still open; accepted A/B remainder unknown/not certified. No Photo consumed-SHA advance.


## Run301 — Pass40 Rich dead-account visual hold (2026-11-30)

- **Source:** `archive-miner/backroom-deals-2026-08-24`, HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`; `site-candidates-pass-40.md`, `findings-pass-40.md`, `receipts-pass-40.md`, `rabbit-holes-pass-40.md`.
- **Receipts:** Xuseio post `1089078883174862900`; Mugen reply `1089207785553661986`. Attachments `1089078882428276846` (`IMG_2016-4b11b855eff6663e.png`), `1089078882742833172` (`IMG_2017-bd7cd6c3a53258fb.png`), `1089078883019665468` (`IMG_2018-25e34d66b4d7edcc.png`).
- **Hold:** the exact three binaries are not in the accessible handoff. Mugen says she only did “this” to dead accounts and thought Rich was not coming back, but the action remains inside the uninspected images. No pixel description, inventory-clearing claim, prank/mechanic, or identity inference is published. POSTED BY Xuseio and REPLIED BY Mugen remain distinct.
- **Ledger status:** WIKI `ops/site-integration-ledger.json` entry `backroom-pass40-rich-dead-account-visual-source-blocked-run301` is `source_blocked_uninspected` (commit `d58d1a71f8d8536ed95c5008eaf7cfb8080e1903`). MAIN `src/data/site-integration-ledger.json` entry `backroom-pass40-rich-dead-account-visual-source-blocked-run301` is `WITHHELD` (MAIN commit `4752570167473f6159a414f00bbe794ffcd37634`).
- This is one visual-only subcandidate and does not block the separate text-safe Tumbleweed afterlife candidate. Pass40 candidate accounting: 4 categories total; 2 already reader-covered (Ricochet cross-club, fake staff exam → Kahoot), 1 MAIN pending_verification / WIKI already integrated_verified (Tumbleweed), 1 source-blocked visual (Rich dead-account images). BACKROOM family-wide accepted A/B remainder remains unknown/not certified/not zero.


## Run301 — WIKI ledger workflow verification (2026-11-30)

- WIKI ledger commit `d58d1a71f8d8536ed95c5008eaf7cfb8080e1903`: `wiki-build` run `46526419406` succeeded. The separate `wiki-preview` run `46526414199` was **cancelled**, not content-failed: build preview steps through “Configure Pages” succeeded, “Upload Pages artifact” was cancelled, and the deploy job was cancelled; the report job succeeded. No reader content was changed by that ledger commit, so no revert is warranted.
- WIKI state commit `d8747fce646606f4b28f7149187491b60c916ea8`: `wiki-build` run `46526506433` succeeded. No `wiki-preview` status was returned for this metadata-only state commit.
- The existing Tumbleweed Episode remains verified at reader commit `45c76c2c53ae83679bb2a170fcc9febeae174f05` (Build `46520945129`, Pages `46520944961`, artifact `15426816868`). The separate Photo Cast reader commit `ec0d8a76eedb07a16408ad0f1b05be2d7ac7d1cb` was also verified (Build `46525086648`, Pages `46525086813`, artifact `15429600769`).
- Run301 made no WIKI reader edit. The cancelled preview run concerned metadata only; the source-blocked Rich visual hold remains correctly blocked and the Tumbleweed Episode remains integrated_verified.


## Run303 — BACKROOM Tumbleweed verification (2026-11-30)

- **Source candidate:** `archive-miner/backroom-deals-2026-08-24` → `archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-40.md`, `findings-pass-40.md`, `receipts-pass-40.md`.
- **Receipts:** `981410104425472000`, `981416137327783936`, `981416227266236439` (May 31, 2022 Wall exchange: `Wait I have a sibling`; `one crazy family tree`; ask Gilli or Mugen for the map).
- **MAIN:** existing person-first paragraph in `src/content/people/anthos.md` is now live-verified. Cloudflare production run [46524415350](https://github.com/bossmugen/underlords/actions/runs/46524415350), job `142221486975`, checked out exact reader commit `6f9e12c98e2c498f4e0431154fc348cbe5d0eb23`, built 306 generated HTML pages, passed 132 public-bio checks and 10,508 internal href checks, deployed, and confirmed the live production marker matched that exact Git commit. Preview: https://4d43f7c8.underlords.pages.dev.
- **WIKI:** no duplicate reader edit. Existing Episode `tumbleweed-family-tree-returns-2026` remains in `src/data/integrator-episodes.ts` and is already verified at reader commit `45c76c2c53ae83679bb2a170fcc9febeae174f05` (Build `46520945129`, Pages `46520944961`, artifact `15426816868`). The then-current WIKI main also passed build `46526797040` and preview/deploy `46526796596`; this Run303 metadata update is recorded in the ledger.
- **Attribution/canon:** displayed `Rich/Ricochet` speaker remains unresolved; do not assign it to Rich or Ricochet. Gilli and Mugen are named as people to ask, not sole Tumbleweed custodians. Family-tree language is a joke/social map, not literal kinship.
- **Remaining BACKROOM debt:** 57/60 file handoffs dispositioned; three exact-media handoffs remain; accepted A/B candidate remainder remains `unknown_not_certified_not_zero`. The separate Pass40 Rich dead-account image set remains source-blocked because its three exact binaries are absent/uninspected. No BACKROOM consumed SHA advance; the one-time baseline remains incomplete.
- **No WIKI-only publication:** MAIN owns the longer person-story fold; WIKI owns the structured Episode. No prose was mirrored.

## Run303 — Photo Submissions: Grimlee Cast narrative repair (2026-11-30)

- **Source candidate:** `archive-miner-photo-submissions-2021` → `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates-hourly.md#Grimlee was quietly in this thing for months`.
- **Receipts:** `864030989507624960` (WALTZ, Jul. 11), `872752786582937600` (DUSK TIL DAWN, Aug. 5), `878410496716443678` (POPSTAR, Aug. 20), `917748209730875403` (WINTER, Dec. 7). All four posts are under the `father.grim` account and blank-captioned.
- **MAIN:** no reader change. `src/content/people/grimlee.md` and `src/lib/photo-submissions-overrides.ts` already carry the repeat-participation story.
- **WIKI gap:** `src/data/dossier-snapshots/grimlee.md` and Episode `grimlee-four-rounds-no-caption-2021` already carried the structured material, but the visible Cast route had no narrative module and `grimlee` was absent from `narrativeRequired`.
- **WIKI reader paths changed:** `src/data/character-biographies-grimlee.ts` and `src/data/character-page-data.ts`. The Cast copy frames Grimlee as a recurring entrant and uses `Petty Crimes` for the four empty caption fields. No new Episode; no pronoun, image-maker, photographer, or featured-person inference.
- **Reader commits:** initial attempt `6fb6afd86bc5138cdfb4d47a0aefd134117ed80f`; explicit wiring fix `8988dc8b42e630dbe24e8aeaa3cdba6220628a3c`; final narrative-source touch `7a9a529fc17de175998606a2e36b8be1c780acea`.
- **Verification:** initial `wiki-build` run `46529444357` and `wiki-preview` status passed, but inspection of the uploaded artifact from run `46530256321` found that `/characters/grimlee/` still rendered the dossier fallback: the new Cast narrative, `THE RETURNING NAME IN THE QUEUE`, `Petty Crimes`, and the caption detail were absent. This overturns the initial success claim. The explicit import/override is now in `character-page-data.ts`; final source commit `7a9a529fc17de175998606a2e36b8be1c780acea` passed `wiki-build` run `46531349819`. A fresh Pages artifact/deploy is still required before publication can be marked complete.
- **Candidate disposition:** `pending_verification`, not integrated. The existing dossier/Episode remain; no new A/B discovery.
- **Photo family remains OPEN / pending_publication:** 28/28 named candidate files and 34/34 cumulative headings remain dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); two aggregate handoffs remain open; accepted A/B remainder remains unknown / not certified / not zero. Keep the aggregate row pending and do not advance the Photo miner consumed SHA.

### Run303 metadata verification addendum

- WIKI ledger commit `5946e647869d3a6a3fad8f632f39b504c7712e7a` passed `wiki-build` run `46530256370` (SUCCESS). Its `wiki-preview` run `46530256321` completed the Pages build and artifact upload successfully, but deploy job `142242371573` was cancelled by the follow-up metadata-only state commit; the report job succeeded. This cancellation did not affect the already-successful reader deployment on commit `6fb6afd86bc5138cdfb4d47a0aefd134117ed80f`.
- Earlier metadata ledger commit `a41bd48eb143a440d7107689643e05e015def5c7` also passed build `46529771728`; its `wiki-preview` run `46529771704` was cancelled during npm install when the subsequent metadata-only state commit arrived. The report job completed, but no deployment is claimed from that cancelled run.
- The initial commit-attached `wiki-preview` check on `6fb6afd86bc5138cdfb4d47a0aefd134117ed80f` is not sufficient deployment evidence because the artifact inspection showed the Cast narrative was absent. This pending state was superseded by Run304: the fresh artifact contains the Cast narrative and the Pages deployment succeeded; see the Run304 verification details below.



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

## Run 305 — 2026-11-30 — BACKROOM Pass08: Bishop / Tofu

- Source branch: `archive-miner/backroom-deals-2026-08-24` at `9c143a7c146af4fc90de4b258bee1c848a2818a0`.
- Source handoffs: `findings-pass-08.md`, `receipts-pass-08.md`, `site-candidates-pass-08.md` in `archive-intake/chat-2026-08-24-backroom-batch-miner/`. No `checkpoint-pass-08.md` exists; the branch root checkpoint and current Pass61 checkpoint were read first.
- Candidate A: Bishop's mock-federal questioning, Tofu's `Both.` verdict, and the July 19 WALTZ submission were missing from Tofu's visible WIKI Cast narrative even though MAIN `src/content/people/tofu.md`, WIKI Tofu/Bishop dossier snapshots, and Episode `teaching-tofu-to-waltz` already carried the scene. Folded into `src/data/character-biographies-tofu.ts` as one person-first June–July section; no new Episode or duplicated dossier.
- Candidate B: ShiyaX's `Relax Refresh Renew` caption is already represented on both surfaces; no duplicate. The `Broken Contests` etymology test is a negative result; no origin claim published.
- Media boundary: Bishop attachment `866931277654917140` remains visually uninspected. Only the caption and surrounding text are used; no image description, maker/capturer/featured-person attribution, or romance inference.
- WIKI reader commit: `cd3b565f1261a8c888b381a65f5cd262b4b4b9f4`. Astro build run `46538655085` / job `142271250886` SUCCESS. GitHub Pages run `46538655065`: build job `142271251318`, deploy job `142271609604`, report job `142271739233` all SUCCESS; `preview=false`; Pages build version exactly matches the reader commit; artifact `15434218424` (SHA-256 `ba83d1de1fa0e741bec7cae147979cf7a65c9cfd87d21a8770716529c0b71744`). Built artifact `characters/tofu/index.html` contains the new section and WALTZ caption.
- Live URL: https://bossmugen.github.io/underlords-wiki/characters/tofu/
- BACKROOM remains open: last recorded file-level disposition is 57/60; three exact-media handoffs remain; accepted A/B candidate remainder is still unknown / not certified / not zero. This candidate-level repair does not consume the branch. `last_consumed_sha` stays null.
- No MAIN reader edit was needed because the person-first scene was already present.


## Run 306 — 2026-11-30 — Main HQ: Rummification

- **Source:** `archive-miner/main-hq-hourly` · `archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1852-addendum.md`, plus the matching findings and receipt-delta handoffs.
- **Receipt:** Snow's March 1, 2023 Wall text `Rummification strikes even the debate team` (`1080615874957946950`). Attachment `1080615874760822825` remains uninspected; no visual claim.
- **MAIN reader:** `src/content/people/rummy.md` and `src/pages/lore/spelling-crimes.astro`; reader commit `210c15bbb2c3696fb66027f6006cc272ee251236`; production run `46540727362` / job `142278397192` SUCCESS; exact live production marker matched.
- **WIKI reader:** `src/data/dossier-snapshots/rummy.md` and `src/data/character-biographies-rummy.ts`; reader commit `33a4a1543e661a093166585601c7e9a035552aac`; Astro build run `46540776169` / job `142278562787` SUCCESS. Pages run `46540776138`: build `142278563530`, deploy `142278814262`, report `142278930839` SUCCESS; `preview=false`; exact `pages_build_version` `33a4a1543e661a093166585601c7e9a035552aac`; artifact `15435932234`. Built `characters/rummy/index.html` inspected; new phrase present.
- **Surface split:** MAIN folds the term into Rummy's existing person-first Rumfection story and Spelling Crimes index. WIKI records the structured Cast claim and distinct narrative. No new Episode or mirrored prose.
- **Dedupe / holds:** 17:45 Rummy/Bubbles text was already covered; Namo comedy-duo GIF remains source-blocked pending accessible, approved media. Scar/Gilli harem escalation was already present on MAIN and WIKI. Snow's attachment remains uninspected.
- **Remaining debt:** Main HQ remains 17/47 file-level handoffs; accepted A/B remainder unknown / not certified / not zero. August remains 25/27 central inventory vs 26/27 branch-note discrepancy. No family marked exhausted.
- **Consumption:** full census 138 total / 30 miner (26 slash, 4 hyphen), zero new or advanced. No `last_consumed_sha` advanced; no miner branches merged.

## Run307 — 2026-12-01 — August Reunion + Main HQ Cast narrative repair

**Reader commit:** `8f23a1a51c776389e22ae2af4fbad6b7071d6907` (five WIKI reader/dossier paths). A later unrelated Dora Cast commit `d25fc4ff787335c7d81e50749b8e63959c45ea3a` became the current live Pages version and includes these reader changes.

**WIKI reader paths changed:**
- `src/data/character-biographies-snow.ts` — one synthesized 2020–2026 reputation section, covering the MySpace/forgetfulness/Mesozoic age-running bit and the November 2020 bushes callback. The dossier already had the structured claims; the visible Cast narrative was thin.
- `src/data/character-biographies-key.ts` — folded the 2021 Key/Woohyuk vehicle-plan exchange into Key's person-first relationship story. The dossier's structured Episode already existed.
- `src/data/character-biographies-tae.ts` — folded the August 2026 search-crash exchange into Tae's existing Screenshot Court/Wall section. The dossier already had the claim.
- `src/data/character-biographies-ren.ts` — added Ren's four-year breaststroke custody and the Collective Moo braincell naming beat to her existing quote-keeping/naming behavior.
- `src/data/dossier-snapshots/ren.md` — added the structured Collective Moo braincell Running Gag and claim metadata.

**Source handoffs:** August branch `archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/site-candidates.md` plus `hourly-2026-08-26-run02-receipts.md`; Main HQ branch `archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-0345.md`, `hourly-findings-2026-08-26-0345.md`, and `receipt-delta-2026-08-26-0345.md`.

**Receipt IDs:** Snow old-man arc `748575587022536726`, `748575666202476615`, `748575770275741727`, `928733566488174643`, `928733629021032589`, `928739116928098304`; Snow bushes callback `754138916931502080`, `754138929997021226`, `754138974221631518`, `773639722797891624`, `773639756390203404`, `773641063256424498`; Key/Woohyuk `1536936223891922995`; Tae search crash `1536935166122008636`; Ren breaststroke `973675315169738804`, `973676738573918298`, `1537087561283928194`; Ren braincell `882377528977805323`, `882378727248506901`, `1080596156784054352`, `1120885020354162788`.

**Cross-surface disposition:** MAIN already carried Snow, Key, Tae, breaststroke and the Wall throwback-shames scene; no duplicate MAIN prose was added for those. MAIN Ren received the new Collective Moo braincell paragraph at `src/content/people/ren.md`, verified in production commit `a43d1ac90249374877f392e10b8fa55f625dba7b` (run `46544498266`, job `142291518971`). WIKI already had the structured dossiers/Episode for Snow, Key, Tae and breaststroke, but the Cast narrative was missing these beats.

**WIKI verification:** Build run `46544644217`, job `142292031931`, success. Pages run `46544888193`: build job `142292887928`, deploy job `142293139950`, report job `142293284679`, all success; `preview=false`; live Pages build version `d25fc4ff787335c7d81e50749b8e63959c45ea3a`; artifact `15437477930`; SHA-256 `ffa03c61d6e641b2ca1e7a9430f234c136a78c1c53cb6c7d086b750e58029654`. Downloaded artifact and inspected exact built routes: `characters/snow/index.html` contains `Mesozoic buddy` and `raining nude bush hours`; `characters/key/index.html` contains `THE ONLY THING KEY TRIED`; `characters/tae/index.html` contains `I DID THE SAME THING AND IT CRASHED MY PC`; `characters/ren/index.html` contains `Collective Moo braincell` and `breaststroke`. Build audit: 664 HTML files and 26,915 internal references; two non-blocking possible-orphan warnings (`/characters/key`, `/characters/torr`).

**Build correction:** Initial WIKI build run `46544454294` failed at `character-biographies-key.ts:47` because the inserted section had a duplicate object opener. Follow-up fixes corrected Key/Snow section boundaries, Tae/Ren paragraph separators, and duplicate Ren dossier markers. Final reader build and Pages artifact pass above include the corrected output.

**Held:** Main HQ 03:45 Mean Tree image `Screenshot_20201223-064941_Discord.jpg` / attachment `791286428838658048` remains source-blocked pending accessible, inspected bytes; Nelph's local-business fragment remains context-insufficient. The claimed Snow picture was not available or inspected; only the text callback was used. No visual descriptions were published.

**Backlog remains open:** August remains 25/27 central vs 26/27 branch-note; Main HQ remains 17/47 file-level handoffs. The 03:45 Main HQ file is only partially dispositioned; no family-level closure and no miner consumption SHA advancement. The full branch census and Club-Only 2021/2020 checkpoint continuations are recorded in MAIN's branch-state/inventory commit.

## Run 308 — 2026-12-01 — BACKROOM Pass42: Gilli's Wall reputation

- **Source:** `archive-miner/backroom-deals-2026-08-24` at `9c143a7c146af4fc90de4b258bee1c848a2818a0`; root checkpoint and Pass61 checkpoint were read first, then Pass42 `checkpoint-pass-42.md`, `findings-pass-42.md`, `receipts-pass-42.md`, and `site-candidates-pass-42.md` directly from the miner branch.
- **Candidate:** Key's February 24, 2022 Wall self-audit (`946484073768054815`) and Gilli's direct reply `OG wall of shamer here uwu` (`946563974328119307`). The room already had a joke history around the Wall; this is Gilli claiming old-hand status, not proof she founded it or posted first.
- **MAIN:** `src/content/people/gilli.md` already carries the person-first scene. No MAIN reader edit was needed.
- **WIKI:** `src/data/character-biographies-gilli.ts` now folds Gilli's reply into the existing Petty Crimes/camera-roll passage. Key's Cast narrative, Gilli's structured dossier claim, and the existing Wall-history Episode were already present; no duplicate Episode or mirrored MAIN prose.
- **WIKI reader commit:** `20779f0107955ed2a375258a4cf324d3989de246`. Astro build run `46546745317` / job `142299374511` SUCCESS. Pages run `46546745372`: build `142299420349`, deploy `142299668078`, report `142299827365` all SUCCESS; `preview=false`; exact `pages_build_version` equals the reader commit. Artifact `15438922316` (SHA-256 `5d19ec89615b997f5ac2a57037ec330dcb31c4634b78b2468d448aba1400ddd0`) was downloaded and inspected; `characters/gilli/index.html` contains the new paragraph and direct quote.
- **Live route:** https://bossmugen.github.io/underlords-wiki/characters/gilli/
- **BACKROOM remains open:** 57/60 file-level handoffs dispositioned; 3 exact-media holds remain; distinct accepted A/B candidate remainder is still unknown / not certified / not zero. The WIKI Cast repair does not consume the miner branch; `last_consumed_sha` stays null.


## Run 310 — 2026-12-01 — Photo Submissions aggregate audit; no safe unrepresented reader item

- **Full branch census:** MAIN enumerated all 30 matching miner refs (26 `archive-miner/*`, 4 `archive-miner-*`) across the last known 138 repository refs. Page 2 of the matching-branch search was empty; all 30 current HEAD SHAs were resolved and refreshed before review. Newly discovered 0; missing state entries 0; advanced heads 0. Ten remain overdue/backlog: All Characters, August Reunion, BACKROOM, Birthdays/PR/VC, Daycare, Louvre/AI Art, Main HQ, Whiskey, Photo Submissions, and Wall. No miner branch merged.
- **Assigned Photo branch:** `archive-miner-photo-submissions-2021` at HEAD/last_consumed `d45d441feca0110e9495f49b13df9666982bb45c`. Read directly on the miner branch: `checkpoint.md`, `site-candidates.md`, `site-candidates-hourly.md`, `integrator-handoff-2026-08-26.md`, `integrator-handoff-2026-08-27.md`, `integrator-handoff-2026-10-30-exhausted.md`, `manifest.md`, `integration-state.md`, `open-questions.md`, `receipt-index.md`, and `media-index.md`. Reconciled all existing candidate dispositions against MAIN's current Photo override/person ledger and WIKI's structured Cast/Episode ledger.
- **Candidate accounting:** 28/28 named candidate files classified; 34/34 cumulative headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B in the classified set. The two aggregate handoffs remain open and the distinct accepted A/B remainder remains `unknown_not_certified_not_zero`. The latest WIKI reader gap (Ansun's April COLORS setup + October NightLife pre-launch image) is already integrated at `4def1f62c9c2c5f96cfae9834e2951594338beb7`, build `46547464342`, Pages deploy `46547464039`, artifact `15440300210`; no new reader gap was found this run.
- **Exact dependencies held:** winner→poster bridge `795646309440815114`; missing reply parents `835940038549569627` and `872535327926009928`; inaccessible original media `835598011547516950` and `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel audience/visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits; unresolved rules/tips origin, earliest Saber automation, Moments proxy mechanics, and uninspected image assets. No private or uninspected media was published.
- **MAIN:** no reader path changed. The MAIN aggregate row remains `WAITING`; its notes were refreshed in ledger commit `0199e1115c7f42befc52c182ca224564047aeba4`. MAIN branch-state census/review commit `4d129ad69f8fb36253cf1308e1764d2d7a764e17`. No new Cloudflare build/deploy is claimed from those commits yet.
- **WIKI:** no reader path changed. Aggregate ledger row remains `pending_publication`; its Run310 accounting was added in metadata commit `5dc30da015b365e09413e88903fc1c28e2bd9e64`. No new Astro build/Pages deployment is claimed from the metadata commit yet. Latest reader verification remains the Ansun reader commit/build/deploy above.
- **Anti-starvation:** BACKROOM `archive-miner/backroom-deals-2026-08-24` received a checkpoint-first partial baseline review through Pass43. New text-safe candidates for the separate BACKROOM owner: Suzi voice-expectation receipts `699857072178724867`, `699858741901656085`, `699864648538914858`; Torr Table-kun `1113019535117787166`; Kiro joke-memorial / `so unserious` receipts `1038295423053467678`, `1092195111401697411`, `1092939466261397607`. Anjou statue remains visual-only hold (Moon `1091849837399519274`; attachments `1091849596461928518`, `1091849596717760552`, `1091849596956844142`, `1091849597170765904`). Raw War Room `6 war room.zip` backing bytes remain unavailable; BACKROOM `last_consumed_sha` stays null because its one-time baseline is incomplete. No BACKROOM public change.
- **Recovery continuation:** Club-Only 2021–2026 checkpoint re-read at HEAD/consumed `e45fb11c9239e236231bb65645dfd0285bc0078b`; 11 locked A/B findings and RH-001–010 unchanged, target-room source-locality blocker persists. Club-Only 2020 checkpoint re-read at HEAD/consumed `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`; Feli↔Mugs still requires item-level/pinned-artifact evidence and `.z02–.z07` remain unavailable. No cursor changes and no raw archives re-mined.
- **Consumption:** Photo consumed SHA remains `d45d441feca0110e9495f49b13df9666982bb45c`; BACKROOM remains null; Club-Only 2021/2020 remain at their current consumed HEADs. This is a no-reader-gap publication-debt audit, not Photo-family exhaustion.


### Run310 post-commit verification addendum — 2026-12-01

- The Run310 WIKI metadata commit `79a355e616c3b0af5d2811e2a0275810b8156186` received `wiki-build` SUCCESS, run `46550661756` / job `142312845466`, and a `wiki-preview` SUCCESS status on that commit. This supersedes the contemporaneous note above that the metadata commit had not yet been verified. The connector exposed no Pages workflow run ID/artifact for that status, so none is invented.
- The exact prior Photo reader deployment remains independently verified: WIKI build `46548377434`; Pages run `46548377423`; build job `142305016577`, deploy job `142305197543`, report job `142305321979`; all SUCCESS; `preview=false`; exact `pages_build_version=9a0f938f8c0dc70ae38ef6cff9cc8c5c399e68f0`; artifact `15439901729`. Deploy logs confirm that exact Pages version and artifact. It contains the already-verified Ansun Cast narrative from the Photo reader commit `4def1f62c9c2c5f96cfae9834e2951594338beb7`.
- WIKI main subsequently advanced concurrently to `e33c693b8c33e73db56d1702970df2f06a529074`; its `wiki-build` status is SUCCESS (run `46550853847`). No later Pages deployment for that newer head was surfaced in the available status response. The Photo reader files were not changed by this Run310 audit.
- MAIN reader verification: exact Cloudflare production run `46548425783` / job `142305185075` SUCCESS; logs pin `UL_DEPLOY_PINNED_COMMIT=5c32bd229ec04ff9c34ada5ae9c16d57c82f04bd`, build 305 pages, deploy to production, and confirm the live production marker matched that exact commit. MAIN master is now `0199e1115c7f42befc52c182ca224564047aeba4`; its combined-status response was empty and no new Cloudflare run for the metadata-only Run310 commits was surfaced. No MAIN reader path changed in Run310, and the Photo Ansun page source is unchanged since the verified reader commit.
- No reader changes were made in Run310; this addendum records verification of existing Photo reader content and the metadata workflows only. The Photo family remains `pending_publication` with two aggregate handoffs open and accepted A/B remainder unknown/not certified/not zero.


## Run311 — 2026-12-01 — Main HQ 07:45 candidate cross-check / Oyasumi Cast repair

- Full miner census was completed before review: 138 repository branches; 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`); 0 missing state entries, 0 newly discovered, 0 advanced HEADs. Ten branches remain review-overdue/backlog. The canonical census and per-branch SHA ledger are on MAIN at `archive-intake/INTEGRATOR_BRANCH_STATE.json`.
- Direct branch review (checkpoint first; no raw archive re-mining):
  - `archive-miner/main-hq-hourly` HEAD `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c` = `last_consumed_sha`. Read `checkpoint.md`, `site-candidates-2026-08-25-0745.md`, `hourly-findings-2026-08-25-0745.md`, and `receipt-delta-2026-08-25-0745.md` directly from the branch.
  - `archive-miner/aug-2026-living-ensemble-hourly` HEAD `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b` = `last_consumed_sha`. Re-read checkpoint, base site candidates, and selected Run17–28 candidate handoffs. Previously integrated material remains reader-covered; no new text-safe publication was found. Central inventory remains 25/27 while the branch note says 26/27; preserve that discrepancy and keep accepted A/B remainder uncertified.
  - `archive-miner/club-only-2021-2026-hourly` HEAD `e45fb11c9239e236231bb65645dfd0285bc0078b` = `last_consumed_sha`. Checkpoint re-read; eleven locked A/B findings and RH-001–010 unchanged; target-room retrieval remains source-locality blocked.
  - `archive-miner-clubonly-2020-hourly` HEAD `ed66714f8d2c18f23bbb2b951bf305f0fa913f21` = `last_consumed_sha`. Checkpoint re-read; Feli↔Mugs still requires item-level/pinned-artifact evidence and split pieces `.z02–.z07` remain unavailable.
- Candidate `site-candidates-2026-08-25-0745.md` was already dispositioned by the earlier Run170 inventory: MAIN `src/pages/lore/light-mode.astro` already owns the 2020–2024 light-mode genealogy; WIKI `src/data/integrator-gags.ts#light-mode-punishment` already owns the cross-era running gag; the existing `light-mode-heresy` Episode remains the focused 2022 Rummy incident. Cookie↔Tofu's repeated DM exposure, Rummy's Team White prehistory, and Nobu's `*Nyaa*~` reply were already represented on their person/episode surfaces. No duplicate Main exhibit or new cross-era Episode was retained.
- The actual remaining person-level gap was Oyasumi's Cast biography: the repeated external Tenor cat-blind/flashbang GIF and his May 8, 2024 light-mode verdict were in MAIN and the WIKI running-gag/dossier layer, but absent from the visible WIKI Cast narrative. Folded that habit into Oyasumi's existing evidence-cop paragraph in `src/data/character-biographies-oyasumi.ts` (reader commit `e33c693b8c33e73db56d1702970df2f06a529074`). Relevant receipts: `1087126417864659054`, `1155979862385885214`, `1293972065115967641`, `1237737503801344071`. The GIF is external Tenor material, not UL art.
- Dedupe correction: a temporary duplicate Main Wall exhibit (commit `9aa8231300e85f392a8880b9ef6926e611062607`) was removed in `17580470c013c0e5ebfa2c3b0a541c23d82f525d`; the existing Main lore page remains the canonical owner. A temporary duplicate cross-era WIKI Episode (commit `40ad087725d605859aecca8b9df8650b0c6ba69b`) was removed in `fec6f70916386a15f191e4861be161d66997d3ef`; the existing running-gag entry and 2022 Episode remain. The final artifact contains no duplicate episode route.
- WIKI verification: build run `46552346116` succeeded. Pages run `46552346111` completed build/deploy/report jobs `142318648719`, `142318864784`, `142318977225` successfully; `pages_build_version=fec6f70916386a15f191e4861be161d66997d3ef`, artifact `15441542104`, `preview=false`. The built artifact was inspected: `characters/oyasumi/index.html` contains the new Cast paragraph; `episodes/wall-light-mode-prosecution-2020-2024/index.html` is absent; the existing `episodes/light-mode-heresy/index.html` remains.
- MAIN verification for the duplicate cleanup: production run `46552328406`, job `142318585774`, succeeded and confirmed the exact live marker `17580470c013c0e5ebfa2c3b0a541c23d82f525d`. MAIN had no net reader-content change this run because its light-mode lore page already carried the genealogy.
- Publication inventory reconciliation: Main HQ is `16/47` file-level handoffs remaining, not the stale `17/47` in the consolidated branch-state snapshot; the `AUGUST_REUNION_MAIN_HQ_PUBLICATION_INVENTORY.md` already records the prior Run303 06:45 file closure. The 07:45 file was already closed by Run170, so this Cast-layer repair does not reduce the file count. Distinct accepted A/B remainder remains unknown/not certified/not zero.
- Consumed SHAs did not advance: all four reviewed branch HEADs already equaled their consumed SHAs. No miner branches were merged. Other open Main HQ holds (Gabu Health Mafia speaker chain, Mugen/Sye Plutonian exact message ID, raw HQ ZIP, Aesh nickname origin) and the August Run12 screenshot visual (receipt `1537902581874032732`) remain held/source-blocked; text-safe work was not held behind media.
- Intentional surface split: WIKI-only Oyasumi Cast narrative repair because MAIN already had the person-level scene and Main lore page; no duplicate Main prose. The WIKI running-gag entry and existing 2022 Episode remain the structured owners.


## Run313 — 2026-12-01 UTC / 2026-11-30 Pacific — BACKROOM biography-completeness repair

- Full MAIN miner census completed before deep review: 138 repository refs; 30 miner refs (26 `archive-miner/*`, 4 `archive-miner-*`); 0 missing state identities, 0 newly discovered, 0 advanced HEADs. All 30 `last_seen_sha` values refreshed on MAIN. Ten branches remain review-overdue/backlog; exact list is in MAIN `archive-intake/INTEGRATOR_BRANCH_STATE.json`. No miner branch was merged.
- Assigned BACKROOM branch reviewed directly at HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`; `last_consumed_sha` remains null because the one-time baseline is incomplete. Read root `checkpoint.md` first, then Pass40, Pass43, Pass53–55, Pass60–61 candidate/findings/receipt handoffs and compared actual MAIN/WIKI readers. Pass60 Moments Side Door, Pass61 Panda/Eos WALTZ and Candy WINTER, Pass43 Suzi/Torr/Kiro, Pass44–50 text-safe owners, Pass55 Shimoko, Pass57–58 Yoza/Akariel, and other reviewed candidates were already represented; no duplicate scene was added. Pass53/55/56 Officers Only material remains withheld. Pass40 Rich/Ricochet speaker identity remains unresolved; no identity inferred.
- Reader repair: the May 2022 Tumbleweed lookup already existed on MAIN and as the WIKI Episode, but was missing from Anthos's WIKI Cast narrative. Folded it into the person-first Cast biography. Source candidate `site-candidates-pass-40.md#Tumbleweed`, `findings-pass-40.md`, `receipts-pass-40.md`; receipt IDs `981410104425472000`, `981416137327783936`, `981416227266236439`. WIKI path `src/data/character-biographies-anthos.ts`; reader commit `52f318da958c56151d9286812bee13788f304a2a`; build `46557548738` (job `142336334924`) SUCCESS; Pages run `46557549102` (deploy `142336547859`, report `142336677487`) SUCCESS; artifact `15443253595`; exact `pages_build_version` matches commit; `preview=false`. Built artifact inspected and contains the new Cast heading and scene.
- MAIN copy repair: removed the Tumbleweed origin-caveat sentence from `src/content/people/anthos.md` and replaced it with the clean relationship/map distinction. Commit `f04cedfffd8fc11c9c0e0db7ca1177c4bcd81cd9`; production run `46557806058` / job `142337173472` SUCCESS; 305 pages built, 10,512 internal hrefs verified, exact live production marker matched; deployment `https://2b315df1.underlords.pages.dev`.
- MAIN and WIKI are intentionally different: MAIN keeps the rich biography and the original scene; WIKI keeps the structured Episode and adds a short Cast-personality connection. No duplicated Episode or identical prose.
- Anti-starvation: re-read `archive-miner/club-only-2021-2026-hourly` checkpoint at HEAD=last_consumed `e45fb11c9239e236231bb65645dfd0285bc0078b` and `archive-miner-clubonly-2020-hourly` checkpoint at HEAD=last_consumed `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`; no deltas and no cursor changes. Also reviewed `archive-miner/whiskey-longitudinal-hourly` checkpoint first plus its 2026-08-27 site-candidate/findings/receipts/people/open-question handoffs; this is delegated to the Whiskey owner, so no public edit and no consumed-SHA advance (null baseline).
- BACKROOM inventory remains open: 57/60 file-level handoffs dispositioned; 3 exact-media holds remain (Cen NightLife/SCARY, Celeana trigger image, Tae roach-casualty screenshot); separate Pass36 IMG_8410 and unavailable `6 war room.zip` bytes remain blocked; Pass53/55/56 Officers Only material remains withheld. Accepted A/B remainder is still unknown/not certified/not zero. Do not mark the family consumed or exhausted.
- Consumed SHA updates: none for BACKROOM or Whiskey; Club-Only 2021–2026 and Club-Only 2020 remain at their existing consumed SHAs because HEADs were unchanged. No miner branches merged.


### Run313 addendum — WIKI Anthos Cast voice cleanup

- Updated `src/data/character-biographies-anthos.ts` again at `f60793bf6a3ad2f5fefa957e73661f13ee2db726`: removed the remaining public-facing archive-report/caveat formulations from the Anthos Cast narrative, rewrote the intro, social habits, Tumbleweed, voice-twin, schedule-keeper, and relationship passages as person-first biography. The May 2022 Tumbleweed lookup remains folded into the Cast story; the structured Episode remains the searchable event record. This is the same Pass40 evidence family, not a new finding.
- `wiki-build` run `46559476937` / job `142342934366` SUCCESS; Astro built 664 pages and the site audit passed with two existing orphan warnings (`/characters/key`, `/characters/torr`) plus existing dynamic-route conflict warnings. Pages run `46559476932` / deploy job `142343157850` / report job `142343285095` SUCCESS; artifact `15444362904`; exact `pages_build_version` equals the commit; `preview=false`. Built artifact inspected: `characters/anthos/index.html` contains the Tumbleweed heading/scene and the former archive-report phrasing is absent.
- No source-candidate count or BACKROOM consumed SHA changes. BACKROOM remains 57/60 handoffs dispositioned, 3 exact-media holds, accepted A/B remainder unknown/not certified/not zero.


## Run317 — BACKROOM / Wall review (2026-12-01T02:37:37.413Z)

### Branch census and review scope

The publishing integration re-enumerated all repository branches: 138 total branches, 30 miner refs (26 `archive-miner/*`, 4 `archive-miner-*`), 0 newly discovered and 0 advanced since the preceding census. No miner branch was merged. Branches reviewed directly from their miner refs: `archive-miner/backroom-deals-2026-08-24`, `archive-miner-wall-hourly-20260824`, `archive-miner/club-only-2021-2026-hourly`, and `archive-miner-clubonly-2020-hourly`.

### BACKROOM — structured Cast / Episode cross-check

Reviewed the Backroom root checkpoint and Pass61 checkpoint, then Pass43, Pass51/52 and Pass59 checkpoint/findings/receipts/site-candidate handoffs directly on `archive-miner/backroom-deals-2026-08-24`. The actual current WIKI Cast/dossier/Episode owners were checked; no reader change was justified because the text-safe candidates in this slice were already present.

- **Pass43 Suzi voice expectation** — receipts `699857072178724867`, `699858741901656085`, `699864648538914858`, `699867692932268072`. Existing WIKI owner: `src/data/integrator-episodes.ts#suzi-voice-expectation-2020`; MAIN owner: `src/content/people/suzimasu.md`.
- **Pass43 Torr / Table-kun** — receipt `1113019535117787166`. Existing WIKI Cast owner: `src/data/character-biographies-torr.ts`; MAIN owner: `src/content/people/torr.md`.
- **Pass43 Kiro memorial / “so unserious”** — receipts `1038295423053467678`, `1092195111401697411`, `1092939466261397607`. Existing WIKI Cast/dossier owners: `src/data/character-biographies-kiro.ts`, `src/data/dossier-snapshots/kiro.md`; MAIN owner: `src/content/people/kiro.md`. The miner's negative Hic=Kiro bridge is rejected by the user-confirmed Kiro=Gum/HicUUOOOOGH canon; it is a mock-denial bit, not an identity separation.
- **Pass51/52 Ceen/Cen + Gabu** — text receipts `885628376805691412`, `885628704556982332`, `885628789193838613`, `885629306565443674`. Existing WIKI dossier: `src/data/dossier-snapshots/ceen.md`; MAIN owners: `src/content/people/ceen.md`, `src/content/people/gabu.md`. The two Cen Photo Submissions images (receipts `896927530597097533` / `900473087999496212`) remain uninspected and are source-blocked only.
- **Pass59 Nelph / Win or Lose / Kahoot** — receipt `901635188013035520`, plus Kahoot program receipts `864921845160214528`, `873628678809088010`, `873686056938123284`, `874033999436189746`. Existing WIKI owners: `src/data/dossier-snapshots/nelph.md` and `src/data/integrator-episodes.ts`; MAIN owners: `src/content/people/nelph.md` and `src/content/records-events.json`.

**WIKI Backroom ledger snapshot:** 35 family entries = 29 integrated/integrated_verified and 6 source_blocked; 0 pending. No duplicate Episode or copied MAIN prose was added.

### Remaining BACKROOM publication debt

- 57/60 file-level handoffs are dispositioned; 3 exact-media handoffs remain: Cen NightLife/Scary (receipts `896927530597097533` / `900473087999496212`), Celeana trigger image (`850499110141558814` / `850498788299636747`), and Tae roach-casualty screenshot (`870839877246275625` / `870839877002993684`).
- Separate Pass36 `IMG_8410.png` visual hold: receipt `973675315169738804`.
- Pass40 Rich dead-account image set remains uninspected: Xuseio post `1089078883174862900`, Mugen reply `1089207785553661986`, attachments `1089078882428276846` / `1089078882742833172` / `1089078883019665468`.
- War Room 2022–2023 raw `6 war room.zip` backing bytes remain unavailable.
- Pass53/55/56 Officers Only material remains withheld.

The exact remaining *file-level* count is 3. The distinct accepted A/B candidate remainder remains `unknown_not_certified_not_zero`; do not mark BACKROOM exhausted or advance its `last_consumed_sha`. It remains `pending_publication` / `review_overdue` because the one-time merge-base baseline is incomplete (396 commits ahead / 9,905 behind; compare response capped at 300 changed files).

### Wall anti-starvation handoff

Reviewed `archive-miner-wall-hourly-20260824` through HEAD `bbc22bedc7f47815c0df14fae1415776c51f580e`: checkpoint through rail 16879 plus latest character findings, receipts, site candidates, rabbit-hole/reopen triggers, people-index, saturation audit, run log, integration state and manifest. Category 1 = none; Category 2 = none; the Wall quarry is exhausted at the current archive boundary. Its final A-level profile candidate is Nobu/Xuseio (stable ID `864346521351880714`): 77 authored Wall messages / 76 attachments across 2022-08-23 to 2024-04-13; deadpan/low-caption receipt curator versus high-throughput filer, including the “children” misread explanation and recurring Rummy-directed teasing. No Rummy=Marian alias bridge or romance inference; direct attachments are POSTED BY Nobu only. Raw media bytes remain non-materializable, so visual-only claims stay source-blocked. This cumulative profile belongs to the separate Wall publication owner, not this BACKROOM integration. Wall `last_consumed_sha` advanced to its current HEAD; both Wall miner automations were already disabled.

### Club-Only recovery checks

- `archive-miner/club-only-2021-2026-hourly`: HEAD remains `e45fb11c9239e236231bb65645dfd0285bc0078b` = consumed SHA; eleven locked A/B findings and RH-001–010 unchanged; target-room retrieval remains source-locality blocked.
- `archive-miner-clubonly-2020-hourly`: HEAD remains `ed66714f8d2c18f23bbb2b951bf305f0fa913f21` = consumed SHA; Danny/Carlene/B-chan remain with the separate 2020 owner; Feli↔Mugs still needs item-level/pinned-artifact evidence and split pieces `.z02–.z07` remain unavailable.

### Build / deployment verification and reader changes

- **WIKI:** current main head at this review was `5b1ce3933927eb3172d96f90b030bd7b16c44a0b`. Build run `46562309921` succeeded; Pages deploy run `46562309862` / job `142352813205` succeeded with `preview=false`, exact `pages_build_version=5b1ce3933927eb3172d96f90b030bd7b16c44a0b`, artifact `15445949691`.
- **MAIN:** current production reader commit `b7a33e2cfe6b858a457ce1c0a0c2e21919239364` passed production run `46559747057` / job `142343851011`, exact live marker success, 306 generated HTML pages and 10,512 internal hrefs. Current MAIN master was two metadata-only commits ahead; only `archive-intake/INTEGRATOR_BRANCH_STATE.json` differed from the verified reader commit.
- No MAIN or WIKI reader paths changed in Run317. The only WIKI publication action was this integration-state record; no duplicate Cast prose or Episode was created.

**Run317 outcome:** BACKROOM remains open with 3 file-level media handoffs and an uncertified accepted-A/B remainder; Wall was reviewed through HEAD and delegated; Club-Only 2021/2020 remain current. After Wall rotation, 9 branches remain `review_overdue`: all-characters HR, Aug-2026 living ensemble, BACKROOM, birthdays PR/VC deep, Daycare, Louvre, Main HQ, Whiskey, and Photo Submissions.


## Run318 — 2026-12-01 — Photo Submissions: Confident Kitten Cast + Episode

- **Assigned miner:** `archive-miner-photo-submissions-2021`, HEAD / `last_seen_sha` / `last_consumed_sha` all remain `d45d441feca0110e9495f49b13df9666982bb45c`. Checkpoint-first re-read of `checkpoint.md`, `site-candidates.md`, `site-candidates-hourly.md`, `integration-state.md`, `manifest.md`, `open-questions.md`, `people-index.md`, and `receipt-index.md`; no miner delta and no consumed-SHA advance.
- **Source/person:** `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/people-index.md#confident_kitten_50951`; receipts `835598011547516950` (MAFIA, April 24, 2021) and `850373606083919892` (BEACH, June 4, 2021). Both are captionless entries under the same displayed handle. No stable account-ID join, pronoun, image-content, maker, photographer, or featured-person inference.
- **Cross-surface comparison:** MAIN already has the person-first page `src/content/people/confident-kitten-50951.md` and the Photoshoot/channel treatment in `src/lib/photo-submissions-overrides.ts`; MAIN reader unchanged. WIKI already had the Cast record and dossier, but the visible character route had no narrative override and did not require one. The dossier linked `/episodes/confident-kitten-mafia-beach-2021`, but no matching Episode object existed.
- **WIKI reader repair:** added `src/data/character-biographies-confident-kitten.ts` (person-first Cast story + `Petty Crimes`), `src/data/integrator-episodes-run316-photo-confident-kitten.ts` (structured two-entry Episode), and explicit import/override + `narrativeRequired` guard in `src/data/character-page-data.ts`. This is WIKI-only; MAIN already owned the richer biography, and no identical prose was mirrored.
- **Reader verification:** WIKI reader commit `a342918dfd60fdc3c00d2da1a41d9c9261532a18`; Astro build run `46562109815` / job `142351933729` SUCCESS. Pages run `46562109829` / deploy job `142352163543` / report job `142352257497` SUCCESS; deployment log says `preview=false` and exact `pages_build_version=a342918dfd60fdc3c00d2da1a41d9c9261532a18`. Artifact `15446885134`, SHA-256 `b6a5b0f0a0644094f4d23a74df57cb4b07fe5e633fda1affe70c2c61dab50161`. Built-output audit passed: `characters/confident-kitten-50951/index.html` (12,928 bytes) contains the Cast heading, `Petty Crimes`, both receipt IDs and the two-round detail; `episodes/confident-kitten-mafia-beach-2021/index.html` (11,978 bytes) exists and contains the title and both receipt IDs.
- **WIKI ledger:** candidate row `photo-confident-kitten-cast-episode-repair-run318` is `integrated_verified`; ledger commit `5129f5873ed1e3fb4f7b447aff5ff4746bd5c905`.
- **Additional anti-starvation review:** `archive-miner/birthdays-pr-vc-deep-2026-08-24-2325`, HEAD `e626131d172a6beaa297e68416403ae56abd20d8`, merge-base `9ec7e1756da40e6105e7780afc10d173807faf9d`, 595 commits ahead / 9,993 behind, 656 changed files. Read root `checkpoint.md` first, then `integration-state.md`, `open-questions.md`, `site-candidates.md`, and `manifest.md`. Checkpoint classifies the archive boundary as saturated; remaining scheduler execution parity, first-winner/poster, exact birthdays, and artifact-provenance questions are source-blocked. This family belongs to its separate integrator. Partial baseline only: no public edit, no consumed-SHA advance; `last_consumed_sha` remains null and branch remains `review_overdue`.
- **Photo family remains open:** 28/28 named candidate files classified; 34/34 cumulative headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B in that classified set. The Confident Kitten gap came from the people index and was outside those file/heading counts. Two aggregate handoffs remain open; distinct accepted A/B remainder remains unknown / not certified / not zero. Existing holds remain: winner→poster bridge `795646309440815114`; missing reply parents `835940038549569627` and `872535327926009928`; uninspected original media `835598011547516950` and `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel audience/visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits. Keep the family `pending_publication / review_overdue`; do not call it exhausted.
- **Consumption:** Photo branch SHA unchanged; no Photo cursor advance. Birthday/PR/VC partial baseline remains null. No miner branches merged.


### Run317 post-run deployment verification refresh (2026-12-01T02:44:14.601Z)

The Run317 WIKI verification line above has been corrected: the exact build/deploy for WIKI reader head `5b1ce3933927eb3172d96f90b030bd7b16c44a0b` were build run `46562309921` and Pages run `46562309862` / deploy job `142352813205`, `preview=false`, artifact `15445949691`. The previously listed `46560582472` / `46560582441` runs belonged to an earlier WIKI head and were not the verification for `5b1ce`.

- MAIN's later exact production commit `724a9d3eef5812dd501064ead1effcbfbea0fb62` passed run `46562895201` / job `142354576893`; the live production marker matched. Subsequent MAIN commits only changed intake/state inventory files; no public person/event reader path changed.
- Run317's WIKI state-only commit `61795e5822e39030646219b7b5324a78d5ffbc6c` had a successful build (`46562501530`) but its Pages deploy job `142353414419` was cancelled by a newer concurrent metadata commit. The subsequent WIKI metadata commits `9b6f0176e4cbdaafe7c78ec9a99e7f82c5cce01e`, `5129f5873ed1e3fb4f7b447aff5ff4746bd5c905`, and `b93180f33d24b6ff0dea25ee1a9d22a8a0766890` also had deploy cancellations while other work was landing; they did not change reader files.
- The later, separate WIKI reader commit `5881eb1f18630aea08f3fafd16807a1de9f0ce22` added the Xephy base narrative in `src/data/character-biographies-xephy.ts` and was successfully deployed: build `46562826810`, Pages run `46562826870`, deploy job `142354594729`, `preview=false`, exact `pages_build_version=5881eb1f18630aea08f3fafd16807a1de9f0ce22`, artifact `15446307057`. This was a separate integrator's reader change, not a BACKROOM edit.
- BACKROOM Run317 itself changed no WIKI reader path and added no duplicate Cast prose or Episode.


### Run318 final deployed-output and Club-Only recovery continuation

- Final WIKI deployment after the reader/ledger/state commits: main `5881eb1f18630aea08f3fafd16807a1de9f0ce22`; Build run `46562826810` SUCCESS; Pages run `46562826870` with build job `142354410474`, deploy job `142354594729`, report job `142354709287`, all SUCCESS. Deploy log confirms `preview=false` and exact `pages_build_version=5881eb1f18630aea08f3fafd16807a1de9f0ce22`. Artifact `15446307057`, SHA-256 `94ccce4f1bbaaaa8599b1503a755d9e3dbd5e76a15775fdd552edf8d65ed99da`. Re-audited the final deployed artifact: both `characters/confident-kitten-50951/index.html` and `episodes/confident-kitten-mafia-beach-2021/index.html` exist; Cast route contains the new narrative, `Petty Crimes`, and both receipts; Episode route contains its title and both receipts.
- Continued the required Club-Only recovery: `archive-miner/club-only-2021-2026-hourly` at `e45fb11c9239e236231bb65645dfd0285bc0078b` and `archive-miner-clubonly-2020-hourly` at `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`. Both HEADs equal `last_seen_sha` and `last_consumed_sha`; checkpoint-first handoff re-read found no new branch delta, so neither cursor advanced. The 2021–2026 checkpoint's Run043 result is no new A/B; the 2020 candidate handoff remains with its separate Club-Only integrator, with the 2021 archive split and loose-media provenance still blocked. Main branch state records this continuation in commit `1a269858bf76f52e61c4814a6f88611915e49545`.
- No Club-Only reader paths changed; no miner branch was merged. Photo family remains open and review_overdue; its candidate-level Confident Kitten repair does not close the aggregate family.


## Run319 — 2026-12-01 — August Reunion: Xephy's return-before-the-raid Cast repair

- **Assigned miner / source:** `archive-miner/aug-2026-living-ensemble-hourly`, HEAD = `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b` = existing `last_consumed_sha`. Read the branch `checkpoint.md` first, then `hourly-2026-08-26-run08-site-candidates.md`, `hourly-2026-08-26-run08-findings.md`, `hourly-2026-08-26-run08-receipts.md`, `hourly-2026-08-26-run08-rabbit-holes.md`, `open-questions.md`, `manifest.md`, and `integration-state.md` directly on the miner branch. This is publication-debt repair, not a new miner delta.
- **Candidate / receipts:** Run08 Xephy spontaneous return, receipts `1537892694867583108`, `1537892742938763275`, and `1537893209739366430`. The chronology is now explicit in the Cast story: Mugen accepts Xephy's friend request at 8:35 AM; Xephy introduces herself at 9:10; Mugen replies at 11:31; QOTD only starts shouting `I GOT XEPHY` / `XEPHY JUST DMED ME AFTER 6 YEARS` afterward. Xephy made the first move; the room supplied the megaphone.
- **Cross-surface reconciliation:** MAIN already carries the person-level chronology in `src/content/people/xephy.md` and the retrieval language in `src/content/people/mugen.md`; no MAIN reader edit was needed. WIKI's structured Xephy dossier already held the claim in `src/data/dossier-snapshots/xephy.md`, and the reunion Episode already held the room reaction. The visible Cast biography was the missing layer.
- **WIKI reader repair:** folded the precise sequence into Xephy's existing reunion section in the active override `src/data/character-biographies-run59.ts`. The lower-priority `src/data/character-biographies-xephy.ts` patch was found to be shadowed by Run59 during built-artifact inspection, so the base file was restored before the final build. Active-source commit: `37aab26`; final published WIKI head / Pages build version: `5881eb1f18630aea08f3fafd16807a1de9f0ce22`. No new Episode and no duplicated dossier claim.
- **WIKI verification:** Astro build run `46562826810`, job `142354348655`, SUCCESS. Pages run `46562826870`: build job `142354410474`, deploy job `142354594729`, report job `142354709287`, all SUCCESS; Pages build version `5881eb1f18630aea08f3fafd16807a1de9f0ce22`, artifact `15446307057`, `preview=false`. The artifact was inspected: `characters/xephy/index.html` contains the 8:35 / 9:10 / 11:31 sequence and the later QOTD celebration. Commit status `wiki-preview` is SUCCESS at `https://bossmugen.github.io/underlords-wiki/`.
- **Held subcandidate:** the separate Mugen “slide into their DMs” visual prop remains source-blocked. Exact screenshots `Screenshot_20260814_114402_Discord-3d82a402ab680c77.jpg` and `Screenshot_20260814_122309_Discord-639427c8d08d83f6.jpg` are absent from the miner branch tree; no visual description, creator, capturer, or featured-person claim was published. Processed the text-safe Xephy chronology instead. `wagyuczili` still has no stable account-ID bridge; no identity inferred.
- **Main HQ cross-check:** `site-candidates-2026-08-26-0345.md` Snow/braincell material is already integrated (Run307); `site-candidates-2026-08-25-1045.md` Kitsune deputy-wallet scene is already on MAIN `src/pages/lore/the-stripclub-was-an-org-chart.astro` and WIKI Episode `kitsune-deputy-wallet-stripclub-2021`; the latest Yelik handoff is already integrated. No duplicate prose. Main HQ remains 16/47 file-level handoffs; accepted A/B remainder remains unknown / not certified / not zero.
- **Backlog accounting:** August remains 25/27 in the central inventory versus 26/27 in the branch checkpoint note. Preserve the discrepancy. The Run08 file is not closed because its visual subcandidate remains source-blocked; accepted A/B remainder remains unknown / not certified / not zero. No miner `last_consumed_sha` advanced.
- **Anti-starvation:** re-read Club-Only 2021–2026 and Club-Only 2020 checkpoints at HEAD=last_consumed; no deltas. No miner branches merged.


## BACKROOM / cross-surface publication-debt review — 2026-12-01T03:40:39.931Z

- **Census:** 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`); 0 new, missing, or advanced heads; 9 branches remain overdue/backlog. No miner branches were merged.
- **Assigned source reviewed:** `archive-miner/backroom-deals-2026-08-24` at `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Root checkpoint and Pass61 checkpoint first; then Pass15–23 site-candidate handoffs and relevant Pass15–21 / Pass23 findings and receipts. Cross-checked the actual MAIN person pages and WIKI Cast/dossier/Episode owners. No new text-safe reader gap was found in this slice; Gabu's deadline maintenance, Mugen's wrong-photo admission, Dora/Lapis/Ren's Photoshoot sequence, Dean/Ren material, Snow/Wall/Sota material, and Korea/Woohyuk WALTZ material already have canonical owners. No duplicate Episode or copied MAIN prose was added.
- **WIKI ledger audit:** `ops/site-integration-ledger.json` contains 37 BACKROOM entries: 8 `integrated`, 23 `integrated_verified`, 5 `source_blocked_uninspected`, 1 `source_blocked_unavailable`, and 0 pending publication/verification rows. MAIN ledger contains 31 BACKROOM entries: 25 `INTEGRATED`, 3 `integrated_verified`, 3 `WITHHELD`, and 0 pending.
- **Reader paths changed by this BACKROOM pass:** none. No WIKI reader commit/build was created by this pass. BACKROOM remains open: 57/60 file-level handoffs dispositioned; 3 exact-media holds remain — Cen NightLife/SCARY (`896927530597097533`, `900473087999496212`), Celeana trigger image (`850499110141558814`, `850498788299636747`), and Tae roach-casualty screenshot (`870839877246275625`, `870839877002993684`). Separate Pass36/40/41 visual holds, unavailable `6 war room.zip` bytes, and Pass53/55/56 Officers Only material remain blocked/withheld. Distinct accepted A/B remainder remains `unknown_not_certified_not_zero`; do not mark the family exhausted or consume the null SHA.
- **Additional anti-starvation review:** `archive-miner/louvre-ai-art-athenaeum-other-games-hourly`, HEAD `4028088205d34ac1bfcc24e1c474e340fa5a5836`. Checkpoint, saturation audit, integration state, latest site-candidates handoff and rabbit holes were read. No reopen trigger; category (1) mineable A/B = none; category (2) materially different actionable rabbit = none. The remaining work is source/access-blocked future debt for its separate owner. No publication or consumed-SHA advance.
- **MAIN verification snapshot:** live reader commit `4004db2988beeb63cb8526bf0c0ac18fe026d24d`, production run `46567304538` / job `142369395574`, exact live-marker verification SUCCESS. Current MAIN master `4171054050241ad826061e5daa33da6b6c1fdbb8` is ahead only by integration-state/census inventory changes.
- **WIKI verification snapshot:** current WIKI main/live Pages version `94ea2324d015a1450b2db4a70fe8b02908b68601` (the separate HamitteY pronoun-neutral Cast correction); build `46569903761` SUCCESS; Pages run `46569903807` / deploy job `142378427737` SUCCESS, `preview=false`, exact `pages_build_version=94ea2324d015a1450b2db4a70fe8b02908b68601`, artifact `15450260793`. No WIKI reader path changed in this BACKROOM pass.
- **Consumption:** BACKROOM and Louvre `last_consumed_sha` remain null; their `last_reviewed_at` values were refreshed in MAIN branch state after these partial reviews. No miner branch was merged.



## Run323 artifact-audit correction and candidate-level source hold — 2026-12-01T03:50:25.664Z
- The Pages artifact `15450260793` for reader commit `94ea2324d015a1450b2db4a70fe8b02908b68601` was downloaded and inspected. The actual `/characters/hamittey/` narrative is already name-neutral through the dedicated HamitteY helper, includes `Petty Crimes`, and has zero gendered pronouns in the rendered narrative. The changed `character-biographies-run39.ts` copy was a dormant alternate/fallback, not the active rendered narrative for this artifact. Its cleanup is a fallback-safety correction only, not a visible reader-page change; do not count it as publication-debt recovery.
- The visible HamitteY page's early Wichita/Flowers chronology remains in the existing dossier/receipt/Episode layer; no new Episode or duplicate Cast paragraph was needed.
- Marked only the Confident Kitten visual-inspection subcandidate `people-index.md#confident_kitten_50951` as `source_blocked_uninspected` (receipts `835598011547516950`, `850373606083919892`). The text-only Mafia→Beach Cast/Episode remains integrated; the exact media binaries have no paths in the current photo-miner branch tree. No image pixels or media credits inferred.
- Photo Submissions remains open: 28 named candidate files / 34 aggregate headings; 14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded; 0 unrepresented file-level text-safe A/B in the classified set; 2 aggregate handoffs open; accepted A/B remainder unknown/not certified/not zero. Exact unresolved dependencies remain in the aggregate row. No Photo consumed-SHA advance.

---

## Run326 — 2026-12-01 — Main HQ Cast narrative completion

### Branch review and reconciliation
- Full census: 138 repository branches; 30 miner refs (26 slash-style, 4 hyphen-style); 0 missing, 0 newly discovered, 0 advanced. No miner branch merged.
- Main HQ source branch: `archive-miner/main-hq-hourly` at HEAD / last-consumed `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`. Read its checkpoint first, then the 2026-08-26 21:10, 22:10, and 23:10 candidate/findings/receipt handoffs directly from the miner branch.
- August Reunion: `archive-miner/aug-2026-living-ensemble-hourly` at HEAD / last-consumed `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`. Run28 Momo Anansa / Fire Legacy prehistory is already integrated; no duplicate. August Run28 is not a family close.
- Anti-starvation: Daycare checkpoint read first at HEAD `8817bf01eb43a2d0553bae20bf8339b76cc2cd5c`; final checkpoint says quarry exhausted at current source boundary. Gilli's paid voice-effect/effect-tool tinkering remains a B-level Petty Crimes candidate owned by the separate Daycare integrator; no publication or consumed-SHA advance. Its null-cursor merge-base baseline remains incomplete.

### WIKI reader repairs
- Daya: folded the Oct. 26, 2022 Mugen rhythm roast into the existing Wall-citizenship section. Receipts `1034897408489947157`, `1034897442522546276`, `1034897502824050749`, `1034897586622058556`. MAIN `src/content/people/daya.md` already carried the person-first scene; WIKI Cast had the structured claim but not the visible narrative.
- Oyasumi: joined Mugen's Jan. 25 `Mr. *I don't use discord* @TankHead94`, Oyasumi's Feb. 25 self-ID / Bouncer complaint, the Jan. 2023 HQ Officer progression, and the May 21, 2023 Shinigami welcome into one front-door arc. Receipts `935580241680805988`, `947022860793294858`, `1109752477378678894`. MAIN already carried the person-first sequence; WIKI Cast was missing the early bridge and later welcome.
- Kiro: folded Ansun's Apr. 4 `Hi kiro if you see this i love you youre so unserious` into Kiro's existing identity-play / Wall-defendant story. Receipts `1092195111401697411`, `1092195161611702312`, `1092195231094558930`, `1092939466261397607`. MAIN and the WIKI dossier already carried the line; the Cast narrative did not. No romance label and no new Episode.

### Verification
- WIKI reader commit: `d40b55d7b1b75d4e3ef1c394e02c696efd34c14a`.
- Astro build run `46574576732`, job `142393741520`: SUCCESS; 664 pages built; `audit:built` passed for 664 HTML files / 26,917 internal references.
- Pages run `46574576700`: build job `142393741552`, deploy job `142393985041`, report job `142394090381`; all SUCCESS; `preview=false`; exact `pages_build_version=d40b55d7b1b75d4e3ef1c394e02c696efd34c14a`; artifact `15450919564`, `sha256:cb6346b6c17ab63bcfab531225393a0e769c8cca8ba1985b2550aca0810798ff`.
- A subsequent unrelated Photo/WALTZ Cast commit `3178a1edfba688654f9336faedaf7bcc5a99115a` also passed Build run `46575476901` and Pages run `46575476821` (deploy job `142396924591`, report `142397028271`); `preview=false`; exact `pages_build_version=3178a1edfba688654f9336faedaf7bcc5a99115a`; artifact `15452163989`, `sha256:7e7fd6f3b6e86aba21bc5a02b4797e33a88c561d3db2ffa1907032a0412aeea5`. The latest artifact also contains all three new Cast passages.
- Built `characters/daya/index.html`, `characters/oyasumi/index.html`, and `characters/kiro/index.html` were inspected; all three new passages are present. The site graph audit passed with two existing orphan warnings (/characters/key and /characters/torr); existing dynamic/static character-route conflict warnings remain unrelated to these three pages.

### Backlog and holds
- Main HQ: Run324 had 12/47 file-level handoffs remaining; the consolidated inventory still showed a stale 15/47 from Run320. This run fully dispositioned the 21:10, 22:10, and 23:10 files, so current Main HQ remainder is **9/47 file-level handoffs**. Distinct accepted A/B remainder remains **unknown / not certified / not zero**.
- August: **25/27 central inventory vs 26/27 branch-note** remains unresolved; Momo Run28 is already integrated. Do not mark the family exhausted.
- Main HQ exact speaker-chain / message-ID gaps and raw HQ ZIP remain held. No media was described from uninspected attachments.
- No miner `last_consumed_sha` advanced; Main HQ and August were already consumed through current HEADs. Daycare remains null because its full merge-base baseline is incomplete.

### Surface split
- MAIN reader prose was already present for all three scenes; no duplicate MAIN biography paragraphs were added.
- WIKI repaired the visible Cast narratives only. The structured dossier claims already existed; no duplicate Episodes or identical MAIN prose were created.


## Run327 — Main HQ 05:45 Snow/Gabu Cast completion (2026-12-01T04:54:29.157Z)

### Branch census and review

- Full main-site branch census: **138 repository branches; 30 miner refs (26 `archive-miner/*`, 4 `archive-miner-*`); 0 missing identities, 0 newly discovered, 0 advanced heads**. Every active miner ref was resolved directly and compared with `last_seen_sha`; no miner branch was merged.
- Assigned publication branches reviewed directly at their current heads:
  - `archive-miner/main-hq-hourly` — `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c` (consumed head unchanged)
  - `archive-miner/aug-2026-living-ensemble-hourly` — `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b` (consumed head unchanged)
  - `archive-miner/club-only-2021-2026-hourly` — `e45fb11c9239e236231bb65645dfd0285bc0078b` (checkpoint/findings/receipts/rabbit-holes/site-candidates reread; no delta)
  - `archive-miner-clubonly-2020-hourly` — `ed66714f8d2c18f23bbb2b951bf305f0fa913f21` (checkpoint/site candidates and latest handoff reread; no delta)
  - `archive-miner/daycare-2020-2026-hourly` — `8817bf01eb43a2d0553bae20bf8339b76cc2cd5c` (checkpoint-first partial anti-starvation review; baseline remains null; delegated to its owner)
- Nine branches remain `review_overdue`: `archive-miner/all-characters-hr-20260828`, `archive-miner/aug-2026-living-ensemble-hourly`, `archive-miner/backroom-deals-2026-08-24`, `archive-miner/birthdays-pr-vc-deep-2026-08-24-2325`, `archive-miner/daycare-2020-2026-hourly`, `archive-miner/louvre-ai-art-athenaeum-other-games-hourly`, `archive-miner/main-hq-hourly`, `archive-miner/whiskey-longitudinal-hourly`, and `archive-miner-photo-submissions-2021`. Eleven delegated publication branches remain with their separate owners.

### Reader repair

Source handoff reviewed directly on `archive-miner/main-hq-hourly`:

- `archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-0545.md`
- `archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-26-0545.md`
- `archive-intake/main-hq-2022-2026-tail-20260819/receipt-delta-2026-08-26-0545.md`

**WIKI Cast paths changed:**

- `src/data/character-biographies-snow.ts` — folded the October 16, 2020 Wall-bait exchange into Snow's person-first account: he deliberately gives Sycee/Kuki/Anayss material to post, notices the people waiting for him, and feeds the joke rather than merely being caught by it.
- `src/data/character-biographies-narrative.ts` — folded Gabu's October 26, 2020 Alabama/Tumbleweed reassurance to Rooks into her lived social style: the `uwu dw look at me anthos and ansun` answer, with no literal family or romance inference.

Receipt IDs:
- Snow: `766861274872545300`, `766861682391252992`, `766861777865932812`, `766862398890967050`, `766862463697420308`
- Gabu: `770333362899386418`, `770335186407260203`
- Baby Lyssa subcandidate: `824501922379595786`, `824502021343150101`, `824502070425026570`, `824502085885755412`, `824502141905010718`, `824503689170780221`

The Baby Lyssa Wall-competition material was already present on both surfaces and was treated as duplicate/corroboration. Snow's existing WIKI structured Episode (`snow-self-files-wall-shame-2020-2021`) and dossier claim were retained; no duplicate Episode or claim was created. The WIKI ledger's existing Snow receipt-family row was extended with the Main HQ corroborating handoff and the new Cast path. A separate Gabu Cast ledger row was added. WIKI ledger commit: `612b788b481e517a5660f68e2f9cbb3b46011df8`; entry count: 92.

### Verification

- WIKI reader commit: `d398ee752c305ddacf17646ee4d49439d95f95fc`
- Astro build: run `46578086523`, job `142405510309` — success
- GitHub Pages: run `46578086412`; build job `142405570772`, deploy job `142405780504`, report job `142405867716` — success, `preview=false`, `pages_build_version=d398ee752c305ddacf17646ee4d49439d95f95fc`
- Built artifact: `15454155558`, SHA-256 `8e2a99905ba8512e26b0f12617200fdca6973773d5ca0de3ea051985d004029b`. Inspected `characters/snow/index.html` and `characters/gabu/index.html`; both new paragraphs are present.
- MAIN reader content did not change. Current MAIN master/live reader commit: `5809fd99dd2074462306078c4c984918a255c602`; production run `46578425467`, job `142406640005` — success. No Cloudflare deployment was requested by this WIKI-only reader repair.

### Cross-surface disposition and remaining debt

- MAIN `src/content/people/gabu.md` and `src/content/records-tropes.json` already carry the Alabama/Tumbleweed scene. MAIN `src/content/people/snow.md` contains a draft narrative but remains `publication: review`; it was **not** promoted. This repair is intentionally WIKI-only for Snow.
- Main HQ file-level handoffs: **8/47 remain** after dispositioning the 2026-08-26 05:45 handoff. Accepted A/B remainder remains `unknown_not_certified_not_zero`; the family is not exhausted.
- August Reunion: preserve the **25/27 central vs 26/27 branch-note** discrepancy. The Mugen slide visual and Gilli media remain source-blocked pending accessible approved binaries.
- WIKI publication ledger still has one unrelated `pending_publication` row (Photo Submissions) and seven source-blocked rows; these remain with their separate owners. No `pending_verification` row was left by this run.
- Club-Only 2021–2026 remains at 11 locked A/B findings with RH-001–010 unchanged; target-room source-locality is still blocked. Club-Only 2020's Feli↔Mugs pinned-artifact and `.z02–.z07` dependencies remain unresolved. Daycare's Gilli voice-effect-tool candidate remains delegated.
- No miner `last_consumed_sha` advanced: reviewed branches were already at consumed HEADs; Daycare's baseline remains null. No branch was merged or wholesale copied.


## Run327 — BACKROOM cross-surface audit addendum (2026-12-01T04:56:00Z)

### Census and review

- Full miner census: **30/30** matching refs — 26 `archive-miner/*`, 4 `archive-miner-*`; 0 newly discovered, 0 advanced HEADs, 0 missing state identities. No miner branch was merged.
- **9 review-overdue branches:** `archive-miner/all-characters-hr-20260828`, `archive-miner/aug-2026-living-ensemble-hourly`, `archive-miner/backroom-deals-2026-08-24`, `archive-miner/birthdays-pr-vc-deep-2026-08-24-2325`, `archive-miner/daycare-2020-2026-hourly`, `archive-miner/louvre-ai-art-athenaeum-other-games-hourly`, `archive-miner/main-hq-hourly`, `archive-miner/whiskey-longitudinal-hourly`, and `archive-miner-photo-submissions-2021`.
- Substantive owner this run remained BACKROOM: `archive-miner/backroom-deals-2026-08-24` at `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Read root checkpoint/manifest, Pass61 checkpoint/findings/receipts/site-candidates, Pass09 findings/receipts/site-candidates, and rabbit holes directly from that branch.
- Anti-starvation reviews: Photo Submissions `archive-miner-photo-submissions-2021` at `d45d441feca0110e9495f49b13df9666982bb45c`; Club-Only 2021–2026 `archive-miner/club-only-2021-2026-hourly` at `e45fb11c9239e236231bb65645dfd0285bc0078b`. Both were already consumed through current HEAD; no cursor changes.

### BACKROOM disposition

- MAIN ledger: 74 entries total; 31 BACKROOM entries (28 integrated, 3 withheld, 0 pending).
- WIKI ledger: 91 entries total; 37 BACKROOM entries (31 integrated, 6 source-blocked, 0 pending). The WIKI ledger still has one unrelated Photo Submissions `pending_publication` row and seven source-blocked rows owned by that separate family.
- Pass09 `Nai/Han — Family→Winter` is already reader-covered: MAIN `src/content/people/han.md`; WIKI Cast `src/data/character-biographies-han.ts` already contains **“The Photoshoot retirement lasted three weeks”**, and `src/data/dossier-snapshots/han.md` carries the structured claim. This was previously integrated by Photo Submissions Run284. No second paragraph or Episode.
- Pass09 `Mugen + Gilli — two-word maintenance` is already reader-covered: MAIN `src/content/people/mugen.md` and `gilli.md`; WIKI Mugen/Gilli Cast and dossier paths. Mugen's active Cast resolver inherits the care paragraph through runs 409→410→413. No duplicate relationship paragraph.
- Pass09 Han visual pair remains **visual-only/source-blocked**: `1634054194572-97e7c272ddb83328.png` / attachment `910066339224383518`, and `1631057451368-c77b06cbdaf03a6e.png` / attachment `917785205757055016`. Exact binaries were not found in the accessible Library search; no image description or MADE BY / CAPTURED BY / FEATURING credit.
- Pass61 Panda/Eos WALTZ and Candy WINTER remain in the existing no-duplicate inventory. No new text-safe A/B candidate remained in the reviewed BACKROOM slice.
- RH-003 Nitro Sniper genealogy: the 2022 Gilli manual-typing race is already in MAIN Gilli and WIKI Episode `nitro-gift-drop-manual-typing-2022`. The March 2023 Mugen bounty is only summarized in the rabbit-hole handoff; this intake has no exact 2023 receipt set, and direct reuse of Gilli's card format remains unresolved. No new event or unsupported origin claim was created.
- Club-Only SC-007 Alabama/Tumbleweed is already a WIKI Episode; MAIN Ansun's callback is absent. That is a separate family's publication item and was left to its owner rather than imported into BACKROOM.

### Reader/build/deploy result

- **MAIN:** no reader path changed. The existing Han, Mugen, and Gilli pages already contain the reviewed text. The current reader baseline remains the previously verified production commit; this run changed only the private integration inventory.
- **WIKI:** no net reader path changed. A temporary duplicate Han paragraph was reverted after the active resolver audit showed the existing section was already present. Revert commit `d072ba1a2b0afe4ac87e27c7b8996f0885766fe6`; the preview job on that commit was cancelled by a concurrent commit, not a build failure. Its Astro build succeeded. The current deployed reader descendant is `d398ee752c305ddacf17646ee4d49439d95f95fc`, Pages run `46578086412`, build/deploy/report jobs `142405570772 / 142405780504 / 142405867716`, artifact `15454155558`, `preview=false`. The subsequent metadata commit `42b1ec8b0907689409377eadc92ea361553ac06e` has `wiki-build` run `46578858262` success and `wiki-preview` success; no reader files changed in that metadata commit.
- The no-op is intentional: the remaining BACKROOM family is still **57/60 file-level handoffs dispositioned**, **3 exact-media holds**, and accepted A/B remainder **unknown_not_certified_not_zero**. `last_consumed_sha` remains `null`; one Pass09 audit does not close the backlog. Photo and Club-Only consumed SHAs remain unchanged.


## Run329 — PHOTO SUBMISSIONS: Gilli's BEACH setup folded into the visible Cast story (2026-12-01T05:08:30Z)

### Source and reconciliation
- Assigned miner: `archive-miner-photo-submissions-2021`, HEAD / `last_seen_sha` / `last_consumed_sha` `d45d441feca0110e9495f49b13df9666982bb45c`. Checkpoint-first review; no branch delta and no consumed-SHA advance.
- Exact aggregate source: `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates-hourly.md#Beach gets a mood board in five minutes flat — CORRECTED`. Companion handoff: `#Ren quietly becomes one of the people keeping the visual brief alive` and `#Gilli and Ren overlap on Aug. 1 instead of one person owning the job`.
- Known receipts: Anayss BEACH example `849378136923832320`; Gilli BEACH opening `849378339021520957`; Anayss BEACH entry `850859310183088128`; August Gilli/Ren example pairs `871516734203527198`, `871516826079731712`, `876518547826819121`, `876519248116219915`; Gilli POPSTAR opening `876863548733681695`. The exact IDs for Gilli's first June 1 example and Anthos's two June 1 example posts were not surfaced in the cumulative handoff/receipt index; none were invented.
- MAIN already had the June 1 BEACH launch and August shared Example Photos routine in `src/content/people/gilli.md`. Current master `68d303c5528190d807edfb0788d605daaa95a636` is five commits ahead of live reader commit `5809fd99dd2074462306078c4c984918a255c602`; the entire diff is limited to `archive-intake/AUGUST_REUNION_MAIN_HQ_PUBLICATION_INVENTORY.md` and `archive-intake/INTEGRATOR_BRANCH_STATE.json`. MAIN live baseline was verified by production run `46578425467`, job `142406640005`, with exact Cloudflare marker match. No MAIN reader edit was needed.
- WIKI's structured dossier claim in `src/data/dossier-snapshots/gilli.md` and existing Episode `beach-example-photos-five-minute-launch-2021` already contained the scene, but the visible Cast narrative did not. Added the person-first synthesis to `src/data/character-biographies-gilli.ts`: Gilli starts and opens the June round while Anthos and Anayss contribute examples; Anayss then enters the same round; Gilli and Ren repeat the shared preflight in August. Existing Episodes `beach-example-photos-five-minute-launch-2021` and `gilli-ren-august-example-photos-2021` were reused; no duplicate Episode or mirrored MAIN prose.

### Build, deploy, and built-output verification
- WIKI reader commit: `04ee44bf0c45bce48be6ec46f5978d68ead9bf5b`.
- Astro build run `46580611890`, job `142413912298`: SUCCESS. Built 666 pages; UL site audit passed with two warnings; built-site audit passed with 666 HTML files and 27,028 internal references.
- GitHub Pages run `46580611784`: SUCCESS. Build job `142413912129`, deploy job `142414190177`, report job `142414289040` all SUCCESS. Deploy log confirms `preview: false` and `pages_build_version = 04ee44bf0c45bce48be6ec46f5978d68ead9bf5b`. Artifact `15454756384`, SHA-256 `4d6cb74e7d833889c7dce83a656495558bbb10c855b527c600a2a0678f3dfb35`.
- Extracted the deployed workflow artifact and checked the generated routes: `characters/gilli/index.html` contains the new Cast heading, June 1 sequence, Anayss's return, and August collaboration; `episodes/beach-example-photos-five-minute-launch-2021/index.html` exists and contains the existing receipt IDs. Public Pages URL: https://bossmugen.github.io/underlords-wiki/.

### Photo family remains open
- 28/28 named candidate files classified; 34/34 cumulative headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B within that classified set.
- Both aggregate handoffs remain open: `site-candidates.md` and `site-candidates-hourly.md`. Distinct accepted A/B remainder remains unknown / not certified / not zero. This Cast repair does not exhaust the family and does not advance the Photo consumed SHA.
- Remaining holds: winner→poster `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; inaccessible original media `835598011547516950` / `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel audience/visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits.
- The exact original media for Confident Kitten remains source-blocked even though its text-safe two-round Cast/Episode treatment is integrated. Other publication families remain assigned to their respective integrators.


## Run328 — Ceen canonicalization verification repair (2026-12-01T05:16:00Z)

- WIKI main at `f02c46cc167d46c5e8cd0d8806ff483c93b0627f` now passes the full build and Pages deployment. The earlier `98c7aaafba10a7f8e37ac25e2ebd7bafae13e530` build failed only because the integration ledger still referenced deleted `src/data/dossier-snapshots/cen.md`; the current ledger correctly points to `src/data/dossier-snapshots/ceen.md`.
- WIKI build `46581452892` / job `142416192196`: success. Pages run `46581452906`: build `142416767765`, deploy `142416967861`, report `142417056684`: success; `preview=false`, `pages_build_version=f02c46cc167d46c5e8cd0d8806ff483c93b0627f`, artifact `15455177198`, live URL `https://bossmugen.github.io/underlords-wiki/`.
- MAIN Ceen canonicalization commit `caef522fe8834be083ad4db7607feff093e1b64e` passed production build/deploy run `46581117823` / job `142415634398`; Cloudflare confirmed the exact live marker.
- `/characters/cen/` remains an intentional redirect to `/characters/ceen/`. The NightLife/Scary attachments remain source-blocked and were not described. No WIKI reader-content edit was made in this repair.
- August Run13 Tumbleweed resurfacing is already present in WIKI Episode `tumbleweed-family-tree-returns-2026` and Rummy's dossier/Cast; no duplicate WIKI paragraph or Episode is needed.


## Run330 — Ren's Example Photos belongs in the visible Cast story (2026-12-01T05:53:55.496Z)

- **Source family:** BACKROOM `archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-12.md` corroborates the Photo Submissions seven-date Ren Example Photos handoff; exact post IDs are retained in the shared ledger row. This is one evidence family, not two candidates.
- **Surface comparison:** MAIN `src/content/people/ren.md` already carries the seven-date arc. WIKI already had the structured dossier claim and the separate Gilli/Ren August Episode, but the active person-first Cast narrative in `src/data/character-biographies-ren.ts` did not tell the reader about Ren's recurring reference work.
- **WIKI reader repair:** added a distinct Cast paragraph in `src/data/character-biographies-ren.ts`; corrected the structured date span in `src/data/dossier-snapshots/ren.md` to January 6–August 15, 2021. No new Episode and no duplicate MAIN paragraph. The prose describes Ren as a recurring contributor, not a formal visual director; POSTED BY remains separate from MADE BY / CAPTURED BY / FEATURING.
- **Reader commit:** `4049d6baf7b54ebe64e7cddcf6f16a793cc3bad8`. Build `46585102749` / job `142428954723` succeeded. Pages run `46585102794`: deploy job `142429218467` and report job `142429316591` succeeded, `preview=false`, exact Pages version `4049d6baf7b54ebe64e7cddcf6f16a793cc3bad8`, artifact `15456278499`.
- **Current production descendant:** main `1ce2934e545cb38161d9d2b44a9763f981e53fde` includes only an unrelated `character-bios-officers-anayss-deep.ts` change after the reader commit. Build `46585485671` / job `142430227947` succeeded. Pages run `46585485666` succeeded (build `142430228427`, deploy `142430392459`, report `142430494247`), `preview=false`, exact Pages version `1ce2934e545cb38161d9d2b44a9763f981e53fde`, artifact `15456019714`. Built `characters/ren/index.html` checks passed for the new seven-date paragraph, January/February timing, shared reference lane, authorship guardrail, existing Kahoot story, and corrected dossier date; artifact contains 226 Cast pages and 416 Episode pages.
- **Family remains open:** BACKROOM file-level disposition is 57/60; three exact-media handoffs remain blocked. Accepted A/B remainder is unknown / not certified / not zero. No BACKROOM consumed SHA advanced.


## Run331 — BACKROOM Pass11 Cookie crop / Gilli Cast completeness (2026-12-01T06:14:40Z)

- **Full miner census:** 30 active refs (26 `archive-miner/*`, 4 `archive-miner-*`); 0 new, 0 missing, 0 advanced. All 30 tracked refs compared against their persisted `last_seen_sha`; all matched. No miner branch was merged.
- **Assigned source:** `archive-miner/backroom-deals-2026-08-24`, HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Read `checkpoint.md` first, then Pass11 `site-candidates`, `findings`, and `receipts` directly from `archive-intake/chat-2026-08-24-backroom-batch-miner/`.
- **Candidate:** Pass11 `Life/Sye → Juicy Cookie crop/editor` scene, receipts `835940155058946059`, `835940165959811103`, `835940185379438653`, `835981780900642876`. This is a derivative handoff for the existing Photo Submissions evidence family and existing Episode `juicy-cookie-crop-editor-paradox-2021`, not a new episode or a second candidate.
- **MAIN comparison:** `src/content/people/gilli.md` already carries the person-first crop/editor scene; MAIN reader copy was not duplicated. MAIN production head `de3af3fbeb5c42b58861acd66b82bb23e81e25d5` passed production run `46588170305` / job `142439084944`; log confirms exact master deploy and live production marker matched `de3af3f`.
- **WIKI gap repaired:** the structured Gilli dossier and existing Cookie crop Episode already carried the scene, but the visible Gilli Cast narrative omitted it. Added a distinct person-first paragraph to `src/data/character-biographies-gilli.ts`; no dossier claim or Episode duplicated.
- **WIKI reader verification:** reader commit `d0abd75b8d35f67f83f317b6d058f737ee52e2c1`; Build run `46588821058` / job `142441259960` SUCCESS; Pages run `46588820921` build job `142441260012`, deploy job `142441424998`, report job `142441539164` SUCCESS; `preview=false`; exact `pages_build_version=d0abd75b8d35f67f83f317b6d058f737ee52e2c1`; artifact `15458218090`. Downloaded and inspected the built artifact: `characters/gilli/index.html` contains the new paragraph and the existing Cookie crop Episode/dossier context.
- **Attribution boundary:** the stored reply parent is `835940038549569627`, not Cookie's later crop message. Public copy says the correction happened in the same closing-day crop mess; it does not claim a direct reply. No image-maker, capturer, or featured-person attribution was added.
- **Anti-starvation review:** `archive-miner/daycare-2020-2026-hourly`, HEAD `8817bf01eb43a2d0553bae20bf8339b76cc2cd5c`. Read root checkpoint first, then the final 2026-09-22 10:02 checkpoint/findings/receipts/people/rabbit-holes/site-candidates/manifest and integration-state handoff. Quarry is exhausted at the current source boundary. Gilli's paid voice-effect-tool tinkering remains a probable Petty Crimes candidate owned by the separate Daycare integrator; no cross-family publication was taken. Null cursor remains unconsumed because full baseline reconciliation is incomplete.
- **BACKROOM status:** 57/60 file-level handoffs dispositioned; 3 exact-media holds remain (Cen NightLife/SCARY, Celeana trigger, Tae roach-casualty screenshot). Separate Pass36/40/41 visual holds, unavailable `6 war room.zip`, and Pass53/55/56 Officers Only material remain blocked/withheld. Distinct accepted A/B remainder remains `unknown_not_certified_not_zero`; `last_consumed_sha=null`. No consumed SHA advanced.


## Run331 — 2026-12-01: Photo Submissions WALTZ cross-round candidate

# WIKI Integration State — Run331: Photo Submissions WALTZ cross-round candidate

Completed: 2026-12-01T06:18:16.334Z

## Source and reconciliation

- Miner branch: `archive-miner-photo-submissions-2021`
- Candidate: `site-candidate-2026-08-25-1145-waltz-participants-as-partners.md`
- Receipts: `835588639068782633`, `864701966230880266`, `865078249850929162`, `900770811525361705`
- The candidate describes entrant↔named-counterpart permeability, not romance, reciprocity, image authorship, capture, or a closeness ranking.
- Panda = Marian Kage is an established user-confirmed identity lock; public copy uses Panda.

## WIKI surface

No WIKI reader copy was changed in this pass. The existing Eos dossier `src/data/dossier-snapshots/eos.md` references the cross-round Eos/Panda claim; the structured Episode `src/data/integrator-episodes.ts` / `photoshoot-waltz-entrants-become-partners-2021` carries the exact caption and Ren/Tae continuation.

Current WIKI main: `13cbd7c1134a9e8e0c8be8462cdaa4d1fa4d40c5`

- Build run [46589066496](https://github.com/bossmugen/underlords-wiki/actions/runs/46589066496), job `142442081437`: **SUCCESS**
- Pages run [46589066546](https://github.com/bossmugen/underlords-wiki/actions/runs/46589066546), deploy job `142442399176`: **SUCCESS**
- `preview=false`; exact `pages_build_version` `13cbd7c1134a9e8e0c8be8462cdaa4d1fa4d40c5`
- Artifact `15459105436` inspected. Both rendered `characters/eos/index.html` and `episodes/photoshoot-waltz-entrants-become-partners-2021/index.html` contain the exact caption and receipt ID.

## MAIN counterpart

MAIN added the missing channel-owner event beat in `src/lib/photo-submissions-overrides.ts`, commit `de3af3fbeb5c42b58861acd66b82bb23e81e25d5`. Production run 46588170305/job 142439084944 succeeded; Cloudflare's live marker matched that exact commit.

No identical prose was mirrored. MAIN tells the room story; WIKI keeps the structured Cast/Episode record.

## Family status

This closes one reader-owner gap only. Photo Submissions remains pending publication:
- 28/28 named candidate files classified
- 34/34 cumulative headings dispositioned: 14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded
- 2 aggregate handoffs still open
- distinct accepted A/B remainder unknown / not certified / not zero

The miner branch HEAD equals its consumed SHA; no cursor was advanced. Do not mark the family exhausted or consumed because this one scene is now visible.


## Run332 — BACKROOM Pass11 Gabu WINTER anniversary / Cast biography repair (2026-12-01T06:22:13Z)

- **Source:** `archive-miner/backroom-deals-2026-08-24`, HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`; candidate `site-candidates-pass-11.md#Winter 2021 — anniversary copy was still looking forward`; receipt `917558535850692649`. The source handoff was read directly from `archive-intake/chat-2026-08-24-backroom-batch-miner/`.
- **Reader gap repaired:** the existing WIKI Episode `photoshoot-first-anniversary-last-shoot-2021` and MAIN `src/content/records-events.json` already carry the timeline. The person-first Gabu biography did not carry her public-facing opening. Added the December 6 WINTER anniversary welcome to `src/data/character-biographies-narrative.ts`; MAIN's Gabu biography was updated in `src/content/people/gabu.md`. No new Episode was created.
- **Exact boundary:** only Gabu's positive December 6 opening was folded into the biographies. Pass11 explicitly holds the later last-shoot/popular-demand comparison pending the exact later receipt; this repair does not imply a planned farewell, permanent closure, or shutdown decision.
- **MAIN verification:** reader commit `43a1cf4252d9df4bfd2094cbcde877f290410420`; production run `46589774326` / job `142444476329` SUCCESS. Dist checks verified 307 generated HTML pages, 132 public person Markdown bodies, and 10,538 internal hrefs; Cloudflare production live marker matched exact commit `43a1cf4`.
- **WIKI verification:** reader commit `50fafbb984c8003ce6d6a89a3260557a5f15fb3e`; Build run `46589778940` / job `142444477600` SUCCESS; Pages run `46589778944` build job `142444477600`, deploy job `142444701869`, report job `142444818558` SUCCESS; `preview=false`; exact `pages_build_version=50fafbb984c8003ce6d6a89a3260557a5f15fb3e`; artifact `15458274436`. Inspected `characters/gabu/index.html`; the Cast narrative contains the new paragraph and the existing Episode remains present.
- **Pass11 cross-surface audit:** Sye's contestant-to-Example-Photos progression is already in MAIN `src/content/people/sye.md` and WIKI `src/data/character-biographies-sye.ts`; the Sewer Ten poster meeting is already in MAIN Mugen/event copy and the WIKI Episode; ShiyaX's January/March/May captions are already in MAIN `src/content/people/shiyax.md` and WIKI `src/data/character-biographies-shiyax.ts`; Cookie's crop-rule scene is already on MAIN and in the WIKI dossier/Episode, with the missing Gilli Cast paragraph repaired in Run331. No duplicate prose or Episodes were added.
- **Deduplication:** Pass11 is a derivative handoff for existing Photo Submissions evidence families. The Cookie crop scene remains one evidence family; the Winter opening reuses the existing Episode and event timeline. No miner branch was merged.
- **Remaining BACKROOM work:** 57/60 file-level handoffs dispositioned; 3 exact-media holds remain (Cen NightLife/SCARY, Celeana trigger image, Tae roach-casualty screenshot). Separate Pass36/40/41 visual holds, unavailable `6 war room.zip`, and Pass53/55/56 Officers Only material remain blocked/withheld. Distinct accepted A/B remainder remains `unknown_not_certified_not_zero`; `last_consumed_sha=null`. No consumed SHA advanced.


## Run333 — BACKROOM Pass16 Gilli / Anayss Cast repair (2026-12-01)

- **WIKI reader change:** added a Gilli-perspective paragraph to the existing Early UL section in `src/data/character-biographies-gilli.ts` (reader commit `b165e74ebe71c4bce61a108ef86cf8c7e141ced4`). It connects Anayss's `Gillibear`, Gilli's `😍 Hi My Anabun`, the ordinary `Drive safe Gillibear ❤️` sendoff, and the July 2021 `Gilli + Anayss uwu` WALTZ caption as one lived relationship pattern.
- **Why WIKI only:** MAIN already had the fuller relationship in `src/content/people/gilli.md` and `src/content/people/anayss.md`. WIKI already had the structured claim in `src/data/dossier-snapshots/gilli.md`, Anayss's side in `src/data/dossier-snapshots/anayss.md`, and the shared WALTZ Episode in `src/data/integrator-episodes.ts`; only Gilli's own Cast narrative was missing. No new Episode, no duplicate claim, no identical prose copied across surfaces.
- **Source:** BACKROOM `site-candidates-pass-16.md`, `findings-pass-16.md`, and `receipts-pass-16.md`; receipts `747978044685287424`, `755761495517954198`, `755761625897762908`, `760116581643583498`, `862749386660511764`, `862749433418219520`. The WALTZ image remains uninspected; no visual description or image-maker/capturer/featured-person claim was added.
- **WIKI verification:** build run `46592336060`, job `142452973570`, SUCCESS. The run executed `sync:dossiers`, `audit:site`, Astro build, and `audit:built`; it generated `/characters/gilli/index.html`. The `wiki-preview` status is SUCCESS for the exact reader commit and points to the live Pages URL `https://bossmugen.github.io/underlords-wiki/`. The build run exposes no downloadable artifact; the status confirms the live preview/deployment check. A later unrelated Cast commit `c11c6bd8872021b39cc406a156ca8dbe716faf4a` is now at WIKI `main`; its checks were not yet surfaced at the time of this note, and it does not change the Gilli file.
- **Cross-surface novelty check:** Pass13 POPSTAR and Moments material, Pass15 FAMILY deadline and Photoshoot anniversary, Pass59 Kahoot / spelling-code fiasco, Pass60 Moments Side Door / Ephxs / Reiinnaa / BobaReii, and Pass61 Panda/Eos WALTZ / Candy WINTER are already represented in their canonical reader owners; no duplicates were added. Pass16's Ansun reputation line is already in MAIN and WIKI; Snow's VC/Wall bit is already an Episode and MAIN bio.
- **MAIN:** no reader file changed this run. Current master `d09a655c200731acdf173d7bc63f5d0ccf329387` is a census-only commit; current live production marker remains `95ea9db25e2c4779e3b28648cc1d764885b3d0df`, run `46589358810` / job `142443069286`, SUCCESS. No new MAIN deployment was required.
- **BACKROOM backlog:** still `57/60` file-level handoffs dispositioned, with 3 exact-media holds (Cen NightLife/SCARY, Celeana trigger image, Tae roach-casualty screenshot). The accepted A/B remainder remains `unknown_not_certified_not_zero`; `last_consumed_sha` remains null. Separate visual holds, unavailable `6 war room.zip`, and Pass53/55/56 officers-only material remain blocked/withheld.
- **Other branch review:** Club-Only 2021 checkpoint re-read; no delta and its consumed SHA already equals current HEAD. Whiskey and Birthdays branches received checkpoint-first anti-starvation review; their baselines remain incomplete and are still overdue/delegated to their owners. No consumed SHA advanced.


## Run334 — PHOTO SUBMISSIONS: HamitteY Cast clean-answer fold (2026-12-01)

- **Source:** `archive-miner-photo-submissions-2021` at `d45d441feca0110e9495f49b13df9666982bb45c`; candidate `site-candidate-2026-08-27-0010-hamittey-entry-to-flowers.md`; receipts `800632487029112863`, `800632681950871552`, `800632847504769055`, `819966871330750494`.
- **MAIN:** `src/content/people/hamittey.md` already carried the Lobby-to-Flowers scene; no duplicate MAIN prose.
- **WIKI:** `src/data/character-biographies-hamittey.ts` folds the January 17 Lobby answer (`Wichita / Underlords / 23`), Mugen's welcome/server-map direction, and March 12 Flowers entry into the existing **Short answers, sharp little verdicts** section as context for Hami's later QOTD style. Existing dossier/Episode retained; no new Episode and no media-maker/capturer/featured credit.
- **Reader verification:** commit `c11c6bd8872021b39cc406a156ca8dbe716faf4a`; build `46592636042` / job `142453972245` SUCCESS; Pages `46592636024` / deploy job `142454172031` / report job `142454287413` SUCCESS, `preview=false`, exact version `c11c6bd8872021b39cc406a156ca8dbe716faf4a`, artifact `15460151759`. Current deployed descendant `bce9ac525edd157e23227a36f618ffb3c63811fd`: build `46592796630` SUCCESS; Pages `46592796336` SUCCESS, deploy job `142454813153`, report job `142454913166`, `preview=false`, exact version `bce9ac525edd157e23227a36f618ffb3c63811fd`, artifact `15460785366`; built `characters/hamittey/index.html` contains the paragraph.
- **Other branches:** Club-Only 2021 checkpoint re-read at consumed HEAD (no delta); Club-Only 2020 checkpoint/site-candidates re-read at consumed HEAD (no delta); Whiskey 2021 H2 checkpoint-first partial review (site-candidate/findings/receipts 01:05 handoffs); Whiskey null-cursor baseline remains incomplete because 2021 H2 chunks and 2023 H1 transcript/central directory are unavailable and GitHub compare is capped at 300 changed files. No raw archives re-mined; no consumed SHA advanced.
- **Census:** 138 repository branches; 30 miner refs (26 `archive-miner/*`, 4 `archive-miner-*`); 0 new, 0 advanced, 0 missing. Statuses remain 9 `review_overdue`, 11 `pending_publication_delegated`, 9 `recovery_reviewed_current`, 1 `source_blocked_reviewed_current`.
- **Photo backlog remains open:** 28 named candidate files, 34 cumulative headings (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); two aggregate handoffs open; accepted A/B remainder remains `unknown_not_certified_not_zero`. Holds: winner→poster bridge, missing reply parents, inaccessible original media, Type-X context, Mërcy identity/context, unresolved event-channel audience/visibility, and unsupported MADE BY / CAPTURED BY / FEATURING credits. No family closure.


## Run336 — PHOTO SUBMISSIONS: LEXI's Lobby club/status boundary in the visible Cast story (2026-12-01T07:11:39Z)

- **Source:** `archive-miner-photo-submissions-2021` · `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-27-0010-early-repeat-entry-context.md`. Receipts: MEE6 welcome `798420116374552596`; Gilli's intake prompt `798420201569517598` / `798420225716518932`; LEXI's self-report `798420339910377504` (`Okaa-san, LoliParadise, S8, 19`); Discord Tour `798420570072416277`; return submissions LOVE `805668415489835008`, Lonely `811621070733049886`, Flowers `818519188774977577`.
- **MAIN:** `src/content/people/lexi.md` already carries the dated self-report and LOVE/Lonely/Flowers return arc; no reader file changed. Current master `bbd1804668781ea5769db3c4bc145d4d7fba4bf4` passed UL Production Build + Deploy run `46596006143` / job `142465174517`; the workflow's live production marker matched that exact commit.
- **WIKI:** `src/data/character-biographies-lexi.ts` now names LoliParadise/S8 in the existing **Mugen opens the door** section. The structured claim was already in `src/data/dossier-snapshots/lexi.md`; the visible Cast narrative previously reduced it to “another club label.” This is a detail fold into the existing person story, not a second event paragraph. Age remains omitted; no later game-club transition, new Episode, image description, or media credit was added.
- **WIKI verification:** reader commit `14f6c04bd0d9ad22837e4dd7d47a7380ff81b0fc` passed Build `46595838168` / job `142464602885` and Pages deploy `46595838174` (build job `142464603219`, deploy job `142464785923`, report job `142464892209`), all SUCCESS, `preview=false`, exact `pages_build_version` `14f6c04bd0d9ad22837e4dd7d47a7380ff81b0fc`. Current deployed descendant `d084bd03f065a8d49afdaba40ef35afbccf7042a` passed Build `46596184702` / job `142465774927` and Pages deploy `46596184688` (deploy job `142466072014`, report job `142466199773`), all SUCCESS. Artifact `15461536997` (SHA-256 `0d06e931f3f559b004e8885f728a9de31ce3992d2e39f7d6171d31c45233d564`) was inspected; `characters/lexi/index.html` contains the exact paragraph.
- **Cross-surface reconciliation:** LEXI's main biography and WIKI dossier already carried the status boundary; this closes only the missing visible WIKI Cast detail. Laila and Miihi's entry context remains in their existing MAIN pages and WIKI biographies; no duplicate prose was added. No new A/B finding or Episode.
- **Photo backlog remains open:** 28/28 named candidate files and 34/34 cumulative headings remain dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); two aggregate handoffs remain open; distinct accepted A/B remainder remains `unknown_not_certified_not_zero`. The exact unresolved dependencies remain winner→poster `795646309440815114`, missing reply parents `835940038549569627` and `872535327926009928`, uninspected original media `835598011547516950` and `850373606083919892`, Type-X context `897041554089332737`, Mërcy identity/context `907472763281887304`, event-channel audience/visibility, and unsupported MADE BY / CAPTURED BY / FEATURING credits. No Photo consumed-SHA advance; do not mark the family exhausted.


## Run337 — BACKROOM Pass19 hydration prehistory (2026-12-01)

- **Miner intake:** Read `archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md` first, then `checkpoint-pass-19.md`, `findings-pass-19.md`, `receipts-pass-19.md`, and `site-candidates-pass-19.md` directly from `archive-miner/backroom-deals-2026-08-24`. Candidate: `site-candidates-pass-19.md#Hydration prequel — Ren's self care police`. Receipts: 812180781442531388, 816127767971102730, 830897163533680711, 831258088115535933, 831952041944809532, 834874392847712316, 835669503245418546, 862382300963799060.
- **Novelty/dedupe:** MAIN Ren already carried the February–July self-care prehistory. WIKI already had the structured `ren-self-care-police-hydration-2021` Episode and Ren dossier claim, so neither was duplicated. The missing WIKI layer was the person-first Cast read: how Ren's public care ritual checked Gilli before Gilli became one of its loudest voices, and how Gilli was already using the same reminder lane by April 22. Pass17 Yoza, Pass19 Dean/Wall, Pass58 Akariel/Zyrcant split, and Pass59 Kahoot/Nelph were checked against existing owners; no duplicate material added.
- **WIKI reader paths:** `src/data/character-biographies-ren.ts`, `src/data/character-biographies-gilli.ts`, `src/data/dossier-snapshots/gilli.md`. Ren's Care style paragraph now carries the self-care-police prehistory; Gilli's Cast story shows the shared reminder lane; Gilli's dossier adds the April 22 receipt. Reader commit `901981daac7504cc22fb9bb3f97452327aed992d`. Build run **46599889096**, job **142478163092**, SUCCESS; `sync:dossiers`, `audit:site`, Astro build, and `audit:built` passed. **666** HTML pages built; **26,996** internal references audited. Pages run **46599889178**, deploy job **142478474931**, report job **142478583811**, SUCCESS; `preview=false`, exact `pages_build_version=901981daac7504cc22fb9bb3f97452327aed992d`, artifact **15462339239**.
- **MAIN companion:** `src/content/people/gilli.md` adds the April 22 shared-lane detail to Gilli's existing hydration/care story. MAIN reader commit `5cade90e7e85dd1deec3dae74fe6a48def2f8831`; its first successful build ran on `b58e5d3f361d37935dd084ac043e16d11c87a093` after the Mugen frontmatter schema repair, run **46600201465**, job **142479240517**. MAIN ledger metadata commit `b4b8884ad10ee6050766a4e31242cc97fa944c9d` then passed production run **46601066653**, job **142482093180**, with exact live marker matched. Built **306** pages, verified **132** substantive public person biographies, and **10,543** internal hrefs across 307 generated HTML pages.
- **Canon/safety:** Public use of the reminder lane is not role creation/appointment chronology. Ren and Gilli remain distinct voices; no single-author handoff is invented. Burial/headlock/Rashta wording remains joke-register. No new Episode, no image attribution, and no private material published.
- **Backlog status:** BACKROOM remains open and `last_consumed_sha=null`. The file-level handoff inventory remains **57/60 dispositioned**, with **3 exact-media holds**; accepted A/B candidate remainder remains **unknown_not_certified_not_zero**. Cen NightLife/SCARY, Celeana trigger, and Tae roach screenshot remain source-blocked; separate Pass36 IMG_8410, unavailable 6 war room.zip bytes, and Pass53/55/56 Officers Only material remain blocked/withheld.
- **Anti-starvation:** Re-read the Club-Only 2021–2026 and 2020 checkpoints and their accumulated handoffs; both branches remain at `HEAD=last_consumed_sha` with no new delta. Also reviewed the Whiskey longitudinal branch checkpoint-first and its current site-candidates/findings/receipts/rabbit-holes/open-questions/manifest handoffs; its 300-file merge-base comparison remains capped/incomplete, with current A/B work delegated to the Whiskey owner. No branch consumed SHA advanced.


## Run338 — BACKROOM Phantom tutoring Cast fold (2026-12-01)

- Source: `archive-miner/backroom-deals-2026-08-24`, `archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates.md#Mugen Gets Tutored in Phantom`, plus `findings.md` and `receipts.md`. Receipts: 799351580167766064, 799569136853975040, 799576366256226311, 799578319946252288, 799579695254601778, 799576291744415744, 799576321679949824, 799697262925840385.
- MAIN: `src/content/people/mugen.md` and `src/content/people/ansun.md` already carry the scene; no MAIN reader path changed. Latest confirmed production marker remains `b4b8884ad10ee6050766a4e31242cc97fa944c9d` (run 46601066653); subsequent master changes are intake/state metadata only.
- WIKI reader repair: folded the same tutoring into `src/data/character-biographies-mugen.ts` and `src/data/character-biographies-ansun.ts`. Mugen's version is about being willing to be the student; Ansun's is about patient explanation and the ridiculous `rainbow + math` analogy. Existing Episode `mugen-ansun-phantom-tutoring-2021` and Ansun dossier remain; no duplicate Episode or dossier.
- Final WIKI reader commit: `ea61c72bd06038ba319dd904583e5d33325c6ca3`. The first attempt `f1739021e20da6674ebe54eaed15a778b420e0e2` failed with an unterminated string in both edited files; the separators were corrected and the final attempt passed. Build 46604080971/job 142492302354 SUCCESS; Pages run 46604081087, deploy job 142492586503 and report job 142492707353 SUCCESS; `preview=false`; exact `pages_build_version` `ea61c72bd06038ba319dd904583e5d33325c6ca3`; artifact 15464189027 (sha256:d8ce3af34aac2177889b271568d228e1aaea60e919d03adab666ac4b0b1d92a6). Built output verified: 666 HTML files, 26,996 internal references; both `characters/mugen/index.html` and `characters/ansun/index.html` contain their new paragraphs.
- Local clone/build was unavailable because the runtime could not resolve github.com; GitHub Actions supplied the build and built-output verification.
- BACKROOM remains open and unconsumed: 57/60 file-level handoffs dispositioned, 3 exact-media holds, accepted A/B remainder unknown/not certified/not zero. Keep `last_consumed_sha=null`; this is one reader-completeness repair, not family closure.
- Anti-starvation: Club-Only 2021–2026 and Club-Only 2020 checkpoints were re-read at their consumed HEADs with no delta. Daycare's final 2026-09-22 10:02 handoff was reviewed; its Gilli voice-effect candidate remains delegated to the Daycare owner, and its null baseline remains incomplete.

## Run339 — Photo Submissions: Quiet profile spines (2026-12-01)

- Source: Read archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/checkpoint.md first on archive-miner-photo-submissions-2021 at HEAD / consumed SHA d45d441feca0110e9495f49b13df9666982bb45c, then site-candidate-2026-08-26-2310-quiet-profile-spines.md, people.md, and relevant receipt/cross-surface handoffs. This is three person-level chronology spines, not a new incident or an invitation to describe the images.
- Receipts: Acoryuie Colors 829140715128094720 and Mafia 835675459324870656; Lilly Lonely 811708075354226768; Ten Lonely 811388130233679872.
- MAIN comparison: src/content/people/acoryuie.md, src/content/people/lilly.md, and src/content/people/ten.md already carry the person-first participation/return context. No MAIN prose was copied or changed.
- WIKI comparison: src/data/dossier-snapshots/acoryuie.md, lilly.md, and ten.md already carried the structured claims; Lilly's Lonely episode and Ten's ten-anthos-apprentice-to-lonely-2021 Episode remain their reference owners. Acoryuie already has a person-shaped dossier. The actual rendered Cast narratives for Lilly and Ten were the missing layer. Added the Lonely participation to Lilly's existing social-style section in src/data/character-biographies-lilly.ts (the active run1306 wrapper inherits these base sections) and folded Ten's February Photoshoot participation into his existing defendant/accomplice → April recognition arc in src/data/character-biographies-ten.ts. No new Episode, duplicate dossier, image description, or maker/capturer/featured credit.
- WIKI reader commit: 9ae80df27b300b9224fa870300a0bd21605bbaaf. Build run 46605413948, job 142496828607, SUCCESS. The workflow's npm run build executes sync:dossiers, audit:site, Astro build, and audit:built. GitHub Pages run 46605413918: build job 142496827533, deploy job 142497055524, report job 142497177552, all SUCCESS; artifact 15466155389 (sha256 0715485b49c53dec6d12742b5e8de0add4f79d31efef52df7e201d0709745d85) was built from the exact reader commit. The wiki-build and wiki-preview commit statuses both report success; production URL https://bossmugen.github.io/underlords-wiki/.
- Anti-starvation: Also re-read the Daycare checkpoint-first handoff at archive-miner/daycare-2020-2026-hourly HEAD 8817bf01eb43a2d0553bae20bf8339b76cc2cd5c: the 2026-09-22 10:02 checkpoint declares the current source boundary exhausted, with no Category 1 A/B lead or Category 2 untried route. Its remaining candidates stay with the Daycare owner; no public edit and no consumed-SHA advance because the baseline remains null. Re-read the Club-Only 2021–2026 and 2020 checkpoints at their already-consumed HEADs; no delta.
- Photo backlog remains open: The quiet-profile-spines candidate is now reader-covered across both surfaces. The family remains pending_publication: 28/28 named candidate files classified; 34/34 headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); two aggregate handoffs remain open; distinct accepted A/B remainder remains unknown_not_certified_not_zero. Do not mark the photo family consumed or exhausted from this candidate. Existing media/attribution holds remain separate.
- Consumption: Photo branch HEAD already equalled its prior consumed SHA; no SHA advance. Daycare remains null/incomplete; Club-Only 2021–2026 and 2020 remain consumed/current. No miner branch was merged.
- Census: 30 active miner refs across 138 repository branches (26 slash-style, 4 hyphen-style); 0 newly discovered, 0 advanced, 0 missing. Nine branches remain overdue/backlog: photo-submissions, all-characters, Aug living ensemble, backroom, birthdays, daycare, Louvre, Main HQ, and Whiskey. Eleven other pending-publication branches remain delegated to their assigned owners.


## Run340 final verification (2026-12-01T08:36:26.568Z)

- MAIN production metadata/ledger commit `18f863d5337bcbb18cd0d2755ce8c12c0170d07a` passed UL Production Build + Deploy run **46608254035**, job **142506483540**. The workflow ran the site integration verifier, built the public site, verified **132** substantive person Markdown bodies and **10,543** internal links, and the Cloudflare live production marker matched the exact Git commit. Deployment URL: https://c9114645.underlords.pages.dev.
- WIKI current main `a786ada3f573a45090534a56ee7585f30c5f3a06` passed build **46606248884** / job **142499656148** and Pages deployment **46606248913** / deploy job **142499892678** / report job **142500021933**. Exact Pages build version matched main; artifact **15465289461**; built-site audit passed **666 HTML files** and **26,996 internal references**.
- Pass35 Ren/Tae bestie exchange (receipts 866784597924904995, 866784631663099914, 866784675677732864) is current-production verified on both surfaces. No MAIN or WIKI reader path changed in Run340. BACKROOM remains 57/60 file handoffs dispositioned, three exact-media holds, accepted A/B remainder unknown_not_certified_not_zero, and last_consumed_sha=null.


## Run341 — Photo Submissions no-gap audit (2026-12-01T08:54:37.603Z)

- Assigned publication family: `archive-miner-photo-submissions-2021`, HEAD = last_consumed_sha = `d45d441feca0110e9495f49b13df9666982bb45c`. Read checkpoint first, then both cumulative handoffs, dated integrator handoffs, exhaustion audit, manifest/integration-state/open questions, people-index/people.md, incident-index, findings/receipts/media-index, and the current candidate files directly on the miner branch. No raw archive was re-mined.
- Cross-surface result: **no next missing text-safe person or scene**. Nhou's self-reaction (candidate `site-candidate-2026-08-26-2210-nhou-self-poop-reaction.md`, receipt `812921630560092200`) is already in the visible Nhou Cast Petty Crimes and its Episode. The newcomers handoff (Lena `811307210042638386` / `811307380625244212` / `819661719185129504`; Tamika `819094231175266315` / `820766022272811008`; Crystalia `808952593152999434` / `812217820729311255`) already has its structured dossier/Cast owners. Quiet-profile spines (Acoryuie `829140715128094720`; Lilly `811708075354226768`; Ten `811388130233679872`) already have dossier owners and visible Cast stories. Dean/Support Tech receipts `826306036632649749`, `826306043750907914`, `826306057352642591`, `828856418080653342`, `835356396219269200`, `849485682870583316` are already represented. Gabu's Photoshoot Event commands receipts `904887320279396372`, `915994853228281897`, `915994951878340658`, `923268688151445544` are already represented in the Cast/runbook. STALKER receipts `854029437342056510`, `857726839391518722`, `858218763420827658`, `858525835572281363`, `859080523488690176` are already in the Episode and Yoza's person story. WALTZ partner-production receipts `865351719114113045` and `866931278216298516` already have KOREA/Woohyuk and Bishop/Tofu owners. No duplicate prose or Episode was added.
- Photo inventory remains **pending_publication**: 28/28 named candidate files classified; 34/34 cumulative headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B; two aggregate handoffs still open; distinct accepted A/B remainder remains `unknown_not_certified_not_zero`. Do not mark the family exhausted or advance its consumed SHA.
- Exact holds remain: winner→poster bridge `795646309440815114`; missing reply parents `835940038549569627` and `872535327926009928`; uninspected original media `835598011547516950` and `850373606083919892`; Type-X identity/context `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel audience/visibility and unsupported MADE BY / CAPTURED BY / FEATURING credits.
- Reader paths changed this run: **none on MAIN or WIKI**. The latest WIKI visible Cast work remains the Lilly/Ten repair at reader commit `9ae80df27b300b9224fa870300a0bd21605bbaaf`; current pre-Run341 Pages deployment was exact version `99a022184b1d77a89bacdcdbfdc5f64e94e177ec`, build `46608514067`, Pages `46608513899`, artifact `15466418173` (666 HTML pages / 26,996 internal references). The WIKI ops-ledger update for this run is commit `71d849d44e8128637aa848ad6601031c42173ac5`; this state update is metadata-only and will be validated by the next WIKI build/Pages workflow.
- MAIN pre-Run341 head at this state write: `f30fde0b0d0a55d0e12942dab842b01a29f2f680`; MAIN ledger note commit: `8478fe0a06173bf28acb4330b38d2d48f760d9e2` (aggregate row remains WAITING). No MAIN reader path changed.
- Anti-starvation / recovery: also re-read Club-Only 2021–2026 and 2020 checkpoints at their already-consumed heads (no delta; no raw archive re-mining). Reviewed one additional overdue branch, `archive-miner/aug-2026-living-ensemble-hourly`, checkpoint-first at HEAD = consumed `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`; its six person/episode candidates remain with the assigned August Reunion owner. No cross-family publication and no consumed-SHA advance.
- Census: 30 miner refs across 138 repository branches (26 `archive-miner/*`, 4 `archive-miner-*`); 0 new, 0 advanced, 0 missing. Nine branches remain overdue/backlog; eleven remain delegated to their assigned integrators. No miner branch was merged.


## Run342 — August Reunion: Alkey's bag-cart nap (2026-12-01T09:10:11Z)

- **Source:** Read the August Reunion branch checkpoint first, then Run17 site-candidates, findings, receipts and rabbit-holes directly from `archive-miner/aug-2026-living-ensemble-hourly` at HEAD / consumed SHA `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`. The Alkey candidate is `hourly-2026-08-26-run17-site-candidates.md#ALKEY — THE BAG-CART NAP`; receipts: `1537960010808828024`, `1537960402707554325`, `1538012920611479653`, `1538012982485983243`, `1538013105781481532`, `1538013175063253034`, `1538013215844208650`.
- **MAIN comparison:** `src/content/people/alkey.md` already carries the full person-first scene. Its current master blob matches the exact live reader commit `8478fe0a06173bf28acb4330b38d2d48f760d9e2`; production run `46610911410`, job `142515600262`, SUCCESS. No MAIN reader path changed.
- **WIKI change:** the visible Cast biography had the structured claim in `src/data/dossier-snapshots/alkey.md` but lacked the scene in its narrative. Folded it into the existing `PETTY CRIMES` section of `src/data/character-biographies-alkey.ts`. No new Episode and no duplicated MAIN prose. The text keeps the airport unnamed, does not imply passenger permission or a recurring workplace practice, and adds no media/creator/capturer claim.
- **WIKI verification:** reader commit `6929a51db657f68ad4929e47661dff94ad43eb7d`; Astro build run `46613501204`, job `142524461314`, SUCCESS. The `wiki-preview` commit status is SUCCESS and targets `https://bossmugen.github.io/underlords-wiki/`; the Pages workflow's separate run ID was not exposed by the available status response. Local clone/build could not run because the shell could not resolve `github.com`; Actions supplied the build/deploy verification.
- **Cross-surface dedupe:** Akuma/Matsu's stable-ID spine is already in MAIN person content and the WIKI dossier; Moon's friend-shaped wildlife is already in MAIN and the WIKI dossier/Episode; Cele's beach-heels scene is already in MAIN and the WIKI dossier. No duplicate prose or Episodes were added. Akuma's parallel `akuma` / `akuma-matsu` slugs remain a separate canonical-route cleanup question; do not create another profile or silently redirect either one.
- **Main HQ:** checkpoint and the cumulative site-candidate surface were re-read directly on `archive-miner/main-hq-hourly` at HEAD / consumed SHA `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`. No new safe text gap was promoted from that sampled slice; 15/47 file-level handoffs remain. Snow's MAIN profile is still `publication: review`; Gilli's Chicken screenshot is uninspected; Gabu Health Mafia's exact speaker chain and the Mugen/Sye Plutonian message ID remain unresolved; raw HQ ZIP remains inaccessible.
- **Recovery / anti-starvation:** Club-Only 2021–2026 checkpoint re-read at HEAD / consumed SHA `e45fb11c9239e236231bb65645dfd0285bc0078b`; its 11 locked A/B findings and RH-001–010 are unchanged, with target-room retrieval still source-locality blocked. Club-Only 2020 checkpoint re-read at HEAD / consumed SHA `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`; Danny/Carlene/B-chan remain delegated, Feli↔Mugs still needs item-level/pinned-artifact evidence, and `.z02–.z07` remain unavailable. No raw archive was re-mined.
- **Backlog / consumption:** August remains pending publication at 25/27 file-level handoffs; the Alkey subcandidate is integrated, but no family or file-level closure is claimed from this one reader repair. Distinct accepted A/B remainder remains unknown / not certified / not zero. Main HQ remains 15/47. No miner branch was merged and no consumed SHA advanced.
- **Census:** 30 active miner refs across 138 repository branches (26 slash-style, 4 hyphen-style); 0 new, 0 advanced, 0 missing. Nine remain review-overdue/backlog; eleven remain delegated to their assigned integrators.

## Run343 — BACKROOM: Panda/Eos WALTZ choice folded into the Cast story (2026-12-01T09:40:09Z)

- **Source:** `archive-miner/backroom-deals-2026-08-24` at HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Root `checkpoint.md` was read first, then Pass61 checkpoint, site-candidates, findings and receipts directly from the miner branch. Exact candidate: `site-candidates-pass-61.md#Panda + Eos — chosen WALTZ pair`; source receipt `864701966230880266`; attachment `864701965925220382` / `1626230631321.jpg` (still uninspected).

- **MAIN comparison:** `src/content/people/panda.md` already has the full person-first section `A WALTZ PARTNER, ALREADY CHOSEN` with the caption `with my only @Eos`. The exact production build `c891e783f5b78436f3f870359cfef34bc6dbb97f` includes the current Panda file; run `46614874247`, job `142529220071` succeeded and the live production marker matched that commit. Current master has only two metadata-only files ahead of that public build; no `src/` path changed. No MAIN reader edit was needed.

- **WIKI gap found:** `src/data/dossier-snapshots/panda.md` and the structured `photoshoot-waltz-entrants-become-partners-2021` Episode already carried the exact caption, but `src/data/character-biographies-panda.ts` did not. The earlier Run254 cross-check had treated dossier/Episode coverage as Cast-narrative coverage; that was a false no-gap conclusion. Added one paragraph inside the existing `HE WILL FILE HIMSELF IF NECESSARY` section. It links Panda's July 7 `eos is too vanilla to shame me` complaint to the July 13 WALTZ entry without implying literal romance, image subjects, authorship, or capture. No new Episode and no copied MAIN prose.

- **WIKI verification:** reader commit `9429d5245ec8ffc2d7a1bb1ca50a6395ea653ddb`; Astro build run `46618644778`, job `142542240885` — SUCCESS. Pages run `46618644888`: build job `142542241048`, deploy job `142542510424`, report job `142542668411` — all SUCCESS. Public target: https://bossmugen.github.io/underlords-wiki/. Artifact `15470509987` (`sha256:bbe55f843a197ab3ed21316349366b82319e2d53644fce5cf9552b4693bb2310`) was extracted; `characters/panda/index.html` contains the new paragraph and exact caption. The built artifact contains 667 HTML files. The workflow's GitHub Pages deploy job completed successfully; direct external HTTP fetch was unavailable in this runtime.

- **BACKROOM inventory:** the text-safe Panda Cast gap is now `integrated_verified` in `ops/site-integration-ledger.json` under `backroom-pass61-panda-eos-waltz-cast-fold-run343`. The original attachment remains separately uninspected. File-level handoffs remain **57/60 dispositioned**, with three exact-media holds; distinct accepted A/B remainder remains `unknown_not_certified_not_zero`. Do not close the family or advance its null `last_consumed_sha` based on this one repair.

- **Anti-starvation:** additionally reviewed `archive-miner/daycare-2020-2026-hourly` at HEAD `8817bf01eb43a2d0553bae20bf8339b76cc2cd5c`: root checkpoint first, then final 2026-09-22 10:02 checkpoint/findings/receipts/people/rabbit-holes/site-candidates plus cumulative handoffs. Quarry remains exhausted at the accessible source boundary. Gilli's probable paid voice-effect-tool Petty Crimes candidate (receipt `844392765743431722` and supporting sequence) remains delegated to the Daycare publication owner; no public change here. Full null-baseline review remains incomplete; `last_consumed_sha` stays null and branch remains review-overdue.

- **Census:** 30 miner refs across 138 repository branches (26 slash-style, 4 hyphen-style); zero new branches, zero advanced heads, zero missing tracked identities. Nine remain review-overdue/backlog; eleven remain delegated. No miner branch was merged.

## Run344 — Photo Submissions: Ren/Tae WALTZ attribution and Cast repair (2026-12-01 10:15 UTC)

- Source candidate: `site-candidate-2026-08-25-1145-waltz-participants-as-partners.md`; receipts `865078249850929162` (Ren's WALTZ caption naming Tae), `900770811525361705` (Tae's SCARY entry), and Wall replies `866784597924904995`, `866784631663099914`, `866784675677732864`.
- Corrected the Ren dossier attribution from Eos to Tae and folded the lived WALTZ/Wall/SCARY sequence into `src/data/character-biographies-ren.ts` and `src/data/character-biographies-tae.ts`. Existing WALTZ Episode retained; no duplicate Episode, image description, creator/capturer/featured-person credit, romance, or literal exclusivity inference.
- MAIN correction: `src/content/people/ren.md`, reader/live commit `42b7c27db410a6db69b93283afe8c9eed00d8e75`, production run `46623864176` / job `142560344395`, exact Cloudflare live marker success.
- WIKI reader commit `4cf1084caff94fc082e1064b3e8c95ed1dfd6d80`; Astro build `46624190889` / job `142561468423` success (667 pages, 27,029 internal references). Pages run `46624190974`; deploy job `142561744863`, report job `142562158227`, all success, `preview=false`, exact `pages_build_version`; artifact `15474861052` inspected. Both `/characters/ren` and `/characters/tae` built HTML contain the new text and correct Tae attribution.
- Initial WIKI attempt failed TypeScript parsing at `character-biographies-tae.ts:33` due an extra brace; corrected before final successful build/deploy.
- Concurrent WIKI main update added Shimoko after the Run344 reader commit; it was preserved. This Run344 ledger/state update is based on current WIKI main and does not overwrite that Cast addition.
- Photo family remains `pending_publication`: 28/28 named files and 34/34 headings dispositioned; 14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded; two aggregate handoffs open; accepted A/B remainder unknown/not certified/not zero. No miner consumed SHA advanced.

---

## Run346 — 2026-12-01 — BACKROOM Pass53–61 cross-surface recheck

- No WIKI reader path changed. Pass54 Amexistir's public Lobby chronology is already in `src/data/dossier-snapshots/amexistir.md`; Pass55 Shimoko is already in `src/data/dossier-snapshots/shimoko.md`. Their MAIN person-first owners were also checked. Public receipt IDs and exact candidate filenames are in `ops/INTEGRATION_REPORT_RUN346_BACKROOM_RECHECK.md`.
- Pass53/54/55/56 Officers Only material remains withheld; no private officer-room, JAG, onboarding, or decommissioning content is copied into public Cast, Episodes, or relationship records. Yassr's public WIKI dossier remains clean.
- Pass57–61 and Run345 Pass52 are already integrated/corrected; no duplicate Cast prose or Episode.
- BACKROOM remains 57/60 file handoffs dispositioned, 3 exact-media holds, accepted A/B remainder unknown_not_certified_not_zero. Separate Pass36/40 visual holds and unavailable `6 war room.zip` remain blocked.
- Additional checkpoint-first anti-starvation review: `archive-miner/whiskey-longitudinal-hourly`; Kiro's 2022-10-01 full Officer promotion is resolved in its root checkpoint, ACORYUIE/Ephxs remain delegated, and its null-baseline remains incomplete.
- Current WIKI main `ec761f1ca22716a77539bad943f55983f2652527` passed build **46631055694** and Pages workflow **46631055792** (all build/deploy/report jobs SUCCESS). The connector did not expose the exact Pages build-version field. MAIN exact live reader commit `dc6b0583ca913dbd94099e40ce42c4e6a1bcc049` passed production run **46630603847** / job **142583914840**.
- No reader paths changed on either surface. BACKROOM and Whiskey `last_consumed_sha` remain null; no consumed SHA advanced.


## Run347 — 2026-12-01 — BACKROOM no-gap + person-first HR stability review

- **Full census:** 30 active miner refs across 138 repository refs (26 slash-style / 4 hyphen-style); 0 new, 0 missing, 0 advanced. MAIN refreshed all `last_seen_sha` values before review. Nine branches remain review-overdue/backlog; eleven remain delegated to their assigned integrators.
- **BACKROOM source:** `archive-miner/backroom-deals-2026-08-24` at `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Root checkpoint first, then Pass61 checkpoint/site-candidates/findings/receipts/rabbit-holes and current MAIN/WIKI readers and ledgers. Pass61 Panda/Eos WALTZ and Candy WINTER are already represented; Pass52 Gabu is already repaired; Pass54 Amexistir and Pass55 Shimoko are already represented; Pass53–56 Officers Only material remains withheld; Pass57–60 have current canonical owners. No duplicate Cast paragraph or Episode was added.
- **Remaining BACKROOM debt:** 57/60 file-level handoffs dispositioned; 3 exact-media holds remain (Pass51 Cen NightLife/SCARY receipts `896927530597097533`, `900473087999496212`; Pass35 Celeana receipts `850499110141558814`, `850498788299636747`; Pass35 Tae screenshot post `870839877246275625`, attachment `870839877002993684`). Separate Pass36 `IMG_8410.png` receipt `973675315169738804`, Pass40 Rich dead-account images, unavailable `6 war room.zip`, and restricted Pass53–56 material remain blocked/withheld. Accepted A/B remainder remains unknown/not_certified/not_zero. No safe new WIKI reader item was available.
- **WIKI ledger:** 104 entries / 44 BACKROOM entries; {"integrated":16,"integrated_verified":80,"source_blocked_uninspected":6,"source_blocked_unavailable":1,"pending_publication":1}. The single `pending_publication` row is Photo Submissions, owned by another integrator; no BACKROOM text-only candidate is waiting on WIKI publication.
- **Anti-starvation:** `archive-miner/all-characters-hr-20260828` at `c3286ce44de49c8bfc9c779da4f09ee353c5d5c3` was checkpoint-reviewed through Run109's findings/receipts/rabbit-holes/site-candidates/coverage/exhaustion/manifest/open questions. Run109 says 100/100 non-Mugen HRs exhausted at the current archive boundary; Eos/Ansun stable, HamitteY/Jas no reopen, no new public bio mutation. Internal manifest contradiction remains unresolved: `manifest.md` says 90 while checkpoint/coverage/exhaustion say 100. Null-baseline compare is too large/capped for a safe full consumption advance.
- **MAIN production follow-up:** a separate concurrent edit changed `src/content/people/mugen.md` in `4c9615555e0c21a9a5c2574f52b2e563c5b4bec8`; Cloudflare run **46639022826** / job **142612999194** succeeded with exact live marker. Current MAIN master `8b49f88b35361dd48513ffe7a73c4cd0b1dcd96a` is metadata-only after that live reader commit.
- **WIKI concurrent reader + Run347 report deployment:** a separate concurrent WIKI reader edit changed `src/data/character-biographies-mugen.ts` in commit `b46b7ba65a8238835a4f1f1604e13162ae54d2a5`; its build **46639056752** and Pages deploy **46639056843** succeeded. Run347 report commit `0a44c04f9bebe5935105aaf629974396dcbd498c` then passed Astro build **46639219383** / job **142613683659** and Pages workflow **46639219366** (build job **142613683787**, deploy job **142613936129**, report job **142614068240**), all SUCCESS. Deploy log confirms `preview=false`, exact `pages_build_version=0a44c04f9bebe5935105aaf629974396dcbd498c`, and https://bossmugen.github.io/underlords-wiki/. The concurrent Mugen file is not a BACKROOM change; no WIKI BACKROOM reader path changed.
- **Consumption:** BACKROOM and all-characters `last_consumed_sha` remain null; no miner SHA advanced. The one-time null-baseline reviews remain incomplete. BACKROOM stays open; do not infer family exhaustion from the 57/60 file-level disposition count.
- **Durable report:** `ops/INTEGRATION_REPORT_RUN347_BACKROOM_NO_GAP.md`; MAIN companion `archive-intake/INTEGRATION_REPORT_RUN347_BACKROOM_NO_GAP_AND_HR_RECHECK_2026-12-01.md` and inventory `archive-intake/BACKROOM_PUBLICATION_INVENTORY.md`.


## Run348 — PHOTO SUBMISSIONS: NightLife live-rule revision folded into Mugen's Cast biography (2026-12-01T11:48:33Z)

- **Source:** `archive-miner-photo-submissions-2021` at HEAD `d45d441feca0110e9495f49b13df9666982bb45c`; candidate `site-candidates-hourly.md#NightLife gets hot-patched after the doors are already open`. Checkpoint and cumulative handoffs were re-read directly on the miner branch; no raw archive was re-mined.
- **MAIN:** `src/content/people/mugen.md` now includes the live contest sequence in the existing `THE RULE IS NOT SACRED` section. Reader commit `4c9615555e0c21a9a5c2574f52b2e563c5b4bec8`; final production commit `95c79967d02edb53934a8936226c8d9faa3b4d20`; run `46639768103`, job `142615554202` — SUCCESS, exact Cloudflare live marker matched.
- **WIKI:** `src/data/character-biographies-mugen.ts` folds the same source into the existing person-first Cast section, using distinct prose. `src/data/dossier-snapshots/mugen.md` retains the structured claim and now records the unresolved launch-post ID conflict in its source note. Reader commit `b46b7ba65a8238835a4f1f1604e13162ae54d2a5`; final main commit `979165214e6a9f5dc6d7d046e37d2c790bdc026f`; Astro build `46639875402` / job `142615919226` — SUCCESS; Pages run `46639875454`, build job `142616020124`, deploy job `142616234713`, report job `142616352053` — all SUCCESS; `preview=false`; exact `pages_build_version` matched `979165214e6a9f5dc6d7d046e37d2c790bdc026f`. Artifact `15484786012` (`sha256:2616090f6e3d3645288d749f158ec164766850e4ded43e8feabf0f82c793b261`) inspected; `characters/mugen/index.html` contains the 09:09 / 16:08 / 16:51:09 / 16:58:55 sequence and the any-location revision. Artifact contains 667 HTML pages.
- **Attribution conflict:** the Photo receipt index maps `894617321711210547` to Mugen's 09:09 NightLife opening, while the prior WIKI Photo ledger mapped the same ID to Ansun's 09:05 pre-launch image. Removed it from Ansun's attributed receipt list and moved it to `source_receipt_conflicts`; no launch-post ID is asserted. Only public correction receipt `894735368291778570` is attributed. The 16:08 entrant remains unidentified; no causal claim is made. The pre-edit launch body is not preserved.
- **Deduplication / surface choice:** MAIN's Photo Submissions event timeline and WIKI's existing structured dossier/Episode treatment were retained; no new Episode was created. The new material was folded into both Mugen biographies rather than appended as an event report. No image contents or MADE BY / CAPTURED BY / FEATURING credit was inferred.
- **Anti-starvation review:** additionally checkpoint-first reviewed `archive-miner/birthdays-pr-vc-deep-2026-08-24-2325` at HEAD `e626131d172a6beaa297e68416403ae56abd20d8`. Its Sept. 29 Gabu/Saber NIGHTLIFE scheduler self-correction (event `2b0ljz`, Oct.18 → Oct.11, followed by a pinned schedule; Anayss's Oct.10 reminder corroborates) is A/B material owned by the separate Birthday/PR/VC integrator. Its miner checkpoint declares saturation and a source-blocked Saber execution-parity route because the target survives only as `#deleted-channel`. No publication was taken over here. The null consumption baseline remains incomplete; `last_consumed_sha` stays null and the branch remains review-overdue.
- **Census:** 30 miner refs across 138 repository branches (26 slash-style, 4 hyphen-style); 0 newly discovered, 0 advanced, 0 missing. Nine review-overdue/backlog branches and eleven delegated pending-publication branches remain. Photo branch HEAD equals its existing `last_consumed_sha`; no miner consumed SHA advanced. Photo family remains pending-publication: 28/28 named files, 34/34 headings, 14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded; two aggregate handoffs remain open and accepted A/B remainder remains unknown/not certified/not zero.


## Run349 — 2026-12-01T12:05:35Z — Main HQ Rummy/Mia shortness repair

- **Full branch census:** 138 repository refs enumerated across pages 1–2; 30 miner branches (26 slash-style, 4 hyphen-style); no newly discovered, missing, or advanced miner refs. Main-site census commit: c43e924e020eb59907eda81ec3ec97b9dfb03a51.
- **Primary intake reviewed:** `archive-miner/main-hq-hourly` at e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c; checkpoint read first, then `site-candidates-2026-08-26-0045.md`, `hourly-findings-2026-08-26-0045.md`, and `receipt-delta-2026-08-26-0045.md`. Rummy/Mia receipts: 1055736048203857940, 1057867464656044214, 1057867534168248402.
- **MAIN:** no reader edit. `src/content/people/rummy.md` already carries the person-first height appeal → Mia solidarity scene. No duplicate prose added.
- **WIKI reader repair:** `src/data/character-biographies-rummy.ts` now folds the six-day reversal into **PETTY CRIMES**; `src/data/integrator-episodes.ts` adds `rummy-mia-shortness-solidarity-2022`. WIKI dossier claim already existed; no duplicate dossier section.
- **Pending verification:** this commit records the reader changes as pending until the current GitHub Actions build, Pages deployment, and live output are verified. No local repository checkout was available for Astro build/source checks.
- **Remaining publication debt:** Main HQ remains 15/47 file-level handoffs; distinct accepted A/B remainder remains unknown/not certified/not zero. The Nhou/Snow image-dependent subcandidate from the same 00:45 handoff remains source-blocked pending an accessible, approved visual asset; no image contents are inferred. Other reviewed scenes were already present and were not duplicated.
- **Additional anti-starvation review:** `archive-miner/club-only-2021-2026-hourly` checkpoint, site candidates, rabbit holes, and open questions were reviewed at current HEAD; 11 locked A/B findings remain unchanged, RH-001–010 retrieval boundaries remain saturated, and no new target-room A/B handoff was surfaced. No public change from that branch.
- **Consumption:** Main HQ and Club-Only selected branches were already at their recorded consumed SHAs; no consumed cursor advanced. Main HQ remains in publication backlog; Club-Only remains an active recovery target. No miner branch was merged or cherry-picked.

## Run350 — 2026-12-01T12:42:36.195Z — BACKROOM no-safe-text review + All Characters HR anti-starvation

- Full MAIN repository miner census: 138 refs; 30 active miners (26 slash-style, 4 hyphen-style); 0 new, 0 advanced, 0 missing. MAIN branch-state inventory records all 30 current heads.
- BACKROOM source branch archive-miner/backroom-deals-2026-08-24 remains at 9c143a7c146af4fc90de4b258bee1c848a2818a0. Checkpoint-first Pass61 review found Panda/Eos WALTZ and Candy Lobby/WINTER already represented; Pass52 Gabu, Pass54 Amexistir, Pass55 Shimoko, and reviewed Pass57–60 candidates are also already represented. Pass53/55/56 Officers Only material remains withheld.
- MAIN/WIKI BACKROOM ledgers contain no actionable pending-publication or pending-verification row. MAIN has 38 BACKROOM rows (31 INTEGRATED, 4 integrated_verified, 3 WITHHELD); WIKI has 44 (32 integrated_verified, 6 integrated, 5 source_blocked_uninspected, 1 source_blocked_unavailable). No reader prose or Episode was added in Run350.
- Remaining BACKROOM file-level inventory is 57/60 dispositioned; 3 exact-media holds: Cen NightLife/SCARY (Pass51/52, receipts 896927530597097533 and 900473087999496212); Celeana trigger image (Pass35, receipts 850499110141558814 and 850498788299636747); Tae roach-casualty screenshot (Pass35, post 870839877246275625, attachment 870839877002993684). Separate Pass36 IMG_8410 receipt 973675315169738804, Pass40 Rich image set, unavailable raw 6 war room.zip bytes, and restricted Officers Only source remain blocked/withheld. Accepted A/B remainder remains unknown_not_certified_not_zero; BACKROOM last_consumed_sha remains null.
- Anti-starvation review: All Characters HR branch archive-miner/all-characters-hr-20260828 at c3286ce44de49c8bfc9c779da4f09ee353c5d5c3; checkpoint first, then Run109 findings/receipts/rabbit holes/site candidates/exhaustion ledger/manifest. No new reader mutation. Preserve the 100/100 checkpoint/exhaustion total versus 90 in manifest; baseline remains incomplete and consumed SHA null.
- MAIN reader paths changed: 0. WIKI reader paths changed: 0. No new WIKI build was triggered by this no-reader-change review. Current WIKI main head 10b8835ce57b8db9fd057dcf2e96f05bb8b40480 passed Astro build 46646818970 and Pages workflow 46646819020; artifact 15486639575, sha256:14ddde9d5532b9c32be9d8816e4b3d0b1b0c0055428b75fc1ab9c40bbf54973d. Build/deploy/report jobs succeeded; preview flag was not independently surfaced.
- MAIN current verified live reader commit: 95c79967d02edb53934a8936226c8d9faa3b4d20, Cloudflare run 46639768103/job 142615554202 SUCCESS, exact live marker. Current MAIN master metadata is ahead of that live reader commit; no public src paths changed in Run350.
- Consumption: BACKROOM and All Characters HR remain null-cursor/overdue; Club-Only 2021–2026 remains at its already-consumed HEAD e45fb11c9239e236231bb65645dfd0285bc0078b. No miner branch merged or cherry-picked.


## Run351 — BACKROOM Pass21 Ghoulie watermelon-mustard Cast repair (verified)

- **Source branch:** `archive-miner/backroom-deals-2026-08-24`, HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Root `checkpoint.md` was read first; Pass61 checkpoint/site-candidates/findings/receipts were rechecked, then Pass21 candidate, findings, and receipts were reconciled.
- **Exact candidate:** `site-candidates-pass-21.md#July 2, 2021 watermelon + mustard tribunal`; `findings-pass-21.md`; `receipts-pass-21.md`. Ghoulie receipts: `860706777889112075`, `860707042544320523`, `860707118825603082`.
- **MAIN:** `src/content/people/baby-lyssa.md` already contains Ghoulie's specific reaction in Petty Crimes. Its current master blob `bc1654c82ed2604c0368b695bd7122719b1ccd3a` matches the same path at verified live reader commit `95c79967d02edb53934a8936226c8d9faa3b4d20`; Cloudflare production run **46639768103**, job **142615554202**, previously confirmed the exact live marker. No duplicate MAIN paragraph was added.
- **WIKI reader change:** `src/data/character-biographies-baby-lyssa.ts` now folds the Google-search / `colonizer shit` reaction into the existing **Petty Crimes** section. `src/data/dossier-snapshots/baby-lyssa.md` gains the structured July 2 claim and receipt references. The existing Tofu Cast mention and Woohyuk dossier wording remain distinct; no new Episode was created.
- **Verification:** success. Schema-repair commit `a6b1a331c9225f73c3221f3777e0ea5520aafc54` passed Astro build **46652455546** / job **142659960825** and Pages **46652456468** (deploy job **142660245780**, report job **142660437548**), with `preview=false`; Pages build version exactly matched the commit. Artifact **15489904926** (`sha256:8dcad20d3e7e8277cc18781b567ec8035c8d533224bae63906c604307159046b`) was inspected; `characters/baby-lyssa/index.html` contains the new paragraph. WIKI ledger candidate is now `integrated_verified`.
- **Dedupe / safety:** the unidentified `he` in Anthos's setup line remains unresolved; no claim that Ghoulie or another UL member ate watermelon with mustard. No image contents, creator, capturer, featured-person, or formal role claim is inferred.
- **Anti-starvation:** `archive-miner/whiskey-longitudinal-hourly` at HEAD `590142954991a8ee352a6451942e40cf1d546275` was checkpoint-reviewed first, then its cumulative findings/site candidates/rabbit holes and the latest Aug. 30 checkpoint delta. Its null-baseline review remains incomplete; no public change or consumed SHA advance.
- **BACKROOM remains open:** 57/60 file-level handoffs remain dispositioned; three exact-media holds remain (Cen NightLife/SCARY, Celeana trigger image, Tae roach-casualty screenshot). Separate Pass36/40 visual holds, unavailable `6 war room.zip`, and restricted Officers Only material remain blocked/withheld. Accepted A/B remainder remains unknown/not certified/not zero. `last_consumed_sha` remains null.
- No miner branch was merged or cherry-picked.


### Run351 WIKI build failure and schema repair — resolved

- The first WIKI build on the preceding `7e04fcffe4408a878ce255f34b21873df18f83e1` commit already failed in `npm run audit:site`: four pre-existing ledger rows lacked the required `files` array. The Astro compilation step itself passed, but the audit exited 1, so no Pages artifact was uploaded.
- The Run351 reader commit `f5022530c4cd1b8006e228c3cfebf1e8cd27f7ef` then inherited those four errors and added a fifth because the new Ghoulie row used `reader_paths` without the audit-required `files` key.
- Repair: added explicit empty `files: []` arrays to the four no-WIKI-reader-change / source-blocked rows, and exact Cast/dossier paths to the Ghoulie row. No source-blocked media was reclassified or exposed.
- The schema-repair commit passed the fresh Astro build, `audit:site`, `audit:built`, and Pages deployment. Four no-WIKI-reader-change/source-blocked rows now have explicit empty `files` arrays; the Ghoulie row lists its exact reader paths. The three pre-existing orphan-page warnings (Cen, Key, Torr) remain non-blocking.


## Run351 addendum — Pass21 Ren/RV food curiosity (verified)

- **Source:** `archive-miner/backroom-deals-2026-08-24` at `9c143a7c146af4fc90de4b258bee1c848a2818a0`; `checkpoint-pass-21.md`, `site-candidates-pass-21.md#The Watermelon-Mustard Tribunal`, `findings-pass-21.md`, `receipts-pass-21.md`.
- **Receipt:** `860707618045296688` — Ren/RV: `Is it bad I wanna try it`.
- **Identity:** RV, RΣN, and r._v are confirmed aliases for Ren in the existing MAIN/WIKI identity maps; this is not a name-similarity inference.
- **MAIN:** `src/content/people/ren.md` now has a small `PETTY CRIMES` section for her curiosity. No claim that she tried or consumed the combination.
- **WIKI:** `src/data/character-biographies-ren.ts` folds the line into the existing PETTY CRIMES section; `src/data/dossier-snapshots/ren.md` gains the structured claim.
- **Verification:** success on both surfaces. MAIN commit `81d8249097d01814203e2ff41189f1afb65ad44a` passed Cloudflare production run **46654276390** / job **142666451660**, with exact live marker. WIKI commit `863537e87c50cc704f6e93dc6a6b0c496e349ed3` passed Astro build **46654325656** / job **142666587906** and Pages **46654325652** (deploy **142666848546**, report **142667027959**), `preview=false`. Artifact **15491981947** (`sha256:4db9d8e9e6a3912cb6d8e12b4f8ef18a08a6efd3c7eda1e38d026b2c9e666d00`) was inspected; `characters/ren/index.html` contains the new paragraph.
- This is separate from the already-verified Ghoulie subcandidate; no new Episode. BACKROOM remains open and `last_consumed_sha` remains null.


## Run352 — 2026-12-01 — Main HQ Rummy/Mia shortness solidarity

- **Source:** `archive-miner/main-hq-hourly` → `archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-0045.md`, matching findings/receipt delta; receipts `1055736048203857940`, `1057867464656044214`, `1057867534168248402`.
- **WIKI disposition:** the existing `src/data/character-biographies-mia.ts` Cast narrative and `src/data/dossier-snapshots/mia.md` structured dossier already contain Rummy's `I’m still growing` → `*its okay mia i short too*` → Mia's `:8046_ZeroWow:` response. No WIKI reader edit and no duplicate Episode were needed.
- **MAIN disposition:** the missing Mia-side person-story beat was added to `src/content/people/mia.md`, reader commit `685a033a073140a5c0a93551403fb20f415bd846`; exact production marker later confirmed on descendant `81d8249097d01814203e2ff41189f1afb65ad44a`, workflow `46654276390` / job `142666451660` SUCCESS.
- **WIKI verification at reader-comparison head:** `863537e87c50cc704f6e93dc6a6b0c496e349ed3` passed build `46654325656` / job `142666587906` and Pages `46654325652` (build `142666587521`, deploy `142666848546`, report `142667027959`), `preview=false`, exact `pages_build_version` match.
- **Current WIKI main:** `620938b681d8ab4eae20ed689b0798179cc2cf13` still contains the scene in both Mia Cast narrative and dossier. Build `46654799578` / job `142668242932` SUCCESS; Pages `46654799564` (build `142668327917`, deploy `142668680311`, report `142668854571`) SUCCESS, `preview=false`, exact `pages_build_version` match; artifact `15491182550`.
- **Intermediate Run352 state commit:** `790cc7b6c0a20fb8e5725222654ee5d7594d7f50` also passed build `46654667528` / job `142667776607` and Pages `46654667503` (build `142667776684`, deploy `142668103581`, report `142668241806` all SUCCESS), `preview=false`, exact `pages_build_version` match. The workflow wrapper was marked cancelled after its build/deploy/report jobs completed successfully; the later current-head deployment above succeeded.

- **Hold:** the second 00:45 subcandidate, Anayss's Nhou/Snow `stripper’s knowledge UL has`, remains blocked on uninspected attachment `869759472963301386`; no image content or creator/capturer/featured-person credit is inferred.
- **Accounting:** Main HQ remains 15/47 file-level handoffs; August remains 25/27 central inventory versus 26/27 branch-note. Both assigned miner HEADs still equal their consumed SHAs; no cursor advance. Neither family is closed.

State recorded: 2026-12-01T13:16:32.623Z


## Run353 — 2026-12-01 — Syv's missing Cast story (reader commit pending verification)

- **Assigned Photo source:** `archive-miner-photo-submissions-2021`, HEAD `d45d441feca0110e9495f49b13df9666982bb45c`; checkpoint read first, then the exact candidate `site-candidate-2026-08-25-1345-syv-scary-darkness.md` and current MAIN/WIKI reader owners.
- **Receipts:** BEACH `850889189578768415`; SCARY `900109479109095494`; SCARY opening `900068070364684408`. The entry is POSTED BY Syv; its caption is SAID BY Syv. The pictures remain undescribed; no MADE BY, CAPTURED BY, or FEATURING credit is added.
- **Gap found:** MAIN `src/content/people/syv.md` already carries the person-first Beach→Scary story. WIKI `src/data/dossier-snapshots/syv.md` and the existing Episode `sarabunny-beach-syveon-scary-2021` already contain the structured scene. However, the visible Cast route `/characters/syv/` still resolved to the generic VIP helper biography: Syv had no dedicated narrative module and was absent from `narrativeRequired`. Earlier checks verified the dossier/Episode, not the rendered Cast story.
- **WIKI reader files changed:** `src/data/character-biographies-syv.ts` (new person-first Cast story); `src/data/character-biographies-all.ts` (register the finished narrative); `src/data/character-page-data.ts` (explicit route override and required-narrative guard).
- **No new Episode:** reuse `sarabunny-beach-syveon-scary-2021`. No duplicate dossier claim, no MAIN copy, and no image description.
- **Verification:** pending this reader commit's Astro build, Pages deployment, exact Pages build-version check, and built HTML inspection. Do not mark integrated until all pass.
- **Anti-starvation:** `archive-miner/all-characters-hr-20260828` checkpoint and Run109 findings/receipts/rabbit-holes/site-candidates/exhaustion ledger were reviewed. Eos/Ansun remain exhausted at the current boundary; HamitteY/Jas do not reopen. Preserve the manifest 90 vs checkpoint/exhaustion 100 conflict; merge-base baseline remains incomplete, so its consumed SHA stays null.
- **Photo family:** still open; 28/28 named files and 34/34 headings remain dispositioned, 2 aggregate handoffs remain open, accepted A/B remainder unknown/not certified/not zero. No Photo consumed-SHA advance.


## Run354 — 2026-12-01 — BACKROOM Pass21 person-first Cast repairs

- **Primary intake:** `archive-miner/backroom-deals-2026-08-24` at `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Read the root `checkpoint.md` first, then `checkpoint-pass-21.md`, `site-candidates-pass-21.md`, `findings-pass-21.md`, and `receipts-pass-21.md`. No raw archive re-mining and no miner-branch merge.
- **Snow — two anti-Wall exploits:** receipt `771866252250578945`. Folded the Oct. 30 self-filing loophole and the existing Nov. 4 voice-chat escape strategy into the visible Cast biography. The unidentified Oct. 30 offense stays unidentified.
- **Snow / Ren — Fountain of Youth:** receipts `1094846260021842022`, `1094846569993478155`, `1094851890057068556`. Folded the 2023 mutation into Snow's mock distribution rights and Ren's unexpected promotion. No real-age claim.
- **Watermelon-Mustard Tribunal:** Tofu receipts `860706792131264534`, `860707527230357514`; Baby Lyssa context `860706777889112075`, `860707042544320523`, `860707118825603082`; Mob/Suzi `860707128837537853`; Ren `860707618045296688`; Woohyuk `860725911074111508`, `860725938974228522`, `860726027821908061`. MAIN already had the distinct person-level scenes. WIKI dossiers already held Tofu/Suzi/Woohyuk claims; Baby Lyssa's Cast narrative was already complete; Woohyuk's active Cast file already included the sweet-water line. The missing visible Cast layer was Tofu and Suzi. Anthos' `he ATE watermelon x mustard` remains unresolved and is not assigned to anyone. No claim that an UL member ate the combination.
- **WIKI reader paths changed:** `src/data/character-biographies-snow.ts`, `src/data/character-biographies-ren.ts`, `src/data/character-biographies-tofu.ts`, `src/data/character-biographies-suzimasu.ts`. These are folds into existing Cast biographies/Petty Crimes/Screenshot Court, not new Episodes or duplicated dossiers. The uninspected Suzi video is not described.
- **MAIN comparison:** `src/content/people/snow.md`, `ren.md`, `tofu.md`, `suzimasu.md`, `baby-lyssa.md`, and `woohyuk.md` already carry the relevant person-level text. The current blobs for Snow/Ren/Tofu/Suzi match live MAIN commit `81d8249097d01814203e2ff41189f1afb65ad44a`; Cloudflare production run `46654276390` / job `142666451660` reported the exact live marker. No MAIN reader page changed in this pass.
- **Snow/Ren WIKI verification:** reader commit `44169b0ea20505ebfb84ec852f39dd84bdc2a25b`; Astro build `46656917397` / job `142675778515`; Pages run `46656916713` / deploy job `142676200955` / report job `142676365149`; `preview=false`; exact Pages version `44169b0ea20505ebfb84ec852f39dd84bdc2a25b`; artifact `15492840761`, SHA-256 `4b35c54ccd5b3ee86d97feaa72b894ce52ed911c0139c6806a2de13363bf3017`. Built `characters/snow/index.html` and `characters/ren/index.html` were inspected and contain the new paragraphs.
- **Tofu/Suzi WIKI verification:** reader commit `41dfd9540c3def98b0f594294a852195f75e4fd7`; Astro build `46657815428` / job `142678931392`; Pages run `46657817013` / deploy job `142679320636` / report job `142679494619`; `preview=false`; exact Pages version `41dfd9540c3def98b0f594294a852195f75e4fd7`; artifact `15494020505`, SHA-256 `85f49d2b53ba520ae8d8e4d0179652168cb1f03b9f483b17bb156097ca532648`. Built `characters/tofu/index.html` and `characters/suzimasu/index.html` were inspected and contain the new person-first paragraphs. Built-site audit passed: 668 HTML files and 27,074 internal references.
- **Correction log:** initial WIKI attempts failed because two inserted TypeScript paragraphs lacked a preceding comma (Snow at line 38; Ren at line 84). Both separators were corrected before the final Snow/Ren commit; final builds/deploys above succeeded. No failed version was deployed.
- **Still held:** Pass21 NintendoShitcube ↔ Snow `I NEED ANSWERS` stays source-blocked pending visual inspection of `IMG_2377.jpg` (receipts `953797557476294776`, `953797706525057074`); do not describe the image. Pass21 Snow image batch remains a hard hold; grasshopper origin and Shame War trigger remain unresolved. Separate BACKROOM media/raw/restricted holds remain.
- **Family status:** BACKROOM remains open. 57/60 file-level handoffs are dispositioned; 3 exact-media holds remain; separate Pass36 `IMG_8410.png`, Pass40 Rich image set, unavailable `6 war room.zip`, and Pass53/55/56 Officers Only material remain blocked/withheld. Distinct accepted A/B remainder remains `unknown_not_certified_not_zero`. Do not advance the null consumed SHA or declare the family exhausted from these targeted repairs.


### Run354 final reader-voice cleanup — verified on current WIKI production

- Removed the source-note phrasing from Snow's Wall paragraph and the uninspected-video caveat from Suzi's fruit-defense paragraph. No new claims or scenes were added; the visible prose now stays with the people and the joke.
- WIKI reader commit: `c58e8d5f870fffb13561752732b247ce4e7e001a`.
- Astro build: `46659222790` / job `142683890151` — SUCCESS; `audit:site`, Astro build, and `audit:built` passed (668 HTML files; 27,074 internal references).
- GitHub Pages: run `46659222893`; deploy job `142684266029`; report job `142684427095` — SUCCESS; `preview=false`; exact Pages build version `c58e8d5f870fffb13561752732b247ce4e7e001a`; production URL https://bossmugen.github.io/underlords-wiki/.
- Artifact `15493492474`, SHA-256 `b5af12f7cc27b916e9f0f2d1841d55f409c0e64f4c5ff9bff67c1fb069423da5`, inspected. Built Snow/Ren/Tofu/Suzimasu pages contain the repaired prose; Snow no longer contains the missing-charge source note, and Suzi's public text does not describe the uninspected video.
- WIKI ledger update commit: `1f91a83bc8a26a1c32b738da7e7e29c7c6753153`; the three Pass21 Cast repair entries now point to this final verified reader commit and deployment.


## Run355 — 2026-12-01 — Main HQ Snow bushes callback: MAIN public lore repair

- **Source:** `archive-miner/main-hq-hourly` at `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`; checkpoint-first review of `archive-intake/main-hq-2022-2026-tail-20260819/checkpoint.md`, then `site-candidates-2026-08-26-0345.md`, `hourly-findings-2026-08-26-0345.md`, and `receipt-delta-2026-08-26-0345.md` directly from the miner branch.
- **Receipts:** `773639722797891624` (Gilli remembers Anayss leaving Snow in the bushes), `773639756390203404` (a participant says `i have picture`), `773641063256424498` (Zoshaa's `Throwback to snows emo, raining nude bush hours`). Anayss identity bridge: `754138916931502080`, `754138929997021226`, `754138974221631518`. Nov. 4, 2020 is the throwback/recollection date, not the original incident date. `raining` and `emo` remain unexplained; the claimed picture remains uninspected and unattributed.
- **MAIN reader repair:** `src/lib/archive-receipts-extra.ts` + `src/pages/lore/old-man-snow.astro`; route `/lore/old-man-snow/`. The Snow profile `src/content/people/snow.md` remains `publication: review` and was not promoted.
- **MAIN verification:** reader commit `d5df739adfb530eeb8f9780cd0db6dff6fbc21dc`; first final record commit `801bb3068aa6338295916ca1dd297b565e0e50d4` passed Cloudflare workflow `46659285284` / job `142684116283` SUCCESS. A later metadata-only descendant `cadd69e494214996051702a6832e66334398e855` was also deployed by workflow `46659642485` / job `142685400812` SUCCESS; `/lore/old-man-snow/index.html` generated, 306 pages built, and the live production marker matched the exact commit. Current MAIN master `a817a0f644cfc9384d286417d52b1eefe51d82bd` is a docs-only descendant; current live reader commit is `cadd69e494214996051702a6832e66334398e855`.
- **WIKI reader disposition:** no reader edit or duplicate Episode. `src/data/character-biographies-snow.ts` and `src/data/dossier-snapshots/snow.md` already contain the scene. Last reader-code head `c58e8d5f870fffb13561752732b247ce4e7e001a` passed build `46659222790` / job `142683971653` and Pages `46659222893` (deploy `142684266029`, report `142684427095`), `preview=false`, exact `pages_build_version` match; artifact `15493492474`. The later Run355 WIKI state/ledger commit `4846350fae56665ffb5f03b7d17756267ecec6a4` passed build `46659610746` / job `142685494712` and Pages `46659610588` (deploy `142685815197`, report `142686083355`), `preview=false`, exact `pages_build_version` match; artifact `15494885090`; this is the current WIKI main head.
- **Same-file disposition:** Ren's Collective Moo/shared-braincell callback was already represented on both surfaces. Mean Tree attachment `791286428838658048` remains source-blocked pending accessible, approved visual inspection; do not equate it with Gilli's later Emotional Support Tree. Nelph's `Support your local business 😌` / `AKA me and koi` pair (`911521146669760522`, `911521208799997992`) remains context-insufficient; no business type or relationship is inferred.
- **Backlog:** Main HQ is now 14/47 file-level handoffs; August remains 25/27 central (26/27 branch-note). Accepted A/B remainder remains unknown/not certified/not zero; neither family is closed.
- **Census / anti-starvation:** Run355 enumerated all 138 remote branches and 30 matching miner branches (26 slash-style, 4 hyphen-style), with 0 new, 0 advanced, and 0 missing tracked identities. Nine branches remain review-overdue; eleven pending-publication-delegated; six null-cursor branches remain unconsumed. All Characters HR Run109 was checkpoint-reviewed; preserve 100/100 checkpoint/exhaustion versus 90 manifest conflict and null consumed SHA. Club-Only 2021–2026 and Club-Only 2020 were rechecked at already-consumed heads; their 11 A/B findings and Danny/Carlene/B-chan candidates remain with their separate publication owner. No raw archives re-mined.
- **Consumption:** Main HQ and August miner `last_consumed_sha` values remain unchanged at their current heads; no consumed SHA advanced in Run355.

State recorded: 2026-12-01T13:49:16.745Z


## Run356 — 2026-12-01 — Rose / FESTIVAL Photo Submissions return

- **Source branch:** archive-miner/birthdays-pr-vc-deep-2026-08-24-2325 at e626131d172a6beaa297e68416403ae56abd20d8; the integrator used only the Photo Submissions scene from this separate Birthday/PR/VC handoff. Other Birthday/PR/VC findings remain with their owner and its null consumption cursor is preserved.
- **Receipts:** 888233833135226880 (Rose's image-only FESTIVAL post, September 16, 2021) and 887986397166841906 (September 13–20 submission-window announcement).
- **WIKI reader paths:** src/data/character-bios-archive.ts folds the return into Rose's Cast history; src/data/dossier-snapshots/rose.md carries the structured dated claim and attribution boundary. Existing Aizzy ferris-wheel Episode retained; no standalone Episode created.
- **MAIN counterpart:** src/content/people/rose.md + src/lib/rose-archive-receipts.ts, reader commit dfd204e2f7150a084190c4254bc1b809494107c0, Cloudflare run 46665112450 / job 142704819668 SUCCESS with exact live marker.
- **WIKI reader commit:** 5bc51c889bc462c202cc821b668e26b0447e0d8d; Astro build 46665118609 / job 142704842255 SUCCESS (668 pages; 27,074 internal references). GitHub Pages run 46665119208, deploy job 142705171394, report job 142705337565 SUCCESS; preview=false; exact pages_build_version. Artifact 15496905234 (SHA-256 f4114f4df6021a1564d2887e90290ede06024f1e9c9efaec3c04bf106b5b1694) inspected; characters/rose/index.html contains the new Cast history and claim.
- The attachment is uninspected; POSTED BY Rose only. No visual description, maker, capturer, editor, or featured-person credit.
- Photo Submissions remains open: 28/28 named files and 34/34 headings dispositioned; 3 source/provenance holds, 1 superseded; 2 aggregate handoffs open; accepted A/B remainder unknown_not_certified_not_zero.


## Run359 — 2026-12-01 — Main HQ Anayss / Rummy Cast-layer repairs

- **Source branch:** `archive-miner/main-hq-hourly` at `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`; source intake `archive-intake/main-hq-2022-2026-tail-20260819/`.
- **Source handoff:** `hourly-findings-2026-08-25-0245.md` — Anayss otter-video detail and Rummy stink competition; cumulative `site-candidates.md` and `checkpoint.md` checked. Anayss receipts: `752227579771224124`, `752227616878100551`. Rummy receipts: `1273451792826372187`, `1273452793931370547`, `1273452859115180113`, `1283840497617735792`.
- **WIKI reader paths changed:** `src/data/character-bios-officers-anayss-deep.ts` adds the one-off otter-video confession to Anayss's existing Petty Crimes; `src/data/character-biographies-rummy.ts` folds Cookie's echo and Tofu's proposed stink-off into Rummy's existing Wall relationship story. No new Episode or duplicate dossier was created.
- **MAIN counterpart:** `src/content/people/anayss.md` and `src/content/people/rummy.md` already contain the richer person-first details; no MAIN reader edit was needed. WIKI dossiers `src/data/dossier-snapshots/anayss.md` and `src/data/dossier-snapshots/rummy.md` already held the structured details.
- **WIKI reader commit:** `7847828ff33c2f245e161b4908564370fa670a97`. Astro build `46670133136` / job `142722765077` SUCCESS; GitHub Pages run `46670133156`, deploy job `142723292566`, report job `142723497673` SUCCESS; `preview=false`; exact `pages_build_version` matches the reader commit. Artifact `15498949001`, digest `sha256:633ee92da7187126690ee9dcac6a2b5721302a4bcc1216ecf47e347feac3cb93`, inspected: 668 HTML pages; Anayss and Rummy routes contain the new text.
- **Media boundary:** the Rummy attachment `20240912_102251.jpg` remains uninspected; no visual content is described. The BLING attachment `IMG_1535.png` remains source-blocked. The stink-off is a proposed joke, not a completed contest.
- **Assigned backlog remains open:** Main HQ 14/47 file-level handoffs; August Reunion 25/27 central versus 26/27 branch-note discrepancy; accepted A/B remainder unknown / not certified / not zero. No miner consumption cursor advanced.


## Run360 — 2026-12-01 — Photo Submissions / Sye Cast voice repair

- **Assigned miner branch:** `archive-miner-photo-submissions-2021`, HEAD / last_seen / last_consumed `d45d441feca0110e9495f49b13df9666982bb45c`. Checkpoint-first review: `checkpoint.md`, `site-candidates.md`, `site-candidates-hourly.md`, `integration-state.md`, `manifest.md`, `open-questions.md`, `people-index.md`, `receipt-index.md`, and the Sye/Syv/Marsy/Persephone candidate handoffs. No miner delta; no consumed SHA advanced.
- **Concrete source candidate / receipt:** `site-candidate-2026-08-26-1445-sye-new-year-frontstage-backstage.md`; receipt `796514531010019328`. The MAIN `/people/sye` page already carries the accepted New Year Photoshoot / Example Photos story and Petty Crimes, so no duplicate MAIN reader prose was added.
- **WIKI reader paths:** `src/data/character-biographies-sye.ts` and `src/data/character-bios-officers-deep.ts`. The visible Cast biography now leads with Sye's dry voice, exact standards, practical care, shared Saber work, Ren carrying her room guidance, cooking, the communal doodle, Rummy surprise, and the reunion correction. The structured Cast layer uses thematic reference beats and a specific Petty Crimes list. The rendered page has one Petty Crimes heading; visible archive-narrator and anti-fanon paragraphs were removed from the biography. Existing dossier claims/antiFanon and Episodes remain the structured reference layer.
- **Reader commits:** `2aad2c6bb4c27414670e7baf00fda434b5854c0d` (person-first narrative); `3464f0f8f5820922714ca91d100e63472767dda6` (remove duplicate Petty Crimes heading); `5abdd1f93666d6304aad321a49a1c905046e3618` (structured Cast dossier cleanup). Concurrent Anayss/Rummy Cast commit preserved; final reader deployment head `5116e3ecc1040198cea57f88df551e00c201a5fa`.
- **WIKI verification:** Astro build `46671003348` / job `142725877650` SUCCESS; 668 HTML pages and 27,074 internal references. Three site-audit warnings are existing orphan candidates: `/characters/cen`, `/characters/key`, `/characters/torr`. Pages run `46671003401`, deploy job `142726351700`, report job `142726557605` SUCCESS; `preview=false`; exact `pages_build_version` `5116e3ecc1040198cea57f88df551e00c201a5fa`. Artifact `15500292259`, SHA-256 `2e8872b7f62d804bba93e5b92eeed758235d4b91015ff18809787f2f94098476`, inspected; `characters/sye/index.html` contains the new person-first narrative, one Petty Crimes section, and no old visible archive-caveat phrases.
- **Duplicates reconciled:** Syv's SCARY caption, Marsy's New Year scene, Persephone's FESTIVAL apology, and the Cookie/no-editing shared-grievance beat are already represented by their existing Cast pages or Episode. No duplicate Episode or repeated prose was added.
- **Photo family is NOT exhausted:** 28/28 named candidate files and 34/34 cumulative headings remain dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); two aggregate handoffs remain open; accepted A/B remainder is unknown / not certified / not zero. Holds: winner→poster `795646309440815114`; missing reply parents `835940038549569627`, `872535327926009928`; inaccessible originals `835598011547516950`, `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel audience/visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits. No media or private material published.
- **Additional anti-starvation branch:** `archive-miner/all-characters-hr-20260828` at `c3286ce44de49c8bfc9c779da4f09ee353c5d5c3`; checkpoint plus Run109 findings/receipts/rabbit-holes/site-candidates/manifest reviewed. No public mutation. Preserve the 100/100 checkpoint/exhaustion count versus 90 manifest conflict; compare is capped at 300 files, so the null-cursor historical baseline remains incomplete and `last_consumed_sha` stays null.
- **Recovery context:** Club-Only 2021–2026 and Club-Only 2020 are already consumed through their current heads; their existing A/B findings remain with their separate publication owner. No raw archives were re-mined.
- **Census:** 138 repository branches; 30 active miner refs (26 `archive-miner/`, 4 `archive-miner-`); 0 newly discovered, 0 advanced, 0 missing tracked identities. Statuses: 9 review-overdue, 11 pending-publication-delegated, 9 recovery-reviewed-current, 1 source-blocked-reviewed-current. The Photo family remains `pending_publication` / `review_overdue`.
- **Consumption:** Photo `last_consumed_sha` unchanged at `d45d441feca0110e9495f49b13df9666982bb45c`; All-Characters HR remains null; no miner consumed cursor advanced.



## Run358 — 2026-12-01 — BACKROOM Pass25/27 cross-surface repair

### Reconciled reader work
- **Pass25 Tofu / STALKER:** receipt `858525835572281363`, attachment `858525835145510912`. MAIN `src/content/people/tofu.md` already carried the visible caption. WIKI's structured `src/data/dossier-snapshots/tofu.md` also carried it, but the active Cast narrative did not; it was folded into `src/data/character-biographies-tofu.ts` in the existing June–July 2021 section. No new Episode or duplicate dossier. The image attachment remains uninspected; no visual description or maker/capturer/featured-person credit.
- **Pass27 Wall self-filing midpoint:** receipt `862450501617582110`. WIKI already had Mugen's July 7 line in the existing `kitchen-evidence-room` Episode in `src/data/integrator-episodes-wall-20260828.ts`; no WIKI reader edit. MAIN was missing the bridge, so it was added to the Wall channel record and folded into Baby Lyssa's existing September self-filing paragraph. The same source serves different purposes: channel process history on MAIN, person arc on Baby Lyssa's page, structured Episode on WIKI.
- Pass22 Cele/Snow, Pass23 Korea/Woohyuk, Pass24 DarkAsrai/Shiya, Pass25 Syveon/Ghost, Pass26 Nhou/Yoza, and Pass27 Ghoulie/Panda/Illien were checked against current readers and existing ledgers; no duplicate prose was added where the material was already covered. Pass26 Yoza/Akariel is already represented by the Qin-Mu Cast/dossier entry; Nhou's exact caption is already on MAIN and in WIKI Cast/dossier. Pass27 direct self-filing was the genuinely missing process bridge on MAIN.

### Verification
- **MAIN:** commit `9043848eca03ca0c1782d09b4af79d52f8b76c00`; Cloudflare run `46672879214` / job `142732637804` SUCCESS; live marker matched exact commit; deployment `https://9303a437.underlords.pages.dev`. The build verified 132 public person Markdown bodies and 10,548 internal hrefs across 307 generated HTML pages.
- **WIKI:** Tofu Cast reader commit `d3c3ab887b9a17338f88315832ba1c084305836f`; current production commit `c607288a91038557e6d4d778250addf34a56864e`. Build `46671562737` / job `142728018042` SUCCESS; Pages `46671562877`, deploy job `142728377956`, report job `142728574771` SUCCESS; `preview=false`; exact `pages_build_version` `c607288a91038557e6d4d778250addf34a56864e`. Artifact `15499634490`, digest `sha256:4fe3916926b566a72f8e50e3e98ed58e567858380d46894566ed3e5ffd8af5ec`, inspected: `characters/tofu/index.html` contains the Tofu caption and `episodes/kitchen-evidence-room/index.html` contains Mugen's July 7 quote.

### Backlog and consumption
- BACKROOM remains **57/60** file-level handoffs dispositioned; **3 exact-media holds** remain; distinct accepted A/B remainder remains **unknown / not certified / not zero**. Pass25 Moments mechanism and Pass26 image/identity holds remain unresolved; attachment `858525835145510912` remains uninspected.
- BACKROOM `last_consumed_sha` remains `null`; the one-time merge-base baseline is incomplete. No family closure and no miner branch merge.


## Run361 — 2026-12-01 — BACKROOM Pass28 Illien Cast narrative completion

- **Assigned miner branch / intake:** `archive-miner/backroom-deals-2026-08-24`; read `archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md` first, then `site-candidates-pass-28.md`, `findings-pass-28.md`, and `receipts-pass-28.md` directly from that branch. Reviewed the Illien person-page candidate as one existing evidence family, not as separate receipt-by-receipt appendices.
- **Source candidate / receipts:** `site-candidates-pass-28.md#Illien — bot-action taxonomy / Mugen goodnight; Illien/Mugen quote-credit exchange`; receipt IDs `744241914680836166`, `744241970842566756`, `761271525193154561`, `761271553807089686`, `761273441553875025`, `761274177508212766`, `761274227423969341`, `761275885822148649`.
- **MAIN comparison:** `src/content/people/illien.md` already has the August quote-credit exchange and October UL greetings / bite / goodnight sequence. Its current master blob matches the exact live MAIN reader commit `9043848eca03ca0c1782d09b4af79d52f8b76c00` (Cloudflare run `46672879214`, job `142732637804`). No duplicate MAIN reader edit.
- **WIKI gap repaired:** the structured `src/data/dossier-snapshots/illien.md` already carried the claims and UL-greetings Episode, but the active Cast narrative did not. `src/data/character-biographies-illien.ts` now folds the August 15 credit exchange into the August 13–15 newcomer/helpfulness passage and the October 1 UL-greetings, bite correction, and Mugen goodnight group hug into the existing person-first scene. No duplicate Episode, no duplicate dossier, no literal-contact or romance inference, and no formal UL-motto claim.
- **WIKI reader / production verification:** reader commits `cb926fbfaa1fe5f0777eb525f11fd90cfbfe63fd` and `f158d6ac49c4883f8d432f49ddbfe3e8ce6e282e`; ledger schema repair `533301b71b10e28f57c276b76e0555788c0fd155`. Astro build run `46675441586` / job `142741874082` SUCCESS: 668 pages and 27,074 internal references. Pages run `46675441308`: build job `142742063706`, deploy job `142742404819`, report job `142742606719` all SUCCESS; `preview=false`; exact `pages_build_version` `f158d6ac49c4883f8d432f49ddbfe3e8ce6e282e`. Artifact `15503145412`, SHA-256 `421381aa6d8c242cb651e68a8e640086534e712e8f4b2cb7c0ddfaeaae120f5d`, inspected; `characters/illien/index.html` contains both new biography beats.
- **Build repair:** the first build on `cb926fb` failed at `audit:site` because two existing ledger rows (Pass25 Tofu and Pass27 Wall self-filing) lacked required `files` arrays. Added their actual WIKI reader paths; the next current-head build passed. No reader rollback was needed.
- **Ledger:** WIKI `ops/site-integration-ledger.json` now has 120 entries, all with valid `id`, `status`, and `files`; Pass28 Illien is `integrated_verified`. The initial failed workflow remains recorded in the row as a repaired schema failure, not a content failure.
- **Family remains open:** BACKROOM stays at 57/60 file-level handoffs dispositioned, 3 exact-media holds, and accepted A/B remainder `unknown_not_certified_not_zero`. This is a WIKI Cast reader-completeness repair, not a new A/B discovery or family closure. BACKROOM `last_consumed_sha` remains null because the one-time merge-base baseline is incomplete.
- **Anti-starvation:** `archive-miner/whiskey-longitudinal-hourly` checkpoint was re-read at HEAD `590142954991a8ee352a6451942e40cf1d546275`; no new safe public delta. Kiro's Oct. 1, 2022 full-Officer promotion lock remains resolved; ACORYUIE/Ephxs A/B stays with the Whiskey owner. The 300-file compare cap leaves the historical baseline incomplete, so its `last_consumed_sha` remains null and status remains `review_overdue`.
## Run362 — 2026-12-01 — Photo Submissions / YｏＣｈａｎ9 SCARY Episode

### Branch census and intake review
- Full main-repository census: **138 repository branches; 30 matching miner refs** (**26** `archive-miner/*`, **4** `archive-miner-*`). All matching refs were read across pages 1–2. No new branches, no head advances, no missing tracked identities; every tracked `last_seen_sha` was refreshed without changing any `last_consumed_sha`.
- Current branch-state counts: **9 review-overdue**, **11 pending-publication-delegated**, **9 recovery-reviewed-current**, **1 source-blocked-reviewed-current**. Overdue: `archive-miner/all-characters-hr-20260828`, `archive-miner/aug-2026-living-ensemble-hourly`, `archive-miner/backroom-deals-2026-08-24`, `archive-miner/birthdays-pr-vc-deep-2026-08-24-2325`, `archive-miner/daycare-2020-2026-hourly`, `archive-miner/louvre-ai-art-athenaeum-other-games-hourly`, `archive-miner/main-hq-hourly`, `archive-miner/whiskey-longitudinal-hourly`, and `archive-miner-photo-submissions-2021`.
- Assigned Photo branch: `archive-miner-photo-submissions-2021`, HEAD / `last_seen_sha` / `last_consumed_sha` = `d45d441feca0110e9495f49b13df9666982bb45c`. Read `checkpoint.md` first, then cumulative `site-candidates.md` and `site-candidates-hourly.md`, current manifest/integration/open-question material, latest findings/receipts/rabbit holes/people addendum, and candidate handoffs directly from the miner branch. No raw archive re-mining.
- Anti-starvation review: `archive-miner/birthdays-pr-vc-deep-2026-08-24-2325` at HEAD `e626131d172a6beaa297e68416403ae56abd20d8`; checkpoint, site candidates, findings, rabbit holes, open questions, and manifest reviewed. The NightLife scheduler correction remains with that family's separate publication owner; its null baseline remains incomplete, so no consumed-SHA advance or cross-family publication.
- Recovery continuation: `archive-miner/club-only-2021-2026-hourly` checkpoint re-read at HEAD = consumed `e45fb11c9239e236231bb65645dfd0285bc0078b`; eleven locked A/B families and RH-001–010 remain with the separate owner, target-room retrieval remains source-locality blocked. `archive-miner-clubonly-2020-hourly` checkpoint re-read at HEAD = consumed `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`; Danny, Carlene, B-chan and the Feli↔Mugs Tumbleweed edge remain in the existing handoff; no new delta or cursor change.

### Reader reconciliation
- **Source candidate:** `site-candidate-2026-08-25-1245-yochan9-scary-eyes.md`; receipts `900068070364684408` (Gabu's SCARY prompt) and `900196282289774612` (YｏＣｈａｎ9's October 19 entry); attachment `900196281803231272`.
- **MAIN:** `src/content/people/yochan9.md` already contains the person-first scene and the one-emoji caption. No MAIN reader copy was duplicated.
- **WIKI gap:** the Cast record/dossier already carried the person and source claim, but the rendered Cast page had no searchable SCARY Episode and the Cast record did not index the exact caption as a quote. Added `src/data/integrator-episodes-run362-photo-yochan9.ts` and added `👀` to `src/data/cast-run1618-photo-submissions-yochan9.ts` (preserving any existing quotes during merge). The Episode is a compact visual-culture scene, not a new personality thesis or relationship claim.
- No image description, subject identification, maker/photographer/capturer credit, or featured-person credit was added. Eleven GhostDance reactions are a response count, not a judging result or ranking.

### Verification
- WIKI reader commit: `6364cbb99342a39a78f94f528b3e8dee3d08c80e`.
- Astro build: run `46681480514`, job `142763745460`, **SUCCESS**.
- GitHub Pages: run `46681480284`; build job `142763874415`, deploy job `142764221695`, report job `142764404238`, all **SUCCESS**; `preview=false`; exact deployed Pages version `6364cbb99342a39a78f94f528b3e8dee3d08c80e`.
- Artifact `15503729575`, SHA-256 `2db928827183275e6a25ad00a7970249b98be1c11ec17f653e13db7569441d55`, extracted and inspected. `characters/yochan9/index.html` contains the Episode link and `👀` quote; `episodes/yochan9-scary-eyes-2021/index.html` contains the new Episode.
- MAIN's existing reader/live commit `72d6d85972b2f0b6edd0d3781c043da1da0eb4a0` was verified by Cloudflare production run `46676404286` / job `142745362534`, **SUCCESS** with exact live marker. MAIN reader paths unchanged.

### Publication debt and consumption
- This is one WIKI reader-completeness repair, not a new miner delta and not family closure. Photo remains `pending_publication` / `review_overdue`; `last_consumed_sha` stays `d45d441feca0110e9495f49b13df9666982bb45c`.
- Inventory remains **28/28 named candidate files** and **34/34 aggregate headings** dispositioned: **14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded**; **0** unrepresented file-level text-safe A/B in the classified set; **2 aggregate handoffs** (`site-candidates.md`, `site-candidates-hourly.md`) remain open; distinct accepted A/B remainder remains **unknown / not certified / not zero**.
- Remaining dependencies: winner→poster bridge `795646309440815114`; missing reply parents `835940038549569627` and `872535327926009928`; uninspected original media `835598011547516950` and `850373606083919892`; Type-X context `897041554089332737`; unresolved Mërcy identity/context `907472763281887304`; event-channel audience/visibility; unsupported media-maker/capturer/featured credits. Keep each blocked candidate separate; process any next text-safe candidate independently.
- No miner consumed cursor advanced. The Photo family is **not exhausted** and is not marked consumed by this single scene repair.


## Run 363 — BACKROOM Pass 29–31 Cast completion (2026-12-01)

### Branch and intake review
- Full MAIN miner census persisted before deep review: 30 matching branches (26 `archive-miner/*`, 4 `archive-miner-*`); 0 newly discovered and 0 advanced heads. Miner branches remain isolated; none were merged.
- Primary source: `archive-miner/backroom-deals-2026-08-24` at `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Read root checkpoint/manifest, Pass 29–31 checkpoints, site candidates, findings, receipts, and rabbit-hole guardrails. Cross-checked Pass 32–34 candidates against active Cast/dossier/Episode surfaces.
- Anti-starvation/recovery checks: Daycare 2020–2026 checkpoint plus final 2026-09-22 10:02 checkpoint/findings/receipts/people/rabbit-holes/site-candidates and manifest; Club-Only 2021–2026 checkpoint; Club-Only 2020 checkpoint plus findings/receipts/people/rabbit-holes/site-candidates/open questions/manifest. No new safe A/B delta on those branches; existing handoffs remain with their assigned owners or source dependencies.

### Reader changes
- `src/data/character-biographies-anthos.ts`: added the Bee Movie script/callback to Anthos's existing September story; folded the pinned `Underlords Organisation Update` label set into her existing Tumbleweed-maintenance read.
- `src/data/character-biographies-illien.ts`: folded the June Clash of Swords scheduling contribution and the `addicted players` → `obsessive` correction into existing practical-help/precision sections.
- `src/data/integrator-episodes.ts`: cleaned the existing Bee Movie Episode logline; removed visible receipt IDs and the uninspected-trigger/audio caveat. The unresolved visual trigger stays in the dossier. No new Episode or duplicate dossier was created.
- MAIN already carried the same scenes in `src/content/people/anthos.md` and `src/content/people/illien.md`; both current master blobs match live commit `72d6d85972b2f0b6edd0d3781c043da1da0eb4a0`. No MAIN reader edit was needed.

### Exact candidate disposition
- Pass 29 `site-candidates-pass-29.md#The Bee Movie script became a Sota-specific callback within six days`; receipts `756637602995503224`, `756637608200896617`, `756637634666823771`, `756637649938153505`, `756639925373239378`, `756639945078210611`, `758717478691274804`, `758717489743396904`. MAIN already had the person story; WIKI Cast and existing Episode logline are now complete.
- Pass 30 `site-candidates-pass-30.md#Illien Clash of Swords schedule` plus Pass 31 `site-candidates-pass-31.md#Illien semantic QA`; receipts `721831213098205224` and `760571781034672170`. Both surfaces already had the claims in MAIN/dossier; WIKI Cast now carries them in Illien's existing character arc.
- Pass 31 `site-candidates-pass-31.md#The Tumbleweed had a database, and Anthos was updating it`; receipts `760564322182103111`, `760564355162308609`. MAIN and WIKI Episode already had the index; WIKI Cast now explains Anthos's maintenance behavior without literalizing joke labels.
- Pass 30 Suzi multitasking/healer material, Pass 31 Illien `alcoholic noodle` and Zoshaa `orb`, and Pass 32–34 Panda/Eos, Pride, Crystalia, Noether/Hami, Feli, and Hishiro material were already present on their active reader surfaces; no duplicate prose or Episodes added.
- Pass 31 `silent but deadly` remains a tag with unknown reason; no personality claim was published. Feli↔Mugs Tumbleweed remains unresolved; the question is not treated as an answered relationship edge.

### Verification
- WIKI reader commit: `f6a939b3536bedaed41c53f4a250e7f7f1809aea`.
- Reader commit Astro build run `46682636076`, job `142767922670`: **SUCCESS**, 670 HTML pages, built-site audit passed with 27,151 internal references.
- Reader commit Pages run `46682636015`: build job `142767922148`, deploy job `142768358953`, report job `142768539864`: **SUCCESS**; `preview=false`; Pages build version exactly `f6a939b3536bedaed41c53f4a250e7f7f1809aea`.
- Current live descendant `346a88526fb2a3c65a554814205d00ccbc21b4bd` also deployed successfully: build run `46683728804` / job `142771816022`; Pages run `46683728733` with build `142771817106`, deploy `142772231852`, report `142772411824`; `preview=false`; exact Pages version `346a88526fb2a3c65a554814205d00ccbc21b4bd`.
- Current artifact `15508230367`, SHA-256 `732e400931737fefb85405d287df94e3e47def24a691a793b073bde6fde6e90e`, extracted and inspected. Built `characters/anthos/index.html`, `characters/illien/index.html`, and `episodes/bee-movie-sota-antennae-2020/index.html` contain the new copy; the Episode logline no longer exposes receipt IDs or the uninspected-trigger caveat.
- MAIN's existing reader/live commit `72d6d85972b2f0b6edd0d3781c043da1da0eb4a0` was verified by Cloudflare production run `46676404286` / job `142745362534`, **SUCCESS** with exact live marker. The Anthos and Illien reader blobs match that live commit.

### Remaining debt and consumption
- BACKROOM remains `pending_publication`: 57/60 file-level handoffs dispositioned, 3 exact-media handoffs remain, and distinct accepted A/B remainder is `unknown_not_certified_not_zero`. This is not family exhaustion.
- The stale Run 351 Ren/RV watermelon-curiosity note is already `integrated_verified` in the WIKI ledger and current Pages artifact; its Petty Crimes line is present. Inventory reconciliation is recorded on MAIN.
- No miner `last_consumed_sha` advanced for BACKROOM or Daycare; both remain incomplete-baseline/recovery cursors. Club-Only 2021–2026 and 2020 HEADs already equal their consumed SHAs; no cursor change.
- Daycare's Gilli voice-effect item remains delegated; Club-Only 2021–2026 target-room locality remains blocked; Club-Only 2020 still lacks split archive parts `.z02–.z07` and the inspectable Feli↔Mugs Tumbleweed artifact. No raw archives were re-mined.


## Run 364 — BACKROOM Pass 40 Mugen entrance-exam Cast repair (2026-12-01)

### Branch census and review
- MAIN master census: **30** miner refs (26 `archive-miner/*`, 4 `archive-miner-*`), across 138 repository branches; 0 newly discovered and 0 advanced heads. All 30 `last_seen_sha` values were refreshed. Nine branches remain `review_overdue`; six have null consumed cursors. No miner branch was merged.
- Primary BACKROOM branch: `archive-miner/backroom-deals-2026-08-24` at `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Read Pass 40 checkpoint/findings/receipts/site-candidate and compared the candidate with both current reader surfaces.
- Pass 32–35 candidates checked during this pass (Panda/Eos, Pride, Crystalia, Noether/Hami, Feli, Hishiro, Tae/Ren) were already present on active reader surfaces; no duplicate prose was added.
- Pass 40 Rich dead-account visual remains held: the screenshot set is uninspected, and the text tags `@Ricochet` while the hard canon keeps Rich/DragonRich separate from Ricochet. Do not guess the visual action or identity bridge.
- Anti-starvation branch: `archive-miner/daycare-2020-2026-hourly` checkpoint-first review reached its final 2026-09-22 10:02 handoff. Quarry remains exhausted at the accessible source boundary. Gilli's paid voice-effect-tool Petty Crimes candidate (receipt `844392765743431722`) remains delegated to the Daycare publication owner; no publication by this integrator.

### Reader changes and surface split
- **MAIN:** `src/content/people/mugen.md` already contained the staff entrance-exam scene in the Mugs section. No duplicate MAIN edit. Its live production commit `d6d1da3a4009b1016d22a5e08fe037adc64d9fe8` passed Cloudflare workflow `46683891423` / job `142772400139`; exact live marker matched.
- **WIKI:** `src/data/character-biographies-mugen.ts` now folds the fake qualification / Kahoot exchange into the existing “The rule is not sacred” character read. `src/data/dossier-snapshots/mugen.md` adds the structured July 28, 2021 claim and backstage boundary. The existing `entrance-exam-kahoot-2021` Episode was already present; no duplicate Episode was created.

### Exact source and receipts
- `site-candidates-pass-40.md#Fake staff entrance exam -> Kahoot`, plus `findings-pass-40.md` and `receipts-pass-40.md`.
- Receipt IDs: `869942657189814292` (Snow), `869944680626925639` (Mugen), `869945430484607056` (Anayss).
- WIKI reader commit: `04687e793dfde8900adbc50a91a214313e9c25dc`.
- Initial attempt `e7bd39ca6d53b055ed07323d4b86329fa25a47ba` failed with a missing comma at `character-biographies-mugen.ts:84`; corrected commit is the one verified below.

### Verification
- WIKI Astro build `46687083353` / job `142783900926`: **SUCCESS**. Dossier sync built 119 committed character dossiers; site audit passed with 3 existing orphan-page warnings; built-site audit passed with **670 HTML files and 27,151 internal references**.
- WIKI Pages `46687082699`: build job `142783899400`, deploy job `142784302701`, report job `142784524806`: all **SUCCESS**, `preview=false`, exact `pages_build_version=04687e793dfde8900adbc50a91a214313e9c25dc`.
- Artifact `15509191729`, SHA-256 `281c2a2cf20ca6647e0cdc031d9f002fc0d2f1696486fe5bfb9d9c65b3c410ee`, extracted and inspected. `characters/mugen/index.html` contains the new Cast paragraph, all three receipt IDs in the existing Episode, and the existing Episode route.
- WIKI live URL: https://bossmugen.github.io/underlords-wiki/characters/mugen/

### Publication debt and consumption
- BACKROOM inventory remains **57/60 file-level handoffs dispositioned**, with **3 exact-media holds**. Distinct accepted A/B remainder remains **unknown / not certified / not zero**. This is one verified reader-completeness repair, not family exhaustion.
- The exact media holds remain separate: Cen NightLife/Scary, Celeana trigger image, Tae roach-casualty screenshot. Other source-blocked/restricted items remain blocked or withheld; no private Officers Only material was published.
- BACKROOM `last_consumed_sha` remains null because its one-time merge-base baseline is incomplete. Daycare `last_consumed_sha` also remains null; the delegated Gilli item is not consumed by this integrator. No miner consumed cursor advanced.



### Run365 — 2026-12-01 — BACKROOM Pass10 Gabu/Sye Saber Cast repair

- **Source:** `archive-miner/backroom-deals-2026-08-24` at `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Read the root `checkpoint.md`, then `site-candidates-pass-10.md`, `findings-pass-10.md`, and `receipts-pass-10.md`. No pass-specific checkpoint or rabbit-hole file exists for Pass10.
- **Candidate:** A — Gabu, “Test It Before You Trust It”; B — Gabu + Sye, “tiny code-review desk.” Receipts: `876635477782966353`, `876670397666439219`, `887154953485955084`, `887166930052579388`, `890996087488393317`, `902240809565446245`.
- **MAIN:** `src/content/people/gabu.md` already carried the person-first scene. No MAIN reader copy was duplicated. Current production commit `f1198f16b965183bd3c21a5fec29a37748d3e06c`, workflow `46693244564` / job `142806112803`, passed with exact live-marker confirmation; build reported 306 pages and 10,548 internal hrefs.
- **WIKI:** The existing Episode `gabu-sye-saber-photoshoot-closure-2021` already held the detailed chronology. The missing layer was the Cast biography. Updated `src/data/character-biographies-narrative.ts` in reader commit `117632c0b31ef82126c8cb5c2813ddfe5cf4fb81`: Gabu accepts Sye's simpler on/off design without a status fight, tests the FESTIVAL close before scheduling production, and later lets Saber close SCARY. The September 20 scheduled close versus Sota's September 24 public close remains unexplained; no bot-failure or extension is inferred. No new Episode or duplicate dossier.
- **Verification:** WIKI build `46693435866` / job `142806797966` **SUCCESS** (670 HTML pages; 27,151 internal references). Pages run `46693435630`, deploy job `142807292832` **SUCCESS**, `preview=false`, exact `pages_build_version=117632c0b31ef82126c8cb5c2813ddfe5cf4fb81`. Artifact `15511372244` (`sha256:eb53a818910c6b8678a8118a5ad5f5f5e8395e3a4cc603668627a94882e49c9d`) was extracted; `characters/gabu/index.html` contains the new section title and all five ordered paragraphs.
- **Branch census / anti-starvation:** The full census found 138 repository branches and 30 miner refs (26 slash-style, 4 hyphen-style), with 0 newly discovered, 0 advanced, and 0 missing refs. The louvre branch received a checkpoint-first partial review; no new A/B candidate or materially different source route, and the raw-package boundary remains blocked. Neither Backroom nor louvre consumed SHA advanced; both one-time baselines remain incomplete.
- **Remaining BACKROOM debt:** 57/60 file-level handoffs dispositioned; 3 exact-media holds remain (Cen NightLife/SCARY, Celeana trigger, Tae roach-casualty screenshot). Separate Pass36 IMG_8410, Pass40 Rich visual, unavailable 6 war room.zip bytes, and Pass53/55/56 Officers Only material remain blocked or withheld. Distinct accepted A/B remainder remains `unknown_not_certified_not_zero`; do not close the family from this repair.


## Run 365 — August Reunion: Snow's VC / MONCH / one-freezie Cast repair (2026-12-01)

### Branch census and source review
- Full MAIN census: **30** miner refs (26 `archive-miner/*`, 4 `archive-miner-*`) across 138 repository branches; 0 new, 0 advanced, 0 missing. No miner branch was merged.
- Primary source: `archive-miner/aug-2026-living-ensemble-hourly` at `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`. Read checkpoint first, then Run14/Run15 site candidates, findings, and receipts. Receipts: `773643330105245717`, `773643428893556746`, `773643501048168448`, `773644023415046194`, `773644073465544704`.
- MAIN HQ continuation: `archive-miner/main-hq-hourly` at `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`; checkpoint plus 03:45, 04:45, and 05:45 candidate files reviewed. Rummy BLING/context-defense/dark-mode and Gilli/Ansun/Moon details are already represented; Tofu's underlying offense remains unresolved. No duplicate copy.
- Recovery/anti-starvation: Club-Only 2021–2026 and Club-Only 2020 checkpoints re-read at their consumed HEADs, no deltas. All Characters HR Run109 findings/receipts/rabbit-holes/site candidates/exhaustion ledger/manifest reviewed; keep `last_consumed_sha=null` because merge-base baseline is incomplete and 100/100 checkpoint vs 90 manifest remains unresolved.

### Reader changes
- MAIN `src/lib/wall-archive-exhibits.ts`: added the November 4, 2020 Wall exhibit “THE BEST MATERIAL WAS MONCH” at `/channels/wall-of-shame-fame/`.
- WIKI `src/data/character-biographies-snow.ts`: folded ShiyaX's screenshot request, Snow's “best material in vc” reply, Anthos's “monch” review, and Zoshaa's one-freezie complaint into Snow's existing 2020 Wall/VC character read at `/characters/snow/`.
- WIKI's structured `src/data/dossier-snapshots/snow.md` already contained the claim. No duplicate dossier or Episode. MAIN's `src/content/people/snow.md` remains `publication: review`; it was not promoted.

### Verification
- MAIN reader commit `f1198f16b965183bd3c21a5fec29a37748d3e06c`; Cloudflare production run `46693244564` / job `142806112803`: **SUCCESS**, exact live marker matched. Astro build: 306 pages; built-output link audit: 10,548 internal hrefs across 307 generated HTML pages; 132 public person files.
- WIKI reader commit `3ff2f2b15f8e60956bb199ab6128488a4609f21a`; live descendant `117632c0b31ef82126c8cb5c2813ddfe5cf4fb81`. Build `46693435866` / job `142806797966`: **SUCCESS**, 670 HTML pages and 27,151 internal references. Pages run `46693435630`: build `142806871062`, deploy `142807292832`, report `142807607046` all **SUCCESS**; `preview=false`; exact Pages build version `117632c0b31ef82126c8cb5c2813ddfe5cf4fb81`; live URL `https://bossmugen.github.io/underlords-wiki/`. Artifact `15511372244` SHA-256 `eb53a818910c6b8678a8118a5ad5f5f5e8395e3a4cc603668627a94882e49c9d` was produced but not extracted for a separate content-level artifact inspection.
- The direct WIKI reader commit's earlier Pages workflow had successful deploy/report jobs despite the overall run being marked cancelled; the current descendant has a clean successful build and deployment.

### Publication debt and consumption
- August remains **25/27** file-level handoffs in the central inventory; the branch note still says **26/27**. Preserve the discrepancy. Distinct accepted A/B remainder is **unknown / not certified / not zero**; Run14/15 and the family remain open.
- Main HQ remains **14/47**; this run did not close the family. Exact media/source holds remain separate from text-safe candidates.
- MAIN public ledger still has one WAITING Photo aggregate and four WITHHELD rows; WIKI still has one pending Photo aggregate, nine uninspected-source holds, and one unavailable raw ZIP. Those families remain with their existing owners. No withheld or source-blocked item was promoted.
- No miner `last_consumed_sha` advanced. The All Characters null cursor remains null; Club-Only 2021–2026 and 2020 remain consumed through HEAD.


## Run 365 — 2026-12-01 — Photo Submissions: Laila Cast narrative voice repair

- Full MAIN branch census: 30 miner refs across 138 repository branches (26 slash-style, 4 hyphen-style); 0 new, 0 advanced, 0 missing. Statuses: 9 review_overdue, 11 pending_publication_delegated, 9 recovery_reviewed_current, 1 source_blocked_reviewed_current; 6 null consumed cursors.
- Photo branch archive-miner-photo-submissions-2021 was reviewed checkpoint-first at HEAD d45d441feca0110e9495f49b13df9666982bb45c = last_consumed_sha. Exact candidate: site-candidate-2026-08-27-0010-early-repeat-entry-context.md#_-Laila-_. Receipts: 800197411184050256, 800197418440327239, 800197628763045898, 805686930972737556, 812055517882613810, 818481503155650623. No miner delta and no consumed-SHA advance.
- MAIN src/content/people/laila.md already carries the fuller person-first biography; its current blob matches the exact live production commit cb420f2824de9cc1efa76e515c4bf281c94aee8e (run 46694295786/job 142809884648, exact live marker).
- WIKI reader paths changed: src/data/character-biographies-laila.ts and src/data/character-page-data.ts. The visible Cast narrative folds Gilli's 1.637-second welcome/role-assignment/tour handoff into the entry-point relationship read, then combines LOVE → Lonely → Flowers into one repeat-participation pattern. It uses Petty Crimes. Existing dossier and photoshoot-love-theme-announcement-2021 Episode retained; no duplicate Episode.
- Reader commit 6de7d92f399a73b001ecc551833f2adbcf91a367 passed build 46692641524/job 142803935401 (670 pages; 27,151 internal references) and Pages 46692641073/deploy 142804435602/report 142804628545 (preview=false, exact Pages version). Artifact 15512197340 / sha256 7713640d8d802c70b0b530849404bc7580965c7dbf3947e0e1a5c70801e475ec inspected at characters/laila/index.html.
- Current WIKI deployed descendant 117632c0b31ef82126c8cb5c2813ddfe5cf4fb81 passed build 46693435866/job 142806797966 and Pages 46693435630/deploy 142807292832/report 142807607046 (preview=false, exact Pages version). Artifact 15511372244 / sha256 eb53a818910c6b8678a8118a5ad5f5f5e8395e3a4cc603668627a94882e49c9d inspected; characters/laila/index.html contains the Laila narrative and Petty Crimes section.
- Additional anti-starvation review: Club-Only 2021 and 2020 checkpoints re-read at already-consumed HEADs with no delta; Whiskey checkpoint and latest 01:05 handoffs reviewed, no new branch-head delta; Whiskey null baseline remains incomplete. No consumed SHA advanced.
- Photo inventory remains 28/28 named files and 34/34 headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B in the classified set; 2 aggregate handoffs remain open; accepted A/B remainder unknown_not_certified_not_zero. Family remains pending_publication. No new A/B finding, image credit, or family closure.
- WIKI ledger validation repair: two concurrent Run365 entries omitted the required files property. The Gabu entry now has files=[src/data/character-biographies-narrative.ts]; this commit adds files=[src/data/character-biographies-snow.ts] to the Snow entry. The earlier metadata builds 46694389260 and 46694931691 failed with “Integration ledger entry is missing id, status, or files.” This commit also records Laila; the corrected full build and Pages deployment follow.
- Intentionally WIKI-only: MAIN already owns the fuller Laila biography; WIKI needed the visible Cast narrative layer.


### Run365 cross-integrator metadata validation correction
- The initial WIKI metadata commit `5da34f598f67834228d0ce399f3be4d7dd3a2407` failed `audit:site` because the new Gabu row omitted the required `files` array. Gabu's row was corrected in `a91094c98bc16cba7227a8d9c3e4360b453af893`, but that build then exposed a second schema omission in the concurrent Snow Cast row: its existing `wiki_reader_paths_changed` named `src/data/character-biographies-snow.ts`, but it lacked the required `files` array. This metadata-only correction sets `files` to that same reader path. No Snow reader copy or ownership decision is changed here; the row remains with its assigned integrator. The corrected WIKI metadata commit must pass the build/audit and Pages workflow before being treated as verified.


### Run365 WIKI route-scope correction
- WIKI ledger `public_routes` is WIKI-only. The Snow row now lists `/characters/snow/` only; MAIN's `/channels/wall-of-shame-fame/` remains in MAIN `publicDestinations` and the cross-surface narrative, not in the WIKI route array.
- The current pre-correction WIKI descendant `0b784c40f6d4a96b5719379e737a241114be3bdf` built and deployed successfully (build `46695461867`, Pages deploy `46695461897`, exact `pages_build_version=0b784c40f6d4a96b5719379e737a241114be3bdf`). The route-only correction will be verified by its own build/deploy.


### Run365 final live verification after WIKI route-scope correction
- Current WIKI main commit 91aa359f1968f2c93a832a39fd89f003e6c926d5 passed Build Underlords Wiki run 46695704153/job 142814966482 and Deploy Underlords Wiki Preview run 46695704071 (build 142814966908, deploy 142815333010, report 142815505010). All succeeded; Pages preview=false; exact pages_build_version 91aa359f1968f2c93a832a39fd89f003e6c926d5.
- Artifact 15511733695, SHA-256 e8d3b691b0c89e1d4f4f4ebe2caeea790978d160c8c1ca36272def8e17b26573, extracted (1,343 entries). Verified characters/laila/index.html contains the Gilli welcome, LOVE/Lonely/Flowers, Petty Crimes, 1.637-second timing, and “Attendance: immaculate.” Gabu and Snow Cast routes also exist in the built output.
- The WIKI ledger now has 128 entries and no missing files property. The Gabu and Snow files-array repairs passed. The Snow WIKI route-scope correction passed this build/deploy; MAIN-only Wall route remains in MAIN's ledger.
- MAIN production commit cb420f2824de9cc1efa76e515c4bf281c94aee8e passed run 46694295786/job 142809884648 with exact live marker.


## Run366 — 2026-12-01 — Photo Submissions: Lilly + Ten visible Cast narrative repair

- **Full MAIN branch census:** 138 repository branches; 30 miner refs (26 slash-style, 4 hyphen-style); 0 newly discovered, 0 advanced, 0 missing tracked refs. Statuses after census: 9 review_overdue, 11 pending_publication_delegated, 9 recovery_reviewed_current, 1 source_blocked_reviewed_current. Six null consumed cursors remain: All Characters HR, Backroom, Birthdays/PR/VC, Daycare, Louvre/AI Art, and Whiskey.
- **Assigned Photo branch:** archive-miner-photo-submissions-2021 at d45d441feca0110e9495f49b13df9666982bb45c; last_seen_sha already equalled last_consumed_sha. Read checkpoint-first, then the cumulative site-candidate handoffs, early/quiet-profile candidates, people/receipt indexes, integration state, and exhaustion handoff directly on the miner branch. No raw archive was re-mined and no consumed SHA advanced.
- **Candidate repaired:** site-candidate-2026-08-26-2310-quiet-profile-spines.md — Lilly / ButteryButtz and Ten, alongside ACORYUIE / Juniper. Receipt IDs for Lilly: 727964643922018324, 727964930682126368, 811708075354226768. Receipt IDs for Ten: 743806415860400228, 743806495782862849, 760607629973782531, 760607647371624549, 811388130233679872.
- **MAIN comparison:** src/content/people/lilly.md and src/content/people/ten.md already carry the person-first biographies and the entry/participation spine. No MAIN reader copy was duplicated.
- **WIKI comparison:** src/data/dossier-snapshots/lilly.md and ten.md already carried the structured claims, relationship notes, episodes, and source boundaries. However, the rendered /characters/lilly/ and /characters/ten/ routes had no dedicated narrative module and therefore fell back to generic overview copy. This was a visible Cast gap, not a missing dossier.
- **WIKI reader paths changed:** src/data/character-biographies-photo-submissions-quiet-profiles.ts and src/data/character-page-data.ts. Both Lilly and Ten are now explicit narrativeRequired routes. The new Cast narratives synthesize their existing material into person-first behavior/relationship stories and use Petty Crimes; they do not duplicate MAIN prose, create a new Episode, describe uninspected images, or upgrade POSTED BY into media authorship.
- **WIKI reader commit:** 62d6604aa43e1093e4d21aa5fc79a2a6ae387d90. Astro build 46698936518 / job 142826687289: **SUCCESS**. GitHub Pages run 46698936486: build job 142826782051, deploy job 142827398641, report job 142827572415: **SUCCESS**. Exact-commit statuses wiki-build and wiki-preview both passed. Artifact 15513674705 (SHA-256 a0d0f2bce0ea356e9dcd39edd5c5943c50a599e1be47219db100b654cb7c5595) was inspected; characters/lilly/index.html contains the new ButteryButtz, relationship, and Petty Crimes sections; characters/ten/index.html contains the new Screenshot Court, Tumbleweed, and Petty Crimes sections.
- **Anti-starvation review:** archive-miner/whiskey-longitudinal-hourly at 590142954991a8ee352a6451942e40cf1d546275 was sampled directly. No checkpoint.md exists at the branch intake root; the nested intake has dated checkpoint-delta files and the branch's own INTEGRATOR_BRANCH_STATE.json is stale (2026-08-26, 22 entries, omits this branch). Reviewed the latest 2026-10-30 findings/receipts and the Lilly inclusion-without-imposition candidate. ShiyaX's workshop/carpentry/500-carton lampshade material and Lilly's D&D scheduling accommodation candidate are assigned to the Whiskey integrator, so no public changes were made here. last_consumed_sha remains null and the branch remains overdue; this was a partial anti-starvation review, not a full recovery baseline.
- **Recovery branches:** Club-Only 2021–2026 and Club-Only 2020 remain current at their already-consumed heads; no new branch-head delta was identified in the census.
- **Photo publication debt remains open:** 28/28 named candidate files and 34/34 cumulative headings remain dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded). The two aggregate handoffs site-candidates.md and site-candidates-hourly.md remain open. Distinct accepted A/B remainder is still **unknown / not certified / not zero**. The three source/provenance holds remain separate; no inaccessible media or attribution was promoted. The Photo family remains pending_publication / review_overdue; no family closure or consumed-frontier advance.
- **Intentional surface split:** Lilly and Ten were WIKI-only reader changes because MAIN already had their fuller person-first biographies; WIKI needed the missing visible Cast narrative layer. The existing WIKI dossiers remain the structured reference owners.


## Run366 follow-up — Valantina's WIKI Cast placeholder replaced

- **Source candidate:** archive-miner-photo-submissions-2021 / archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates.md#Valantina: deadline unclear, submit anyway. The same POPSTAR/FESTIVAL chronology was already deduplicated with Backroom Pass46 and Photo Run222; this is a reader-completeness repair, not a new finding.
- **Receipt IDs:** Lobby 713270627842261043; Council / tour 879056169249931344, 879056178078974022, 879056603305898024; POPSTAR 879227238904647712; revised cutoff 879366584458698843; Anthos closes round 879411671125352568; FESTIVAL 888631944601038908.
- **MAIN comparison:** src/content/people/valantina.md already tells the person-first story and has Petty Crimes. No MAIN reader copy changed.
- **WIKI gap:** the current built Cast page had a short generic placeholder (THE SHORT VERSION) despite the structured dossier and existing popstar-deadline-moved-2021 Episode. Replaced that placeholder with a person-first Cast narrative organized around the Lobby welcome, Council-to-Photo-Submissions tour, the moving POPSTAR cutoff, the FESTIVAL return, and Petty Crimes.
- **WIKI reader paths changed:** src/data/character-biographies-photo-valantina.ts and src/data/character-page-data.ts; valantina is now narrativeRequired. The existing dossier snapshot and Episode remain the structured reference owners. No duplicate Episode, no new A/B, no uninspected image description, and no MADE BY / CAPTURED BY / FEATURING credit.
- **WIKI reader commit:** 6e80ddbbc2a8f7ccac4ed8b2cd40b5ecccfb14d7. Astro build 46700892895 / job 142833791143: SUCCESS. Pages run 46700892868: build job 142833922381, deploy job 142834332957, report job 142834526625: SUCCESS. Artifact 15516651216 (SHA-256 e9bb2fe1e81216f284143fe8cd1b7ef350c46b954def0b0f7e2ccadd93e1fc95) was inspected; characters/valantina/index.html contains the five new person-first sections and no longer contains THE SHORT VERSION. The same artifact retains the verified Lilly and Ten narratives.
- **Photo accounting unchanged:** 28/28 named candidate files classified; 34/34 cumulative headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); two aggregate handoffs remain open; accepted A/B remainder unknown / not certified / not zero. No Photo consumed-SHA advance and no family closure.


## Run 368 — BishopThaGuru WIKI Cast route recovered (2026-12-01)

- **Census:** 138 repository branches; 30 miner branches (26 `archive-miner/*`, 4 `archive-miner-*`). No new branches, missing state entries, or HEAD advances. The current miner HEADs were rechecked and the persistent census remains complete.
- **Primary Photo Submissions intake:** `archive-miner-photo-submissions-2021` at `d45d441feca0110e9495f49b13df9666982bb45c`; checkpoint, cumulative site candidates, hourly site candidates, integration state, manifest, prior handoff and exhaustion audit were re-read directly on the miner branch. No miner delta; `last_consumed_sha` remains unchanged.
- **Next reader gap fixed:** `site-candidate-2026-08-25-1045-waltz-partner-production.md`, receipt `866931278216298516`. MAIN already had the person-first page at `src/content/people/bishopthaguru.md`. WIKI already had `dossier-snapshots/bishopthaguru.md` and the `teaching-tofu-to-waltz` Episode, but Bishop was absent from `allCharacters`; the dossier was therefore orphaned and no `/characters/bishopthaguru/` page was generated. Added the archive-cast entry, a Bishop-side person-first Cast narrative, the narrative-required guard and narrative registry wiring; linked Bishop to Tofu/Mugen and into the Clown Car. No new Episode or duplicate dossier.
- **WIKI reader files:** `src/data/cast-run1634-photo-submissions-bishop.ts`, `src/data/cast.ts`, `src/data/character-biographies-bishopthaguru.ts`, `src/data/character-page-data.ts`, `src/data/character-biographies-all.ts`.
- **WIKI reader verification:** reader commit `6387065e87e1ea1d072ac20d6664d3ea609bc5dd`; Astro build `46706952692` / job `142855592634` succeeded. Pages deployment `46706952327` succeeded (build job `142855693684`, deploy job `142856058092`, report job `142856266067`), `preview=false`, `pages_build_version=6387065e87e1ea1d072ac20d6664d3ea609bc5dd`. Artifact `15518052273`, SHA-256 `2108415887c6e11a6ec30e81ba2d70faac1c368e81db33444ac247d63f58af12`, was inspected and contains the Bishop Cast page, Tofu relationship link, Clown Car link, and existing WALTZ Episode.
- **Current WIKI live descendant:** `fc0915a643b8bca9e0c27cfa2b3f853930b9e13e` includes the Bishop reader commit plus concurrent Ren/Tae Cast corrections, preserved without overwriting. Build `46707353771` succeeded; Pages deployment `46707353652` succeeded (build job `142857046881`, deploy job `142857417242`, report job `142857590912`), `preview=false`. Artifact `15520240870`, SHA-256 `2472bb7b315504f6331ec2ca0ac0273d88d49a57215b616ac286ef2dbf7c10dd`, was inspected; `characters/bishopthaguru/index.html`, `characters/tofu/index.html`, and `clown-car/index.html` all contain the Bishop entry/link.
- **MAIN verification:** no MAIN reader path changed. Current MAIN master/live commit `e544a7851328cbac0f3a8ce93d51180e7753b054` passed UL Production Build + Deploy `46706010708` / job `142852214659`; exact live marker matched.
- **Other-branch anti-starvation:** `archive-miner/backroom-deals-2026-08-24` checkpoint and Pass61 handoffs reviewed; Panda/Eos WALTZ and Candy WINTER are already represented, so no duplicate publication. Its null baseline remains incomplete and `last_consumed_sha` stays null. Club-Only 2021–2026 and Club-Only 2020 checkpoints were re-read at their current consumed HEADs; no new delta or cursor change.
- **Photo family is NOT closed:** 28/28 named candidate files and 34/34 cumulative headings remain dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B candidates; two aggregate handoffs remain open; distinct accepted A/B remainder remains `unknown_not_certified_not_zero`. The three source/provenance holds and attribution boundaries remain in the persistent inventory. Bishop's route repair is not a family-consumption claim.
- **Canon/attribution:** no image inspection, image description, MADE BY, CAPTURED BY, or FEATURING credit; no romance inference and no formal appointment inferred. The WALTZ caption is used as a caption, and the existing Wall exchange remains banter.
- **Metadata deployment:** this run log and the WIKI ledger are being committed as metadata only; their final deployment is recorded in the main-site integration state after Pages verification.


## Run 369 — August Reunion + Main HQ / Tae Cast gap completed (2026-12-01)

- **Branch census:** 138 repository branches; 30 miner refs (26 `archive-miner/*`, 4 `archive-miner-*`). Full pages 1–2 and matching refs agree. No new miner branches, missing state entries, or changed miner HEADs. All 30 `last_seen_sha` values were refreshed; `last_consumed_sha` was preserved.
- **Assigned branches:** `archive-miner/aug-2026-living-ensemble-hourly` at `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`; `archive-miner/main-hq-hourly` at `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`. Their current consumed cursors already equal HEAD; the publication families remain open.
- **Run26 source reviewed:** `hourly-2026-08-27-run26-site-candidates.md`, `hourly-2026-08-27-run26-findings.md`, `hourly-2026-08-27-run26-receipts.md`, `hourly-2026-08-27-run26-rabbit-holes.md`, the intake checkpoint, open questions and integration state. Receipts include Tae's Lobby doorway `748497639779336292` / `748498799932211300`; Gabu decree/callback `795297769337782282`, `795297793861615646`, `795317429869084702`, `795317452141494272`; algebra exchange `758682111749783592`, `758682194830295040`, `758682245657001994`, `758689044313145364`, `758689999310422057`; Nelph's 2FA guidance `912585110304460851` / `912585981268480091`.
- **MAIN reader:** `src/content/people/tae.md` already had the Lobby, algebra and Gabu scenes. Removed the visible archive-search caveat from the Gabu paragraph; no duplicate story was added. Commit `e544a7851328cbac0f3a8ce93d51180e7753b054`; UL Production Build + Deploy `46706010708` / job `142852214659`: SUCCESS. 306 pages, 132 public biographies, 10,548 internal references; Cloudflare's exact live commit marker matched.
- **WIKI reader gap:** the structured Tae dossier and the existing `Always Vote Out Gabu` Episode already existed, but the active Cast narrative lacked the 2020 Lobby doorway and the one-afternoon Gabu decree. Folded them into Tae's existing Room use and Running Gags / Wall sections; rewrote the existing Episode logline/kind in the site's voice; added Tae to `narrativeRequired` and explicitly selected the active Run410 narrative. The active-route selection was necessary: the first built artifact showed the base narrative still rendering, so the final Cast resolver was corrected before publication. No new Episode.
- **WIKI reader files:** `src/data/character-biographies-tae.ts`, `src/data/character-biographies-run410.ts`, `src/data/character-page-data.ts`, `src/data/integrator-episodes.ts`, `src/data/character-biographies-tae-run455.ts` (shadowed duplicate removed). Reader commit `fc0915a643b8bca9e0c27cfa2b3f853930b9e13e`. Astro build `46707353771` / job `142857046440`: SUCCESS; 670 HTML pages and 27,151 internal references. Pages deploy `46707353652`: build job `142857046881`, deploy job `142857417242`, report job `142857590912`: SUCCESS, `preview=false`. Artifact `15520240870` SHA-256 `2472bb7b315504f6331ec2ca0ac0273d88d49a57215b616ac286ef2dbf7c10dd` inspected; `characters/tae/index.html` contains the Lobby introduction and Gabu Cast scene, while the Episode index and `episodes/always-vote-out-gabu/index.html` contain the revised Episode copy.
- **Current WIKI live descendant:** concurrent metadata-only commit `cbc047cd898aed5e40f1a8767950b3e25530bcb2` was deployed after the reader commit. Build `46707836081` and Pages deploy `46707836134` both succeeded; artifact `15518957005` SHA-256 `d03315c51fc84a88aecbb480a2b0b068d4f24c69942d1fcfa922abf83a1a98fe` was inspected and still contains the Tae Cast and Episode text. Live URL: https://bossmugen.github.io/underlords-wiki/.
- **Main HQ:** `site-candidates-2026-10-30-2224.md` was read directly from the miner branch. The Yelik expected-arrival/refresh material is already present in MAIN `src/content/people/yelik.md` and the WIKI dossier. No duplicate. The checkpoint still says the Main HQ quarry is exhausted at its current boundary; raw Main HQ source remains unavailable. 14/47 file-level handoffs remain; accepted A/B remainder is unknown/not certified/not zero.
- **Other-branch anti-starvation:** Daycare checkpoint and final 2026-09-22 handoffs were reviewed. Gilli's voice-effect anecdote is not yet on either reader, but belongs to the separate Daycare publication owner; left delegated, no duplicate publication. Its `last_consumed_sha` remains null because this was a partial recovery review, not the complete baseline. Club-Only 2021–2026 checkpoint, findings, receipts, rabbit holes and site candidates were re-read at its already-consumed HEAD; 11 locked A/B candidates remain with their separate owner. Club-Only 2020 checkpoint and site-candidate handoffs were re-read at current consumed HEAD; no new delta.
- **Duplicates combined:** Oyasumi's hostility-as-affection, Snow VC/monch and bushes callbacks, Eos corpse/reanimation scene, and the previously integrated Momo/Anansa, DyingFox, Candy, Panda/Eos WALTZ, Ren, Yelik, Shiya, Rummy/Cele material were not copied again. The WIKI Cast layer was the missing surface for Tae; MAIN remained the richer biography owner.
- **Held open:** exact Tae/Gabu screenshot `Screenshot_2021-01-03_at_15.47.00-77877c83931cbca8.png` (receipts `795317429869084702` / `795317452141494272`) and Nelph warning image `unknown-32-12-1-205310504c82cc4f.png` (attachment `912585110061203486`) remain uninspected/source-blocked. No image description or MADE BY / CAPTURED BY / FEATURING credit. Sye/Nelph appointment chronology remains unresolved; Tae's Discord onboarding is not treated as proof of first in-game admission.
- **Backlog remains open:** August central inventory is 25/27 file-level handoffs versus the branch checkpoint's 26/27 note; preserve the discrepancy. Accepted A/B remainder remains `unknown_not_certified_not_zero`. Main HQ remains 14/47 with accepted A/B remainder unknown/not certified/not zero. No family-level consumption or closure claimed.
- **Consumption:** no `last_consumed_sha` advanced. August and Main HQ were already consumed through HEAD; Club-Only branches were already current; Daycare remains null pending a complete baseline.


## Run 370 — BACKROOM: Mugen wrong-photo + Ren/Dora Cast narrative repairs (2026-12-01)

- **Census:** 138 repository branches; 30 miner refs (26 `archive-miner/*`, 4 `archive-miner-*`). Full census refreshed at the start of the run; no new or missing miner refs and no branch-head advances. Nine branches remain `review_overdue`; eleven are `pending_publication_delegated`; six consumed cursors remain null.
- **Primary BACKROOM intake:** `archive-miner/backroom-deals-2026-08-24` at `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Read root `checkpoint.md` first, then Pass17/18 site candidates, findings, and receipts. No raw archive was re-mined.
- **Pass17 — Mugen:** `site-candidates-pass-17.md#Mugen — wrong photo on Mafia closing day`; receipt `836093321813164052`. MAIN `src/content/people/mugen.md` already carried the person-level admission. WIKI already had the structured claim in `src/data/dossier-snapshots/mugen.md` and the Mafia crop/QC Episode in `src/data/integrator-episodes.ts`, but the visible Cast biography did not. Added a short paragraph to the existing “Menace with glitter on it” section in `src/data/character-biographies-mugen.ts`; no duplicate Episode or dossier.
- **Pass18 — Ren/Dora:** `site-candidates-pass-18.md#Ren/RV — Haii doraaaa rule enforcement`; receipts `872535327926009928`, `872536647093338212`, `872536796846768199`, `879105132304941077`. MAIN `src/content/people/ren.md` already carried the fuller scene and WIKI `src/data/dossier-snapshots/ren.md` already held the structured claim. Folded the thirty-six-second correction-and-salvage exchange into the existing “SHE CAN RUN THE EVENT AND STILL BE THE PUNCHLINE” section in `src/data/character-biographies-ren.ts`. No new Episode or duplicate dossier.
- **Dedupe checks:** Pass16 Gilli/Anayss WALTZ is already visible on both reader surfaces; Pass19 Ren hydration/self-care is already visible on both. Mugen's existing Episode and Ren's existing dossier were reused rather than duplicated.
- **MAIN:** no person-page copy changed. The existing Mugen/Ren pages are in current production commit `e544a7851328cbac0f3a8ce93d51180e7753b054`, Cloudflare run `46706010708` / job `142852214659`, **SUCCESS**; build output reported 307 HTML pages and 10,548 internal hrefs. Production URL: https://0ae6f2b0.underlords.pages.dev
- **WIKI reader changes:** `src/data/character-biographies-mugen.ts` (reader commit `b60444599a5b72bcdc621ad387c2bcc8236d17ad`) and `src/data/character-biographies-ren.ts` (reader commit `e931eb283574bd6ac854628b0579fd463fd4a91d`). Current WIKI live descendant `d64f09508cba2d4bea4ffd4b233f72684f0775fb` includes both plus concurrent Cast/metadata work. Build `46708448929` / job `142861001096`: **SUCCESS**, 670 HTML pages, 27,151 internal references. Pages `46708448870`: build/deploy/report jobs `142861000520` / `142861443762` / `142861615259`: **SUCCESS**, `preview=false`, exact Pages build version `d64f09508cba2d4bea4ffd4b233f72684f0775fb`. Artifact `15519606987`, SHA-256 `677fbd84cb0e1966f0b165b3f974a83aa6571821af8e9924c2ac096dc555a1ae`, was inspected: `characters/mugen/index.html` contains the wrong-photo admission and `characters/ren/index.html` contains the Dora correction and return callback.
- **Anti-starvation:** `archive-miner/all-characters-hr-20260828` checkpoint-first plus Run109 findings/receipts/rabbit-holes/site-candidates/exhaustion/manifest reviewed; no new public A/B, separate owner, and the 100/100 checkpoint vs 90 manifest discrepancy remains unresolved. Club-Only 2021–2026 and Club-Only 2020 checkpoints and candidate/open-question handoffs re-read at their already-consumed HEADs; no new deltas or cursor changes.
- **Consumption:** BACKROOM and All Characters remain `last_consumed_sha=null` because their one-time baselines are incomplete. Club-Only 2021–2026 and 2020 remain consumed through their current HEADs. No consumed SHA advanced.
- **Publication debt remains open:** BACKROOM is still 57/60 file-level handoffs dispositioned, with 3 exact-media holds. Distinct accepted A/B remainder remains `unknown_not_certified_not_zero`; do not infer the 3 media holds are the complete candidate remainder. No Officers Only/private material, inaccessible media, image descriptions, or attribution upgrades were published.


## Run 371 — 2026-12-01 — August Reunion + Main HQ Cast completion

- **Source branches reviewed:** `archive-miner/aug-2026-living-ensemble-hourly` at `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`; `archive-miner/main-hq-hourly` at `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`. Both HEADs already equalled their `last_consumed_sha`; no miner delta and no consumed-SHA movement. The August and Main HQ checkpoints and candidate handoffs were read directly on their miner branches.
- **Nobu — 2023 restaurant-name Wall callback:** Run04 candidate `hourly-2026-08-26-run04-site-candidates.md`, findings and receipts. POSTED BY Nobu at 2023-03-26 20:23:38 PDT, message `1089751560642383982`; WOO replies `1089752458898702377`, `1089752468495282196`, `1089752471708110888`. MAIN `src/content/people/nobu.md` already contained the person-first scene and was byte-identical at current master and live production commit `e544a7851328cbac0f3a8ce93d51180e7753b054`. WIKI dossier already held the structured claim; the active Cast narrative did not. Added the separate restaurant-search beat to `src/data/character-biographies-nobu.ts`, inside the existing receipt-machine section. No new Episode or duplicate dossier. The screenshot is POSTED BY Nobu; CAPTURED BY remains unresolved. The restaurant-search exchange is not a direct reply to the earlier NOBU/TRAITOR filing and does not establish a direct causal genealogy to Moon's 2026 restaurant wording.
- **Mugen + Sye — peer-carried Plutonian:** Main HQ root candidate `site-candidates.md#Mugen + Sye — peer-carried Plutonian`. MAIN `src/content/people/mugen.md` already contained the line; WIKI `dossier-snapshots/mugen.md` already held the structured claim; the active Cast narrative did not. Added one person-first sentence to the existing “She tries one clean emotion and everybody panics” section in `src/data/character-biographies-mugen.ts`. The handoff preserves Sye as speaker, 2024-01-11, Main HQ, and exact wording `AMAZONG SWEET PLUTONIAN`, but no message ID; none was invented. The line remains SAID BY Sye, not Mugen self-description, and is not treated as a formal title or romance.
- **WIKI reader commits:** Nobu `5020ab76498abffba1215c6a77f9ed6195bb6f86`; Mugen `1f4847230f197b633c838231544c1caa9a3d3faf`. The direct Mugen Pages run was cancelled by a concurrent push; descendant commit `fc473615046a14fd0d458cda195e4d2d3babd16a` contains both Cast repairs plus an unrelated Anthos edit. Descendant build run `46711906578`, job `142873378750`, succeeded. Built output: 670 pages; built-site audit passed 670 HTML files and 27,151 internal references; `/characters/nobu/` and `/characters/mugen/` were generated. The exact descendant has `wiki-preview` status SUCCESS at `https://bossmugen.github.io/underlords-wiki/`. The separate Pages run ID is not exposed by the status response.
- **WIKI ledger:** `ops/site-integration-ledger.json` commit `53ddcf09eb6ac6c7f7afc022166e7d8c28b18814` records both repairs, source files/receipt IDs, reader paths, build and Pages verification. The ledger-only commit is metadata; it does not change reader content.
- **Cross-surface dedupe:** August Run03 Ansun Wall-of-Fame material was already in MAIN Ansun and WIKI Cast; Gilli/Pebble remains unresolved. Run05 Oyasumi/Ansun unsellable-items callback was already in MAIN Oyasumi and WIKI Cast. Run16 Eos corpse/reanimation was already in MAIN Eos and WIKI Cast/Gag/Episode. Run21 Hishiro's information-desk/service callback was already in MAIN and WIKI Cast. August Runs19–26 candidates sampled this pass were already represented or held. Main HQ Ren/Snow Fountain of Youth and Rummy BL exam/stink-off were already represented; Gabu Health Mafia remains the sole base-candidate hold.
- **Other recovery checks:** Birthday/PR/VC branch checkpoint read for anti-starvation; baseline remains incomplete and its null consumed cursor is preserved. Club-only 2021–2026 checkpoint, findings, receipt index, rabbit holes and site candidates re-read; 11 locked A/B findings and RH-001–010 unchanged, target-room locality remains blocked. Club-only 2020–2026 checkpoint plus latest findings, receipts, rabbit holes and site candidates re-read; Danny/Carlene/B-chan rails remain, Feli↔Mugs remains unresolved, split source dependencies remain. No raw archives re-mined and no consumed cursor moved.
- **Remaining publication debt:** August remains 25/27 file-level handoffs; Run04 stays open because Gilli/Pebble lacks date/channel/stable identity. Main HQ remains 14/47 file-level handoffs; base candidate inventory is 15/16 reader-covered with Gabu Health Mafia held. Distinct accepted A/B remainder remains `unknown_not_certified_not_zero` on both families. Do not mark either family exhausted or consumed.
- **MAIN surface:** no new MAIN reader prose this run; Nobu and Mugen pages were already present and live on exact production commit `e544a7851328cbac0f3a8ce93d51180e7753b054`, run `46706010708`, job `142852214659`.
- **Consumed SHAs:** unchanged for August, Main HQ, Club-only 2021–2026 and Club-only 2020–2026; all were already consumed through their current HEADs. Birthday remains null pending its full recovery baseline.



## Run 372 — Photo Submissions: Anthos's setup work in the Cast story (2026-12-01)

- **Census:** MAIN census persisted first: 138 repository branches, 30 matching miner refs (26 `archive-miner/*`, 4 `archive-miner-*`), no new or missing refs. No miner branch was merged.
- **Primary intake:** `archive-miner-photo-submissions-2021` at HEAD / consumed SHA `d45d441feca0110e9495f49b13df9666982bb45c`. Read checkpoint first, then the cumulative `site-candidates.md` and `site-candidates-hourly.md`, branch integration state, October 30 exhaustion handoff/audit, the launch-genealogy candidate, and receipt index. No raw archive was re-mined; the branch head did not advance.
- **Accepted candidate repaired:** `site-candidates-hourly.md#Ren and Anthos have a tiny repeat assembly line` and `#Anthos keeps turning the formatting into an actual launch sequence`. Receipts: `796489628907208704`, `796493388856688670`, `796495347044057098`, `810917283755982878`, `810917505274347530`, `854028905735520266`, `854028993870954508`, `854029437342056510`. The WIKI dossier already carried the structured claim and MAIN `src/content/people/anthos.md` / `ren.md` already carried the person-level chronology. The missing layer was the visible WIKI Cast paragraph.
- **WIKI reader repair:** expanded the existing Photo Submissions paragraph in `src/data/character-biographies-anthos.ts`. Anthos's January 6 Example Photos → Ren Example Photos → Official Submissions handoff, the February 15 repeat, the March FLOWERS one-notice opening, and the June STALKER example-pack launch now read as how she actually kept the contest moving. No new Episode, no formal Photoshoot title, no image description, and no unsupported maker/captor/featured credit.
- **WIKI verification:** reader commit `fc473615046a14fd0d458cda195e4d2d3babd16a`; Astro build run `46711906578` / job `142873378750`: SUCCESS. Pages run `46711906385`: build job `142873496991`, deploy job `142873875499`, report job `142874110261`: all SUCCESS. Production status target is `https://bossmugen.github.io/underlords-wiki/`. Artifact `15523796509`, SHA-256 `26d431d37e31ffdc07ad951592477fb9c47d7f27ea0c2faaef2b08d9b7ae4a4b`; 670 HTML pages and 26,473 relative internal hrefs. Inspected `characters/anthos/index.html`; all five new narrative markers are present.
- **MAIN:** no reader page changed; the existing Anthos and Ren biographies already carry the scene. MAIN current reader production commit `eac8ee92ac924b96deb313db40dd879c567f9160`, production run `46709424835` / job `142864516654`: SUCCESS. Current MAIN master `b6a5bc1a9706e4ccbb9c5cc031aab76ece365512` is two metadata-only commits ahead of that live reader commit; compare shows only `archive-intake/INTEGRATOR_BRANCH_STATE.json` changed.
- **Dedupe / holds:** the Jan/Feb handoff is one shared evidence family already present on MAIN and in Ren's WIKI narrative; this adds Anthos's side to her own Cast story, not a second Episode. The winner→poster bridge, missing parents `835940038549569627` / `872535327926009928`, inaccessible media `835598011547516950` / `850373606083919892`, rules/tips exports, Type-X context `897041554089332737`, Mërcy identity/context `907472763281887304`, event-channel audience/visibility, and unsupported media credits remain held.
- **Anti-starvation:** `archive-miner/all-characters-hr-20260828` checkpoint-first Run109 findings/receipts/rabbit-holes/site-candidates/exhaustion ledger/manifest reviewed; no new A/B, and 100/100 checkpoint versus 90 manifest remains unresolved, so its null consumed cursor stays null. Club-Only 2021–2026 checkpoint, findings, receipt index, deep findings/receipts, rabbit-holes, site candidates and manifest re-read at consumed HEAD; eleven locked A/B remain with their separate owner and target-room retrieval remains source-locality blocked. Club-Only 2020 checkpoint, site candidates, open questions, latest findings/rabbits/people and manifest re-read at consumed HEAD; Danny/Carlene/B-chan and Feli↔Mugs holds remain with the separate 2020 owner, and `.z02–.z07` remain unavailable.
- **Photo family remains open:** 28/28 named candidate files classified; 34/34 cumulative headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B; 2 aggregate handoffs remain open; distinct accepted A/B remainder is still `unknown_not_certified_not_zero`. This reader repair does not close or consume the family.
- **Consumption:** no `last_consumed_sha` advanced. Photo remains consumed through `d45d441f`; Club-Only 2021–2026 through `e45fb11c`; Club-Only 2020 through `ed66714f`; All Characters remains null because the merge-base baseline is incomplete.


### Run 372 verification addendum — metadata guard repair (2026-12-01)

- The first WIKI metadata commit, `1ae47d405390fd0d2b512c3a900f9c4fa76593cc`, triggered Build run `46713203675` and Pages run `46713203742`. Astro compilation itself succeeded, but the repository's integration-ledger guard failed with the exact log: **“Integration ledger entry is missing id, status, or files.”** The new row had `id` and `status` but omitted the required `files` array.
- The ledger-fix descendant `383b5b25c4e06f4e27b1c7e0656254a87b6698ef` added `files: ["src/data/character-biographies-anthos.ts"]` and the Cast route. Build run `46713453681` / job `142878985261`: SUCCESS. Pages run `46713453778`: build/deploy/report jobs `142878984039` / `142879325545` / `142879481594`: all SUCCESS; production status target `https://bossmugen.github.io/underlords-wiki/`.
- Final artifact `15521813679`, SHA-256 `22c863ac4f01957e850c0fd57ecc4baf22c6bc239bf9f11bc71ac3c21897c2f7`; 670 HTML pages. Inspected `characters/anthos/index.html`; all five new narrative markers remain present. The failure was repaired before marking the Cast candidate integrated_verified.


## Run 373 — 2026-12-01 — Main HQ / Nobu–Namo text-only repair

- Source: `archive-miner/main-hq-hourly` at `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`; `site-candidates-2026-08-25-1745.md`, `hourly-findings-2026-08-25-1745.md`, and `receipt-delta-2026-08-25-1745.md`.
- Receipts: Gabu's posted GIF message `1055733525560700948`, attachment `1055733525350994010`, and Nobu's reply `1055909420560830564`.
- MAIN reader repair: the December 2022 `try again` / `Finesse of a comedy duo` exchange is now folded into Nobu's existing Wall/person narrative at `src/content/people/nobu.md`. MAIN content commit `72e302637ff6c327de2dec4011e1fc363801a2fa`; production build/deploy run `46718345683` succeeded. The subsequent MAIN ledger commit `2b3b4570435822921bcf73420c0b8819e46e6579` was also built and live-marker verified by run `46718851049`.
- WIKI reader comparison: the same text-only scene was already present in `src/data/character-biographies-nobu.ts` and `src/data/dossier-snapshots/nobu.md`; no duplicate WIKI prose or extra Episode was added. The WIKI ledger now tracks only the media subcandidate as `source_blocked_uninspected` in `ops/site-integration-ledger.json`, commit `501b36880a82197986aba931b0ff4fa9edd371f8`; Astro build run `46718951832` and Pages preview deploy run `46718951772` succeeded.
- Media boundary: the GIF remains uninspected and unpublished. Gabu is `POSTED BY` only; no `MADE BY`, `CAPTURED BY`, or `FEATURING` inference. Preserve Nobu's lowercase `namo` wording without identifying the second duo member. Upstream parent `1055607409378336778` remains uninspected. No visual description is public.
- The text-only story is reader-covered on both surfaces; only the GIF binary remains source-blocked. No WIKI reader file changed in this run.
- Backlog remains open: Main HQ `14/47` file-level handoffs, accepted A/B remainder unknown/not certified/not zero; August reunion `25/27` central count versus `26/27` branch note, with two visual-only holds. Do not mark either family consumed from this one item.


## Run 374 — BACKROOM Pass49: Mugen's lost-corpse story reaches her Cast page (2026-12-01T18:51:51.515Z)

- **Primary intake:** `archive-miner/backroom-deals-2026-08-24` at HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Read the branch checkpoint first, then Pass49 site candidates, findings, receipts and rabbit holes. Rechecked the current Pass60/61 handoffs and the persistent BACKROOM inventory; no raw archive was re-mined.
- **Candidate:** `site-candidates-pass-49.md#Corpse.Inc`. Receipts: `858064680127037481`, `858064810973724702`, `858064887895687178`, `858065134545928192`. Gabu remembers Ansun and RV losing Mugs' corpse; Ren calls it `the first day of corpse.Inc` and sends `Amber alert LOSE CORPSE`. The original scene/date and game mechanic remain unresolved; Pride's separate lost-body story remains separate.
- **MAIN comparison:** already reader-covered in `src/content/people/mugen.md` and `src/content/records-tropes.json#tropes.corpse-inc`. Current MAIN master/live commit `2b3b4570435822921bcf73420c0b8819e46e6579`; production run `46718851049`, job `142898376777`, exact-master deploy verification SUCCESS. No duplicate MAIN prose.
- **WIKI comparison:** the structured Episode `corpse-inc-mugs-lost-body-2021` already exists. The active Mugen Cast narrative omitted the person-level consequence, and the Mugen dossier lacked a structured link. Added one paragraph to `src/data/character-biographies-run413.ts` inside the existing “Apparently she was scary” section, plus one claim in `src/data/dossier-snapshots/mugen.md` linking to the existing Episode. No new Episode or duplicate full scene.
- **WIKI verification:** pending first Build / Pages run for this reader commit. Ledger entry `backroom-pass49-mugen-cast-corpse-inc-run374` is now `integrated_verified` after the exact-commit Build and Pages deployment succeeded.
- **Anti-starvation:** also reviewed `archive-miner/daycare-2020-2026-hourly` at `8817bf01eb43a2d0553bae20bf8339b76cc2cd5c`: root checkpoint first, then the final 2026-09-22 checkpoint/findings/receipts/people/rabbit-holes/site-candidates and manifest. Quarry is exhausted at its current boundary. Gilli's paid voice-effect tinkering remains a probable Petty Crimes candidate delegated to the Daycare owner; no publication or cursor advance here.
- **BACKROOM debt:** 57/60 file-level handoffs dispositioned; three exact-media holds remain (Cen NightLife/SCARY, Celeana trigger, Tae roach casualty), plus separate Pass36/40 media, unavailable six-file War Room ZIP and Officers Only holds. Distinct accepted A/B remainder remains `unknown_not_certified_not_zero`. Family remains open.
- **Consumption:** no miner branch merged; BACKROOM and Daycare `last_consumed_sha` remain null because their one-time merge-base baselines are still incomplete.
- **WIKI metadata verification:** state/ledger commit `f2710f8083adec24fc285ce4539c96b23f5e23c3` also built and deployed successfully: Build `46720242623` / job `142903366102`; Pages `46720242715` build/deploy/report jobs `142903366572` / `142903891189` / `142904064286`; artifact `15524993649`, SHA-256 `e8abacf22a7bf018d5a8c34f0c39760908333297d0c4c46dfbaa7277feb78046`; 670 pages and 27,151 internal references; production Pages status SUCCESS.
- **Pass49 adjacent candidates:** Zoshaa's direct NintendoShitcube self-ID/Lobby introduction is already integrated on MAIN and WIKI; Laila's Lobby welcome and LOVE → Lonely → Flowers repeat-entry biography is already integrated on MAIN and WIKI (including the WIKI Cast voice repair). Neither was duplicated.



## Run 375 — Photo Submissions publication-debt audit (2026-12-01 19:00Z)

- Branch census: 30 miner refs across the main-site repository (26 archive-miner/*, 4 archive-miner-*); all matching refs are tracked and last_seen_sha was refreshed. Nine branches remain review_overdue; eleven remain explicitly delegated to their other publication owners.
- Primary family: archive-miner-photo-submissions-2021 at d45d441feca0110e9495f49b13df9666982bb45c. Checkpoint-first review plus cross-surface audit of all 28 named candidate files and both cumulative handoffs. The 34 cumulative headings remain dispositioned as 14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, and 1 superseded. There are 0 unrepresented file-level text-safe A/B candidates, but 2 aggregate handoffs remain open and the distinct accepted A/B remainder is still unknown_not_certified_not_zero; do not mark the family exhausted or advance its consumed SHA.
- No reader edit this run: the apparently actionable candidates were already represented. Anayss's Beach example-to-entrant sequence (849378136923832320 / 849378339021520957 / 850859310183088128) is in MAIN /people/anayss and the Photo Submissions event story, plus WIKI Anayss Cast/dossier and beach-example-photos-five-minute-launch-2021. The LEXI/Laila/Miihi LOVE-to-Lonely-to-Flowers sequence is in MAIN event copy and WIKI Cast dossiers. Gilli/Ren's Aug. 1 and Aug. 15 example-photo pairing (871516734203527198 / 871516826079731712 / 876518547826819121 / 876519248116219915) is in the MAIN story and WIKI gilli-ren-august-example-photos-2021. FAMILY's Nov. 15-to-Nov. 20 closure (907316247161614426 / 910066620104310825 / 911677800908472430) is in MAIN and the WIKI Family deadline Episode. LOVE is named by Anthos/Mugen (807324522075652176 / 807911063990566912) in MAIN and WIKI photoshoot-love-theme-announcement-2021. Mugen's July 7 tips-lane reference (862299611249770507) is already in MAIN and WIKI photoshoot-waltz-entrants-become-partners-2021. The Mafia crop/aftershock scene (835940155058946059 / 835981780900642876 / 836029764804149298 / 836029867464065054) is in MAIN and WIKI juicy-cookie-crop-editor-paradox-2021.
- Exact remaining blockers: winner-to-poster bridge 795646309440815114; unrecovered reply parents 835940038549569627 and 872535327926009928; inaccessible original media 835598011547516950 and 850373606083919892; Type-X context 897041554089332737; unresolved Mërcy identity/context 907472763281887304; event-channel audience/visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits. The exact binary and missing-parent dependencies block only those candidates; they do not justify withholding already-safe text candidates, which are covered.
- Additional branch reviews: archive-miner/whiskey-longitudinal-hourly received a checkpoint-first partial anti-starvation review; its 2026-10-30 ShiyaX workshop/500-carton lampshade handoff remains delegated to the Whiskey owner, with the one-time merge-base baseline still incomplete. archive-miner/club-only-2021-2026-hourly and archive-miner-clubonly-2020-hourly were rechecked at their already-consumed heads; their existing source-locality / pinned-artifact / missing-split-media blockers remain, with publication assigned to the separate Club-Only owner.
- MAIN: no reader path changed. Current public reader commit 2b3b4570435822921bcf73420c0b8819e46e6579 passed production run 46718851049 / job 142898376777; 307 pages and 132 public bios were built, Cloudflare deploy succeeded, and the live marker matched the exact commit. Main master subsequently contains intake-only metadata changes; no public src/scripts/public reader change was made in this pass.
- WIKI: no reader path changed. Current main/live Pages commit a5389232c21584d3aa9a01c0f3a4cfee75799341 passed Astro build run 46720645882 / job 142904805877 and Pages deploy run 46720645915 / deploy job 142905201794 / report job 142905419270; preview=false, Pages version exactly matches the commit, artifact 15526693951 (SHA-256 492cd3195028cfe4803777a9ae2773ca7fd894f21c7b622f8dcc9a87a59965e0), production URL https://bossmugen.github.io/underlords-wiki/.
- Consumption: no miner branch was merged. Photo remains consumed through d45d441feca0110e9495f49b13df9666982bb45c; Whiskey remains last_consumed_sha:null because its merge-base review is incomplete; Club-Only 2021 and 2020 remain consumed through e45fb11c9239e236231bb65645dfd0285bc0078b and ed66714f8d2c18f23bbb2b951bf305f0fa913f21. No consumed SHA advanced.
- Surface ownership: no new one-surface-only publication. Existing MAIN story prose and WIKI structured Cast/Episode treatments remain complementary; no duplicate prose was added.


## Run376 — BACKROOM Pass21 Ren/RV food-curiosity verification reconciliation — 2026-12-01T19:20Z

- **Source review:** `archive-miner/backroom-deals-2026-08-24` at HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Read root checkpoint first; then Pass61 checkpoint/findings/receipts/rabbit-holes/people-index/site candidates, Pass50–60 site-candidate handoffs, Pass55/56 findings and receipts, and Pass21 candidate/receipt. The one-time merge-base is `e9d739eeca2bff747c95e3caed707aff40dc25fd`; compare reports 396 commits ahead but returns only 300 changed-file records. The baseline remains incomplete; `last_consumed_sha=null`.
- **Candidate verified:** Pass21 Ren/RV food-curiosity receipt `860707618045296688` is already folded into MAIN `src/content/people/ren.md` and WIKI `src/data/character-biographies-ren.ts` / `src/data/dossier-snapshots/ren.md`. The existing WIKI ledger row `backroom-pass21-ren-watermelon-curiosity-run351` is `integrated_verified`; MAIN ledger row is `INTEGRATED`. The stale rolling-inventory status `pending verification` was corrected to `integrated_verified` in MAIN. No new reader text, Episode, or ledger row was added.
- **MAIN production:** current live reader commit `304a0d187e3f82785049c05e00705c8b0cbc1b1d`; Cloudflare run `46723975910` / job `142916715711` succeeded with exact live marker. MAIN `ren.md` blob `9bce6153558d62aa329e691045f6385700d96c77` is unchanged and contains the curiosity line.
- **WIKI production before this state-only update:** current Pages commit `a348fa764dc0eff8532ee1d533da6b335593254f`; build `46723997872` / job `142916898097`; Pages `46723997898` / deploy `142917191983` / report `142917379565`; all succeeded, `preview=false`. Artifact `15528016474` (`sha256:bb1fb9f6c39c864f3a3e62c7834192efd85abb52098b9d27fb0dbc0d8ee3fa61`) was extracted; `characters/ren/index.html` contains `Is it bad I wanna try it`. The state/report commit `e3665d8d0d3f8a99618307cb7ffead1110307f0c` passed Build Underlords Wiki run `46725362774` / job `142921696974` and Pages run `46725362877` (build job `142921696202`, deploy job `142922045238`, report job `142922276654`), all SUCCESS with `preview=false` and exact `pages_build_version=e3665d8d0f3f8a99618307cb7ffead1110307f0c`. Artifact `15529573053` (SHA-256 `b8b8ab2e9bb68079cf13c0b49a092ca70bd971342afbdcc99d9957d9dedf6392`) was extracted; `characters/ren/index.html` contains the exact quote. This was a metadata-only WIKI state change; no reader path changed.
- **Dedupe / privacy:** Pass59 Kahoot/Nelph, Pass55 Shimoko, Pass60 Side Door, Pass58 Akariel/Zyrcant, Pass57 Yoza, Pass61 Panda/Eos and Candy, and Pass50–52 Rummy/Cen/Gabu remain covered by their canonical owners. Pass53/55/56 Officers Only material remains withheld. Three exact-media holds remain: Cen NightLife/SCARY, Celeana trigger, Tae roach casualty; separate Pass36 IMG_8410, Pass40 Rich image set, unavailable `6 war room.zip`, and unresolved grasshopper / Shame War origins remain held.
- **Additional anti-starvation:** `archive-miner/all-characters-hr-20260828` Run109 was reviewed checkpoint-first through findings, receipts, rabbit-holes, site candidates, exhaustion ledger, and manifest. No new reader candidate. Preserve 100/100 checkpoint/exhaustion versus 90 manifest discrepancy; null consumed cursor remains.
- **Result:** no reader paths changed on either surface; no consumed SHA advanced; no miner branch merged. BACKROOM remains `review_overdue`, open, and unconsumed; accepted A/B remainder remains `unknown_not_certified_not_zero`.


## Run377 — BACKROOM Pass22 Celeana Photoshoot Cast repair — 2026-12-01T19:36Z

- **Source review:** `archive-miner/backroom-deals-2026-08-24` at HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Read the miner root checkpoint, `checkpoint-pass-22.md`, `site-candidates-pass-22.md`, `findings-pass-22.md`, and `receipts-pass-22.md` directly from the miner branch. No raw archive was re-mined.
- **Candidate:** Cele / Celeana's repeated Photoshoot participation, February–October 2021, including her June 18 STALKER caption `just the daily tree climbing to spy on ppl✨👅✨`. Supporting receipt IDs: `808039373513293834`, `820150618211090442`, `834574613669347397`, `843665389116194866`, `851305802828742667`, `855555787966906388`, `896939140321533962`.
- **MAIN comparison:** `src/content/people/celeana.md` already carries the fuller person-first Photoshoot/STALKER treatment. No MAIN reader prose was duplicated.
- **WIKI comparison and repair:** `src/data/dossier-snapshots/cele.md` already had the structured seven-date claim and caption, but `src/data/character-biographies-cele.ts` did not fold the recurring creative behavior into Cele's visible Cast story. Added the person-first section `THE WALL GOT THE SCREAMS; PHOTOSHOOT GOT THE ENTRIES` and added `cele` to `narrativeRequired` in `src/data/character-page-data.ts`. No new Episode or Gallery item; the June 18 image remains uninspected and no visual description or media credits were added.
- **Reader verification:** WIKI reader commit `f50580dd6433b16797d8bc25f6f241a57b236453`. Build Underlords Wiki run `46727867436` / job `142930763815` succeeded. Pages run `46727867062` succeeded: build job `142930875907`, deploy job `142931241812`, report job `142931437320`; `preview=false`, exact `pages_build_version` matched the reader commit. Artifact `15532805609`, SHA-256 `ef90c58b1f7e66916efd5882ec17dbd9e712d76a144ebf024de17d49feda60ad`. Extracted `characters/cele/index.html` and verified the new section and exact caption in built output. Production URL: https://bossmugen.github.io/underlords-wiki/characters/cele/.
- **Ledger:** Added `backroom-pass22-celeana-photoshoot-cast-fold-run377` to `ops/site-integration-ledger.json` as `integrated_verified`. Ledger commit `4340156f44ee2791022dadfd020add8b59b096ba` is metadata-only; the reader content above is already built and deployed.
- **Dedupe / attribution:** This is a Cast-narrative completeness repair to an already accepted candidate, not a new A/B finding or a second event. Preserve Cele/Celeana as one person; repeated creative participation does not create a formal Media/Photoshoot appointment. Do not infer what the uninspected image depicts or assign MADE BY / CAPTURED BY / FEATURING.
- **BACKROOM remains open:** 57/60 file-level handoffs remain dispositioned; 3 exact-media holds remain (Cen NightLife/SCARY, Celeana trigger, Tae roach casualty). Distinct accepted A/B remainder remains `unknown_not_certified_not_zero`. The one-time merge-base baseline remains incomplete (396 commits ahead / compare capped at 300 changed paths); `last_consumed_sha` remains null.
- **Surface ownership:** MAIN was already reader-covered; WIKI received the only reader edit because its dossier was structured but the visible Cast narrative was missing the person-level behavior.


## 2026-12-01 — Run390: Shiki Cast completeness

- Source: `archive-miner/main-hq-hourly` at `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`; `site-candidates-2026-08-25-1145.md#Shiki — the bot interaction menu dogpile` and its checkpoint/findings/receipt delta.
- MAIN: `src/content/people/shiki.md` already contains the scene; the blob matches live production commit `304a0d187e3f82785049c05e00705c8b0cbc1b1d` (run `46723975910`, job `142916715711`). No MAIN prose duplicate.
- WIKI: updated `src/data/character-biographies-shiki.ts` with a compact person-first fold into the existing refusal/conditional story; added `shiki` to the `narrativeRequired` guard in `src/data/character-page-data.ts`.
- WIKI reader commit: `10fadf6bf8300b7f887f1de3a970da3bf599c0a0`. Build `46729919402` succeeded. GitHub Pages deployment `46729919430` succeeded with `preview=false`, `pages_build_version=10fadf6bf8300b7f887f1de3a970da3bf599c0a0`, artifact `15530924386`; built `characters/shiki/index.html` contains the added paragraph, Gilli's `Wyf LMAO`, and Shiki's `im just gonna sit with my party team`.
- Attribution boundary: Gilli's line remains Gilli's; Shiki's party-team line is nearby but not a proven reply to the bot commands. No new Episode or media credit.
- Family remains open: Main HQ 14/47 file-level handoffs remain; accepted A/B remainder is not certified zero. No miner consumed SHA advanced.


## MAIN final verification — Run390

- MAIN publishing commit `98e4da4ba46648184296aced791f0a68a99e1618` is live. Production run `46731424238`, job `142943527689`, completed successfully; Cloudflare's live production marker matched the exact Git commit. Deployment URL: `https://07bb1a1e.underlords.pages.dev`.
- Build verified 306 pages, 307 generated HTML pages, 10,549 internal hrefs, and 132 public person Markdown bodies. Core stories, Illien, Club-Only, archive images, and historical reader-debt checks passed.
- The prior Main failure (run `46728838935`) was fixed in `98e4da4`: WIKI-only `/characters/cele/` was removed from the MAIN Cele ledger row; MAIN retains `/people/celeana/` and WIKI owns `/characters/cele/`.
- Shiki's MAIN reader text was already live at content commit `304a0d187e3f82785049c05e00705c8b0cbc1b1d`; the later `98e4da4` deployment includes the verified cross-surface ledger correction without duplicating prose.


## Branch backlog census — Run390

- **Review-overdue (9):** `archive-miner-photo-submissions-2021`, `archive-miner/all-characters-hr-20260828`, `archive-miner/aug-2026-living-ensemble-hourly`, `archive-miner/backroom-deals-2026-08-24`, `archive-miner/birthdays-pr-vc-deep-2026-08-24-2325`, `archive-miner/daycare-2020-2026-hourly`, `archive-miner/louvre-ai-art-athenaeum-other-games-hourly`, `archive-miner/main-hq-hourly`, `archive-miner/whiskey-longitudinal-hourly`.
- **Delegated publication (11):** `archive-miner-wall-hourly-20260824`, `archive-miner/chat-2026-08-19-1857-a634`, `archive-miner/chat-2026-08-19-2252-pr-slice-character-7f31`, `archive-miner/chat-2026-08-19-2312-b7d4`, `archive-miner/chat-2026-08-24-2252-pr-slice-character`, `archive-miner/chat-pr-handoffs-2026-08-24-2300`, `archive-miner/chat-pr-slice-character-e18c-hourly`, `archive-miner/meems-2020-2025`, `archive-miner/mugen-person-first-20260828-tmp`, `archive-miner/slice-2020-2021-20260824-2325`, `archive-miner/slice-z90-final-2026-08-24-2325`.
- **Null consumed cursor (6):** `archive-miner/all-characters-hr-20260828`, `archive-miner/backroom-deals-2026-08-24`, `archive-miner/birthdays-pr-vc-deep-2026-08-24-2325`, `archive-miner/daycare-2020-2026-hourly`, `archive-miner/louvre-ai-art-athenaeum-other-games-hourly`, `archive-miner/whiskey-longitudinal-hourly`. The All Characters branch received a partial checkpoint-first review only; its null cursor remains open.


## Run391 — Photo Submissions publication-debt recheck (2026-12-01 20:03:55Z)

- **Branch census:** the MAIN repository has 138 branches, including all 30 matching miner refs (26 `archive-miner/*`, 4 `archive-miner-*`). All 30 are tracked; no newly discovered, advanced, or missing refs. Current status buckets: 9 review-overdue, 11 delegated to their publication owners, 9 recovery-reviewed-current, 1 source-blocked-current. Six branches still have incomplete null-cursor baselines.
- **Assigned Photo branch:** read `archive-miner-photo-submissions-2021` directly at `d45d441feca0110e9495f49b13df9666982bb45c`, beginning with `checkpoint.md`. The miner HEAD still equals its consumed cursor; no miner delta. Re-read the two cumulative handoffs, 00:10 dated candidate files and receipt handoff, the 2026-10-30 exhaustion handoff/audit, manifest, and integration state. Mining exhaustion is not integration completion.
- **Newest person candidates reconciled:** `site-candidate-2026-08-27-0010-hamittey-entry-to-flowers.md` (receipts `800632487029112863`, `800632681950871552`, `800632847504769055`, `819966871330750494`) is already represented in MAIN `src/content/people/hamittey.md` and WIKI `src/data/character-biographies-hamittey.ts` / `src/data/dossier-snapshots/hamittey.md`. `site-candidate-2026-08-27-0010-early-repeat-entry-context.md` is already represented across MAIN `lexi.md`, `laila.md`, `miihi.md` and WIKI Cast/dossier owners. Its Lobby/contest receipts are LEXI `798420116374552596`, `798420201569517598`, `798420225716518932`, `798420339910377504`, `798420570072416277`, `805668415489835008`, `811621070733049886`, `818519188774977577`; Laila `800197411184050256`, `800197418440327239`, `800197628763045898`, `805686930972737556`, `812055517882613810`, `818481503155650623`; Miihi `769955396320231434`, `769955774154801173`, `769955847752777728`, `805842449753833482`, `812025598058561578`, `819449931655807026`. No new person paragraph or duplicate Episode was added.
- **Reader comparison:** no MAIN or WIKI reader path changed. The latest WIKI Pages artifact `15534875713` (from main `f599ecabe4185728c4ae8a177080363bfe4012dd`) contains the HamitteY, LEXI, Laila, and Miihi character routes; all four built HTML files were inspected. WIKI Build `46732318792` succeeded and Pages deploy `46732318458` succeeded (build job `142946753379`, deploy job `142947063389`, report job `142947243480`); 670 HTML files in the artifact. The workflow reports its `wiki-preview` status at the public Pages URL `https://bossmugen.github.io/underlords-wiki/`. MAIN live reader commit `98e4da4ba46648184296aced791f0a68a99e1618` passed production run `46731424238` / job `142943527689`; the exact Cloudflare live marker matched that commit.
- **Remaining Photo inventory:** 28/28 named candidate files classified; 34/34 aggregate headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B in that classified set. Two cumulative handoffs remain open and the distinct accepted A/B remainder remains `unknown_not_certified_not_zero`, not zero. Keep the aggregate ledger `pending_publication`; do not declare family exhaustion.
- **Exact holds:** winner-to-poster bridge `795646309440815114`; missing reply parents `835940038549569627` and `872535327926009928`; inaccessible original media `835598011547516950` and `850373606083919892`; Type-X identity/context `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel audience/visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits. The blocked media/parent dependencies do not justify withholding already-covered text.
- **Anti-starvation:** also reviewed `archive-miner/daycare-2020-2026-hourly` checkpoint-first at HEAD `8817bf01eb43a2d0553bae20bf8339b76cc2cd5c`, then its final 2026-09-22 10:02 findings, receipts, people, rabbit-hole and site-candidate handoffs. The Gilli older-account correction is direct; the probable paid voice-effect tinkering (receipt `844392765743431722`) is delegated to the Daycare publication owner. No public change; its merge-base baseline remains incomplete, so `last_consumed_sha` stays null. Club-Only 2021–2026 and Club-Only 2020 checkpoints were rechecked at their current consumed heads `e45fb11c9239e236231bb65645dfd0285bc0078b` and `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`; no new branch delta.
- **Consumption:** no cursor advanced. Photo remains consumed through `d45d441feca0110e9495f49b13df9666982bb45c`; Daycare remains null pending full baseline review; Club-Only cursors unchanged. No miner branch was merged.
- **Surface ownership:** nothing published exclusively to either surface this run. MAIN remains the richer person-story owner; WIKI keeps its structured Cast/dossier treatment. No identical prose was mirrored.



## Run392 — 2026-12-01 — BACKROOM Pass30 Suzi healer-chase Cast repair

- **Source:** `archive-miner/backroom-deals-2026-08-24`, HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Candidate: `archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-30.md#Suzi — healer chase`; supporting handoffs: `checkpoint-pass-30.md`, `findings-pass-30.md`, `receipts-pass-30.md`. Receipt: `696939165996286005` — Nothien: `Suzi sir stop running lemme heal uuuu`.
- **MAIN comparison:** `src/content/people/suzimasu.md` already carries the person-first healer-chase scene and structured claim. Its blob SHA matches the current live MAIN commit `e77a6d8d1416ebffba3aab4010d5f86cf1f078f3`; production run `46733517942` / job `142951040278` succeeded and the live production marker matched the exact commit. No MAIN reader prose duplicated.
- **WIKI gap and repair:** `src/data/dossier-snapshots/suzimasu.md` already had the structured claim and Episode, and the Cast biography already had the multitasking stack. The visible Cast narrative nevertheless omitted Nothien's healer chase. Added one person-first paragraph to the existing `PETTY CRIMES` section in `src/data/character-biographies-suzimasu.ts`. No new Episode or duplicate dossier.
- **WIKI verification:** reader commit `da708c00521f631c5197c50b2b57bf9d40dd3548`; Astro build `46739608588` / job `142972817893` SUCCESS; 670 pages built; `audit:built` passed with 670 HTML files and 27,151 internal references. Exact-commit combined statuses: `wiki-build=success` and `wiki-preview=success` targeting `https://bossmugen.github.io/underlords-wiki/`. The build run exposed no downloadable artifact, so no separate built-HTML grep was possible; the exact source blob at the verified reader commit contains the paragraph.
- **Ledger:** `ops/site-integration-ledger.json` row `backroom-pass30-suzi-healer-chase-cast-repair-run392` is `integrated_verified`. Corrected the older Pass30/31 note: multitasking was already in the Cast intro; the healer chase had been in MAIN and the WIKI dossier/Episode, but not the visible WIKI Cast narrative.
- **BACKROOM remains open:** 57/60 file-level handoffs dispositioned; three exact-media holds remain (Cen NightLife/SCARY, Celeana trigger image, Tae roach-casualty screenshot). Distinct accepted A/B remainder remains `unknown_not_certified_not_zero`. Do not infer family exhaustion or advance its null consumed cursor from this one repair.
- **Consumption:** BACKROOM `last_consumed_sha=null`; no miner branch merged. See MAIN Run392 state/inventory for the full 30-branch census and additional anti-starvation review.


### Run392 verification follow-up — current Pages descendant

- The Run392 WIKI reader commit `da708c00521f631c5197c50b2b57bf9d40dd3548` remains the source commit for the Suzi Cast repair. The current `main` blob for `src/data/character-biographies-suzimasu.ts` is identical to that reader commit and contains `Suzi sir stop running lemme heal uuuu`.
- The Run392 state/ledger descendant `7bceb4d1b1119dd4c6b68c4cc51037ebfaa72c61` passed build `46740350510` / job `142975478194` and `wiki-preview` SUCCESS.
- Current WIKI main descendant at this follow-up is `d07c5fa64bfaa0c7dcc41417b3e6c83411207f95`; build `46740666944` / job `142976614536` SUCCESS and exact-commit `wiki-preview` SUCCESS at `https://bossmugen.github.io/underlords-wiki/`. The exact production Pages artifact was later downloaded and unpacked: artifact `15538225976`, SHA-256 `23a4064e32082db3d55e51db4c028518379e9efdafeff0afad52a930472da9bf`. Its `characters/suzimasu/index.html` contains the exact healer-chase quote in Petty Crimes. Pages run `46740666961` (build job `142976614828`, deploy job `142976970100`, report job `142977153115`) used `preview=false` and `pages_build_version= d07c5fa64bfaa0c7dcc41417b3e6c83411207f95`.
