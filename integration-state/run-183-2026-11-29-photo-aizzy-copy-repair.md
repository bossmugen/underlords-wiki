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
