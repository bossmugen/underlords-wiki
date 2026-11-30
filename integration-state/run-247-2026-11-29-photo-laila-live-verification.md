# Run247 — Photo Submissions: Laila current live verification

**Disposition:** verification repair for an already-integrated WIKI Cast biography; no new A/B finding and no reader-source change in this run.

## Source and reader owner

- Miner branch: `archive-miner-photo-submissions-2021`, HEAD / `last_seen_sha` / `last_consumed_sha`: `d45d441feca0110e9495f49b13df9666982bb45c`.
- Exact candidate: `site-candidate-2026-08-27-0010-early-repeat-entry-context.md`, cross-checked with `people-index-addendum-2026-08-27-0010.md` and `incident-index.md#LOVE-Round`.
- Laila receipts: `800197411184050256`, `800197418440327239`, `805686930972737556`, `812055517882613810`, `818481503155650623`.
- WIKI reader paths created in Run245: `src/data/character-bios-run245-photo-laila.ts`, `src/data/character-page-data.ts`, `src/data/dossier-snapshots/laila.md`.
- MAIN already owns the fuller person-first biography at `src/content/people/laila.md`; no MAIN prose was duplicated.

## Exact current verification

- MAIN production: commit `c1662650386c83b2aaf3eaefe86c971b7d617289`; workflow `46331699895`, job `141562800494`; build emitted `/people/laila/index.html`; Cloudflare live marker matched the exact commit.
- WIKI reader build: run `46331094585`, job `141560871071`; emitted `/characters/laila/index.html`; 657 pages built; built-site audit passed with 657 HTML files and 26,600 internal references.
- WIKI Pages: run `46331094581`, deploy job `141561013234`, report job `141561082626`; `preview=false`; exact `pages_build_version` = `b6c2ef4c61f0184e6f7d9d03e086ea233907bacd`.
- Current WIKI `main` head at verification: `533df18049497e059e382f23c6cdfe0196985c69`. The only commit after the live Pages version changes `INTEGRATION_STATE.md` and adds the Run246 report; no reader files changed. The live reader version therefore remains the verified `b6c2ef4c` build containing Laila.

This closes the prior Run245 exact-Pages-version verification gap. Laila remains `integrated_verified`; no new biography, Episode, identity, role, or media credit was invented.

## Photo family remains open

- 28/28 named candidate files classified.
- 34/34 cumulative headings dispositioned: 14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded.
- 0 unrepresented file-level text-safe A/B candidates in that classified set.
- 2 cumulative handoffs remain open: `site-candidates.md` and `site-candidates-hourly.md`.
- Distinct accepted A/B remainder remains **unknown / not certified / not zero**.
- Remaining holds: January winner→poster bridge `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; inaccessible media `835598011547516950` / `850373606083919892`; Type-X `897041554089332737`; Mërcy `907472763281887304`; event-channel audience/visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits.

No miner consumed SHA advanced. Photo remains `review_overdue / pending_publication`.
