# Integrator Run 496 — Snow / Wall screenshot-only Cast repair

Date: 2026-12-03

## Source and reconciliation
- BACKROOM branch: `archive-miner/backroom-deals-2026-08-24`, HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`.
- Read checkpoint first and Pass 20 checkpoint/findings/site-candidates directly on the miner branch.
- Pass 20 adds Snow's Feb. 24, 2021 instruction that Wall is for screenshots and live conversation should move to Whiskey. This was not present in Snow's active Cast tags/quotes before this run.
- The September Lyssa/Marian self-filing scene already has its own MAIN biography coverage; this WIKI repair indexes Snow's channel rule rather than duplicating that scene.

## Reader changes
- Added `src/data/cast-run1638-backroom-snow-wall.ts`: Snow Cast tags for the screenshot-only Wall rule and Whiskey redirect, plus the two exact quotes.
- Wired the overlay in `src/data/cast.ts`.
- Commits: `200608dc7e022b68bdcbfa1861b9f5e3ff0b1e0f`, `8d962c360c311d1e8b7312027b18e07c47897f0f`.
- Build run `47174842223`; Pages preview/deploy run `47174842073`; both pending/in progress at report time. Do not mark deployed until exact-commit build and deploy succeed.

## Surface distinction
MAIN carries the lived biography paragraph; WIKI carries searchable Cast tags/quotes. No duplicate prose.

## Consumption
BACKROOM `last_consumed_sha` remains null. This is a partial candidate-family review, not completion of its one-time baseline or accepted A/B inventory. No miner branch merged and no consumed SHA advanced.
