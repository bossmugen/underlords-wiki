# WIKI Integration Run797 — 2026-11-30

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


## Exact source and publication state

- Source intake: archive-miner-photo-submissions-2021 / archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/
- Candidate handoffs reviewed: checkpoint.md, site-candidates.md, site-candidates-hourly.md, findings.md, receipt-index.md, media-index.md, integration-state.md, integrator-handoff-2026-08-27.md, integrator-handoff-2026-10-30-exhausted.md, open-questions.md, mining-pass-2026-10-30-2230-exhaustion-audit.md.
- Receipt IDs: 894617321711210547 (October 4 NightLife image). April 2 COLORS post IDs were not present in the cumulative handoff; no IDs fabricated.
- Reader paths changed: src/data/character-biographies-ansun.ts; src/data/character-biographies-all.ts; src/data/character-page-data.ts.
- MAIN reader path already covered: src/content/people/ansun.md.
- Reader commit: 4def1f62c9c2c5f96cfae9834e2951594338beb7.
- Build: 46547464342 / job 142301881379, success.
- Pages deploy: 46547464039 / deploy job 142302087533 / report job 142302211585, success; preview=false; pages_build_version 4def1f62c9c2c5f96cfae9834e2951594338beb7; artifact 15440300210; built characters/ansun/index.html contains the new narrative.
- MAIN ledger/live production: commit 9602333f56090f2436c4ec226fcaa1c422c4bdf9; run 46547842065 / job 142303178810 success; exact live marker matched.

The family is still pending_publication. Do not close it or advance the miner cursor until the two aggregate handoffs and the accepted A/B remainder are reconciled.
