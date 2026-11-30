# Run287 — 2026-11-30 — Main HQ 06:45 Snow self-file narrative repair

## Source and branch review

- Miner branch: `archive-miner/main-hq-hourly`
- Branch HEAD / last_seen / last_consumed: `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c` (already consumed; no branch delta).
- Intake: `archive-intake/main-hq-2022-2026-tail-20260819/`
- Checkpoint was read first, followed by `site-candidates-2026-08-25-0545.md`, `hourly-findings-2026-08-25-0545.md`, `site-candidates-2026-08-25-0645.md`, `hourly-findings-2026-08-25-0645.md`, `receipt-delta-2026-08-25-0645.md`, `open-questions-2026-08-26-0645-delta.md`, `timeline.md`, `open-questions.md`, `manifest.md`, `people.md`, and `integration-state.md`. No root `rabbit-holes.md` or `timeline-candidates.md` exists in this intake; the 06:45 open-question delta was inspected directly.
- The 06:45 handoff is cross-room Wall/Lobby genealogy, not relabeled Main HQ evidence.

## Candidate reconciliation

The 05:45 and 06:45 handoffs were compared with the current MAIN biographies and WIKI Cast narratives/dossiers:

- **Gilli ↔ Spicy Hotpot/Joshx:** identity bridge and five-month Wall callback already appear in MAIN Gilli and WIKI Gilli. The direct reply from Spicy to Gilli's April screenshot is retained; no invented origin for their familiarity.
- **Ansun Wall Fame / Moon lunar omniscience:** already represented on both surfaces; no duplicate.
- **Tofu / Cookie:** the 2021 bee-spam offense, watermelon opinion, and 2024 reciprocal screenshot exchange are already folded into MAIN Tofu/Cookie and WIKI Tofu/Cookie narratives. No duplicate.
- **Snow:** MAIN `src/content/people/snow.md` already told the September 2021 self-file race. WIKI `src/data/dossier-snapshots/snow.md` already had the structured receipt claim, but the visible Cast narrative omitted the scene. This was the only remaining reader gap in this handoff.

### Snow self-file receipts

- Snow `890297461095141456`: `I will just do this myself so Ana and Hami don't`.
- Snow `890297467734724608`: attachment-only post, **POSTED BY Snow**; visual contents, maker and capturer remain uninspected.
- HamitteY `890297649884966923`: true reply to Snow's attachment: `wow you are fast`.

The narrative now describes Snow racing Ana and Hami to the upload button. It does not describe the attachment's pixels or convert the Wall joke into a formal rule.

### Other 06:45 receipts dispositioned

- Spicy/Joshx bridge and Gilli callback: `781708362853122048`, `781708468561379328`, `832127093286502400`, `832127117155893269`, `885373603653251113`, `885376581143519263`, `885376660394881024`, `885376719572320259`.
- Tofu bee-spam: `889693920597004300`, `889693969959755786`, `889693983662542899`, `889693999412178996`, `889694002201362452`, `889694154672701470`, `889694284750671963`.
- Possible same-night Cookie counter-volley: `889702405141311531`, attachment `889702404914806784`, Cookie `889704474707374161`. No stored Reply edge joins this to the bee-spam case; it remains possible same-night escalation, not proven retaliation.
- Tofu watermelon: `860706792131264534`, `860706792831713281`, `860706847329222666`, `860707350436249680`, `860707527230357514`.
- Cookie/Tofu reciprocal 2024 exchange: `1278559244853186580`, `1278559259059159152`, `1279306446026178662`, `1279347674465833000`, `1279347674193334325`, `1279348089039224865`.

The 2021-10-25 blame wording `COOKIE STARTED IT.` (`902342191790305360`) remains context-limited in the source handoff; no private DM contents or missing parent are invented.

## WIKI reader repair

- Updated `src/data/character-biographies-snow.ts`.
- Renamed the existing 2021 section to **“He can forget a command and still get to the evidence first”** and folded the September 22, 2021 Wall self-file race into that existing person-first section. No new event heading or Episode was created.
- No MAIN reader edit: MAIN already had the full lived scene.
- WIKI-only is intentional: WIKI had the dossier claim but not the visible Cast biography layer; MAIN already had the narrative.

## Verification

- Reader commit: `a5a60b5de52f76fabcc0bc031be5c20bc13405d7`.
- Astro build: [46529949586](https://github.com/bossmugen/underlords-wiki/actions/runs/46529949586), job `142240924830` — **SUCCESS**.
- GitHub Pages build/deploy: [46529949402](https://github.com/bossmugen/underlords-wiki/actions/runs/46529949402); build job `142241006185`, deploy job `142241322815`, report job `142241517237` — **SUCCESS**.
- Commit statuses: `wiki-build=success`, `wiki-preview=success`.
- Pages artifact: `15430344032`; public target: https://bossmugen.github.io/underlords-wiki/.
- The Pages workflow run's `head_sha` equals the reader commit. The direct web reader could not fetch the individual Snow URL in this runtime; the exact-commit GitHub Pages deployment status is successful.

## Backlog and consumption

- Main HQ handoff `site-candidates-2026-08-25-0645.md` is now fully dispositioned: existing reader coverage for every other subcandidate, plus this WIKI narrative repair. Main HQ file-level remainder falls from **17/47 to 16/47**. Distinct accepted A/B remainder remains **unknown / not certified / not zero**.
- The earlier 05:45 bee-spam question is resolved by this 06:45 follow-up; no screenshot contents are described.
- August Reunion Run28 Momo/Anansa/Fire Legacy was rechecked and is already integrated. Central inventory remains **25/27** while the branch note says **26/27**; preserve the discrepancy. No new August reader gap was found.
- No miner `last_consumed_sha` advanced. Main HQ and August Reunion remain open; this one-file repair does not close either family.
- Held: raw Main HQ ZIP/transcript bytes are not mounted; Gabu Health Mafia exact speaker/message chain and Mugen/Sye Plutonian exact message ID remain unresolved; Aesh nickname origin remains unresolved; August Gilli media / Pebble identity and other original binaries remain individually source-blocked; Club-Only target-room retrieval remains source-locality blocked.
