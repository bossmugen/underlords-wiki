# WIKI Integration Report — Run346 — BACKROOM recheck

**Date:** 2026-12-01  
**Source:** `archive-miner/backroom-deals-2026-08-24` at `9c143a7c146af4fc90de4b258bee1c848a2818a0`

## Cross-surface disposition

No WIKI reader paths changed in this run.

- Pass54's public Amexistir Lobby story is already represented in the WIKI structured dossier `src/data/dossier-snapshots/amexistir.md`; MAIN's person-first owner is `src/content/people/amexistir.md`. Public receipts checked: `1045051570989039698`, `1045052906908430438`, `1045053067617370112`, `1116785599299465336`, `1116785908373540915`, `1175210259049086986`, `1175234531297595553`. The age intake is not republished; the distinct `ame._.` account remains separate.
- Pass55 Shimoko is already represented in `src/data/dossier-snapshots/shimoko.md` and MAIN `src/content/people/shimoko.md`. Public receipts checked: `837175777647656970`, `837175792260743170`, `837176866535768066`, `837176953839681566`, `837176965944573963`, `837176998501679134`, `837177425271324712`, `842198227088179202`.
- Pass53/54/55/56 Officers Only content remains withheld. No private officer-room or JAG material was copied into Cast dossiers, Episodes, or public relationships.
- Pass57–61 are already integrated/corrected by their canonical owners; Pass52 Gabu's WIKI Cast narrative repair was completed in Run345. No duplicate Cast paragraph or Episode was added.
- Yassr's WIKI dossier `src/data/dossier-snapshots/yassr.md` remains limited to public, period-appropriate material and excludes restricted onboarding/decommissioning discussion.

## Remaining publication debt

BACKROOM remains **57/60** file-level handoffs dispositioned, with **3 exact-media holds** and an accepted A/B remainder of **unknown / not certified / not zero**. The separate Pass36 `IMG_8410.png`, Pass40 Rich dead-account image set, and unavailable `6 war room.zip` remain blocked. The exact public receipt IDs for the three exact-media holds are retained in the MAIN inventory/report; no image content or creator/capturer/featured-person credit is inferred here.

The WIKI integration ledger remains at 103 entries / 42 BACKROOM entries. Its existing source-blocked rows remain separate from the one Photo Submissions aggregate pending-publication row owned by another integrator. No ledger status was falsely advanced.

## Anti-starvation review

`archive-miner/whiskey-longitudinal-hourly` was checkpoint-reviewed as an additional branch. Kiro's 2022-10-01 full Officer promotion is resolved in the root checkpoint; ACORYUIE/Ephxs items remain delegated to the Whiskey owner. Its incomplete archive boundaries remain open. No consumed SHA advanced.

## Verification

- Current WIKI `main` HEAD `ec761f1ca22716a77539bad943f55983f2652527` passed build run **46631055694** / job **142585381961** and Pages workflow **46631055792** (build **142585383243**, deploy **142585657577**, report **142585865394**), all SUCCESS. The delta from prior Pages version `5605a8a9e563eeb98732860185473e601ba66982` contained only `INTEGRATION_STATE.md` and `ops/site-integration-ledger.json`; no reader source changed. Exact Pages build-version output was not exposed by the connector in this run.
- MAIN reader paths were unchanged; exact live reader commit `dc6b0583ca913dbd94099e40ce42c4e6a1bcc049` passed production run **46630603847** / job **142583914840** with exact live-marker success.
- No consumed SHA advanced. BACKROOM remains open and unconsumed.
