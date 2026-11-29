# UL WIKI Integration Run 159 — 2026-11-29 — BACKROOM Pass 1 / Phantom Tutoring

## Branch census and review scope

- Main-site census: 30 active miner refs (26 `archive-miner/*`, 4 `archive-miner-*`), 51 tracked identities total, 21 historical/missing refs, 0 newly discovered active refs.
- Pending review: 0. Pending publication: 4 global items. Backlog: 5. Review-overdue branches: 5.
- Primary source branch: `archive-miner/backroom-deals-2026-08-24`, HEAD / last_seen / last_consumed `9c143a7c146af4fc90de4b258bee1c848a2818a0`.
- The BACKROOM branch had no new commit delta. This was a publication-debt repair from its already-accepted Pass 1 candidate, not a new miner-delta consumption.

## New reader gap repaired

**Mugen and Ansun's Phantom tutoring** was already present in MAIN's person-first Mugen and Ansun biographies and in the WIKI Mugen dossier. The WIKI Ansun dossier did not carry Ansun's side of the relationship, and the WIKI had no structured Episode for the scene.

- Source handoffs, read directly from the miner branch:
  - `archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates.md`
  - `archive-intake/chat-2026-08-24-backroom-batch-miner/findings.md`
  - `archive-intake/chat-2026-08-24-backroom-batch-miner/receipts.md`
- Receipt IDs: `799351580167766064`, `799569136853975040`, `799576291744415744`, `799576321679949824`, `799576366256226311`, `799578319946252288`, `799579695254601778`, `799697262925840385`.
- WIKI reader paths changed:
  - `src/data/integrator-episodes.ts` — added `mugen-ansun-phantom-tutoring-2021`.
  - `src/data/dossier-snapshots/ansun.md` — added Ansun's teaching behavior to the Mugen relationship story, plus a structured claim.
- MAIN reader paths changed: none. `src/content/people/mugen.md` and `src/content/people/ansun.md` already contain the lived story; adding another paragraph there would have duplicated it.
- Surface choice: WIKI-only, because MAIN already had the person-first treatment and WIKI needed the structured Episode and Ansun-side Cast detail.

## Verification

- WIKI reader commit: `1a66fd93e8ab9c2924400003c0179925e6d360f0`.
- Astro build: [run 46225763015](https://github.com/bossmugen/underlords-wiki/actions/runs/46225763015), build job `141230346182` — **SUCCESS**.
- Build command chain: `sync:dossiers` → `audit:site` → `astro build` → `audit:built`.
- Generated route: `/episodes/mugen-ansun-phantom-tutoring-2021/index.html`.
- Built-site audit: **651 HTML files / 26,338 internal references**, passed.
- Existing site-graph warnings: possible orphan pages `/characters/key` and `/characters/torr`; unrelated to this change and non-fatal.
- GitHub Pages deploy: [run 46225762998](https://github.com/bossmugen/underlords-wiki/actions/runs/46225762998), build job `141230405534`, deploy job `141230495982`, report job `141230554103` — all **SUCCESS**.
- Deployment log explicitly set `pages_build_version` to `1a66fd93e8ab9c2924400003c0179925e6d360f0` and reported success at `https://bossmugen.github.io/underlords-wiki/`.
- Local checkout/build was unavailable because the runtime could not resolve `github.com`; GitHub Actions performed the full repository build and built-output audit.

## Dedupe and holds

- The already-integrated Meems, DyingFox, Candy, Panda/Eos, Momo/Anansa, Ren, Yelik, Shiya, Rummy/Cele, Pass 17–31, and Pass 60–61 material was not duplicated.
- Remaining visual/context holds include the ShiyaX in-game `own shiyax` object, Nhou/Yoza WALTZ images and the unidentified duck referent, Suzi's mustard-watermelon tasting, the unrecovered Sewer Ten final poster, and the uninspected Pass 20 image/context.
- Private officers-only material and inaccessible original media remain withheld/source-blocked; no private material or guessed image content was published.
- The BACKROOM family remains open. There are 61 pass handoffs and 60 site-candidate handoff files; the distinct accepted A/B candidate remainder is **unknown / not certified / not zero**. This run closes one concrete WIKI reader gap only.
- No miner `last_consumed_sha` advanced because the reviewed BACKROOM HEAD already equalled its consumed SHA.

## Anti-starvation reviews

- `archive-miner/club-only-2021-2026-hourly`: checkpoint reread first; HEAD / consumed remain `e45fb11c9239e236231bb65645dfd0285bc0078b`. Eleven locked A/B findings retain canonical owners; later target-room retrieval remains blocked by source locality and 2020-biased raw chunks. No raw archive re-mined.
- `archive-miner-qotd-officers-20260824`: both live checkpoints reread first; HEAD / consumed remain `c51cd1914f65cb8ae65b850b1d0da85ffccb94ed`. DyingFox / QOTD material remains with its assigned publication owner; native Officers/Voice ZIP remains source-blocked. No publication ownership change.
- `archive-miner-clubonly-2020-hourly`: all three intake checkpoints reread first; HEAD / consumed remain `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`. Danny, Carlene and B-chan remain thin-profile waiting items; Feli↔Mugs Tumbleweed edge remains unresolved; raw PR/Slice/Character Bible sources are absent from the assigned handoff corpus. No publication ownership change.

## Consumption and remaining work

- BACKROOM `last_seen_sha` / `last_consumed_sha` remain unchanged at `9c143a7c146af4fc90de4b258bee1c848a2818a0`; status remains review-overdue / pending-reconciliation.
- Other reviewed branch SHAs were already consumed; no cursor advance was needed.
- Candidate-level remaining count is not safely certifiable from the current inventory. Keep the family open and continue with the next genuinely missing text-safe person/scene; do not count source-blocked media as a reason to stop processing other candidates.
