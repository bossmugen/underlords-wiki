# Run 123 — BACKROOM Pass36 Shame War / Tae dossier repair

Date: 2026-11-28

## Source branch and census

- Assigned source: `archive-miner/backroom-deals-2026-08-24`, HEAD / `last_seen_sha` / `last_consumed_sha` = `9c143a7c146af4fc90de4b258bee1c848a2818a0`.
- Read base `checkpoint.md` first, then Pass36 `checkpoint`, `site-candidates`, `findings`, `receipts`, and `rabbit-holes` directly on that branch.
- Full census: 30 active miner refs (26 slash / 4 hyphen), 51 tracked branch identities, 21 historical refs absent remotely, 0 new, 0 stale, 30/30 consumed at HEAD.
- Anti-starvation review: `archive-miner-qotd-officers-20260824` checkpoint read directly; HEAD / consumed SHA remain `c51cd1914f65cb8ae65b850b1d0da85ffccb94ed`. DyingFox material is already integrated; native Officers/Voice source remains blocked. Branch stays overdue.

## WIKI reader changes

- `src/data/integrator-episodes.ts#wall-shame-ranking-war-2022`: extended the existing May 10, 2022 Episode with Tae defending Rummy, Ansun redirecting the room to Whiskey, Ren retrieving older exhibits, and Tae's text-only reaction sequence.
- `src/data/dossier-snapshots/tae.md`: folded the defense/nomination contradiction into Tae's existing Wall dossier. The screenshot itself remains uninspected.
- No duplicate Episode or duplicate Cast identity was created. MAIN carries the richer person-first Tae passage and selected Wall exhibit; WIKI carries the structured sequence and dossier reference.

## Receipts and source boundaries

Pass36 source files: `checkpoint-pass-36.md`, `site-candidates-pass-36.md`, `findings-pass-36.md`, `receipts-pass-36.md`, `rabbit-holes-pass-36.md`.

Receipts: `973669323992346624`, `973669463058681896`, `973670119530188800`, `973670794263674910`, `973671748769812510`, `973671985987063849`, `973672586665947198`, `973673620817719417`, `973675343745536011`, `973675368819089438`, `973675383293608046`, `973675431414874132`, `973675440369729577`, `973676124162895912`. The adjacent `she’s trying her hardest you goofs` line is present in the receipt handoff without a separate ID. Ren's uninspected image-post message is `973675315169738804`.

## Verification

- WIKI commit: `02574e8809e6d7ccfef980abfce0d96fbde385c4`.
- Astro build [46161029799](https://github.com/bossmugen/underlords-wiki/actions/runs/46161029799), job `141028161280`: **success**.
- Pages preview [46161029810](https://github.com/bossmugen/underlords-wiki/actions/runs/46161029810), job `141028161565`: **success**. Both `wiki-build` and `wiki-preview` commit statuses are success; exact Pages build version is `02574e8809e6d7ccfef980abfce0d96fbde385c4`.
- Built output includes `/episodes/wall-shame-ranking-war-2022/` and `/characters/tae/`; 643 HTML files and 25,987 internal references; 118 committed dossiers, 81,886 narrative words and 1,145 receipt claims.
- MAIN companion commit `4bab51d55b4271d8ceb628f40e5d3cf531cdb27a` passed exact production build/deploy/live-marker verification in run [46161027360](https://github.com/bossmugen/underlords/actions/runs/46161027360), job `141028153074`.

## Holds and remaining work

- `IMG_8410.png` (message `973675315169738804`) remains source-blocked and uninspected. No visual description or attribution is made.
- Pass35 Celeana reverse-Marie-Kondo and Tae roach-casualty image candidates remain individually source-blocked; Hami price-mechanic context remains unresolved.
- War Room 2022–2023 raw `6 war room.zip` remains unavailable. No officers-only content was published.
- BACKROOM remains `review_overdue / pending_reconciliation`: 61 passes / 60 site-candidate files / 240 headings; distinct accepted A/B remainder **unknown / not certified / not zero**. No miner consumed SHA advanced.
- Five overdue branches remain: Photo Submissions, QOTD Officers, August Reunion, Backroom, and Main HQ.
