# WIKI integration — Run253 — Valantina Cast dossier repair

## Source / deduplication

- Source branch: `archive-miner-photo-submissions-2021`, HEAD / `last_seen_sha` / `last_consumed_sha` `d45d441feca0110e9495f49b13df9666982bb45c`.
- Candidate: `site-candidates.md#Valantina: deadline unclear, submit anyway`.
- Receipts: POPSTAR `879227238904647712`; Gilli revised cutoff `879366584458698843`; Anthos closes round `879411671125352568`; FESTIVAL `888631944601038908`.
- This is a reader-structure repair of an already integrated scene, not a new A/B finding. It is deduplicated against the existing Backroom Pass46 Valantina chronology and Photo Run222 item.

## WIKI reader change

Changed only `src/data/dossier-snapshots/valantina.md`.

- Removed the public-facing archive-report conclusion.
- Added structured Relationships (Mugen, Gabu, Nhou) and Quotes.
- Retained the Episodes table and Gallery / media notes.
- Kept the WIKI reference treatment distinct from MAIN's biography and `Petty Crimes` section.
- Reused existing Episode `popstar-deadline-moved-2021`; no duplicate Episode or cloned MAIN prose.

## Verification

- Reader commit: `ae29296b9d1916b5175057451d903482f6143c1b`.
- Astro build [46346992321](https://github.com/bossmugen/underlords-wiki/actions/runs/46346992321), job `141611492444`: SUCCESS.
- Pages workflow [46346992398](https://github.com/bossmugen/underlords-wiki/actions/runs/46346992398), deploy job `141611637145`: SUCCESS; report job `141611714688`: SUCCESS.
- The Pages workflow ran from the exact reader commit and deployed the artifact to the public GitHub Pages URL. The connector did not expose a separate `pages_build_version` field.

## Family status

Photo remains `pending_publication / review_overdue`, not consumed. Prior accounting remains 28/28 named files classified, 34/34 headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded), 0 unrepresented file-level text-safe A/B, 2 cumulative handoffs open, distinct accepted A/B remainder unknown / not certified / not zero. Original media, missing reply parents, winner→poster, identity/context, audience scope, and media-credit holds remain unchanged.
