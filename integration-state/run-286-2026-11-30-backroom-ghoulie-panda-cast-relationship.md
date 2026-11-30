# Run286 — 2026-11-30 — BACKROOM Ghoulie ↔ Panda Cast relationship repair

## Source and reconciliation

- Miner branch: `archive-miner/backroom-deals-2026-08-24`, HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`.
- Intake root: `archive-intake/chat-2026-08-24-backroom-batch-miner/`.
- Read root `checkpoint.md` first, then `checkpoint-pass-27.md`, `findings-pass-27.md`, `receipts-pass-27.md`, `site-candidates-pass-27.md`. Also checked Pass61 checkpoint/findings/receipts/people-index/rabbit-holes/site-candidates for newer accepted material.
- Pass27 receipts: `850529949764419614`, `850530007591026738`, `862431231978766367`, `862431406012629042`, `862431450477494282`, `862431535348449300`, `862431599744385064`. September self-filing callback: `885359004728049695`, `885359019974340638`, `885359256193364009`, `885359294772555817`, `885363732761423932`.

## Reader repair

MAIN already carries the person-first scene in:
- `src/content/people/baby-lyssa.md`
- `src/content/people/panda.md`

No MAIN reader prose was duplicated.

WIKI had the September self-filing Episode and Panda-side dossier claim, but the reciprocal Cast relationship links were missing and Baby Lyssa's dossier did not contain the June/July relationship claim. Updated:
- `src/data/cast.ts`
- `src/data/cast-run1628-backroom-ghoulie-panda.ts` (new)
- `src/data/dossier-snapshots/baby-lyssa.md`
- `src/data/dossier-snapshots/panda.md`

The Cast notes describe the return greeting, kitchen/dishes blame-shift, and September Wall self-filing callback from each person's side. The dossier snapshots now cross-link the people. Also restored a Tofu claim heading whose evidence/date/source/note fields were previously orphaned under the preceding claim; its attachments remain uninspected. No new Episode was added because the existing Wall self-filing Episode remains the canonical event record.

## Verification

- WIKI reader commit: `ef9d8c70943b6bf5cfae596b32330b0603aff6b5`
- Build run: `46486681008`
- Build job: `142088005645`
- Result: SUCCESS. 119 committed dossiers synced (81,986 narrative words + 1,176 receipt claims); site audit passed with two unrelated orphan warnings (`/characters/key`, `/characters/torr`); Astro built 662 pages; built-site audit passed 662 HTML files and 26,833 internal references.
- GitHub statuses on the exact reader commit: `wiki-build=success`, `wiki-preview=success`.
- Pages target: https://bossmugen.github.io/underlords-wiki/
- Separate Pages workflow run/artifact IDs were not surfaced by the available status payload; deployment success is the exact-commit `wiki-preview` status.

## Other branch review

- Daycare branch `archive-miner/daycare-2020-2026-hourly`, HEAD `8817bf01eb43a2d0553bae20bf8339b76cc2cd5c`: root checkpoint and final 2026-09-22 10:02 handoffs reviewed. Gilli's paid voice-effect tinkering remains a probable B-level Petty Crimes candidate delegated to the Daycare owner. The full one-time baseline remains incomplete due the large historical delta/compare cap; no consumed SHA advance, status remains review-overdue.

## Census, holds, and consumption

- Full census: 138 repository refs; 30 miner refs (26 `archive-miner/*`, 4 `archive-miner-*`); 30/30 tracked; 0 new, missing, or advanced heads. Census persisted on MAIN master before deep review.
- BACKROOM: 57/60 file-level handoffs dispositioned; 3 exact-media holds remain: Cen NightLife/SCARY (`896927530597097533`, `900473087999496212`); Celeana trigger (`850499110141558814`, `850498788299636747`); Tae roach-casualty (`870839877246275625`, `870839877002993684`). Separate Pass36 `IMG_8410.png` (`973675315169738804`), unavailable `6 war room.zip`, and Pass53/55/56 Officers Only material remain blocked/withheld.
- 61 numbered passes, 60 candidate files, and 240 headings are not a distinct accepted A/B count. The family-wide remainder remains **unknown / uncertified / not zero**.
- No consumed SHA advanced. BACKROOM and Daycare remain `last_consumed_sha=null`; Club-Only 2021–2026 and 2020 remain at their existing consumed heads. This repair does not consume or exhaust BACKROOM.
