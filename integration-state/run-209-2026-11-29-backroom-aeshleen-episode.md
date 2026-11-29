# Integration Run 209 — 2026-11-29
## BACKROOM: Aeshleen's 93-second Wall welcome

### Branch census
- Full MAIN repository census: 138 remote branch refs across two REST pages.
- 30 active miner branches: 26 `archive-miner/*`, 4 `archive-miner-*`; page 2 contained no additional miner refs.
- 21 historical refs remain recorded but absent remotely; 0 new active refs and 0 active SHA mismatches.
- Five active branches remain overdue: `archive-miner/aug-2026-living-ensemble-hourly`, `archive-miner/backroom-deals-2026-08-24`, `archive-miner/main-hq-hourly`, `archive-miner-photo-submissions-2021`, and `archive-miner-qotd-officers-20260824`. No miner branch was merged.

### Assigned BACKROOM material reviewed
- Branch `archive-miner/backroom-deals-2026-08-24`; HEAD / `last_seen_sha` / `last_consumed_sha` remains `9c143a7c146af4fc90de4b258bee1c848a2818a0`.
- Checkpoint-first review of Pass 28, 29, 37, 39, 40, and 58 handoffs: checkpoint, site candidates, findings, receipts, and rabbit holes where present.
- Pass 28 UL greetings and the Mugen/Illien greeting exchange already exist on both readers.
- Pass 29 Bee Movie / Tofu caption material already exists on both readers.
- Pass 39 Rummy's semicolon / acclimatization material already exists in MAIN and WIKI; the exact screenshot remains source-blocked.
- Pass 40 Rich/Ricochet Tumbleweed and entrance-exam material already exists on both readers. The dead-account identity remains unresolved and the attachments are uninspected.
- Pass 58 Akariel's WALTZ/Kahoot/DUSK material is already reader-covered. The Akariel/Zyrcant identity conflict remains held under the hard canon split; the July attachment and DUSK image remain uninspected.
- Pass 37 Snow's `raining nude bush hours` callback already exists on both surfaces. `Ana` is not identified; the original image and incident remain uninspected.
- Pass 37 Aeshleen material was already present in MAIN `src/content/people/aeshleen.md` and WIKI `src/data/dossier-snapshots/aeshleen.md`, but WIKI had no structured Episode.

### Reader repair
- Source candidate: `archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-37.md#Aeshleen / Wall — From Council self-intro to Wall evidence in ~93 seconds`.
- Supporting files: `checkpoint-pass-37.md`, `findings-pass-37.md`, `receipts-pass-37.md`, `rabbit-holes-pass-37.md`.
- Receipts: `835473435022983239`, `835473570783428638`, `835473825474805770`, `835473960783183872`, `835473989060263936`, `835799818898112512`.
- WIKI-only reader path changed: `src/data/integrator-episodes.ts`.
- New Episode: `aeshleen-wall-name-speedrun-2021`, route `/episodes/aeshleen-wall-name-speedrun-2021/`. The Episode uses Aeshleen's own next-day nickname confirmation and preserves the Wall timing; it does not describe the uninspected attachment or date a Staff appointment from exporter roles.
- MAIN reader path checked, no change: `src/content/people/aeshleen.md`. WIKI Cast dossier checked, no change: `src/data/dossier-snapshots/aeshleen.md`.
- WIKI reader commit: `10679f17b4e294668413ea422db75402d7e4ca4a`.
- Astro build run [46271331612](https://github.com/bossmugen/underlords-wiki/actions/runs/46271331612), job `141372693023`: SUCCESS. Built output explicitly includes `/episodes/aeshleen-wall-name-speedrun-2021/index.html`.
- GitHub Pages run [46271331594](https://github.com/bossmugen/underlords-wiki/actions/runs/46271331594): build, deploy, and report jobs `141372693460`, `141372827236`, `141372893602` all SUCCESS. Deploy log says `preview: false`, `pages_build_version=10679f17b4e294668413ea422db75402d7e4ca4a`, and confirms deployment to `https://bossmugen.github.io/underlords-wiki/`.

### Other branch reviews
- `archive-miner/club-only-2021-2026-hourly`: checkpoint, integration state, site candidates, findings, and rabbit holes reviewed at HEAD / consumed `e45fb11c9239e236231bb65645dfd0285bc0078b`. Eleven locked A/B findings retain their canonical owners; later target-room retrieval remains blocked by target-file locality / 2020-biased chunks. No new delta.
- `archive-miner-clubonly-2020-hourly`: checkpoint reviewed at HEAD / consumed `ed66714f8d2c18f23bbb2b951bf305f0fa913f21`. Danny, Carlene, and B-chan remain with their assigned owner; Feli↔Mugs remains unresolved; split siblings `.z02–.z07` remain absent from this intake. No new delta.
- `archive-miner-photo-submissions-2021`: checkpoint, integration state, and cumulative candidate handoffs reviewed at HEAD / consumed `d45d441feca0110e9495f49b13df9666982bb45c`. Quarry remains exhausted at its current boundary; 28/28 named files and 34/34 headings are classified, with two aggregate handoffs open and accepted A/B remainder unknown / not certified / not zero. Its publication family remains with the other integrator; no reader change taken.

### Inventory and consumption
- 60 numbered BACKROOM site-candidate handoff files exist. 44 now have an explicit file-level reference in durable integration state/reporting; 16 remain unreferenced/unreviewed at this accounting pass. The distinct accepted A/B remainder remains unknown / not certified / not zero.
- BACKROOM remains `review_overdue`; this is not a family close or exhaustion claim. Its SHA cursor is unchanged.
- No reviewed miner branch advanced `last_consumed_sha` this run; reviewed branch HEADs already matched their stored consumed SHAs.
- MAIN current master `5b03b175c423ba1afd7a088a05f390cb882df92b` has only archive-intake commits after the latest production reader commit `799886a3c1a808bfd77e905261c08e7c335dafc1`. Production run [46269610515](https://github.com/bossmugen/underlords/actions/runs/46269610515), job `141367354358`, succeeded and confirmed the exact live marker `799886a`; no MAIN reader bytes changed.
- Only WIKI received reader content because MAIN already carried the richer person-first story and WIKI's structured Episode index was the missing surface.
