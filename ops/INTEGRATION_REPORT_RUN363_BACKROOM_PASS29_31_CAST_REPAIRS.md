# UL Site + Wiki Integration Report — Run 363

**Date:** 2026-12-01  
**Primary publication family:** BACKROOM  
**Source branch:** `archive-miner/backroom-deals-2026-08-24`  
**Source HEAD:** `9c143a7c146af4fc90de4b258bee1c848a2818a0`

## Branch census

- MAIN census: **30** miner branches (26 slash-style, 4 hyphen-style); 0 newly discovered, 0 advanced, 0 missing.
- Census state was persisted to MAIN before deep review.
- No miner branch was merged or cherry-picked into either publishing branch.

## BACKROOM reader repairs

The main site already carried the person-first scenes. The WIKI's structured claims/Episodes often existed, but the visible Cast biographies were missing the narrative layer. The repairs were WIKI-only to avoid duplicate prose.

| Source candidate | Receipts | WIKI reader paths | Result |
|---|---|---|---|
| Pass 29 Bee Movie callback — `site-candidates-pass-29.md` | `756637602995503224`, `756637608200896617`, `756637634666823771`, `756637649938153505`, `756639925373239378`, `756639945078210611`, `758717478691274804`, `758717489743396904` | `src/data/character-biographies-anthos.ts`; `src/data/integrator-episodes.ts` | Added the Sota-specific six-day callback to Anthos's Cast story; cleaned the existing Episode logline of visible source IDs and uninspected-trigger caveat. No new Episode. |
| Pass 30 Illien schedule + Pass 31 semantic QA — `site-candidates-pass-30.md`, `site-candidates-pass-31.md` | `721831213098205224`, `760571781034672170` | `src/data/character-biographies-illien.ts` | Added the Clash of Swords scheduling credit and the `addicted players` → `obsessive` correction to existing Cast sections. |
| Pass 31 Tumbleweed index — `site-candidates-pass-31.md` | `760564322182103111`, `760564355162308609` | `src/data/character-biographies-anthos.ts` | Folded the pinned `Underlords Organisation Update` list into Anthos's existing Tumbleweed-maintenance read. Joke family/romance labels remain joke labels, not literal relationships. |

### Cross-surface duplicates / holds

- Pass 30 Suzi multitasking/healer material was already represented in the active WIKI Cast bio.
- Pass 31 Illien `alcoholic noodle` and Zoshaa `orb` were already represented.
- Pass 32–34 Panda/Eos, Pride, Crystalia, Noether/Hami, Feli, and Hishiro candidates were already present on their active reader surfaces.
- Pass 31 `silent but deadly` remains a tag with unknown reason; no trait inference was published.
- Feli↔Mugs Tumbleweed remains unresolved; the question is not an answered relationship edge.

## Verification

- **WIKI reader commit:** `f6a939b3536bedaed41c53f4a250e7f7f1809aea`
- **Astro build:** run `46682636076`, job `142767922670` — SUCCESS; 670 HTML pages; built-site audit passed with 27,151 internal references.
- **Pages deployment:** run `46682636015`; build `142767922148`, deploy `142768358953`, report `142768539864` — all SUCCESS; `preview=false`; deployed Pages version exactly matched the reader commit.
- **Current live descendant:** `346a88526fb2a3c65a554814205d00ccbc21b4bd`; build `46683728804`, Pages `46683728733`, all jobs SUCCESS, `preview=false`.
- **Current artifact:** `15508230367`; SHA-256 `732e400931737fefb85405d287df94e3e47def24a691a793b073bde6fde6e90e`. Inspected built Anthos, Illien, and Bee Movie Episode HTML.
- **MAIN existing live commit:** `72d6d85972b2f0b6edd0d3781c043da1da0eb4a0`; Cloudflare production run `46676404286` / job `142745362534` SUCCESS, exact live marker. MAIN Anthos and Illien blobs match this commit.

## Recovery and remaining publication debt

- BACKROOM remains open: **57/60** file-level handoffs dispositioned; **3** exact-media handoffs remain; accepted A/B remainder remains **unknown / not certified / not zero**.
- Run 351's Ren/RV curiosity candidate is already `integrated_verified` in the WIKI ledger and current Pages artifact; the stale MAIN inventory entry is reconciled separately.
- Daycare 2020–2026 was rechecked through its final 2026-09-22 10:02 handoff; no new safe A/B surfaced and the Gilli voice-effect candidate remains delegated.
- Club-Only 2021–2026 and Club-Only 2020 recovery checkpoints were re-read. Their HEADs already equal `last_consumed_sha`; no new delta. The 2020 split archive still lacks `.z02–.z07`, and the Feli↔Mugs pinned Tumbleweed artifact remains unavailable.
- No consumed SHA advanced for BACKROOM or Daycare. Club-Only cursors were already current. No raw archives were re-mined.
