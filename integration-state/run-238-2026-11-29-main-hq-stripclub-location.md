# Run238 — 2026-11-29 — Main HQ Stripclub visitor entry in WIKI Domains

## Reader change

WIKI now lists **The Stripclub** as a structured Domain/Location. The card is grounded in Mugen's October 5, 2021 Wall caption about Kitsune's deputy arriving, being greeted by strippers, and handing over a wallet. The wording keeps the joke as UL house fiction—not literal sex work or a real payment.

MAIN already carries the full scene in `src/pages/lore/the-stripclub-was-an-org-chart.astro`, so MAIN was deliberately left unchanged. WIKI's `src/pages/locations.astro` maps the `locations` array from `src/data/wiki.ts`; adding the structured entry was sufficient.

## Source and reconciliation

- Branch: `archive-miner/main-hq-hourly`, HEAD / last_seen / last_consumed `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`.
- Intake: `archive-intake/main-hq-2022-2026-tail-20260819/checkpoint.md`; `site-candidates-2026-08-25-1045.md#Kitsune deputy wallet`; `hourly-findings-2026-08-25-1045.md`; `open-questions-2026-08-25-1045-delta.md`; `receipt-index.md` (no matching row; hourly findings carry the exact receipt metadata).
- Caption receipt: `894874684951248937` (Mugen). Attachment: `894874684779298856`, uninspected. No image content or maker/capturer/featured credit inferred.
- Marian/Eos fake-household and Nobu `nube` / `nubecita` material already appears on both readers. No duplicate copy added.
- WOO/Nobu `TRAITOR` remains an unresolved rabbit; its screenshot is uninspected and the target/cause are not established.

## Verification

- MAIN: existing live production commit `67d2e2ddfc86da590dd4607c7e2bb7467a1443c3`, workflow `46316852517` / job `141515594195`, success. The current master head is a metadata-only descendant; the compare lists only archive-intake paths since production.
- WIKI reader commit: `f211871cf4559e4570be34ea6c5a096805cc83eb`.
- WIKI Astro build: run `46319734749` / job `141524814198`, success.
- WIKI Pages: run `46319734734` / deploy job `141524947112` / report job `141525011752`, success; `preview=false`; exact `pages_build_version=f211871cf4559e4570be34ea6c5a096805cc83eb`.
- Live route: https://bossmugen.github.io/underlords-wiki/locations/#underlords-stripclub

## Backlog and consumption

The 10:45 handoff is now fully dispositioned. Main HQ file-level handoffs decrease from 24 to 23; August Reunion remains 26. Combined remaining handoff files: 49. Distinct accepted A/B remainder remains unknown / not certified / not zero. Neither family is exhausted. No miner consumed SHA advanced because HEAD already equalled last_consumed_sha. Main HQ remains review_overdue / pending_publication for the remaining family backlog.
