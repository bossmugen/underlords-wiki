# Run460 — Photo Submissions: Han Photoshoot return live verification

Reviewed: 2026-12-02T19:16:30.329Z

## Source and reconciliation

- Assigned miner: `archive-miner-photo-submissions-2021`, HEAD / `last_consumed_sha` `d45d441feca0110e9495f49b13df9666982bb45c`; checkpoint-first review found no branch delta.
- Candidate: `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates.md#Han's one-month retirement remains a clean tiny arc`; supporting `receipt-index.md` entries `878749916485283891`, `910066620104310825`, `917785205962600458`.
- The three messages are one small creative-return beat: Han enters POPSTAR with `Ok lets give it a try`, follows five seconds later with `XD`, says FAMILY will probably be his last submission, then returns for WINTER three weeks later with `still have something left hehe`. This stays inside his existing biography and existing WIKI Episode; no duplicate paragraph or Episode was created.
- MAIN already carries the richer person-first story in `src/content/people/han.md`. WIKI already carries its distinct Cast narrative in `src/data/character-biographies-han.ts`, structured dossier in `src/data/dossier-snapshots/han.md`, and existing Episode `src/data/integrator-episodes.ts#han-photoshoot-one-more-2021`.

## Current production verification

### MAIN — `bossmugen/underlords:master`

- Live reader commit: `0d098ca4096ad956965b10accf558c3a99c2633f`.
- Production workflow: run `46937127137`, job `143661569223`, conclusion SUCCESS; exact live production marker matched the commit.
- Built output includes `/people/han/index.html`; the build verified 133 public person Markdown bodies, 306 generated pages, and 10,563 internal hrefs.
- `src/content/people/han.md` blob `90cc053cf79427011e8131f247b4a33cc93b8276` matches both the live commit and current master at review time.

### WIKI — `bossmugen/underlords-wiki:main`

- Current production Pages build version: `a5b4f5ce864e9f45b74e285974c1d24a002fa3fa`.
- Build run `46939052569`, job `143668329594`, SUCCESS.
- Pages run `46939052431`, deploy job `143668802304`, report job `143669896995`, SUCCESS; `preview=false`; exact Pages build version equals the current main commit.
- Artifact `15639985429`, SHA-256 `968267f2983da501f9b3da302d96c90a004b9d9e64e5f57337a6ad818e0414db`, inspected. It contains 670 HTML pages. `characters/han/index.html` contains both the November 15 probable-last-submission line and December 7 return line, plus the existing Petty Crimes and Media Director material. `episodes/han-photoshoot-one-more-2021/index.html` is also present and contains the same three-week return scene.

## Publication debt and disposition

- No reader-facing source path changed on either surface in this verification refresh; no new fact or Episode was added.
- Candidate inventory remains 28/28 named files and 34/34 cumulative headings dispositioned: 16 reader-covered, 14 workflow-verified, 3 source/provenance-blocked, 1 superseded. There are 0 unrepresented file-level text-safe A/B candidates in the classified set.
- Two aggregate handoffs remain open; the distinct accepted A/B remainder remains `unknown_not_certified_not_zero`, not zero. Do not close the Photo family or advance its consumed SHA.
- Exact holds: winner-to-poster bridge `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; inaccessible Confident Kitten originals `835598011547516950` / `850373606083919892`; Type-X context/media `897041554089332737`; Mërcy identity/context/media `907472763281887304`; `🤳｜ul-photoshoot-event` audience/visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits. The Confident Kitten visual-only row remains source-blocked, not inferred.
- WIKI aggregate row remains `pending_publication`; Confident Kitten media row remains `source_blocked_uninspected`. No WIKI `pending_verification` row was found.
