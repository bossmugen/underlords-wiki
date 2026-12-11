[
  {
    "id": "ul-site-house-flow-2026-09-01",
    "finding": "Approved person-first site flow and UL-native visible taxonomy",
    "source": "Direct owner approval",
    "status": "integrated",
    "integratedDate": "2026-09-01",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/",
      "/characters",
      "/seasons",
      "/rooms",
      "/gallery",
      "/snoop",
      "/other-crimes",
      "/start-here"
    ],
    "files": [
      "src/layouts/WikiLayout.astro",
      "src/pages/index.astro",
      "src/pages/characters/index.astro",
      "src/pages/seasons/index.astro",
      "src/pages/rooms.astro",
      "src/pages/gallery.astro",
      "src/pages/snoop.astro",
      "src/pages/other-crimes.astro",
      "src/pages/start-here.astro"
    ]
  },
  {
    "id": "ul-fast-typing-rule-2026-09-01",
    "finding": "UL typo energy is fast typing and autocorrect betrayal, not poor spelling",
    "source": "Direct owner correction",
    "status": "integrated",
    "integratedDate": "2026-09-01",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/speak-engliah",
      "/gags#spelling-crimes",
      "/we-fucked-up"
    ],
    "files": [
      "src/data/site.ts",
      "src/data/all-content.ts",
      "src/pages/speak-engliah.astro",
      "src/pages/gags.astro",
      "src/pages/we-fucked-up.astro",
      "ops/UL_SITE_LANGUAGE.md"
    ]
  },
  {
    "id": "ul-navigation-safeguards-2026-09-01",
    "finding": "Machine-checkable route, ledger, label, orphan-page, and generated-link audits",
    "source": "Approved site organization safeguards",
    "status": "integrated",
    "integratedDate": "2026-09-01",
    "clearance": "BASEMENT",
    "publicRoutes": [
      "/archive"
    ],
    "files": [
      "scripts/audit-site-graph.mjs",
      "scripts/audit-built-site.mjs",
      "ops/site-integration-ledger.json",
      "ops/CONTENT_CLEARANCE.md",
      "package.json"
    ]
  },
  {
    "id": "backroom-phantom-tutoring-2026-11-29",
    "finding": "Mugen and Ansun's Phantom tutoring — WIKI Episode plus Ansun-side relationship detail; MAIN person stories already covered",
    "source": "archive-miner/backroom-deals-2026-08-24 · archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates.md#Mugen Gets Tutored in Phantom; findings.md; receipts.md",
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/episodes/mugen-ansun-phantom-tutoring-2021",
      "/characters/mugen/",
      "/characters/ansun/"
    ],
    "files": [
      "src/data/integrator-episodes.ts",
      "src/data/dossier-snapshots/ansun.md",
      "src/data/character-biographies-mugen.ts",
      "src/data/character-biographies-ansun.ts"
    ],
    "receiptIds": [
      "799351580167766064",
      "799569136853975040",
      "799576366256226311",
      "799578319946252288",
      "799579695254601778",
      "799576291744415744",
      "799576321679949824",
      "799697262925840385"
    ],
    "mainReaderPaths": [
      "src/content/people/mugen.md",
      "src/content/people/ansun.md"
    ],
    "mainReaderStatus": "already_reader_covered",
    "mainLiveCommit": "b4b8884ad10ee6050766a4e31242cc97fa944c9d",
    "mainProductionRun": 46601066653,
    "wikiReaderPaths": [
      "src/data/character-biographies-mugen.ts",
      "src/data/character-biographies-ansun.ts"
    ],
    "wikiReaderCommit": "ea61c72bd06038ba319dd904583e5d33325c6ca3",
    "wikiBuildRun": 46604080971,
    "wikiBuildJob": 142492302354,
    "wikiPagesRun": 46604081087,
    "wikiPagesDeployJob": 142492586503,
    "wikiPagesReportJob": 142492707353,
    "wikiPagesBuildVersion": "ea61c72bd06038ba319dd904583e5d33325c6ca3",
    "wikiPagesArtifactId": 15464189027,
    "wikiPagesArtifactDigest": "sha256:d8ce3af34aac2177889b271568d228e1aaea60e919d03adab666ac4b0b1d92a6",
    "wikiPagesPreview": false,
    "wikiBuiltPages": 666,
    "wikiBuiltInternalReferences": 26996,
    "wikiBuiltOutputVerified": true,
    "failedAttemptCommit": "f1739021e20da6674ebe54eaed15a778b420e0e2",
    "failedBuildRun": 46603856428,
    "failedBuildJob": 142491528693,
    "failedPreviewRun": 46603856465,
    "failedReason": "Initial reader attempt failed on an unterminated string in both edited TypeScript files; corrected separators in ea61c72 and reran the full build/deploy successfully.",
    "verifiedAt": "2026-12-01T08:08:12Z",
    "notes": "WIKI Cast narratives now fold the tutoring into each person's story: Mugen is willing to be the student and do the homework; Ansun explains patiently, then turns the absurdity into a group joke. Existing Phantom Episode and Ansun dossier remain the structured scene/provenance owners; no duplicate Episode or dossier. MAIN person pages already carried the scene, so MAIN reader files were not changed. Built artifact inspection confirmed the new paragraphs in characters/mugen/index.html and characters/ansun/index.html."
  },
  {
    "id": "backroom-popstar-deadline-moved-2021",
    "finding": "POPSTAR's Aug. 22 cutoff was revised to Aug. 23 before Anthos closed submissions; WIKI already owns the structured Episode",
    "source": "archive-miner/backroom-deals-2026-08-24 · archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-13.md, findings-pass-13.md, receipts-pass-13.md",
    "status": "integrated_verified",
    "integratedDate": "2026-11-29",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/episodes/popstar-deadline-moved-2021"
    ],
    "files": [
      "src/data/integrator-episodes.ts"
    ],
    "wiki_reader_status": "existing_episode_verified_no_reader_change",
    "wiki_reader_commit": "b3327aa6ffc40870b8c2db9c3a6163161ed7c80e",
    "wiki_build_run": 46226123266,
    "wiki_pages_run": 46226123221,
    "wiki_pages_build_version": "b3327aa6ffc40870b8c2db9c3a6163161ed7c80e",
    "main_reader_commit": "2092546245d78fd490bfa55a18d1c73245e5eeeb",
    "main_workflow_run": 46227361405,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "main_live_url": "https://underlords.pages.dev/",
    "verifiedAt": "2026-11-29T05:03:01Z",
    "latest_live_reverification": {
      "checked_at": "2026-12-02T17:45:17Z",
      "pages_build_version": "58a05835d16d0def42e6b9429b995de6140fb368",
      "build_run": 46934135246,
      "build_job": 143650994232,
      "pages_run": 46934135304,
      "pages_deploy_job": 143651117592,
      "pages_report_job": 143651166407,
      "artifact_id": 15636353445,
      "artifact_sha256": "sha256:129114ffe5778c96311581d530cc3e59610bda22b79cc3cc3e1a2418f322962a",
      "preview": false,
      "built_output_inspected": true,
      "route": "/episodes/popstar-deadline-moved-2021/",
      "built_output_path": "episodes/popstar-deadline-moved-2021/index.html",
      "checks": [
        "August 20 warning and August 21 reminder both show August 22 cutoff",
        "August 23 Gilli reminder revises the cutoff to August 23",
        "Anthos closes the round that morning",
        "Valantina's August 22 uncertainty and eight hug reactions are retained"
      ]
    },
    "reverifiedAt": "2026-12-02T17:45:17Z"
  },
  {
    "id": "backroom-ansun-first-shame-cast-fold-2026-11-29",
    "finding": "Ansun's May 2022 first-shame retrospective folded into his WIKI Cast narrative",
    "source": "archive-miner/backroom-deals-2026-08-24 · archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-36.md, findings-pass-36.md, receipts-pass-36.md",
    "source_receipt_ids": [
      "973669323992346624",
      "973669463058681896",
      "973670119530188800",
      "973670794263674910",
      "973676124162895912"
    ],
    "status": "integrated",
    "integratedDate": "2026-11-29",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/ansun"
    ],
    "files": [
      "src/data/character-biographies-ansun.ts"
    ],
    "main_reader_status": "existing_main_bio_verified_no_reader_change",
    "main_reader_path": "src/content/people/ansun.md",
    "wiki_reader_status": "integrated_verified",
    "wiki_reader_commit": "45c4f3b867e02874e2b0f1d1f305a96b2b0e8e0e",
    "wiki_build_run": 46230299714,
    "wiki_build_job": 141244384561,
    "wiki_pages_run": 46230299710,
    "wiki_pages_build_job": 141244384800,
    "wiki_pages_deploy_job": 141244479179,
    "wiki_pages_report_job": 141244543551,
    "wiki_pages_build_version": "45c4f3b867e02874e2b0f1d1f305a96b2b0e8e0e",
    "live_url": "https://bossmugen.github.io/underlords-wiki/",
    "verifiedAt": "2026-11-29T05:43:20Z"
  },
  {
    "id": "photo-persephone-festival-episode-voice-repair-2026-11-29",
    "finding": "Persephone's Festival apology scene re-synthesized in the WIKI Episode logline; existing Cast dossier retained",
    "source": "archive-miner-photo-submissions-2021 · archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-25-1645-persephone-festival-apology.md",
    "source_receipt_ids": [
      "888298487588990997",
      "888298560267886622",
      "818477226198433834"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-29",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/persephone",
      "/episodes/persephone-festival-apology"
    ],
    "files": [
      "src/data/integrator-episodes.ts"
    ],
    "main_reader_status": "existing_main_bio_verified_no_reader_change_by_this_pass",
    "main_reader_path": "src/content/people/persephone.md",
    "main_reader_live_commit": "e4771f5361a09ebdd083c324f392395dd926ad68",
    "wiki_reader_status": "integrated_verified",
    "wiki_reader_commit": "1b42e6c4d0485b26a53f9b22af8bb6189d9dc8d2",
    "wiki_build_run": 46229805002,
    "wiki_build_job": 141242851289,
    "wiki_pages_run": 46229805017,
    "wiki_pages_build_job": 141242851550,
    "wiki_pages_deploy_job": 141242965979,
    "wiki_pages_report_job": 141243030873,
    "wiki_pages_build_version": "1b42e6c4d0485b26a53f9b22af8bb6189d9dc8d2",
    "current_descendant_live_commit": "549e0f944e873d7b953f709d1d4760af265e0d0c",
    "current_descendant_pages_build_version": "549e0f944e873d7b953f709d1d4760af265e0d0c",
    "live_url": "https://bossmugen.github.io/underlords-wiki/",
    "verifiedAt": "2026-12-02T03:59:30Z",
    "note": "Voice repair only; no new Episode, no duplicated biography prose. Image creator/capturer/featured-person remain unassigned.",
    "run404_current_verification": {
      "verified_at": "2026-12-02T00:06:02Z",
      "source_branch": "archive-miner-photo-submissions-2021",
      "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
      "source_candidate": "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-25-1645-persephone-festival-apology.md",
      "receipts": [
        "888298487588990997",
        "888298560267886622",
        "818477226198433834"
      ],
      "current_main_reader_path": "src/content/people/persephone.md",
      "current_wiki_reader_files": [
        "src/data/dossier-snapshots/persephone.md",
        "src/data/integrator-episodes.ts"
      ],
      "current_wiki_commit": "015684aad9ff67179071d93685f4ec3ec3954a06",
      "build_run": 46775685847,
      "build_job": 143100422230,
      "pages_run": 46775685923,
      "pages_deploy_job": 143100871400,
      "pages_report_job": 143100997746,
      "pages_artifact_id": 15554801226,
      "pages_build_version": "015684aad9ff67179071d93685f4ec3ec3954a06",
      "built_output_verified": true,
      "verified_routes": [
        "/characters/persephone/",
        "/episodes/persephone-festival-apology/"
      ],
      "rendered_checks": [
        "Persephone Apologizes to the Art Jury",
        "my submission ^^ sorry if it’s not perfect lol",
        "Seventeen seconds",
        "FLOWERS",
        "FESTIVAL"
      ],
      "no_media_description_or_creator_credit": true,
      "aggregate_photo_family_remains_open": true
    },
    "current_descendant_artifact_id": 15567653475,
    "current_descendant_build_run": 46805763560,
    "current_descendant_pages_run": 46805763570,
    "current_descendant_built_output_verified": true,
    "main_current_live_commit": "0f3c5f9ee0de72d26a8f6cb7fd31d4ea06a49a80",
    "main_current_production_run": 46806334614,
    "main_current_production_job": 143205188409,
    "main_current_live_marker_matched": true,
    "run415_current_verification": {
      "verified_at": "2026-12-02T03:59:30Z",
      "wiki_reader_commit": "549e0f944e873d7b953f709d1d4760af265e0d0c",
      "build_run": 46805763560,
      "build_job": 143203266604,
      "pages_run": 46805763570,
      "pages_build_job": 143203323209,
      "pages_deploy_job": 143203550764,
      "pages_report_job": 143203642366,
      "pages_build_version": "549e0f944e873d7b953f709d1d4760af265e0d0c",
      "preview": false,
      "artifact_id": 15567653475,
      "artifact_sha256": "4c58a3acf726d7175589d4d1555e18408e76c87c549f4fa778c5f6a9c7b0e140",
      "built_output_verified": true,
      "html_pages": 670,
      "internal_references": 27305,
      "verified_routes": [
        "/characters/persephone/",
        "/episodes/persephone-festival-apology/"
      ],
      "rendered_checks": [
        "my submission ^^ sorry if it’s not perfect lol",
        "Seventeen seconds",
        "FLOWERS",
        "FESTIVAL"
      ],
      "main_live_commit": "0f3c5f9ee0de72d26a8f6cb7fd31d4ea06a49a80",
      "main_production_run": 46806334614,
      "main_production_job": 143205188409
    }
  },
  {
    "id": "photo-aizzy-dossier-copy-repair-run183",
    "finding": "Aizzy's WIKI Cast dossier copy separated from MAIN's richer biography; visible anti-fanon wording removed from the summary",
    "source": "archive-miner-photo-submissions-2021 · archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates-hourly.md · “DarkAsrai takes Aizzy to the ferris wheel for Popstar”",
    "source_receipt_ids": [
      "877411249099538502"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-29",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/aizzy",
      "/characters/rose",
      "/episodes/darkasrai-aizzy-popstar-ferris-wheel-2021"
    ],
    "files": [
      "src/data/dossier-snapshots/aizzy.md",
      "src/data/dossier-snapshots/darkasrai.md",
      "src/data/integrator-episodes.ts"
    ],
    "main_reader_status": "existing_person_story_verified_no_change",
    "main_reader_paths": [
      "src/content/people/rose.md",
      "src/content/people/aizzy.md",
      "src/content/people/darkasrai.md"
    ],
    "main_reader_live_commit": "e23142c99db0455125872c7f344272f8529da1dc",
    "wiki_reader_status": "integrated_verified",
    "wiki_reader_commit": "8dc1c8339fcb26e2719d9ca20d395e6e2d43755b",
    "wiki_build_run": 46233311338,
    "wiki_build_job": 141253728113,
    "wiki_pages_run": 46233311340,
    "wiki_pages_build_job": 141253817205,
    "wiki_pages_report_job": 141253867526,
    "wiki_pages_build_version": "8dc1c8339fcb26e2719d9ca20d395e6e2d43755b",
    "live_url": "https://bossmugen.github.io/underlords-wiki/characters/aizzy/",
    "verifiedAt": "2026-12-02T03:59:30Z",
    "note": "Final WIKI copy cleanup removes the visible Source notes section and keeps only the Gallery / media note in reader copy; source receipt, stable account ID, POSTED BY distinction, uninspected-media caveat, and relationship-status boundaries remain in frontmatter claims/antiFanon metadata. No new A/B claim, Episode, Cast row, or image attribution. MAIN already carries the richer person story.\nRun423 current-descendant verification: WIKI artifact 15576991432 from Pages run 46824129472 was extracted and inspected; all three routes contain the ferris-wheel scene/relationship/Episode. Current reader commit a91848e1233250ce9d9a336115d09d4ef31f387b built successfully (46824129466) and deployed preview=false with exact pages_build_version. MAIN Rose/Aizzy/DarkAsrai pages already carry the story and were confirmed in the successful exact-live-marker production commit e23142c / run 46820944705. This refresh adds no reader copy and does not close the aggregate Photo handoffs.",
    "prior_reader_commit": "60b88a65a2f9059075c30515558d918bc6f2d9a7",
    "current_descendant_live_commit": "a91848e1233250ce9d9a336115d09d4ef31f387b",
    "current_descendant_pages_build_version": "a91848e1233250ce9d9a336115d09d4ef31f387b",
    "current_descendant_artifact_id": 15576991432,
    "current_descendant_build_run": 46824129466,
    "current_descendant_pages_run": 46824129472,
    "current_descendant_built_output_verified": true,
    "main_current_live_commit": "0f3c5f9ee0de72d26a8f6cb7fd31d4ea06a49a80",
    "main_current_production_run": 46806334614,
    "main_current_production_job": 143205188409,
    "main_current_live_marker_matched": true,
    "run415_current_verification": {
      "verified_at": "2026-12-02T03:59:30Z",
      "wiki_reader_commit": "549e0f944e873d7b953f709d1d4760af265e0d0c",
      "build_run": 46805763560,
      "build_job": 143203266604,
      "pages_run": 46805763570,
      "pages_build_job": 143203323209,
      "pages_deploy_job": 143203550764,
      "pages_report_job": 143203642366,
      "pages_build_version": "549e0f944e873d7b953f709d1d4760af265e0d0c",
      "preview": false,
      "artifact_id": 15567653475,
      "artifact_sha256": "4c58a3acf726d7175589d4d1555e18408e76c87c549f4fa778c5f6a9c7b0e140",
      "built_output_verified": true,
      "html_pages": 670,
      "internal_references": 27305,
      "verified_routes": [
        "/characters/aizzy/",
        "/episodes/darkasrai-aizzy-popstar-ferris-wheel-2021/"
      ],
      "rendered_checks": [
        "DarkAsrai",
        "ferris wheel",
        "POPSTAR"
      ],
      "main_live_commit": "0f3c5f9ee0de72d26a8f6cb7fd31d4ea06a49a80",
      "main_production_run": 46806334614,
      "main_production_job": 143205188409
    },
    "current_descendant_build_job": 143264860794,
    "current_descendant_pages_build_job": 143264861368,
    "current_descendant_pages_deploy_job": 143265072122,
    "current_descendant_pages_report_job": 143265202462,
    "current_descendant_pages_preview": false,
    "current_descendant_verified_routes": [
      "/characters/darkasrai/",
      "/characters/aizzy/",
      "/episodes/darkasrai-aizzy-popstar-ferris-wheel-2021/"
    ],
    "current_descendant_verified_at": "2026-12-02T06:29:15Z",
    "main_reader_production_run": 46820944705,
    "main_reader_production_job": 143254215161
  },
  {
    "id": "photo-lexi-early-repeat-copy-repair-run196",
    "finding": "LEXI's January 11 Okaa-san / LoliParadise / S8 self-report is now in the visible Cast story as well as the structured dossier; the LOVE→Lonely→Flowers returns remain folded into her person-first narrative.",
    "source": "archive-miner-photo-submissions-2021 · site-candidate-2026-08-27-0010-early-repeat-entry-context.md + site-candidate-2026-08-27-0010-hamittey-entry-to-flowers.md",
    "source_receipt_ids": [
      "798420339910377504",
      "805668415489835008",
      "811621070733049886",
      "818519188774977577",
      "800197411184050256",
      "800197418440327239",
      "805686930972737556",
      "812055517882613810",
      "818481503155650623",
      "769955396320231434",
      "769955774154801173",
      "769955847752777728",
      "805842449753833482",
      "812025598058561578",
      "819449931655807026",
      "800632487029112863",
      "800632681950871552",
      "800632847504769055",
      "819966871330750494",
      "798420116374552596",
      "798420201569517598",
      "798420225716518932",
      "798420570072416277"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/lexi",
      "/characters/laila",
      "/characters/miihi",
      "/characters/hamittey"
    ],
    "files": [
      "src/data/dossier-snapshots/lexi.md",
      "src/data/character-biographies-lexi.ts"
    ],
    "main_reader_status": "integrated_verified_copy_repair_and_file_level_candidate_verification",
    "main_reader_paths": [
      "src/content/people/hamittey.md",
      "src/content/people/lexi.md",
      "src/content/people/laila.md",
      "src/content/people/miihi.md"
    ],
    "main_reader_paths_changed": [
      "src/content/people/lexi.md"
    ],
    "main_reader_commit": "2ddaea4b52a5ba1c5bfa20791453de466dbe9269",
    "main_workflow_run": 46250690062,
    "main_workflow_job": 141308011482,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "main_live_commit": "2ddaea4b52a5ba1c5bfa20791453de466dbe9269",
    "main_live_url": "https://underlords.pages.dev/",
    "wiki_reader_status": "integrated_verified_cast_narrative_status_detail",
    "wiki_reader_paths": [
      "src/data/dossier-snapshots/hamittey.md",
      "src/data/dossier-snapshots/lexi.md",
      "src/data/dossier-snapshots/laila.md",
      "src/data/dossier-snapshots/miihi.md",
      "src/data/character-biographies-lexi.ts"
    ],
    "wiki_reader_paths_changed": [
      "src/data/dossier-snapshots/lexi.md",
      "src/data/character-biographies-lexi.ts"
    ],
    "wiki_reader_commit": "14f6c04bd0d9ad22837e4dd7d47a7380ff81b0fc",
    "wiki_build_run": 46595838168,
    "wiki_build_job": 142464602885,
    "wiki_pages_run": 46595838174,
    "wiki_pages_build_job": 142464603219,
    "wiki_pages_report_job": 142464892209,
    "wiki_pages_build_version": "14f6c04bd0d9ad22837e4dd7d47a7380ff81b0fc",
    "live_url": "https://bossmugen.github.io/underlords-wiki/characters/lexi/",
    "verifiedAt": "2026-12-02T16:55:16Z",
    "note": "The two named candidate files were already represented in reader copy; this run closes their current build/deploy verification and repairs LEXI's visible voice. MAIN remains the fuller biography; WIKI is structured reference. No new factual claim, Episode, role, relationship label, or image attribution. Age remains withheld; LEXI's Jan 11 club/server self-report is not projected into a later membership transition; Laila/Miihi self-ID remains unresolved; affection is not upgraded to romance. Run336: the prior Cast paragraph called LoliParadise only 'another club label'; the January 11 self-report is now stated in the visible narrative as `Okaa-san, LoliParadise, S8`, while the dossier keeps its structured claim. Reader commit 14f6c04bd0d9ad22837e4dd7d47a7380ff81b0fc passed Build 46595838168 and Pages 46595838174; current deployed descendant d084bd03f065a8d49afdaba40ef35afbccf7042a passed Build 46596184702 and Pages 46596184688. Artifact 15461536997 was inspected; characters/lexi/index.html contains the exact paragraph. No new A/B, Episode, age, later club transition, image description, or media credit.",
    "wiki_pages_deploy_job": 142464785923,
    "wiki_pages_artifact_id": 15461367355,
    "wiki_pages_artifact_sha256": "a550d1a360555aaf4659edd976d7cda0bda7b0b0411fc1ff0a53a1f10e54ce73",
    "wiki_pages_preview": false,
    "wiki_built_output_verified": true,
    "wiki_final_deployed_descendant": "d084bd03f065a8d49afdaba40ef35afbccf7042a",
    "wiki_final_build_run": 46596184702,
    "wiki_final_build_job": 142465774927,
    "wiki_final_pages_run": 46596184688,
    "wiki_final_pages_deploy_job": 142466072014,
    "wiki_final_pages_report_job": 142466199773,
    "wiki_final_pages_build_version": "d084bd03f065a8d49afdaba40ef35afbccf7042a",
    "wiki_final_pages_artifact_id": 15461536997,
    "wiki_final_pages_artifact_sha256": "0d06e931f3f559b004e8885f728a9de31ce3992d2e39f7d6171d31c45233d564",
    "wiki_final_pages_preview": false,
    "wiki_final_built_output_verified": true,
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/characters/lexi/",
    "run453": {
      "at": "2026-12-02T16:55:16Z",
      "source_branch": "archive-miner-photo-submissions-2021",
      "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
      "main_live_commit": "54bcc8595bd66fa90cd13153f7b3f6461e8e405c",
      "main_production_run": 46925726381,
      "main_production_job": 143619862848,
      "main_live_marker_matched": true,
      "wiki_reader_commit": "52b3c8459264004041e560f2c79ef0c761a94202",
      "wiki_build_run": 46927521417,
      "wiki_build_job": 143626440468,
      "wiki_pages_run": 46927521419,
      "wiki_pages_deploy_job": 143626706142,
      "wiki_pages_report_job": 143626948796,
      "wiki_pages_build_version": "52b3c8459264004041e560f2c79ef0c761a94202",
      "wiki_pages_preview": false,
      "wiki_artifact_id": 15630264387,
      "wiki_artifact_sha256": "sha256:b1b06f36507c01e4a90968af46987435f2b89892391e15d886be6a05c3e15195",
      "wiki_built_output_verified": true,
      "wiki_built_output_paths": [
        "characters/hamittey/index.html",
        "characters/lexi/index.html",
        "characters/laila/index.html",
        "characters/miihi/index.html"
      ],
      "wiki_built_output_contains": "Okaa-san / LoliParadise / S8 self-report and LOVE / Lonely / Flowers returns",
      "no_reader_paths_changed": true,
      "wiki_built_output_path": "characters/lexi/index.html",
      "classification": "current_live_artifact_revalidation_of_already_integrated_candidate"
    }
  },
  {
    "id": "photo-ansun-nightlife-prelaunch-run197",
    "finding": "Ansun's October 4 NightLife pre-opening image folded into his WIKI visual-preparation story and a searchable Episode",
    "source": "archive-miner-photo-submissions-2021 · archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates.md#Ansun also appears in the NightLife pre-launch image sequence — but keep the yellow tape on it",
    "source_receipt_ids": [
      "894617321711210547"
    ],
    "source_timestamp_notes": [
      "2021-10-04 09:03 — Mugen's known NightLife sample",
      "2021-10-04 09:05 — Ansun posts a blank-caption image",
      "2021-10-04 09:09 — Mugen opens NightLife Magazine"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-29",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/ansun",
      "/episodes/ansun-nightlife-prelaunch-image-2021"
    ],
    "files": [
      "src/data/dossier-snapshots/ansun.md",
      "src/data/integrator-episodes.ts"
    ],
    "main_reader_status": "existing_main_bio_verified_no_change",
    "main_reader_path": "src/content/people/ansun.md",
    "main_reader_commit": "2ddaea4b52a5ba1c5bfa20791453de466dbe9269",
    "main_workflow_run": 46293959062,
    "main_workflow_job": 141443601599,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "main_live_commit": "969fb4030661fb8e93339d415ae9211ea413c116",
    "main_live_url": "https://underlords.pages.dev/",
    "wiki_reader_status": "integrated_verified",
    "wiki_reader_paths_changed": [
      "src/data/dossier-snapshots/ansun.md",
      "src/data/integrator-episodes.ts"
    ],
    "wiki_reader_commit": "944b7f495ebd341694aa32f974ce64c428e15b72",
    "wiki_build_run": 46293862046,
    "wiki_build_job": 141443296902,
    "wiki_pages_run": 46293861961,
    "wiki_pages_build_job": 141315481510,
    "wiki_pages_deploy_job": 141443434738,
    "wiki_pages_report_job": 141443499234,
    "wiki_pages_build_version": "944b7f495ebd341694aa32f974ce64c428e15b72",
    "live_url": "https://bossmugen.github.io/underlords-wiki/",
    "episode_route": "/episodes/ansun-nightlife-prelaunch-image-2021/",
    "verifiedAt": "2026-11-29T18:22:25.055Z",
    "note": "Run222 current-reader verification: MAIN ansun.md and photo-submissions-overrides.ts contain the text-only NightLife pre-opening sequence; WIKI ansun dossier and ansun-nightlife-prelaunch-image-2021 Episode contain the same event as Cast/Episode. The 09:05 POSTED BY Ansun image is placed between Mugen's 09:03 sample and 09:09 opening; likely reference-image role is contextual, not an explicit Example Photos label. No message ID for Ansun's upload was recovered. Original binary uninspected; no maker/capture/featured attribution; not an official entry.",
    "wiki_live_verification": "success_exact_pages_build_version",
    "notes": "\nRun797: this earlier row tracks the structured dossier/Episode for the October 4 NightLife pre-launch image. The visible person-first Cast narrative layer is now folded into src/data/character-biographies-ansun.ts and route resolution is fixed; see photo-ansun-colors-nightlife-cast-narrative-fold-run797. Exact NightLife post receipt 894617321711210547 retained."
  },
  {
    "id": "photo-grimlee-voice-repair-run184",
    "finding": "Grimlee's four-round no-caption participation story is verified on both surfaces; this was a copy-quality repair, not a new scene",
    "source": "archive-miner-photo-submissions-2021 · archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates-hourly.md#Grimlee was quietly in this thing for months",
    "source_receipt_ids": [
      "864030989507624960",
      "872752786582937600",
      "878410496716443678",
      "917748209730875403"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-29",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/grimlee",
      "/episodes/grimlee-four-rounds-no-caption-2021"
    ],
    "files": [
      "src/data/dossier-snapshots/grimlee.md",
      "src/data/integrator-episodes.ts"
    ],
    "main_reader_status": "integrated_verified_copy_repair",
    "main_reader_commit": "f216f71aef362f39ad1bb63d2986bcdaa4fb5189",
    "main_original_workflow_run": 46234836101,
    "main_original_workflow_job": 141258467679,
    "main_live_commit": "2ddaea4b52a5ba1c5bfa20791453de466dbe9269",
    "main_current_workflow_run": 46250690062,
    "main_current_workflow_job": 141308011482,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "main_live_url": "https://underlords.pages.dev/",
    "wiki_reader_commits": [
      "b428f30f5554ade4dcecf5ff347873eeb5bf72fc",
      "82cc1eb880966814cf744ababe8e2b6be9084880"
    ],
    "wiki_original_build_runs": [
      46234837887,
      46234840289
    ],
    "wiki_original_pages_run": 46234840283,
    "wiki_original_pages_build_version": "82cc1eb880966814cf744ababe8e2b6be9084880",
    "wiki_current_live_commit": "b3be5f90ae569119b28637ee29afc4d50da73875",
    "wiki_current_build_run": 46776170181,
    "wiki_current_build_job": 141316514625,
    "wiki_current_pages_run": 46776169922,
    "wiki_current_pages_deploy_job": 141316662532,
    "wiki_current_pages_report_job": 141316725684,
    "wiki_current_pages_build_version": "b3be5f90ae569119b28637ee29afc4d50da73875",
    "wiki_current_verification": "success_exact_pages_build_version",
    "live_url": "https://bossmugen.github.io/underlords-wiki/",
    "verifiedAt": "2026-12-02T03:59:30Z",
    "note": "No new A/B. The current MAIN production deployment contains the earlier Grimlee biography; the current WIKI Pages build contains both the dossier and the four-round Episode. This closes the stale pending_verification inventory item without adding duplicate reader prose.",
    "main_reader_path": "src/content/people/grimlee.md",
    "metadata_validation_failure": {
      "commit": "8d2af4d9607245d3559802a077ef1bfaa6bde196",
      "build_run": 46253780813,
      "pages_run": 46253780806,
      "error": "WIKI audit-site-graph rejected the cross-repository MAIN-only path src/content/people/grimlee.md in the WIKI files array."
    },
    "metadata_validation_fix": "Moved src/content/people/grimlee.md to main_reader_path; WIKI files now list only files present in the WIKI repository.",
    "run404_current_verification": {
      "verified_at": "2026-12-02T00:08:52Z",
      "source_branch": "archive-miner-photo-submissions-2021",
      "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
      "source_candidate": "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates-hourly.md#Grimlee was quietly in this thing for months",
      "receipts": [
        "864030989507624960",
        "872752786582937600",
        "878410496716443678",
        "917748209730875403"
      ],
      "main_reader_path": "src/content/people/grimlee.md",
      "main_live_commit": "35d7af584069969ffcdac75a63e1756127833fbc",
      "main_production_run": 46775805278,
      "main_live_marker_matched": true,
      "wiki_reader_files": [
        "src/data/dossier-snapshots/grimlee.md",
        "src/data/integrator-episodes.ts",
        "src/data/character-biographies-grimlee.ts",
        "src/data/character-page-data.ts"
      ],
      "wiki_current_commit": "b3be5f90ae569119b28637ee29afc4d50da73875",
      "wiki_build_run": 46776170181,
      "wiki_pages_run": 46776169922,
      "wiki_pages_artifact_id": 15555301442,
      "wiki_pages_build_version": "b3be5f90ae569119b28637ee29afc4d50da73875",
      "built_output_verified": true,
      "verified_routes": [
        "/characters/grimlee/",
        "/episodes/grimlee-four-rounds-no-caption-2021/"
      ],
      "rendered_checks": [
        "WALTZ",
        "DUSK TIL DAWN",
        "POPSTAR",
        "WINTER"
      ],
      "no_new_episode_or_duplicate_copy": true
    },
    "wiki_current_artifact_id": 15555301442,
    "wiki_current_built_output_verified": true,
    "wiki_reader_status": "integrated_verified",
    "current_descendant_live_commit": "549e0f944e873d7b953f709d1d4760af265e0d0c",
    "current_descendant_pages_build_version": "549e0f944e873d7b953f709d1d4760af265e0d0c",
    "current_descendant_artifact_id": 15567653475,
    "current_descendant_build_run": 46805763560,
    "current_descendant_pages_run": 46805763570,
    "current_descendant_built_output_verified": true,
    "main_current_live_commit": "0f3c5f9ee0de72d26a8f6cb7fd31d4ea06a49a80",
    "main_current_production_run": 46806334614,
    "main_current_production_job": 143205188409,
    "main_current_live_marker_matched": true,
    "run415_current_verification": {
      "verified_at": "2026-12-02T03:59:30Z",
      "wiki_reader_commit": "549e0f944e873d7b953f709d1d4760af265e0d0c",
      "build_run": 46805763560,
      "build_job": 143203266604,
      "pages_run": 46805763570,
      "pages_build_job": 143203323209,
      "pages_deploy_job": 143203550764,
      "pages_report_job": 143203642366,
      "pages_build_version": "549e0f944e873d7b953f709d1d4760af265e0d0c",
      "preview": false,
      "artifact_id": 15567653475,
      "artifact_sha256": "4c58a3acf726d7175589d4d1555e18408e76c87c549f4fa778c5f6a9c7b0e140",
      "built_output_verified": true,
      "html_pages": 670,
      "internal_references": 27305,
      "verified_routes": [
        "/characters/grimlee/",
        "/episodes/grimlee-four-rounds-no-caption-2021/"
      ],
      "rendered_checks": [
        "WALTZ",
        "DUSK TIL DAWN",
        "POPSTAR",
        "WINTER"
      ],
      "main_live_commit": "0f3c5f9ee0de72d26a8f6cb7fd31d4ea06a49a80",
      "main_production_run": 46806334614,
      "main_production_job": 143205188409
    }
  },
  {
    "id": "backroom-pass22-snow-wall-archivist-bait-2026-11-29",
    "finding": "Snow's October 16, 2020 Wall-archivist bait scene now appears in both the structured self-filing Episode and the person-first WIKI Cast biography; the MAIN Snow draft remains publication: review.",
    "source": "archive-miner/backroom-deals-2026-08-24 · archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-22.md#Snow / Wall; checkpoint-pass-22.md; findings-pass-22.md; receipts-pass-22.md; rabbit-holes-pass-22.md",
    "source_receipt_ids": [
      "766861274872545300",
      "766861682391252992",
      "766861777865932812",
      "766862398890967050",
      "766862463697420308"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/episodes/snow-self-files-wall-shame-2020-2021",
      "/characters/snow/"
    ],
    "files": [
      "src/data/integrator-episodes.ts",
      "src/data/character-biographies-snow.ts"
    ],
    "main_reader_status": "withheld_publication_review",
    "main_reader_path": "src/content/people/snow.md",
    "main_reader_live_commit": null,
    "wiki_reader_status": "integrated_verified",
    "wiki_reader_commit": "d398ee752c305ddacf17646ee4d49439d95f95fc",
    "wiki_build_run": 46578086523,
    "wiki_build_job": 142405510309,
    "wiki_pages_run": 46578086412,
    "wiki_pages_deploy_job": 142405780504,
    "wiki_pages_report_job": 142405867716,
    "wiki_pages_build_version": "d398ee752c305ddacf17646ee4d49439d95f95fc",
    "live_url": "https://bossmugen.github.io/underlords-wiki/",
    "verifiedAt": "2026-12-01T04:52:17.583Z",
    "note": "The WIKI Cast dossier already had the October 16 claim/narrative; this adds the missing dated beat to the structured Episode and extends its date range. MAIN already tells the fuller biography version. Preserve source labels as written; Kuki's identity and Snow's triggering remark remain unresolved. No formal Wall role or image attribution is inferred. Run327: Main HQ 05:45 supplied a corroborating handoff for the same receipt family; the missing WIKI Cast narrative is now in src/data/character-biographies-snow.ts. The existing Episode and dossier claim were not duplicated. MAIN's Snow profile remains publication: review and was not promoted. Pages artifact 15454155558 was inspected; /characters/snow/ contains the new paragraph.",
    "wiki_reader_paths": [
      "src/data/character-biographies-snow.ts"
    ],
    "wiki_pages_build_job": 142405570772,
    "wiki_pages_artifact_id": 15454155558,
    "wiki_pages_artifact_sha256": "8e2a99905ba8512e26b0f12617200fdca6973773d5ca0de3ea051985d004029b",
    "built_output_verified": true,
    "verified_routes": [
      "/characters/snow/"
    ],
    "corroborating_source_handoffs": [
      {
        "source_branch": "archive-miner/main-hq-hourly",
        "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
        "files": [
          "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-0545.md",
          "archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-26-0545.md",
          "archive-intake/main-hq-2022-2026-tail-20260819/receipt-delta-2026-08-26-0545.md"
        ],
        "reviewed_at": "2026-12-01T04:52:17.583Z"
      }
    ]
  },
  {
    "id": "main-hq-snow-jag-public-records-2020-run201",
    "finding": "Snow's August 2020 JAG draft treated Discord Chat, World Chat, and Club Chat as public records, then immediately withdrew the Dragon Raja game-child endangerment charge. WIKI Cast dossier narrative enrichment; MAIN already carries the fuller person-first version.",
    "source": "archive-miner/main-hq-hourly · archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1545.md; hourly-findings-2026-08-25-1545.md; receipt-delta-2026-08-25-1545.md; open-questions-2026-08-25-1545-delta.md",
    "source_receipt_ids": [
      "741453146529857618",
      "741476655830401114"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-12-03",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/snow"
    ],
    "files": [
      "src/data/dossier-snapshots/snow.md",
      "src/data/character-biographies-snow.ts"
    ],
    "main_reader_status": "existing_main_bio_coverage_no_change",
    "main_reader_path": "src/content/people/snow.md",
    "main_reader_commit": "3e4fa59daafbcf33e501cf870d0e4a43352846d5",
    "main_reader_blob_sha": "4d7abc47a72b13e99120f67bd49606eece0ed792",
    "wiki_reader_commit": "d84dddf23b316e45e7955ae25274075267ec7a69",
    "wiki_build_run": 46260452010,
    "wiki_build_job": 141338667897,
    "wiki_build_status": "success",
    "wiki_pages_check": "wiki-preview",
    "wiki_pages_status": "success",
    "wiki_pages_build_version": "d84dddf23b316e45e7955ae25274075267ec7a69",
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/",
    "wiki_live_verification": "success_exact_commit_build_and_wiki_preview_status",
    "verifiedAt": "2026-12-03T12:55:56Z",
    "note": "The original JAG Charge 8 public-record clause is now visible in the active Snow biography, alongside the existing dossier snapshot. Current Pages build/deployment verifies the public character route; MAIN already carried the same clause.",
    "wikiReaderCommit": "4ad53593b4394466c4dfa8fd84bc82993a651bdc",
    "wikiBuildRun": 47110223749,
    "wikiBuildJob": 144267384744,
    "wikiPagesRun": 47110223847,
    "wikiPagesBuildJob": 144267384746,
    "wikiPagesDeployJob": 144267648894,
    "wikiPagesReportJob": 144267787566,
    "wikiPagesBuildVersion": "4ad53593b4394466c4dfa8fd84bc82993a651bdc",
    "wikiPagesArtifactId": 15721751582,
    "wikiPagesArtifactDigest": "sha256:d999a0b04ed19f1d9061289d741f3f2d45e16821799600e99c8ef3b64dbc2a79",
    "wikiPagesPreview": false,
    "wikiBuiltOutputVerified": true,
    "wikiBuiltOutputPath": "characters/snow/index.html",
    "mainReaderPaths": [
      "src/content/people/snow.md"
    ],
    "mainReaderStatus": "already_reader_covered",
    "wikiReaderPaths": [
      "src/data/dossier-snapshots/snow.md",
      "src/data/character-biographies-snow.ts"
    ]
  },
  {
    "id": "photo-ren-seven-date-example-photos-main-bio-run205",
    "finding": "Ren's recurring 2021 Example Photos contribution is represented in the MAIN biography and the WIKI person-first Cast narrative across seven rounds; WIKI keeps the structured dossier claim and August Gilli/Ren Episode as separate reference surfaces.",
    "source": "archive-miner-photo-submissions-2021 · archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates-hourly.md#Ren quietly becomes one of the people keeping the visual brief alive; cross-checked against current WIKI Cast dossier; corroborated by archive-miner/backroom-deals-2026-08-24 · archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-12.md",
    "source_receipt_ids": [
      "796493388856688670",
      "810917283755982878",
      "833465934517501963",
      "841462092493881364",
      "861301163228135434",
      "871516734203527198",
      "871516826079731712",
      "876518547826819121",
      "876519248116219915",
      "876863548733679695"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/people/ren/",
      "/characters/ren",
      "/episodes/gilli-ren-august-example-photos-2021"
    ],
    "files": [
      "src/data/character-biographies-ren.ts",
      "src/data/dossier-snapshots/ren.md"
    ],
    "main_reader_status": "integrated_verified",
    "main_reader_path": "src/content/people/ren.md",
    "main_reader_commit": "f71cabcb0e6c197bb1cb5d67d86114c8fd8cf4d8",
    "main_workflow_run": 46262941539,
    "main_workflow_job": 141346469189,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "main_live_commit": "ccd6b5b79745e01ef05158a0bfb32a0cf1e5946e",
    "main_live_url": "https://underlords.pages.dev/people/ren/",
    "main_build_pages": 303,
    "main_internal_links_verified": 10401,
    "main_public_person_bodies_verified": 130,
    "wiki_reader_status": "integrated_verified_person_first_cast_narrative",
    "wiki_reader_paths_checked": [
      "src/data/character-biographies-ren.ts",
      "src/data/dossier-snapshots/ren.md",
      "src/data/integrator-episodes.ts#gilli-ren-august-example-photos-2021"
    ],
    "wiki_dossier_reader_commit": "4049d6baf7b54ebe64e7cddcf6f16a793cc3bad8",
    "wiki_current_main_head": "1ce2934e545cb38161d9d2b44a9763f981e53fde",
    "wiki_build_run": 46585102749,
    "wiki_pages_run": 46585102794,
    "wiki_pages_build_version": "4049d6baf7b54ebe64e7cddcf6f16a793cc3bad8",
    "verifiedAt": "2026-11-29T12:18:15Z",
    "note": "MAIN src/content/people/ren.md already carries the seven-date story. The prior WIKI dossier claim and Gilli/Ren Episode existed, but the visible person-first Cast narrative omitted the recurring reference work; this repair folds it into character-biographies-ren.ts in distinct WIKI prose and aligns the dossier claim's date span. Backroom Pass12 is a corroborating derivative handoff, not a second evidence family. No new Episode, no formal visual office, and no MADE BY / CAPTURED BY / FEATURING upgrade. Current production Pages version 1ce2934 is a successful descendant build; its artifact contains the updated Ren page.",
    "wiki_ledger_commit": "4a6bf4a4bec48f2465021bcd416d04b3adac45da",
    "wiki_ledger_build_run": 46261914451,
    "wiki_ledger_build_job": 141343287368,
    "wiki_ledger_build_status": "success",
    "wiki_ledger_pages_run": 46261914463,
    "wiki_ledger_pages_status": "cancelled_superseded_by_following_state_commit",
    "wiki_state_commit": "068f992eaf2bd1f98804d72de78888bc6efabbcd",
    "wiki_state_build_run": 46261969782,
    "wiki_state_build_job": 141343466119,
    "wiki_state_pages_run": 46261969809,
    "wiki_state_pages_jobs": [
      141343503256,
      141343638456,
      141343709299
    ],
    "wiki_state_pages_build_version": "068f992eaf2bd1f98804d72de78888bc6efabbcd",
    "wiki_state_verification": "success_exact_pages_build_version",
    "wiki_current_build_run": 46585485671,
    "wiki_current_pages_run": 46585485666,
    "wiki_current_pages_build_version": "1ce2934e545cb38161d9d2b44a9763f981e53fde",
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/characters/ren/",
    "wiki_verified_at": "2026-12-01T05:53:55.496Z",
    "wiki_ledger_pages_jobs": [
      141343381357,
      141343478793
    ],
    "wiki_ledger_metadata_commit": "10970d72f6c1ed751deeb7895b623b7b891ebc82",
    "wiki_ledger_metadata_build_run": 46262502282,
    "wiki_ledger_metadata_build_job": 141345126594,
    "wiki_ledger_metadata_pages_run": 46262502289,
    "wiki_ledger_metadata_pages_jobs": [
      141345126802,
      141345263118,
      141345331517
    ],
    "wiki_ledger_metadata_pages_build_version": "10970d72f6c1ed751deeb7895b623b7b891ebc82",
    "wiki_ledger_metadata_verification": "success_exact_pages_build_version",
    "wiki_state_addendum_commit": "f7ceef71332d586097f6b8978d3617fe2a617ef6",
    "wiki_state_addendum_build_run": 46262868820,
    "wiki_state_addendum_build_job": 141346239028,
    "wiki_state_addendum_pages_run": 46262868817,
    "wiki_state_addendum_pages_jobs": [
      141346281411,
      141346425194,
      141346517314
    ],
    "wiki_state_addendum_pages_build_version": "f7ceef71332d586097f6b8978d3617fe2a617ef6",
    "wiki_state_addendum_verification": "success_exact_pages_build_version",
    "main_reader_followup_commit": "ccd6b5b79745e01ef05158a0bfb32a0cf1e5946e",
    "main_reader_followup_message": "Moved the POSTED BY / SHARED BY boundary out of visible bio prose into the backstage claim note; seven-date story unchanged.",
    "main_reader_followup_workflow_run": 46262941539,
    "main_reader_followup_workflow_job": 141346469189,
    "main_reader_followup_verification": "success_exact_master_build_deploy_live_marker",
    "main_reader_followup_live_commit": "ccd6b5b79745e01ef05158a0bfb32a0cf1e5946e",
    "main_reader_followup_build_pages": 303,
    "main_reader_followup_internal_links_verified": 10401,
    "main_reader_followup_public_person_bodies_verified": 130,
    "main_reader_followup_live_url": "https://underlords.pages.dev/people/ren/",
    "wiki_current_main_head_before_ledger_final_update": "46e5ae8f5dfb6899212f3958c78e1a592039b3af",
    "wiki_reader_commit": "4049d6baf7b54ebe64e7cddcf6f16a793cc3bad8",
    "wiki_build_job": 142428954723,
    "wiki_build_status": "success",
    "wiki_pages_deploy_job": 142429218467,
    "wiki_pages_report_job": 142429316591,
    "wiki_pages_artifact_id": 15456278499,
    "wiki_pages_preview": false,
    "wiki_current_build_job": 142430227947,
    "wiki_current_pages_deploy_job": 142430392459,
    "wiki_current_pages_report_job": 142430494247,
    "wiki_current_pages_artifact_id": 15456019714,
    "wiki_current_pages_preview": false,
    "wiki_current_built_output_verified": true,
    "wiki_current_built_character_pages": 226,
    "wiki_current_built_episode_pages": 416,
    "wiki_current_built_output_checks": [
      "characters/ren/index.html contains seven-date Example Photos narrative",
      "January/February Anthos divider timing retained",
      "shared Gilli/Anthos/Anayss reference lane retained",
      "no formal visual-director role inferred",
      "existing spelling Kahoot narrative retained",
      "dossier date span January 6–August 15, 2021 present"
    ]
  },
  {
    "id": "main-hq-rummy-charcoal-pancake-hearing-run209",
    "finding": "Rummy's November 2022 pancake defense gains Torr's family 'blackened' line and the anonymous mercy reply; WIKI Cast dossier summary and a structured Episode now carry the scene.",
    "source": "archive-miner/main-hq-hourly · archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-0445.md; hourly-findings-2026-08-25-0445.md; open-questions-2026-08-25-0445-delta.md",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-0445.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-25-0445.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/open-questions-2026-08-25-0445-delta.md"
    ],
    "source_receipt_ids": [
      "1038238275141386281",
      "1038321329318920233",
      "1038356553130057738",
      "1038447540544208957",
      "1038462304695615599"
    ],
    "source_post_ids": [
      "1038227442462101635"
    ],
    "source_attachment_ids": [
      "1038227442122375168"
    ],
    "status": "integrated",
    "integratedDate": "2026-11-29",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/rummy",
      "/episodes/rummy-charcoal-pancake-hearing"
    ],
    "files": [
      "src/data/dossier-snapshots/rummy.md",
      "src/data/integrator-episodes.ts"
    ],
    "main_reader_status": "integrated_verified",
    "main_reader_path": "src/content/people/rummy.md",
    "main_reader_commit": "799886a3c1a808bfd77e905261c08e7c335dafc1",
    "main_workflow_run": 46269610515,
    "main_workflow_job": 141367354358,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "main_live_commit": "799886a3c1a808bfd77e905261c08e7c335dafc1",
    "main_live_url": "https://underlords.pages.dev/people/rummy/",
    "main_build_pages": 304,
    "main_internal_links_verified": 10402,
    "wiki_reader_status": "integrated_verified",
    "wiki_reader_paths": [
      "src/data/dossier-snapshots/rummy.md",
      "src/data/integrator-episodes.ts"
    ],
    "wiki_reader_commit": "7450fcffdc718343d8b95efabd8fe0e3ec0bd606",
    "wiki_build_run": 46269814168,
    "wiki_build_job": 141367960562,
    "wiki_pages_run": 46269814170,
    "wiki_pages_deploy_job": 141368136794,
    "wiki_pages_report_job": 141368193284,
    "wiki_pages_build_version": "7450fcffdc718343d8b95efabd8fe0e3ec0bd606",
    "live_url": "https://bossmugen.github.io/underlords-wiki/",
    "verifiedAt": "2026-11-29T13:54:02Z",
    "source_media_status": "source_blocked_uninspected",
    "note": "MAIN folds the food-court scene into Rummy's Petty Crimes and removes the visible archive-narrator sentence from her context-defense section. WIKI keeps the Cast dossier summary and adds a searchable Episode rather than mirroring MAIN prose. Marian is POSTED BY only; her attachment remains uninspected. No maker, capturer, featured-person, or cooked-by claim is assigned. The BLING expansion and existing context-defense rail were already present and were not duplicated.",
    "wiki_episode_id": "rummy-charcoal-pancake-hearing"
  },
  {
    "id": "backroom-pass37-aeshleen-wall-name-speedrun-2026-11-29",
    "finding": "Aeshleen's Council/S9 self-introduction, Mugen's aesh van gogb welcome, and 93-second Wall filing; WIKI Episode fills the structured gap while MAIN biography already carries the person story",
    "source": "archive-miner/backroom-deals-2026-08-24 · archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-37.md",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-37.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-37.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-37.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-37.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/rabbit-holes-pass-37.md"
    ],
    "source_receipt_ids": [
      "835473435022983239",
      "835473570783428638",
      "835473825474805770",
      "835473960783183872",
      "835473989060263936",
      "835799818898112512"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-29",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/episodes/aeshleen-wall-name-speedrun-2021",
      "/characters/aeshleen"
    ],
    "files": [
      "src/data/integrator-episodes.ts"
    ],
    "main_reader_status": "existing_main_person_bio_verified_no_reader_change",
    "main_reader_path": "src/content/people/aeshleen.md",
    "main_reader_sha": "06329548a391eb92b2548b60ef4cd0e8c9605d4f",
    "wiki_reader_status": "integrated_verified",
    "wiki_reader_path": "src/data/integrator-episodes.ts",
    "wiki_reader_commit": "10679f17b4e294668413ea422db75402d7e4ca4a",
    "wiki_build_run": 46271331612,
    "wiki_build_job": 141372693023,
    "wiki_pages_run": 46271331594,
    "wiki_pages_build_job": 141372693460,
    "wiki_pages_deploy_job": 141372827236,
    "wiki_pages_report_job": 141372893602,
    "wiki_pages_build_version": "10679f17b4e294668413ea422db75402d7e4ca4a",
    "live_url": "https://bossmugen.github.io/underlords-wiki/episodes/aeshleen-wall-name-speedrun-2021/",
    "verifiedAt": "2026-11-29T14:11:02Z",
    "note": "MAIN already carries the richer person-first Aeshleen story; WIKI's Cast dossier already carried the scene but had no structured Episode. This adds only the searchable Episode. The Wall attachment remains uninspected; no image content or creator/capturer/featured-person attribution is asserted. The next-day nickname confirmation is included; exact nickname origin remains unresolved. The Council/S9 self-introduction is not used to infer formal Staff appointment chronology."
  },
  {
    "id": "backroom-pass51-52-cen-visitor-photoshoot-profile-run214",
    "family": "BACKROOM",
    "status": "integrated_verified",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-51.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-51.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-51.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-51.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/people-index-pass-51.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-52.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-52.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-52.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-52.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/people-index-pass-52.md"
    ],
    "receipt_ids": [
      "885628704556982332",
      "885628789193838613",
      "885629306565443674",
      "896927530597097533",
      "896927530269966366",
      "900473087999496212",
      "900473087735234560"
    ],
    "main_reader_paths": [
      "src/content/people/ceen.md",
      "src/content/people/gabu.md",
      "src/pages/people/cen.astro"
    ],
    "main_reader_commit": "61f61dbba096fe084de6699c2e4a8537bd35865d",
    "main_reader_status": "integrated_verified",
    "wiki_reader_paths": [
      "src/data/cast-run1625-backroom-cen.ts",
      "src/data/cast.ts",
      "src/data/character-biographies-cen.ts",
      "src/data/character-biographies-all.ts",
      "src/data/dossier-snapshots/ceen.md",
      "src/pages/characters/cen.astro"
    ],
    "wiki_reader_status": "integrated_verified",
    "wiki_reader_commit": "9b14283d381e8b5ba4a71ac2ae38e66fd6b1d61e",
    "source_media_status": "source_blocked_uninspected",
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "wiki_build_verification": "success",
    "wiki_pages_verification": "success_exact_pages_build_version",
    "verified_at": "2026-11-29T15:33:06Z",
    "note": "Cen was absent from both reader Casts. Pass52 corrects Pass51's Dean attribution: Gabu authored both Lobby follow-ups. MAIN adds Cen's compact person story and corrects three Ceen typos in Gabu's existing biography; WIKI adds a structured Cast entry, relationship edge, narrative, and dossier snapshot. The two image attachments remain uninspected; POSTED BY Cen only, no visual description or maker/capturer/featured credits. Run215 verification repair: added the required `files` array to both Run214 ledger entries. The original WIKI build failed at `audit:site` because the two new entries used `source_files` but omitted `files`; no Astro compile error occurred. After schema repair, WIKI Build 46278985336 succeeded and Pages deployment 46278985328 published exact pages_build_version d805d2441c392e35bad2958561b3abb927e7de51. MAIN production run 46278930696 verified exact live commit 2fccd08c56e68cc7fad6e32bbf5eb91f74454223. Run329 canonicalization repair: Cen and Ceen are the same account by stable Discord ID; the current roster's canonical name is Ceen. Text-safe Pass51/52 material remains under Ceen; duplicate Cen records were removed/redirected. Exact NightLife/Scary attachments remain source-blocked and were not visually described.",
    "files": [
      "src/data/cast-run1625-backroom-cen.ts",
      "src/data/cast.ts",
      "src/data/character-biographies-cen.ts",
      "src/data/character-biographies-all.ts",
      "src/data/dossier-snapshots/ceen.md",
      "src/pages/characters/cen.astro"
    ],
    "main_live_commit": "2fccd08c56e68cc7fad6e32bbf5eb91f74454223",
    "main_workflow_run": 46278930696,
    "main_workflow_job": 141396445219,
    "wiki_build_run": 46278985336,
    "wiki_build_job": 141396611118,
    "wiki_pages_run": 46278985328,
    "wiki_pages_deploy_job": 141396731960,
    "wiki_pages_build_version": "d805d2441c392e35bad2958561b3abb927e7de51",
    "canonicalization_repair": {
      "status": "integrated_verified",
      "main_commit": "caef522fe8834be083ad4db7607feff093e1b64e",
      "wiki_commit": "f02c46cc167d46c5e8cd0d8806ff483c93b0627f",
      "changes": [
        "Cen is the 2021 display name for the existing canonical Ceen Staff entry, joined by stable Discord ID 786342670695661599; it is not a second cast member.",
        "MAIN removed the duplicate content record and retained /people/cen as a redirect to /people/ceen; Gabu's narrative now uses Ceen outside the preserved direct quote.",
        "WIKI merges Pass 51/52 material into Ceen, removes the separate Cen Cast card and duplicate dossier, rekeys the person-first narrative to ceen, and retains /characters/cen as a redirect to /characters/ceen."
      ],
      "media_status": "source_blocked_uninspected",
      "media_attachment_ids": [
        "896927530269966366",
        "900473087735234560"
      ],
      "main_workflow_run": 46581117823,
      "main_workflow_job": 142415634398,
      "main_live_verification": "success_exact_live_marker",
      "main_live_url": "https://underlords.pages.dev/",
      "wiki_build_run": 46581452892,
      "wiki_build_job": 142416192196,
      "wiki_build_status": "success",
      "wiki_pages_run": 46581452906,
      "wiki_pages_build_job": 142416767765,
      "wiki_pages_deploy_job": 142416967861,
      "wiki_pages_report_job": 142417056684,
      "wiki_pages_build_version": "f02c46cc167d46c5e8cd0d8806ff483c93b0627f",
      "wiki_pages_artifact_id": 15455177198,
      "wiki_pages_preview": false,
      "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/",
      "verified_at": "2026-12-01T05:14:52Z",
      "failed_attempt": {
        "commit": "98c7aaafba10a7f8e37ac25e2ebd7bafae13e530",
        "build_run": 46581284493,
        "build_job": 142416192196,
        "error": "audit:site found stale ledger path src/data/dossier-snapshots/cen.md after the Ceen consolidation; the current ops ledger points to ceen.md."
      },
      "notes": "The Ceen consolidation is verified on both surfaces. WIKI commit 98c7aa failed only the site-graph ledger check because the old Cen dossier path remained in the ledger; the subsequent f02c46c metadata repair points to the canonical ceen.md dossier. Current WIKI build and Pages deploy succeeded, preview=false, with exact pages_build_version matching the main head. The /characters/cen route remains an intentional redirect to /characters/ceen. NightLife/Scary media remain uninspected and source-blocked."
    }
  },
  {
    "id": "backroom-cen-nightlife-scary-original-media-review",
    "family": "BACKROOM",
    "status": "source_blocked_uninspected",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-51.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-51.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-52.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-52.md"
    ],
    "receipt_ids": [
      "896927530597097533",
      "900473087999496212"
    ],
    "media_attachment_ids": [
      "896927530269966366",
      "900473087735234560"
    ],
    "main_reader_status": "not_published",
    "wiki_reader_status": "not_published",
    "note": "Exact cached images remain uninspected. Keep media enrichment blocked; do not describe pixels or infer maker/capturer/featured subjects.",
    "files": [],
    "attachment_ids": [
      "896927530269966366",
      "900473087735234560"
    ],
    "notes": "Two uncaptioned Cen submissions (NightLife and Scary) remain visually uninspected. POSTED BY Cen only; MADE BY / CAPTURED BY / FEATURING unresolved."
  },
  {
    "id": "backroom-pass23-korea-woohyuk-february-lifeguard-roast",
    "family": "BACKROOM",
    "status": "integrated_verified",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-23.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-23.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-23.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-23.md"
    ],
    "receipt_ids": [
      "R23-03",
      "R23-04",
      "R23-02",
      "862299611249770507",
      "865351719114113045",
      "858155661355122689"
    ],
    "main_reader_paths": [
      "src/content/people/korea-milk.md"
    ],
    "main_reader_commit": "31be68793a6bfcb71e84814b2611cc0571319393",
    "main_reader_status": "integrated_verified",
    "wiki_reader_paths": [
      "src/data/dossier-snapshots/korea.md",
      "src/data/integrator-episodes.ts",
      "src/data/character-biographies-korea.ts"
    ],
    "wiki_reader_commit": "1eb6ed7410e6539fa052dc0051ca05fe7f15c9ef",
    "wiki_reader_status": "integrated_verified",
    "main_live_commit": "31be68793a6bfcb71e84814b2611cc0571319393",
    "main_workflow_run": 46280181633,
    "main_workflow_job": 141400346365,
    "main_live_verification": "success_exact_master_build_deploy_live_commit",
    "main_deployment_url": "https://95fefddc.underlords.pages.dev",
    "wiki_build_run": 47274600123,
    "wiki_build_job": 144845189068,
    "wiki_pages_run": 47274600066,
    "wiki_pages_deploy_job": 144845368658,
    "wiki_pages_build_version": "1eb6ed7410e6539fa052dc0051ca05fe7f15c9ef",
    "wiki_pages_verification": "success_exact_pages_build_version",
    "verified_at": "2026-12-04T05:35:30Z",
    "files": [
      "src/data/dossier-snapshots/korea.md",
      "src/data/integrator-episodes.ts"
    ],
    "note": "Added the missing Feb. 21, 2021 Wall callback: KOREA answers Woohyuk's lifeguard offer with `Coming from captain save a hoe himself~`. Folded it into the existing MAIN Korea/Woohyuk relationship thread and WIKI structured relationship/Episode. June 25 `expose him pls` and July 15 WALTZ were already represented; R23-05 witness-top-up exchange is already in Woohyuk's MAIN/WIKI Petty Crimes and was not duplicated. WALTZ image remains uninspected; no Dark/Light visual assignment, account-authorization claim, romance inference, or image credits. Run505 Cast repair: MAIN Korea/Woohyuk already had the February roast, June Ren summon, and July WALTZ production scene; WIKI dossier/Episode already held structured history, but Cast narrative omitted the earlier relationship runway. Added that contextual sequence to src/data/character-biographies-korea.ts without duplicating the Episode or dossier. Astro build 47274600123/job 144845189068 SUCCESS; GitHub Pages 47274600066 build/deploy/report jobs 144845189210/144845368658/144845471283 SUCCESS, preview=false, exact pages_build_version matches 1eb6ed7410e6539fa052dc0051ca05fe7f15c9ef. Artifact 15813315243 SHA-256 f7e2f1361d19c0e2f6cbb6af85fd57d9e5cc115dba0a4a2110879b3123cfedb5 inspected; characters/korea/index.html contains the new relationship sequence. The WALTZ image remains uninspected; no image interpretation or maker/captor/featured credit.",
    "wiki_pages_report_job": 144845471283,
    "wiki_pages_artifact_id": 15813315243,
    "wiki_pages_artifact_digest": "sha256:f7e2f1361d19c0e2f6cbb6af85fd57d9e5cc115dba0a4a2110879b3123cfedb5",
    "wiki_pages_preview": false,
    "wiki_built_output_verified": true,
    "wiki_built_output_path": "characters/korea/index.html",
    "wiki_built_output_contains": [
      "captain save a hoe himself",
      "expose him pls",
      "force take photos",
      "Dark fairy dances with the Light"
    ]
  },
  {
    "id": "backroom-pass17-mugen-wrong-photo-2026-11-29",
    "finding": "Mugen's wrong-photo admission is now carried by the existing Mafia crop/QC Episode and the visible person-first Cast biography. MAIN already had the person-level read; the earlier WIKI ledger note overstated Cast coverage—the structured dossier and Episode were present, but the Cast narrative was not.",
    "source": "archive-miner/backroom-deals-2026-08-24 · archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-17.md, findings-pass-17.md, receipts-pass-17.md",
    "source_receipt_ids": [
      "836093321813164052"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-29",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/episodes/gilli-anthos-mafia-photoshoot-crop-qc-2021",
      "/characters/mugen"
    ],
    "files": [
      "src/data/integrator-episodes.ts",
      "src/data/character-biographies-mugen.ts"
    ],
    "main_reader_status": "already_reader_covered_no_change",
    "main_reader_paths": [
      "src/content/people/mugen.md"
    ],
    "main_reader_live_commit": "31be68793a6bfcb71e84814b2611cc0571319393",
    "wiki_existing_cast_status": "existing_cast_dossier_verified_no_reader_change",
    "wiki_existing_cast_path": "src/data/dossier-snapshots/mugen.md",
    "wiki_reader_status": "integrated_verified_cast_narrative_and_existing_episode_retained",
    "wiki_reader_commit": "b60444599a5b72bcdc621ad387c2bcc8236d17ad",
    "wiki_build_run": 46708448929,
    "wiki_build_job": 142861001096,
    "wiki_pages_run": 46708448870,
    "wiki_pages_build_job": 142861000520,
    "wiki_pages_deploy_job": 142861443762,
    "wiki_pages_report_job": 142861615259,
    "wiki_pages_build_version": "d64f09508cba2d4bea4ffd4b233f72684f0775fb",
    "live_url": "https://bossmugen.github.io/underlords-wiki/",
    "verifiedAt": "2026-11-29T16:38:59Z",
    "note": "The episode keeps Mugen's wrong-photo admission separate from the crop/editor rule: no evidence says her upload mistake was a crop violation. No image creator/capturer/subject attribution was added.",
    "family": "BACKROOM",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "classification": "person_first_cast_narrative_completeness_repair",
    "source_candidate_file": "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-17.md#Mugen — wrong photo on Mafia closing day",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-17.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-17.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-17.md"
    ],
    "public_routes": [
      "/characters/mugen/"
    ],
    "main_reader_commit": "e544a7851328cbac0f3a8ce93d51180e7753b054",
    "main_reader_blob_sha": "ec3a328f3f2875782114f5e3973cf51e15abb411",
    "main_live_commit": "e544a7851328cbac0f3a8ce93d51180e7753b054",
    "main_production_run": 46706010708,
    "main_production_job": 142852214659,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "main_live_url": "https://0ae6f2b0.underlords.pages.dev",
    "wiki_existing_dossier_path": "src/data/dossier-snapshots/mugen.md",
    "wiki_existing_dossier_status": "structured_claim_present_no_dossier_change",
    "wiki_existing_episode_path": "src/data/integrator-episodes.ts",
    "wiki_existing_episode_status": "existing_mafia_crop_qc_episode_retained_no_duplicate",
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-mugen.ts"
    ],
    "wiki_build_status": "success",
    "wiki_build_pages": 670,
    "wiki_built_internal_references": 27151,
    "wiki_pages_artifact_id": 15519606987,
    "wiki_pages_artifact_sha256": "sha256:677fbd84cb0e1966f0b165b3f974a83aa6571821af8e9924c2ac096dc555a1ae",
    "wiki_pages_preview": false,
    "wiki_built_output_paths": [
      "characters/mugen/index.html"
    ],
    "wiki_built_output_contains": [
      "i posted the wrong photo ;w;",
      "embarrassed hand-raise",
      "same error pile"
    ],
    "wiki_current_live_commit": "d64f09508cba2d4bea4ffd4b233f72684f0775fb",
    "wiki_current_live_build_run": 46708448929,
    "wiki_current_live_pages_run": 46708448870,
    "wiki_current_live_artifact_id": 15519606987,
    "wiki_current_live_artifact_sha256": "sha256:677fbd84cb0e1966f0b165b3f974a83aa6571821af8e9924c2ac096dc555a1ae",
    "wiki_current_live_preview": false,
    "wiki_current_live_built_output_verified": true,
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/characters/mugen/",
    "remaining_candidate_files": {
      "file_handoffs_total": 60,
      "file_handoffs_dispositioned": 57,
      "file_handoffs_remaining": 3,
      "exact_media_holds": 3
    },
    "distinct_accepted_ab_remainder_status": "unknown_not_certified_not_zero",
    "integrated_on": "2026-12-01",
    "verified_at": "2026-12-01T17:54:40Z",
    "notes": "Run370 corrected the earlier Cast-coverage assumption. The existing dossier and Mafia crop/QC Episode were already present; the visible Cast biography lacked the wrong-photo admission. Added one paragraph to the existing “Menace with glitter on it” section. MAIN already carried the person-level scene. No new Episode, duplicate dossier, media description, cause-of-error inference, or authorship/subject credit."
  },
  {
    "id": "backroom-pass09-gilli-mugen-early-care-2026-11-29",
    "finding": "The 2020 practical check-ins are now represented from both people: Gilli's early-care narrative and Mugen's Acts-of-Service / relationship texture. No formal hydration-role origin or handoff is claimed.",
    "source": "archive-miner/backroom-deals-2026-08-24 · site-candidates-pass-09.md, findings-pass-09.md, receipts-pass-09.md",
    "source_receipt_ids": [
      "759669857268006912",
      "759675893282635817",
      "761202459917680661",
      "761202543971532820"
    ],
    "publicRoutes": [
      "/characters/gilli",
      "/characters/mugen"
    ],
    "files": [
      "src/data/character-biographies-gilli.ts",
      "src/data/character-biographies-mugen.ts",
      "src/data/dossier-snapshots/mugen.md"
    ],
    "main_reader_paths": [
      "src/content/people/gilli.md",
      "src/content/people/mugen.md"
    ],
    "status": "integrated",
    "integratedDate": "2026-11-29",
    "clearance": "PUBLIC",
    "wiki_reader_status": "integrated_verified",
    "wiki_reader_commit": "002c86f93f38817ece2fe26c3279d497f672d15c",
    "wiki_build_run": 46301139837,
    "wiki_build_job": 141466118099,
    "wiki_pages_run": 46301139886,
    "wiki_pages_build_job": 141466118555,
    "wiki_pages_deploy_job": 141466259091,
    "wiki_pages_report_job": 141466331652,
    "wiki_pages_build_version": "002c86f93f38817ece2fe26c3279d497f672d15c",
    "live_url": "https://bossmugen.github.io/underlords-wiki/",
    "verifiedAt": "2026-11-29T19:30:32Z",
    "main_reader_status": "updated_verified",
    "main_reader_live_commit": "10ab92333a0d147b7fe032c1a47bfa5c822d76cf",
    "main_reader_build_run": 46301193715,
    "main_reader_build_job": 141466292698,
    "note": "Gilli's page already held the early check-ins and her later hydration-enforcer story. This pass adds Mugen's side rather than repeating Gilli's prose: MAIN folds the practical check-ins into Mugen's care pattern; WIKI adds a compact Cast relationship detail and searchable claim. No new Episode, formal hydration-role origin, family/romance inference, or image attribution.",
    "main_reader_commit": "10ab92333a0d147b7fe032c1a47bfa5c822d76cf",
    "main_live_verification": "success_exact_live_marker"
  },
  {
    "id": "backroom-pass11-sewer-ten-contest-stakes-2026-11-29",
    "finding": "The Sewer Ten Episode now connects the Jan. 14 poster-room chaos to the member-facing next-poster promise and judging window.",
    "source": "archive-miner/backroom-deals-2026-08-24 · site-candidates-pass-11.md, findings-pass-11.md, receipts-pass-11.md",
    "source_receipt_ids": [
      793566824985264100,
      795646309440815100,
      799298612009369600,
      799299656525938700,
      799302512766746600,
      799305288981151700,
      799305737062187000,
      799306348461293600,
      799306447850045400
    ],
    "publicRoutes": [
      "/episodes/sewer-ten-photoshoot-morning-2021"
    ],
    "files": [
      "src/data/integrator-episodes.ts"
    ],
    "main_reader_paths": [
      "src/content/records-events.json#events/photoshoot-contest-2021"
    ],
    "status": "integrated",
    "integratedDate": "2026-11-29",
    "clearance": "PUBLIC",
    "wiki_reader_status": "integrated_verified",
    "wiki_reader_commit": "66225db755d3ec0b71d7f6a2aaa21b6e774b5b8e",
    "wiki_build_run": 46291625160,
    "wiki_build_job": 141436295359,
    "wiki_pages_run": 46291625139,
    "wiki_pages_build_job": 141436356992,
    "wiki_pages_deploy_job": 141436467681,
    "wiki_pages_report_job": 141436526293,
    "wiki_pages_build_version": "66225db755d3ec0b71d7f6a2aaa21b6e774b5b8e",
    "live_url": "https://bossmugen.github.io/underlords-wiki/",
    "verifiedAt": "2026-11-29T17:49:08Z",
    "main_reader_status": "existing_main_reader_verified_no_reader_change",
    "main_reader_live_commit": "64bf015f378ca1fbee5fa0eae171c5882d9fa8f5",
    "main_reader_previous_live_commit": "035ecfc893f61f6516d65f4261876e6058ce2aad",
    "main_bio_fold_path": "src/content/people/mugen.md",
    "main_bio_fold_note": "Expanded the existing Mugen story to fold the Sewer Ten morning into her planner/personally-chaotic contradiction; MAIN production commit 64bf015 was verified live by workflow 48399233842.",
    "main_reader_build_run": 46288969322,
    "main_reader_build_job": 141427969595,
    "note": "MAIN carries the public poster pitch and schedule plus the fuller Mugen person-first account of the Jan. 14 morning. The WIKI Episode connects the scene to the judging window. MAIN exact production commit 64bf015f378ca1fbee5fa0eae171c5882d9fa8f5 passed workflow 48399233842 and the live marker matched. The final poster remains unseen; no final-artifact or creator/captor/featured-person claim is made."
  },
  {
    "id": "backroom-pass49-corpse-inc-main-lore-owner-run223",
    "finding": "MAIN's missing canonical Corpse.Inc lore owner added; WIKI already carries separate structured Mugen-loss and Pride-loss Episodes.",
    "source": "archive-miner/backroom-deals-2026-08-24 · archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-49.md, findings-pass-49.md, receipts-pass-49.md, rabbit-holes-pass-49.md",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-49.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-49.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-49.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-49.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/rabbit-holes-pass-49.md"
    ],
    "source_receipt_ids": [
      "858064680127037481",
      "858064810973724702",
      "858064887895687178",
      "858065134545928192",
      "773639369633431632",
      "773639451456831569",
      "773639556544331856",
      "773639584143376394",
      "750406681149833337"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-29",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/episodes/corpse-inc-mugs-lost-body-2021",
      "/episodes/pride-lost-corpse-amber-alert-2020"
    ],
    "files": [],
    "main_reader_path": "src/content/records-tropes.json#tropes/corpse-inc",
    "main_reader_commit": "6349c8db02190c25f7c0768fa34aab94f7db1150",
    "main_workflow_run": 46293266804,
    "main_workflow_job": 141441442647,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "main_live_commit": "6349c8db02190c25f7c0768fa34aab94f7db1150",
    "main_live_url": "https://underlords.pages.dev/tropes/corpse-inc",
    "wiki_reader_status": "existing_episodes_verified_no_reader_change",
    "wiki_reader_paths_checked": [
      "src/data/integrator-episodes.ts"
    ],
    "wiki_existing_episode_ids": [
      "pride-lost-corpse-amber-alert-2020",
      "corpse-inc-mugs-lost-body-2021",
      "pretty-corpses-return-2021-2026"
    ],
    "wiki_reader_head_before_state_commit": "3150c6c793f599c26a4b413df35c900a4539d509",
    "wiki_latest_build_run": 46292185734,
    "wiki_latest_pages_run": 46292185689,
    "wiki_latest_pages_status": "success",
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/",
    "verifiedAt": "2026-11-29T18:06:53Z",
    "note": "MAIN receives the canonical lore-index owner. WIKI's structured Episodes remain separate; no WIKI reader prose is duplicated. The original Mugen-loss date/mechanic remain unresolved, Pride's lost-body incident is separate, and no image or private officers-only source is used."
  },
  {
    "id": "photo-valantina-popstar-eight-hug-reactions-run222",
    "finding": "Valantina's August 22 POPSTAR submission gets eight hug reactions; Gilli revises the closing cutoff the next morning. The new reaction/deadline detail is folded into the existing MAIN person-first biography; WIKI already owns the structured Episode.",
    "source": "archive-miner-photo-submissions-2021 · site-candidates.md#Valantina: deadline unclear, submit anyway; Backroom pass46 site-candidates-pass-46.md#The POPSTAR Deadline Scramble; receipts-pass-46.md#Valantina / tyffani",
    "source_receipt_ids": [
      "879227238904647712",
      "879366584458698843",
      "879411671125352568",
      "713270627842261043",
      "879056169249931344",
      "879056178078974022",
      "879056603305898024",
      "888631944601038908"
    ],
    "source_timestamp_notes": [
      "2021-08-22 21:55 — Valantina POPSTAR post",
      "2021-08-23 — Gilli revised closing notice",
      "2021-08-23 — Anthos closes round"
    ],
    "reaction_evidence": "beehive_k_hugss ×8",
    "status": "integrated_verified",
    "integratedDate": "2026-11-29",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/people/valantina",
      "/episodes/popstar-deadline-moved-2021",
      "/characters/valantina/"
    ],
    "files": [
      "src/data/character-biographies-photo-valantina.ts",
      "src/data/character-page-data.ts"
    ],
    "main_reader_status": "existing_person_first_biography_verified_no_change",
    "main_reader_path": "src/content/people/valantina.md",
    "main_reader_commit": "1ff8cbe5b1db92c81ed295730d48c8b2e842b925",
    "main_workflow_run": 46700321311,
    "main_workflow_job": 142831713964,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "main_live_commit": "f3e10dec602b5f09f1fba805b791ce019c297701",
    "main_live_url": "https://underlords.pages.dev/people/valantina",
    "wiki_reader_status": "integrated_verified_person_first_cast_narrative_repair_run366",
    "wiki_reader_paths_existing": [
      "src/data/integrator-episodes.ts#popstar-deadline-moved-2021",
      "src/data/dossier-snapshots/valantina.md"
    ],
    "wiki_reader_commit": "6e80ddbbc2a8f7ccac4ed8b2cd40b5ecccfb14d7",
    "wiki_build_run": 46700892895,
    "wiki_build_job": 142833791143,
    "wiki_pages_run": 46700892868,
    "wiki_pages_deploy_job": 142834332957,
    "wiki_pages_report_job": 142834526625,
    "wiki_pages_build_version": "ae29296b9d1916b5175057451d903482f6143c1b",
    "wiki_live_verification": "success_exact_main_pages_deploy_and_artifact_inspection",
    "verifiedAt": "2026-12-01T17:16:08Z",
    "note": "Run253 copy/structure repair only; no new A/B or duplicate Episode. MAIN Valantina bio now has person-first copy, no public archive-report caveats, and a non-empty Petty Crimes section for the eight hug reactions. WIKI Cast dossier now has structured Relationships and Quotes, retaining the existing POPSTAR deadline Episode and Gallery notes. MAIN exact live commit f3e10dec via workflow 46346987286/job 141611476609 SUCCESS. WIKI exact reader commit ae29296 via build 46346992321/job 141611492444 and Pages deploy 46346992398/job 141611637145 SUCCESS. Photo family remains pending_publication/review_overdue; 2 cumulative handoffs open and accepted A/B remainder unknown/not certified/not zero. Run366 follow-up: the WIKI Cast route previously showed a placeholder THE SHORT VERSION narrative despite the structured dossier. Replaced it with a person-first Cast story, registered valantina as narrativeRequired, and verified the exact Pages artifact. MAIN biography already covered the story and was not duplicated. Existing popstar-deadline-moved-2021 Episode reused; no new A/B, Episode, image description, or media credit.",
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-photo-valantina.ts",
      "src/data/character-page-data.ts"
    ],
    "wiki_pages_preview": false,
    "wiki_pages_artifact_id": 15516651216,
    "wiki_pages_artifact_sha256": "e9bb2fe1e81216f284143fe8cd1b7ef350c46b954def0b0f7e2ccadd93e1fc95",
    "wiki_built_output_verified": true,
    "wiki_built_output_paths": [
      "characters/valantina/index.html",
      "characters/lilly/index.html",
      "characters/ten/index.html"
    ],
    "wiki_built_output_contains": [
      "THE LOBBY GETS CONFETTI",
      "COUNCIL, THEN THE PHOTO ROOM",
      "THE DEADLINE CAN ARGUE WITH ITSELF",
      "SHE COMES BACK WITH LESS TO SAY",
      "PETTY CRIMES"
    ],
    "wiki_live_commit": "6e80ddbbc2a8f7ccac4ed8b2cd40b5ecccfb14d7",
    "wiki_live_verified_at": "2026-12-01T17:16:08Z",
    "main_reader_paths": [
      "src/content/people/valantina.md"
    ]
  },
  {
    "id": "photo-han-popstar-opening-narrative-run226",
    "status": "integrated_verified",
    "family": "PHOTO SUBMISSIONS",
    "source_branch": "archive-miner-photo-submissions-2021",
    "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
    "source_files": [
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates-hourly.md#Han enters the contest like `okay fine` and then accidentally stays",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/media-index.md#Popstar",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/receipt-index.md#Han Family and Winter"
    ],
    "receipt_ids": [
      "878749916485283891",
      "910066620104310825",
      "917785205962600458"
    ],
    "receipt_boundary": "The five-second `XD` follow-up is described by the candidate handoff but has no separate message ID there; none invented.",
    "main_reader_paths": [
      "src/content/people/han.md"
    ],
    "main_reader_commit": "e029add407798cb06bd3cc9547a655fb9473084b",
    "main_production_run": 46798699206,
    "main_production_job": 143179227743,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "main_live_commit": "a9e3ef2b10fffb3cce615ce5e0b2ac1d8c386251",
    "wiki_reader_paths": [
      "src/data/dossier-snapshots/han.md",
      "src/data/character-biographies-han.ts",
      "src/data/integrator-episodes.ts#han-photoshoot-one-more-2021"
    ],
    "wiki_reader_commit": "b83ebda1332878e73e9b9aff186a7612f15e6ec0",
    "wiki_build_run": 46798771147,
    "wiki_build_job": 143179476830,
    "wiki_pages_run": 46798771241,
    "wiki_pages_build_job": 143179477189,
    "wiki_pages_deploy_job": 143179657766,
    "wiki_pages_report_job": 143179774206,
    "wiki_pages_build_version": "d83e661e88a5ef81a306ac85ae60a8fb062c90dc",
    "wiki_latest_live_commit": "0f4d7f4438f8cb6b21eb8b8f53be74485a0f9b99",
    "wiki_latest_live_build_run": 46299416546,
    "wiki_latest_live_pages_run": 46299416621,
    "wiki_latest_live_pages_jobs": [
      141460654141,
      141460838141,
      141460912202
    ],
    "wiki_latest_live_pages_build_version": "0f4d7f4438f8cb6b21eb8b8f53be74485a0f9b99",
    "wiki_latest_live_verification": "success_exact_pages_build_version",
    "wiki_concurrent_commit_preserved": "0f4d7f4438f8cb6b21eb8b8f53be74485a0f9b99",
    "wiki_concurrent_changed_path": "src/data/integrator-episodes.ts",
    "wiki_concurrent_note": "Concurrent SCARY opening-day caption contrast update was preserved; its build and Pages deployment both succeeded.",
    "wiki_pages_preview": false,
    "wiki_verification": "success_exact_pages_build_deploy_pages_build_version_and_built_html_inspected",
    "public_routes": [
      "/characters/han/",
      "/episodes/han-photoshoot-one-more-2021/"
    ],
    "verified_at": "2026-12-02T02:57:45Z",
    "notes": "MAIN folds the August 21 Popstar `Ok lets give it a try` / five-seconds-later `XD` entrance into Han's existing creative-return narrative and removes the duplicate Petty Crimes retelling; the claim date is corrected to 2021-08-21 through 2021-12-07 and carries the known Popstar/Family/Winter receipt IDs. WIKI Cast already carried the scene; its claim date and source label are corrected. Existing Episode `han-photoshoot-one-more-2021` remains canonical; no duplicate Episode or mirrored prose. POSTED BY Han is the only grounded image credit; no MADE BY, CAPTURED BY, or FEATURING credit added.\\nRun284 Cast narrative completeness repair: the aggregate source headings `site-candidates.md#Han's one-month retirement remains a clean tiny arc` and `site-candidates-hourly.md#Han enters the contest like okay fine and then accidentally stays` were already represented in MAIN `src/content/people/han.md`, WIKI `src/data/dossier-snapshots/han.md`, and Episode `han-photoshoot-one-more-2021`, but the visible WIKI Cast narrative omitted the arc. Added a person-first section to `src/data/character-biographies-han.ts`; reused the existing Episode, no duplicate MAIN prose, no new creator/capturer/featured-person claim. Reader commit b83ebda1332878e73e9b9aff186a7612f15e6ec0; Astro build 46480629279 SUCCESS; Pages preview/deploy 46480629475 SUCCESS; `wiki-build` and `wiki-preview` statuses succeeded on exact head b83ebda1332878e73e9b9aff186a7612f15e6ec0.\nRun413 verification refresh: MAIN production 46798699206/job 143179227743 matched exact live commit a9e3ef2. WIKI build 46798771147/job 143179476830 and Pages 46798771241/deploy 143179657766/report 143179774206 succeeded, preview=false, exact pages_build_version d83e661. Artifact 15563549898 (sha256 eaf27074c3ce9dc418174edd0e6d14b8e93c33d4c7ee5afff8a92b5efb16a3a8) was extracted; characters/han/index.html and episodes/han-photoshoot-one-more-2021/index.html contain both the Family 'last submission' and Winter 'still have something left hehe' lines. No reader path changed.",
    "files": [
      "src/data/dossier-snapshots/han.md",
      "src/data/character-biographies-han.ts"
    ],
    "schema_repair_note": "Added required files array after the first Run795 ledger-only build failed audit-site validation; reader content was already successfully built and deployed at commit 93c07f3 and the concurrent descendant 0f4d7f4.",
    "wiki_metadata_repair_commit": "749c5e848ef33031d8269857939c1c419aa471a1",
    "wiki_metadata_build_run": 46300460459,
    "wiki_metadata_build_job": 141463922119,
    "wiki_metadata_pages_run": 46300460476,
    "wiki_metadata_pages_build_job": 141463922370,
    "wiki_metadata_pages_deploy_job": 141464106840,
    "wiki_metadata_pages_report_job": 141464169924,
    "wiki_metadata_pages_build_version": "749c5e848ef33031d8269857939c1c419aa471a1",
    "wiki_metadata_verification": "success_exact_pages_build_deploy",
    "wiki_metadata_verified_at": "2026-11-29T19:22:31Z",
    "mainReaderPaths": [
      "src/content/people/han.md"
    ],
    "verifiedAt": "2026-11-30T18:07:36Z",
    "main_current_master_head": "5dee8c84de7141d121667062000b26f5ac8f1c7e",
    "wiki_current_commit": "d83e661e88a5ef81a306ac85ae60a8fb062c90dc",
    "wiki_pages_artifact_id": 15563549898,
    "wiki_pages_artifact_sha256": "eaf27074c3ce9dc418174edd0e6d14b8e93c33d4c7ee5afff8a92b5efb16a3a8",
    "wiki_built_output_verified": true,
    "wiki_built_output_paths": [
      "characters/han/index.html",
      "episodes/han-photoshoot-one-more-2021/index.html"
    ],
    "last_live_reverification": {
      "checked_at": "2026-12-02T19:16:30.333Z",
      "run": "Run460",
      "source_branch": "archive-miner-photo-submissions-2021",
      "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
      "source_candidate_file": "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates.md#Han's one-month retirement remains a clean tiny arc",
      "receipt_ids": [
        "878749916485283891",
        "910066620104310825",
        "917785205962600458"
      ],
      "main_live_commit": "0d098ca4096ad956965b10accf558c3a99c2633f",
      "main_production_run": 46937127137,
      "main_production_job": 143661569223,
      "main_live_marker_matched": true,
      "main_reader_blob_sha": "90cc053cf79427011e8131f247b4a33cc93b8276",
      "main_reader_blob_matches_live_commit": true,
      "main_built_output_path": "people/han/index.html",
      "main_built_page_count": 306,
      "main_built_internal_href_count": 10563,
      "wiki_reader_commit": "a5b4f5ce864e9f45b74e285974c1d24a002fa3fa",
      "wiki_build_run": 46939052569,
      "wiki_build_job": 143668329594,
      "wiki_pages_run": 46939052431,
      "wiki_pages_deploy_job": 143668802304,
      "wiki_pages_report_job": 143669896995,
      "wiki_pages_build_version": "a5b4f5ce864e9f45b74e285974c1d24a002fa3fa",
      "wiki_pages_preview": false,
      "wiki_artifact_id": 15639985429,
      "wiki_artifact_sha256": "sha256:968267f2983da501f9b3da302d96c90a004b9d9e64e5f57337a6ad818e0414db",
      "wiki_built_output_verified": true,
      "wiki_built_output_paths": [
        "characters/han/index.html",
        "episodes/han-photoshoot-one-more-2021/index.html"
      ],
      "wiki_built_output_contains": [
        "probably gonna be the last submission for me",
        "still have something left hehe",
        "Petty Crimes",
        "UL Media Director"
      ],
      "wiki_built_output_page_count": 670,
      "classification": "current_live_artifact_revalidation_of_already_integrated_candidate",
      "reader_paths_changed": false
    },
    "reverifiedAt": "2026-12-02T19:16:30.333Z"
  },
  {
    "id": "photo-syv-scary-caption-main-copy-repair-run228",
    "finding": "Syv's SCARY caption and the room's eleven cuteknife reactions are folded into her existing MAIN person-first biography; WIKI keeps the structured Cast and Episode owners.",
    "source": "archive-miner-photo-submissions-2021 · archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-25-1345-syv-scary-darkness.md",
    "source_receipt_ids": [
      "850889189578768415",
      "900109479109095494"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-29",
    "clearance": "public text only; no image pixels or unsupported media credits",
    "publicRoutes": [
      "/characters/syv",
      "/episodes/sarabunny-beach-syveon-scary-2021"
    ],
    "files": [
      "src/data/dossier-snapshots/syv.md",
      "src/data/integrator-episodes.ts"
    ],
    "main_reader_status": "updated_verified",
    "main_reader_path": "src/content/people/syv.md",
    "main_reader_commit": "0c37fb798fe5dc74a88887e985b27a76bddb28b2",
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "main_live_commit": "0c37fb798fe5dc74a88887e985b27a76bddb28b2",
    "main_workflow_run": 46301740919,
    "main_workflow_job": 141467958076,
    "wiki_reader_status": "existing_cast_and_episode_verified_no_reader_change",
    "wiki_reader_commit": "0f4d7f4438f8cb6b21eb8b8f53be74485a0f9b99",
    "wiki_build_run": 46302533821,
    "wiki_build_job": 141470461278,
    "wiki_pages_run": 46302533862,
    "wiki_pages_deploy_job": 141470602734,
    "wiki_pages_report_job": 141467445516,
    "wiki_pages_build_version": "43069c5443dd688de0581bdcfa3cb40b515a6b29",
    "wiki_verification": "success_exact_pages_build_version_preview_false",
    "verifiedAt": "2026-11-29T19:44:46Z",
    "note": "Copy-quality repair only; the candidate was already classified and the WIKI already carried the structured scene. The Photo family remains open with two aggregate handoffs. Ledger schema repair: `files` now contains real repository paths only; episode identifier is stored separately. Route/schema repair: canonical Episode ID is sarabunny-beach-syveon-scary-2021; WIKI route uses /episodes/<id> and /characters/<id>. Final WIKI verification: build 46302533821/job 141470461278 and Pages 46302533862/job 141470602734 succeeded with preview=false and exact pages_build_version 43069c54. A prior ledger validation attempt on 6ddc failed because a file path included an episode fragment; the path and canonical Episode route were corrected before this successful build.",
    "episode_id": "sarabunny-beach-syveon-scary-2021",
    "wiki_reader_paths": [
      "src/data/dossier-snapshots/syv.md",
      "src/data/integrator-episodes.ts"
    ]
  },
  {
    "id": "main-hq-yelik-lobby-arrival-visible-copy-run234",
    "family": "AUGUST REUNION + MAIN HQ",
    "status": "integrated_verified",
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-10-30-2224.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-10-30-2224.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/receipt-delta-2026-10-30-2224.md"
    ],
    "receipt_ids": [
      "976668171761229914",
      "976669853903626240",
      "976670030777426020"
    ],
    "main_reader_paths": [
      "src/content/people/yelik.md"
    ],
    "main_reader_commit": "f61c39cca5120b822257f408d143dd98df69b209",
    "main_workflow_run": 46313510505,
    "main_workflow_job": 141505037609,
    "main_live_verification": "success_exact_master_build_deploy_live_commit",
    "wiki_reader_paths": [
      "src/data/dossier-snapshots/yelik.md",
      "src/data/character-biographies-yelik.ts"
    ],
    "wiki_reader_commit": "ad5df97d2005431f575145ef1128d26af7ba4c19",
    "wiki_build_run": 46311941395,
    "wiki_build_job": 141500150850,
    "wiki_pages_run": 46311941475,
    "wiki_pages_jobs": [
      141500297231,
      141500361293
    ],
    "wiki_pages_build_version": "ad5df97d2005431f575145ef1128d26af7ba4c19",
    "wiki_verification": "success_exact_pages_build_version; existing WIKI reader coverage; no prose edit",
    "wiki_state_commit": "a4749003747ac21ce41e6964593021aab8f92992",
    "wiki_state_build_run": 46313963483,
    "wiki_state_preview_run": 46313963355,
    "verified_at": "2026-11-29T21:41:54Z",
    "main_hq_remaining_candidate_files": 24,
    "august_remaining_candidate_files": 26,
    "distinct_accepted_ab_remainder_status": "unknown_not_certified_not_zero",
    "blocked_subitems": [
      "Yelik Sniper participation: raw person-specific Main HQ receipt inaccessible; 1031454284446978118 is Mugen's system proposal only"
    ],
    "note": "WIKI already carried the May 18 Lobby welcome in the structured Yelik dossier and character biography, so no duplicate prose was added. MAIN previously had the welcome only in frontmatter claims; its visible biography now carries a distinct person-first rendering. The Sniper participation sub-item remains blocked. Ledger audit repair: added the required files array. WIKI reader coverage predates this run; no duplicate prose.",
    "files": [
      "src/data/dossier-snapshots/yelik.md",
      "src/data/character-biographies-yelik.ts"
    ]
  },
  {
    "id": "backroom-pass35-hami-price-list-run233",
    "finding": "Noether's July 8 Hamcito mock-crime exchange extends the food-court bit into cooking-state pricing; Anayss reports Hami's same-price ruling.",
    "source": "archive-miner/backroom-deals-2026-08-24 · archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-35.md#Hamcito mock price list — HOLD / lore expansion",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-35.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-35.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-35.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-35.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/rabbit-holes-pass-35.md"
    ],
    "source_receipt_ids": [
      "994781869201707119",
      "994782107131969607",
      "994782339211202633",
      "994782614244294717",
      "994782662965342328",
      "994941235829678110",
      "995007992120496208",
      "995129902749728908"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-29",
    "clearance": "PUBLIC",
    "files": [
      "src/data/dossier-snapshots/noether.md",
      "src/data/integrator-episodes.ts"
    ],
    "main_reader_path": "src/content/people/noether.md",
    "main_reader_commit": "96ae8e8e6ef8088eeb10b6402005d723693cfb1e",
    "main_production_commit": "772cd575d6ccf0505635e6b8a2f690056af8c83c",
    "main_workflow_run": 46314088965,
    "main_workflow_job": 141506857335,
    "main_live_verification": "success_exact_master_build_deploy_live_commit",
    "wiki_reader_commit": "b3d204e860e2f78d9790cd640e65e9db9da88c60",
    "wiki_build_run": 46314519917,
    "wiki_pages_run": 46314519919,
    "wiki_pages_build_version": "2e9f086398216e08c9f7895dfde4a13704c07c69",
    "wiki_pages_preview": false,
    "verifiedAt": "2026-11-29T23:56:04Z",
    "note": "Run235 ledger reconciliation. The reader copy was published in Run233 and production-verified in Run234. The current WIKI Pages version 2e9f086 includes the exact WIKI reader commit; the current MAIN live commit 772cd575 includes the exact MAIN reader commit. No reader prose changed in Run235. The exact game/price referent remains unresolved; Anayss reports Hami's answer, and the joke is not literal harm or commerce.",
    "mainProductionCommit": "c26270d948e6bbe7eda88e5756577ac19880f7b0",
    "mainWorkflowRun": 46325530868,
    "mainWorkflowJob": 141543309701,
    "mainLiveVerification": "success_exact_live_marker",
    "mainDeploymentUrl": "https://baff2a29.underlords.pages.dev",
    "wikiPagesBuildVersion": "38cfca9b705d20d677cbffbc6eac2538578ccb49",
    "wikiProductionRun": 46325904439,
    "wikiProductionBuildRun": 46325904418,
    "wikiProductionDeployJob": 141544606311,
    "wikiProductionReportJob": 141544679573,
    "wikiProductionVersionVerification": "success_exact_pages_build_version_preview_false",
    "notes": "Run243 exact-production recheck: MAIN reader commit 96ae8e8 is an ancestor of Cloudflare live commit c26270d; workflow 46325530868/job 141543309701 passed the exact live-marker check. WIKI reader commit b3d204e is an ancestor of production Pages version e1cbbfb; build 46325424263 and Pages deploy 46325424237/job 141543161434 succeeded with preview=false. The current price/game referent remains unresolved; Anayss reports Hami's answer, and no literal harm, sale, or real tariff is claimed."
  },
  {
    "id": "photo-cookie-crop-episode-voice-repair-run236",
    "finding": "Cookie's Mafia crop scene now reads as a compact, archive-native WIKI Episode; MAIN already carries the richer person-first version.",
    "source": "archive-miner-photo-submissions-2021 · archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates.md#Cookie vs. the crop: fix the receipt before publishing the joke",
    "source_files": [
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-25-1745-mafia-correction-aftershocks.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates.md#The no-editing rule creates a tiny shared grievance, not just Cookie's scene",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/receipt-index.md"
    ],
    "source_receipt_ids": [
      "835940155058946059",
      "835940165959811103",
      "835940185379438653",
      "835981780900642876",
      "836029703533625374",
      "836029741970620456",
      "836029764804149298",
      "836029867464065054",
      "835940038549569627"
    ],
    "source_branch": "archive-miner-photo-submissions-2021",
    "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
    "status": "integrated_verified",
    "integratedDate": "2026-11-29",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/cookie/",
      "/characters/gilli/",
      "/episodes/juicy-cookie-crop-editor-paradox-2021/"
    ],
    "files": [
      "src/data/integrator-episodes.ts",
      "src/data/character-biographies-gilli.ts"
    ],
    "episode_id": "juicy-cookie-crop-editor-paradox-2021",
    "main_reader_status": "existing_person_first_bio_covered_no_change",
    "main_reader_path": "src/content/people/cookie.md",
    "wiki_reader_path": "src/data/integrator-episodes.ts",
    "wiki_reader_commit": "5c2edcbb0e6931d3b84c327d863f7550f6064874",
    "wiki_build_run": 46798771147,
    "wiki_build_job": 143179476830,
    "wiki_build_status": "success",
    "wiki_preview_initial_run": 46315622685,
    "wiki_preview_initial_deploy_status": "cancelled",
    "wiki_current_main_head": "f3f6e813aff8413858fbeec464b65771a7b76c98",
    "wiki_current_head_build_run": 46316106864,
    "wiki_current_head_build_job": 141513230287,
    "wiki_current_head_build_status": "success",
    "wiki_preview_status": "success_on_exact_pages_deployment",
    "wiki_preview_target": "https://bossmugen.github.io/underlords-wiki/",
    "wiki_pages_build_version": "d83e661e88a5ef81a306ac85ae60a8fb062c90dc",
    "wiki_verification": "success_exact_pages_build_deploy_pages_build_version_and_built_html_inspected",
    "verifiedAt": "2026-12-01T06:14:40Z",
    "note": "WIKI-only copy repair: MAIN's person-first Cookie biography already carries the scene. Reader commit 5c2ed is included in exact current Pages build version 2089ff34 (run 46316106869, deploy job 141513506860, preview=false). The later WIKI main metadata head f3f6e81 is build/state-ledger metadata only; current Pages remains on 2089ff34, which includes the reader. First preview deploy attempt 46315622685 was cancelled; subsequent exact Pages deployment succeeded. Missing reply parent and anonymous follow-up identity remain unresolved/backstage. Run331: BACKROOM Pass11 is a derivative handoff for the same Cookie crop/editor evidence family, not a second Episode. MAIN's Gilli biography already carries the person-first scene; WIKI's structured dossier claim and Episode existed, but the rendered Gilli Cast narrative omitted the April rule-enforcement beat. Added it to src/data/character-biographies-gilli.ts. WIKI build 46588821058 succeeded; Pages run 46588820921 succeeded with preview=false, exact pages_build_version d0abd75b8d35f67f83f317b6d058f737ee52e2c1, artifact 15458218090; built characters/gilli/index.html contains the new paragraph. The original reply parent remains 835940038549569627, not Cookie's later crop message; no direct-reply, image-maker, capturer, or featured-person claim added.",
    "wiki_pages_run": 46798771241,
    "wiki_pages_deploy_job": 143179657766,
    "wiki_current_head_pages_run": 46316106869,
    "wiki_current_head_pages_deploy_job": 141513506860,
    "wiki_current_head_pages_build_version": "2089ff34fe17855b90eaacf400445a54399353df",
    "wiki_reader_paths": [
      "src/data/character-biographies-gilli.ts",
      "src/data/integrator-episodes.ts#juicy-cookie-crop-editor-paradox-2021"
    ],
    "wiki_cast_reader_path": "src/data/character-biographies-gilli.ts",
    "wiki_cast_reader_commit": "d0abd75b8d35f67f83f317b6d058f737ee52e2c1",
    "wiki_cast_build_run": 46588821058,
    "wiki_cast_build_job": 142441259960,
    "wiki_cast_pages_run": 46588820921,
    "wiki_cast_pages_deploy_job": 142441424998,
    "wiki_cast_pages_report_job": 142441539164,
    "wiki_cast_pages_build_version": "d0abd75b8d35f67f83f317b6d058f737ee52e2c1",
    "wiki_cast_pages_artifact_id": 15458218090,
    "wiki_cast_pages_preview": false,
    "cross_source_handoffs": [
      {
        "source_branch": "archive-miner/backroom-deals-2026-08-24",
        "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
        "source_files": [
          "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-11.md",
          "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-11.md",
          "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-11.md"
        ],
        "receipt_ids": [
          "835940155058946059",
          "835940165959811103",
          "835940185379438653",
          "835981780900642876"
        ],
        "disposition": "derivative_corroboration_same_evidence_family"
      }
    ],
    "main_live_commit": "a9e3ef2b10fffb3cce615ce5e0b2ac1d8c386251",
    "main_current_master_head": "5dee8c84de7141d121667062000b26f5ac8f1c7e",
    "main_production_run": 46798699206,
    "main_production_job": 143179227743,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "wiki_current_commit": "d83e661e88a5ef81a306ac85ae60a8fb062c90dc",
    "wiki_pages_build_job": 143179477189,
    "wiki_pages_report_job": 143179774206,
    "wiki_pages_artifact_id": 15563549898,
    "wiki_pages_artifact_sha256": "eaf27074c3ce9dc418174edd0e6d14b8e93c33d4c7ee5afff8a92b5efb16a3a8",
    "wiki_pages_preview": false,
    "wiki_built_output_verified": true,
    "wiki_built_output_paths": [
      "characters/cookie/index.html",
      "characters/gilli/index.html",
      "episodes/juicy-cookie-crop-editor-paradox-2021/index.html"
    ],
    "verified_at": "2026-12-02T02:57:45Z",
    "receipt_ids": [
      "835940155058946059",
      "835981780900642876",
      "836029764804149298",
      "836029867464065054"
    ],
    "unresolved_parent_ids": [
      "835940038549569627"
    ],
    "main_reader_paths": [
      "src/content/people/cookie.md",
      "src/content/people/gilli.md"
    ],
    "notes": "\nRun413 verification refresh: MAIN production 46798699206/job 143179227743 matched exact live commit a9e3ef2. WIKI build 46798771147/job 143179476830 and Pages 46798771241/deploy 143179657766/report 143179774206 succeeded, preview=false, exact pages_build_version d83e661. Artifact 15563549898 (sha256 eaf27074c3ce9dc418174edd0e6d14b8e93c33d4c7ee5afff8a92b5efb16a3a8) was extracted; characters/cookie/index.html, characters/gilli/index.html, and episodes/juicy-cookie-crop-editor-paradox-2021/index.html contain the crop-rule scene. The Episode says the anonymous follow-up is separate; missing reply parent 835940038549569627 remains unresolved. No reader path changed or reply attribution added."
  },
  {
    "id": "backroom-pass59-nelph-win-or-lose-callout-run235",
    "finding": "Nelph's October 23 four-minute Win or Lose warning extends her action-first event-notice pattern. MAIN folds it into the existing biography; WIKI already carries the structured Cast claim.",
    "source": "archive-miner/backroom-deals-2026-08-24 · site-candidates-pass-59.md#Nelph / Nelphie thin profile",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-59.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-59.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-59.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-59.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/rabbit-holes-pass-59.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/people-index-pass-59.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/incident-index-pass-59.md"
    ],
    "source_receipt_ids": [
      "901635188013035520"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-29",
    "clearance": "PUBLIC",
    "files": [
      "src/data/dossier-snapshots/nelph.md"
    ],
    "publicRoutes": [
      "/characters/nelph"
    ],
    "main_reader_path": "src/content/people/nelph.md",
    "main_reader_commit": "cd3a94574044e44f56a770bee6e9da7de57ce04a",
    "main_workflow_run": 46316488563,
    "main_workflow_job": 141514438237,
    "main_live_verification": "success_exact_live_marker",
    "main_production_commit": "cd3a94574044e44f56a770bee6e9da7de57ce04a",
    "main_deployment_url": "https://1a584478.underlords.pages.dev",
    "wiki_reader_commit": "ff4a632aa11b6a1c429faba8bc422ff6b7145d0e",
    "wiki_reader_status": "existing_cast_claim_present_no_reader_change",
    "wiki_pages_build_version": "2089ff34fe17855b90eaacf400445a54399353df",
    "wiki_build_run": 46316106864,
    "wiki_pages_run": 46316106869,
    "wiki_pages_preview": false,
    "verifiedAt": "2026-11-29T22:14:10Z",
    "note": "WIKI's Nelph Cast dossier already contains the Oct. 23 four-minute Win or Lose claim; no WIKI reader edit or duplicate prose was needed. MAIN added the receipt to Nelph's existing action-first announcement biography. MAIN events/kahoot and WIKI Episode ul-kahoot-2021-three-rounds already own the broader Kahoot program and spelling-code incident."
  },
  {
    "id": "main-hq-kitsune-deputy-stripclub-location-run238",
    "family": "AUGUST REUNION + MAIN HQ",
    "status": "integrated_verified",
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/checkpoint.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1045.md#Kitsune deputy wallet",
      "archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-25-1045.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/open-questions-2026-08-25-1045-delta.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/receipt-index.md"
    ],
    "receipt_ids": [
      "894874684951248937"
    ],
    "attachment_ids": [
      "894874684779298856"
    ],
    "clearance": "PUBLIC TEXT ONLY; attachment uninspected",
    "main_reader_paths": [
      "src/pages/lore/the-stripclub-was-an-org-chart.astro"
    ],
    "main_reader_status": "existing_reader_coverage_verified_no_change",
    "main_reader_commit": "67d2e2ddfc86da590dd4607c7e2bb7467a1443c3",
    "main_live_commit": "67d2e2ddfc86da590dd4607c7e2bb7467a1443c3",
    "main_workflow_run": 46316852517,
    "main_workflow_job": 141515594195,
    "main_live_verification": "success_exact_live_production_marker_and_existing_source_path",
    "wiki_reader_paths": [
      "src/data/wiki.ts"
    ],
    "wiki_reader_commit": "f211871cf4559e4570be34ea6c5a096805cc83eb",
    "wiki_build_run": 46319734749,
    "wiki_build_job": 141524814198,
    "wiki_pages_run": 46319734734,
    "wiki_pages_deploy_job": 141524947112,
    "wiki_pages_report_job": 141525011752,
    "wiki_pages_build_version": "f211871cf4559e4570be34ea6c5a096805cc83eb",
    "wiki_pages_preview": false,
    "wiki_verification": "success_exact_pages_build_version_preview_false",
    "public_routes": [
      "/locations/#underlords-stripclub"
    ],
    "files": [
      "src/data/wiki.ts"
    ],
    "verified_at": "2026-11-29T22:48:19Z",
    "note": "MAIN already carries Mugen's October 5, 2021 caption in the full Stripclub culture page, so no duplicate MAIN prose was added. WIKI now indexes the Stripclub as a structured Domain/Location and preserves the caption as house fiction: no literal sex work or real payment. The attachment remains uninspected; Kitsune's deputy is not identified. The other 10:45 subitems (Marian/Eos fake-household material and Nobu's nube/nubecita cloud joke) were already covered on both surfaces. WOO/Nobu traitor remains an unresolved rabbit because the screenshot is uninspected and the target/cause are not established."
  },
  {
    "id": "photo-stalker-deadline-episode-correction-run239",
    "finding": "STALKER's revised public submission deadline and post-cutoff entry sequence are explicit in the WIKI Episode; no entrant is mislabeled late.",
    "source": "archive-miner-photo-submissions-2021 · site-candidate-2026-08-25-0845-stalker-schedule-overrun.md + site-candidate-2026-08-26-2110-schedule-revisions-crosscheck.md",
    "source_files": [
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/checkpoint.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-25-0845-stalker-schedule-overrun.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-26-2110-schedule-revisions-crosscheck.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/receipt-index.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/manifest.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/integration-state.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/open-questions.md"
    ],
    "source_branch": "archive-miner-photo-submissions-2021",
    "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
    "source_receipt_ids": [
      "854029437342056510",
      "857726839391518722",
      "858218763420827658",
      "858525835572281363",
      "858794516618149937",
      "859080523488690176"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-29",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/episodes/stalker-photoshoot-round-open-extension-close-2021"
    ],
    "files": [
      "src/data/integrator-episodes.ts"
    ],
    "episode_id": "stalker-photoshoot-round-open-extension-close-2021",
    "main_reader_status": "existing_event_coverage_no_change",
    "main_reader_path": "src/lib/photo-submissions-overrides.ts#THE CALENDAR HAD EDITS. THE ORIGINAL POST DID NOT",
    "wiki_reader_path": "src/data/integrator-episodes.ts#stalker-photoshoot-round-open-extension-close-2021",
    "wiki_reader_commit": "d114f75acdf4db447243596e8cb9110d7ee057d2",
    "wiki_build_run": 46321160025,
    "wiki_build_job": 141529354408,
    "wiki_build_status": "success",
    "wiki_pages_run": 46321159952,
    "wiki_pages_deploy_job": 141529478893,
    "wiki_pages_report_job": 141529555488,
    "wiki_pages_build_version": "d114f75acdf4db447243596e8cb9110d7ee057d2",
    "wiki_pages_preview": false,
    "wiki_verification": "success_exact_pages_build_version_preview_false",
    "verifiedAt": "2026-11-29T23:04:06Z",
    "note": "WIKI-only Episode correction. MAIN already carries the fuller event chronology in its Photoshoot override; Anthos's WIKI dossier already carries the public June 27 deadline correction. The structured Episode had compressed the change to a generic extension without naming the public final-day notice or preserving the specific post-cutoff sequence. The rewrite adds the June 14 launch calendar, WolfPhenix/Qin-Mu/Tofu entries, Anthos's June 27 final-day notice, June 28 closure and July 1 result date. It does not explain the reason/decision-maker, claim judging eligibility, call anyone late, or infer image authorship/capture/depicted subjects. This is a copy/detail repair to an existing accepted candidate, not a new A/B discovery. Photo remains open."
  },
  {
    "id": "backroom-pass35-ren-tae-bestie-wall-run243-verification",
    "finding": "Ren called Tae her bestie while introducing a Wall exhibit; Tae dared her to post the material and Ren promised something better. Their exchange reads as comfortable mutual escalation, while the actual pickup lines stay offstage.",
    "source": "archive-miner/backroom-deals-2026-08-24; site-candidates-pass-35.md, findings-pass-35.md, receipts-pass-35.md",
    "source_receipt_ids": [
      "866784597924904995",
      "866784631663099914",
      "866784675677732864"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-28",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/ren",
      "/characters/tae"
    ],
    "files": [
      "src/data/dossier-snapshots/ren.md",
      "src/data/dossier-snapshots/tae.md"
    ],
    "mainReaderPaths": [
      "src/content/people/ren.md",
      "src/content/people/tae.md"
    ],
    "mainReaderCommit": "4bab51d55b4271d8ceb628f40e5d3cf531cdb27a",
    "mainProductionCommit": "18f863d5337bcbb18cd0d2755ce8c12c0170d07a",
    "mainWorkflowRun": 46608254035,
    "mainWorkflowJob": 142506483540,
    "mainLiveVerification": "success_exact_live_marker",
    "wikiReaderPaths": [
      "src/data/dossier-snapshots/ren.md",
      "src/data/dossier-snapshots/tae.md"
    ],
    "wikiReaderCommit": "02574e8809e6d7ccfef980abfce0d96fbde385c4",
    "wikiPagesBuildVersion": "a786ada3f573a45090534a56ee7585f30c5f3a06",
    "wikiProductionRun": 46606248913,
    "wikiProductionDeployJob": 142499892678,
    "wikiProductionVersionVerification": "success_exact_pages_build_version_and_production_url",
    "verifiedAt": "2026-12-01T08:36:26.568Z",
    "canonLocks": [
      "Ren's public wording ma bestie tae is preserved as her wording, not upgraded into literal family or romance.",
      "The pickup-line material itself is not reproduced; only the public exchange is narrated.",
      "No maker, capturer, or featured-person credit is inferred from the post."
    ],
    "note": "MAIN uses the exchange inside Ren and Tae's person-first biographies; WIKI uses separate structured Cast dossier sections. Both reader commits are ancestors of the current exact production versions. No separate Episode and no duplicated MAIN/WIKI prose. Run340 final verification: MAIN master commit 18f863d (run 46608254035/job 142506483540) passed the full production verification and exact Cloudflare live-marker check at https://c9114645.underlords.pages.dev. WIKI main a786ada3 passed build 46606248884/job 142499656148 and Pages deploy 46606248913/job 142499892678 with exact Pages build version; artifact 15465289461. No reader copy changed in this verification-only run.",
    "wikiProductionBuildRun": 46606248884,
    "wikiProductionReportJob": 142500021933,
    "mainCurrentMasterHead": "18f863d5337bcbb18cd0d2755ce8c12c0170d07a",
    "mainDeploymentUrl": "https://c9114645.underlords.pages.dev",
    "wikiCurrentCommit": "a786ada3f573a45090534a56ee7585f30c5f3a06",
    "wikiBuildRun": 46606248884,
    "wikiBuildJob": 142499656148,
    "wikiPagesRun": 46606248913,
    "wikiPagesPreview": false,
    "wikiPagesArtifactId": 15465289461,
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/"
  },
  {
    "id": "photo-dean-supporttech-bridge-main-bio-repair-run244",
    "finding": "Dean/Beansprout's stable supporttech900 account and three Photoshoot entries are folded into the MAIN biography; WIKI already has the structured Cast dossier and Episode.",
    "source": "archive-miner-photo-submissions-2021 · archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-26-2310-dean-support-tech-bridge.md",
    "source_receipt_ids": [
      "826306036632649749",
      "826306043750907914",
      "826306057352642591",
      "828856418080653342",
      "835356396219269200",
      "849485682870583316"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-29",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/dean",
      "/episodes/dean-beansprout-supporttech-photoshoot-2021"
    ],
    "files": [
      "src/data/dossier-snapshots/dean.md",
      "src/data/integrator-episodes.ts",
      "src/data/character-biographies-dean.ts"
    ],
    "main_reader_status": "updated_verified_copy_repair",
    "main_reader_path": "src/content/people/dean.md",
    "main_reader_commit": "05431240d37474a488656ec27ce4e0fd04da9558",
    "main_workflow_run": 46326979532,
    "main_workflow_job": 141547937423,
    "main_live_verification": "success_exact_master_build_deploy_live_marker_on_descendant",
    "main_live_commit": "d027c140fa250e49abd6726bdb6c710782cfd347",
    "main_live_url": "https://underlords.pages.dev/people/dean/",
    "wiki_reader_status": "existing_cast_and_episode_verified_no_reader_change",
    "wiki_reader_paths": [
      "src/data/dossier-snapshots/dean.md",
      "src/data/integrator-episodes.ts#dean-beansprout-supporttech-photoshoot-2021"
    ],
    "wiki_reader_commit": "98b47317f7ed90e408bdef213ff4d5070fc1398d",
    "wiki_build_run": 46326052836,
    "wiki_build_job": 141544981386,
    "wiki_pages_run": 46326052824,
    "wiki_pages_deploy_job": 141545132008,
    "wiki_pages_report_job": 141545193644,
    "wiki_pages_build_version": "98b47317f7ed90e408bdef213ff4d5070fc1398d",
    "wiki_pages_preview": false,
    "wiki_verification": "success_exact_pages_build_version_preview_false",
    "verifiedAt": "2026-11-30T00:08:00Z",
    "note": "MAIN copy repair removes the visible source-housekeeping sentence and folds the three POSTED BY entries into Dean's existing person story. The stable account is 770767336780070913 / supporttech900 / ✔️ Support Tech; no MADE BY, CAPTURED BY, or FEATURING credit is inferred. WIKI's structured Cast dossier and dean-beansprout-supporttech-photoshoot-2021 Episode already cover the scene, so no duplicate WIKI prose was added. The older 2020 jk031 account and other same-label accounts remain unmerged absent a stable-ID bridge; Support Tech is not a formal technical office.",
    "main_live_workflow_run": 46327239277,
    "main_live_workflow_job": 141548763730,
    "main_live_verified_at": "2026-11-30T00:10:40Z",
    "main_current_production_commit": "d027c140fa250e49abd6726bdb6c710782cfd347",
    "main_current_production_run": 46327239277,
    "main_current_production_job": 141548763730,
    "wiki_current_live_commit": "537e4c4f771b3ac7177fb3a46b0053d7a690eee8",
    "wiki_current_live_build_run": 46328133658,
    "wiki_current_live_build_job": 141551538543,
    "wiki_current_live_pages_run": 46328133656,
    "wiki_current_live_pages_deploy_job": 141551758230,
    "wiki_current_live_pages_report_job": 141551822874,
    "wiki_current_live_pages_build_version": "537e4c4f771b3ac7177fb3a46b0053d7a690eee8",
    "wiki_current_live_pages_preview": false,
    "wiki_current_live_verification": "success_exact_pages_build_version_preview_false",
    "wiki_current_live_verified_at": "2026-11-30T00:19:42Z",
    "wiki_concurrent_reader_commits": [
      "014836b207be39d81c5694753e39737a11911f95",
      "c7172dc15e21c44c0b487624b9f2ead3237dd34a"
    ],
    "wiki_concurrent_reader_paths": [
      "src/data/dossier-snapshots/dean.md",
      "src/data/wiki.ts"
    ],
    "wiki_concurrent_reader_note": "Concurrent updates preserved: Dean's relatedPeople now includes Anthos, and the structured Dean dream Episode logline was tightened. These are separate WIKI changes; Run244 did not duplicate the Photoshoot Episode or Cast prose.",
    "readerPaths": [
      "/characters/dean"
    ],
    "source_candidate_file": "site-candidate-2026-08-26-2310-dean-support-tech-bridge.md",
    "receipt_ids": [
      "826306036632649749",
      "826306043750907914",
      "826306057352642591",
      "828856418080653342",
      "835356396219269200",
      "849485682870583316"
    ],
    "mainReaderStatus": "already_reader_covered_no_change",
    "mainReaderPaths": [
      "src/content/people/dean.md"
    ],
    "run301": {
      "reader_commit": "ec0d8a76eedb07a16408ad0f1b05be2d7ac7d1cb",
      "build_run": 46525086648,
      "pages_run": 46525086813,
      "pages_artifact_id": 15429600769,
      "build_status": "success",
      "pages_status": "success",
      "built_output_verified": true,
      "public_url": "https://bossmugen.github.io/underlords-wiki/",
      "verified_at": "2026-11-30T22:15:48Z"
    },
    "notes": "\nRun301: The actual Cast narrative module had omitted the three captionless Colors / Mafia / Beach entries even though the structured dossier and Episode were present. Folded the recurring participation into the person-first Dean narrative; no new Episode or image attribution."
  },
  {
    "id": "photo-quiet-profile-spines-main-copy-repair-run244",
    "finding": "Acoryuie, Lilly, and Ten already had accepted person-first coverage; MAIN copy repairs remove visible archive-report caveats while keeping the WIKI Cast dossiers structured and distinct.",
    "source": "archive-miner-photo-submissions-2021 · archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-26-2310-quiet-profile-spines.md",
    "source_receipt_ids": [
      "829140715128094720",
      "835675459324870656",
      "854860607747391548",
      "937176973833285712",
      "727964643922018324",
      "727964930682126368",
      "811708075354226768",
      "743806415860400228",
      "760607629973782531",
      "760607647371624549",
      "811388130233679872"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-29",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/acoryuie",
      "/characters/lilly",
      "/characters/ten"
    ],
    "files": [
      "src/data/dossier-snapshots/acoryuie.md",
      "src/data/dossier-snapshots/lilly.md",
      "src/data/dossier-snapshots/ten.md"
    ],
    "main_reader_status": "updated_verified_person_first_copy_repair",
    "main_reader_paths_changed": [
      "src/content/people/acoryuie.md",
      "src/content/people/lilly.md",
      "src/content/people/ten.md"
    ],
    "main_reader_commit": "05431240d37474a488656ec27ce4e0fd04da9558",
    "main_workflow_run": 46326979532,
    "main_workflow_job": 141547937423,
    "main_live_verification": "success_exact_master_build_deploy_live_marker_on_descendant",
    "main_live_commit": "d027c140fa250e49abd6726bdb6c710782cfd347",
    "main_live_url": "https://underlords.pages.dev/",
    "wiki_reader_status": "existing_cast_dossiers_verified_no_reader_change",
    "wiki_reader_paths": [
      "src/data/dossier-snapshots/acoryuie.md",
      "src/data/dossier-snapshots/lilly.md",
      "src/data/dossier-snapshots/ten.md"
    ],
    "wiki_reader_commit": "98b47317f7ed90e408bdef213ff4d5070fc1398d",
    "wiki_build_run": 46326052836,
    "wiki_build_job": 141544981386,
    "wiki_pages_run": 46326052824,
    "wiki_pages_deploy_job": 141545132008,
    "wiki_pages_report_job": 141545193644,
    "wiki_pages_build_version": "98b47317f7ed90e408bdef213ff4d5070fc1398d",
    "wiki_pages_preview": false,
    "wiki_verification": "success_exact_pages_build_version_preview_false",
    "verifiedAt": "2026-11-30T00:08:00Z",
    "note": "MAIN repairs remove visible archive narration and anti-fanon caveats while preserving the person-level reads: Acoryuie's quiet return pattern and Cinders/Juniper name sequence without inventing a transition mechanism; Lilly's Aether introduction without promoting it to UL in-game membership, her participatory social style, and the ordinary eggplant-recipe care scene; Ten's self-mythologizing legacy joke and repeat return. No new role, identity, relationship-status, or image-credit claim. WIKI's Cast dossiers already carry the structured reference treatment.",
    "main_live_workflow_run": 46327239277,
    "main_live_workflow_job": 141548763730,
    "main_live_verified_at": "2026-11-30T00:10:40Z",
    "main_current_production_commit": "d027c140fa250e49abd6726bdb6c710782cfd347",
    "main_current_production_run": 46327239277,
    "main_current_production_job": 141548763730,
    "wiki_current_live_commit": "537e4c4f771b3ac7177fb3a46b0053d7a690eee8",
    "wiki_current_live_build_run": 46328133658,
    "wiki_current_live_build_job": 141551538543,
    "wiki_current_live_pages_run": 46328133656,
    "wiki_current_live_pages_deploy_job": 141551758230,
    "wiki_current_live_pages_report_job": 141551822874,
    "wiki_current_live_pages_build_version": "537e4c4f771b3ac7177fb3a46b0053d7a690eee8",
    "wiki_current_live_pages_preview": false,
    "wiki_current_live_verification": "success_exact_pages_build_version_preview_false",
    "wiki_current_live_verified_at": "2026-11-30T00:19:42Z"
  },
  {
    "id": "club-only-dean-involuntary-fanfic-2026-11-29",
    "finding": "Dean's two 2021 UL dreams, presented as a structured Episode and a lived Dean–Anthos relationship beat: a whole-club wedding, then an animated Council/bacon-dragon dream that Anthos turns into a fanfic pitch.",
    "source": "archive-miner/club-only-2021-2026-hourly · archive-intake/club-only-2021-2026-longitudinal-20260819-1857/site-candidates.md#SC-005",
    "status": "integrated_verified",
    "integratedDate": "2026-11-29",
    "clearance": "PUBLIC TEXT ONLY",
    "publicRoutes": [
      "/characters/dean",
      "/episodes/dean-involuntary-fanfic"
    ],
    "files": [
      "src/data/dossier-snapshots/dean.md",
      "src/data/wiki.ts"
    ],
    "sourceFiles": [
      "archive-intake/club-only-2021-2026-longitudinal-20260819-1857/site-candidates.md#SC-005",
      "archive-intake/club-only-2021-2026-longitudinal-20260819-1857/deep-mining-findings.md",
      "archive-intake/club-only-2021-2026-longitudinal-20260819-1857/deep-mining-receipts.md",
      "archive-intake/club-only-2021-2026-longitudinal-20260819-1857/checkpoint.md"
    ],
    "sourceReceiptIds": [
      "796041775176876082",
      "796047928376426547",
      "809828559052341289",
      "809829159412695120",
      "809829431660249109",
      "809829588615561218",
      "809829716914864140",
      "809830531688693860"
    ],
    "mainReaderPath": "src/content/people/dean.md",
    "mainReaderCommit": "3ca4e2332383ad3f29408cef457a5df274d342e6",
    "mainWorkflowRun": 46327934077,
    "mainWorkflowJob": 141551009131,
    "mainLiveVerification": "success_exact_live_marker",
    "wikiReaderPaths": [
      "src/data/dossier-snapshots/dean.md",
      "src/data/wiki.ts#dean-involuntary-fanfic"
    ],
    "wikiReaderCommit": "c7172dc15e21c44c0b487624b9f2ead3237dd34a",
    "wikiBuildRun": 46327937200,
    "wikiBuildJob": 141551001130,
    "wikiPagesRun": 46327937139,
    "wikiPagesDeployJob": 141551131453,
    "wikiPagesReportJob": 141551210151,
    "wikiPagesBuildVersion": "c7172dc15e21c44c0b487624b9f2ead3237dd34a",
    "wikiPagesPreview": false,
    "verification": "success_exact_pages_build_version_preview_false",
    "verifiedAt": "2026-11-30T00:17:43Z",
    "note": "WIKI Cast dossier now records Anthos in Dean's relationships and explains the dream-to-fanfic exchange; the existing Episode carries the structured dream sequence. Period-sensitive sexualized outfit/pole-dancing detail is omitted because Dean's 2020 onboarding establishes the underage category and no safe later age chronology is established. Dream/baby-Underlords language remains nonliteral. MAIN carries the fuller person-first narrative."
  },
  {
    "id": "photo-laila-wiki-cast-bio-gap-repair-run245",
    "finding": "Laila's WIKI Cast route now has a structured, person-first biography instead of the generic fallback; MAIN already carried the fuller story.",
    "source": "archive-miner-photo-submissions-2021 · site-candidate-2026-08-27-0010-early-repeat-entry-context.md + people-index-addendum-2026-08-27-0010.md + incident-index.md#LOVE-Round",
    "source_receipt_ids": [
      "800197411184050256",
      "800197418440327239",
      "805686930972737556",
      "812055517882613810",
      "818481503155650623"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-29",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/laila",
      "/episodes/photoshoot-love-theme-announcement-2021"
    ],
    "files": [
      "src/data/character-bios-run245-photo-laila.ts",
      "src/data/character-page-data.ts",
      "src/data/dossier-snapshots/laila.md"
    ],
    "sourceFiles": [
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/checkpoint.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-27-0010-early-repeat-entry-context.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/people-index-addendum-2026-08-27-0010.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/incident-index.md#LOVE-Round"
    ],
    "main_reader_status": "existing_person_first_bio_verified_no_change",
    "main_reader_path": "src/content/people/laila.md",
    "main_reader_commit": "3ca4e2332383ad3f29408cef457a5df274d342e6",
    "main_workflow_run": 46327934077,
    "main_workflow_job": 141551009131,
    "main_live_verification": "success_exact_live_marker",
    "main_live_commit": "3ca4e2332383ad3f29408cef457a5df274d342e6",
    "main_live_url": "https://underlords.pages.dev/people/laila/",
    "wiki_reader_status": "new_structured_cast_bio_added",
    "wiki_reader_paths_changed": [
      "src/data/character-bios-run245-photo-laila.ts",
      "src/data/character-page-data.ts",
      "src/data/dossier-snapshots/laila.md"
    ],
    "wiki_reader_commit": "5ab392d0185aaea2ccfb883868fe57ab54245352",
    "wiki_build_run": 46329763199,
    "wiki_build_job": 141556634484,
    "wiki_build_status": "success",
    "wiki_preview_status": "success",
    "wiki_preview_target_url": "https://bossmugen.github.io/underlords-wiki/",
    "wiki_pages_build_version": "b6c2ef4c61f0184e6f7d9d03e086ea233907bacd",
    "wiki_pages_preview": false,
    "verification": "success_exact_pages_build_version_preview_false_on_current_live_main_descendant",
    "verifiedAt": "2026-11-30T00:55:37.721Z",
    "note": "The Cast entry and LOVE Episode already named Laila, and the dossier snapshot existed, but the visible character route fell back to generic copy because no character-bios module existed for her. Added a rich-required WIKI biography and rewrote the snapshot as a structured reference. The build emitted /characters/laila/index.html; Astro built 657 pages and the built-site audit passed with 26,600 internal references. MAIN already owns the fuller person-first biography, so this is intentionally WIKI-only. No new identity, role, visual style, or image-credit claim was introduced. Final metadata/report commit 8df2bc12a616bf20bcf7dc2b6021fdb2b76f86b6 also passed build run 46330512575/job 141559004829; /characters/laila/index.html was emitted again and built-site audit passed (657 HTML files, 26,600 internal references). wiki-preview status succeeded on that commit and points to the public Pages root; exact pages_build_version remains unavailable. Concurrent MAIN master change ad08a4eea2c8d08232a186f42a642aa03399da39 modifies src/content/people/candy.md after the last exact verified marker 3ca4e233. No Actions run/status for ad08a4ee was retrievable; it belongs to the other integrator and was left untouched. Laila's MAIN page itself was already present in the last exact verified marker. Run247 closed the exact Pages-version gap: current live Pages version is b6c2ef4c61f0184e6f7d9d03e086ea233907bacd (build 46331094585/job 141560871071; Pages 46331094581/deploy 141561013234/report 141561082626; preview=false). The build emitted /characters/laila/index.html, built 657 pages, and passed the audit (657 HTML files / 26,600 internal references). Current WIKI main head 533df180 is one metadata-only commit ahead of b6c2ef4c; compare confirms only INTEGRATION_STATE.md and the Run246 report changed. MAIN current production commit c166265 also emitted /people/laila/index.html and passed exact live-marker verification (run 46331699895/job 141562800494).",
    "wiki_current_live_commit": "b6c2ef4c61f0184e6f7d9d03e086ea233907bacd",
    "wiki_current_live_build_run": 46331094585,
    "wiki_current_live_build_job": 141560871071,
    "wiki_current_live_verification": "success_wiki_build_and_wiki_preview_status_on_exact_metadata_commit",
    "wiki_current_live_target_url": "https://bossmugen.github.io/underlords-wiki/",
    "wiki_current_live_verified_at": "2026-11-30T00:49:18.907Z",
    "wiki_final_metadata_commit": "8df2bc12a616bf20bcf7dc2b6021fdb2b76f86b6",
    "wiki_final_metadata_build_run": 46330512575,
    "wiki_final_metadata_build_job": 141559004829,
    "wiki_final_metadata_build_status": "success",
    "wiki_final_metadata_preview_status": "success",
    "wiki_final_metadata_preview_target_url": "https://bossmugen.github.io/underlords-wiki/",
    "main_last_verified_production_commit": "c1662650386c83b2aaf3eaefe86c971b7d617289",
    "main_last_verified_production_run": 46331699895,
    "main_last_verified_production_job": 141562800494,
    "main_global_current_production_status": "success_exact_live_marker",
    "main_concurrent_reader_commit": "ad08a4eea2c8d08232a186f42a642aa03399da39",
    "main_concurrent_reader_path": "src/content/people/candy.md",
    "main_concurrent_reader_owner": "other integrator",
    "main_concurrent_reader_verification": "The concurrent Candy reader commit ad08a4ee is included in current live production commit c166265; workflow 46331699895/job 141562800494 succeeded and the exact live marker matched.",
    "wiki_current_live_pages_run": 46331094581,
    "wiki_current_live_pages_job": 141561013234,
    "wiki_current_live_report_job": 141561082626,
    "wiki_main_head_at_verification": "533df18049497e059e382f23c6cdfe0196985c69",
    "main_last_verified_production_at": "2026-11-30T00:55:37.721Z"
  },
  {
    "id": "backroom-pass60-bobareii-cast-index-run249",
    "family": "BACKROOM",
    "status": "integrated_verified",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-60.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-60.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-60.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/rabbit-holes-pass-60.md"
    ],
    "receipt_ids": [
      "895299124923080754",
      "898155892124581929",
      "898159542578319390",
      "898159601067896893"
    ],
    "main_reader_paths_checked": [
      "src/content/people/bobareii.md"
    ],
    "main_reader_status": "already_reader_covered_no_edit",
    "wiki_reader_paths_changed": [
      "src/data/cast-run1626-backroom-bobareii.ts",
      "src/data/cast.ts"
    ],
    "wiki_existing_reader_paths": [
      "src/data/dossier-snapshots/bobareii.md",
      "src/data/integrator-episodes.ts#moments-submission-side-door-2021"
    ],
    "wiki_reader_commit": "871855549639ed74bbbd580fa8aa4e5ecf1d3089",
    "wiki_build_run": 46333989471,
    "wiki_build_job": 141569985407,
    "wiki_build_status": "success",
    "wiki_build_html_pages": 658,
    "wiki_build_internal_references": 26641,
    "wiki_current_head": "7937675f4b56065176b1cd4a465caf0c82013179",
    "wiki_current_build_run": 46334138064,
    "wiki_current_build_job": 141570454782,
    "wiki_current_build_status": "success",
    "wiki_current_build_html_pages": 658,
    "wiki_current_build_internal_references": 26645,
    "wiki_current_pages_preview_status": "success",
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/",
    "wiki_pages_build_version": null,
    "wiki_verification": "success_build_and_public_pages_preview; exact pages_build_version not exposed",
    "main_last_verified_live_commit": "c1662650386c83b2aaf3eaefe86c971b7d617289",
    "main_last_verified_workflow_run": 46331699895,
    "main_last_verified_workflow_job": 141562800494,
    "verified_at": "2026-11-30T01:22:46.827Z",
    "remaining_family_media_holds": 3,
    "distinct_accepted_ab_remainder": "unknown_not_certified_not_zero",
    "note": "Pass60's MAIN person page, WIKI dossier snapshot, and structured Moments Side Door Episode already existed. The missing piece was BobaReii's allCharacters/archive-cast entry, so the dossier did not generate a character route or become a searchable Cast entry. Added the replacement-account identity only (stable ID 896820613996482662); original account ID remains unknown, historical age omitted, Passerby Pro/Recruiter not promoted to a role, and the uninspected Moments image received no creator/capturer/featured attribution. WIKI-only repair because MAIN already owns the person-first story. The 3 remaining BACKROOM media holds and unknown accepted A/B remainder remain open.",
    "files": [
      "src/data/cast-run1626-backroom-bobareii.ts",
      "src/data/cast.ts"
    ]
  },
  {
    "id": "photo-marsy-new-year-rich-cast-bio-run255",
    "family": "PHOTO_SUBMISSIONS",
    "finding": "Marsy's New Year Photoshoot scene now opens from a rich, person-first WIKI Cast biography instead of the generic character-page fallback.",
    "source_branch": "archive-miner-photo-submissions-2021",
    "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
    "source_files": [
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-25-1545-marsy-new-year-worries.md"
    ],
    "receipt_ids": [
      "797940012574179338"
    ],
    "attachment_ids": [
      "797940011956699143"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-29",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/marsy"
    ],
    "wiki_reader_paths_changed": [
      "src/data/character-bios-run255-photo-marsy.ts",
      "src/data/character-page-data.ts"
    ],
    "wiki_existing_reader_paths": [
      "src/data/dossier-snapshots/marsy.md",
      "src/data/cast-run1627-backroom-marsy.ts",
      "src/data/cast.ts"
    ],
    "wiki_cast_index_commit": "0c1b7d905528172edc3eb71cf9316a2f85afaf8a",
    "wiki_reader_commit": "3f87afbfc407a89f48e3a9bce2f0dbbf0d2246ae",
    "wiki_build_run": 46364993551,
    "wiki_build_job": 141668529028,
    "wiki_build_status": "success",
    "wiki_pages_run": 46364993605,
    "wiki_pages_jobs": [
      141668572717,
      141668722556,
      141668840181
    ],
    "wiki_pages_status": "success",
    "wiki_verification": "success_exact_head_build_and_pages_deploy; wiki-preview commit status success; pages_build_version not exposed",
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/",
    "main_reader_paths_checked": [
      "src/content/people/marsy.md"
    ],
    "main_reader_status": "already_person_first_and_live_no_new_main_edit",
    "main_reader_commit": "1f100209db556301ceff77b9c97b0af7063273eb",
    "main_production_run": 46358294509,
    "main_production_job": 141647433536,
    "main_live_verification": "success_exact_live_marker",
    "main_current_head": "54479dd54019a551757441381d130c9e7bab5229",
    "canonLocks": [
      "Marsy POSTED the caption; originality is unresolved.",
      "The underlying image was not visually inspected; no MADE BY, CAPTURED BY, or FEATURING credit is claimed.",
      "Ten Milk_Love reactions are social response, not judging or winner evidence.",
      "The November 2020 Wall tag is an invitation to an older story, not proof Marsy participated in the original incident or joined the game on that date."
    ],
    "remainingAggregateHandoffs": 2,
    "remainingSourceBlockedHeadings": 3,
    "supersededHeadings": 1,
    "distinctAcceptedABRemainderStatus": "unknown_not_certified_not_zero",
    "notes": "WIKI-only rich-biography repair. The existing dossier and searchable Cast entry already carried Marsy's scene, but no character-bios module existed and marsy was absent from richRequired, so the route would use generic fallback copy. Added a compact WIKI-specific person-first biography and required the rich module. MAIN's src/content/people/marsy.md already carries the richer story and its Run254 copy repair is live. No duplicate Episode or MAIN prose was added. The candidate is one reader-quality subtask, not exhaustion of the Photo family.",
    "files": [
      "src/data/character-bios-run255-photo-marsy.ts",
      "src/data/character-page-data.ts"
    ]
  },
  {
    "id": "backroom-pass60-ephxs-reiinnaa-person-first-wiki-bio-gap-run254",
    "status": "integrated_verified",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/manifest.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-60.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-60.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-60.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-60.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/rabbit-holes-pass-60.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/people-index-pass-60.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/incident-index-pass-60.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/chronology-pass-60.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-61.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-61.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-61.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-61.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/rabbit-holes-pass-61.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/people-index-pass-61.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/incident-index-pass-61.md"
    ],
    "receipt_ids": [
      "871220461395124304",
      "871220484782567425",
      "871220485453651979",
      "879237597300408341",
      "928732197270220860",
      "887091618992242740",
      "887091961109049395",
      "887271925544546344",
      "891842910838988800",
      "891843127713890355"
    ],
    "files": [
      "src/data/character-biographies-run254-backroom-visitors.ts",
      "src/data/character-biographies-all.ts",
      "src/data/character-page-data.ts"
    ],
    "reader_commit": "67059e946b86892f6db3da501001e4be05c204af",
    "reader_build_run_id": 46372579420,
    "reader_build_job_id": 141692610555,
    "reader_pages_run_id": 46372579421,
    "reader_deploy_job_id": 141692867218,
    "reader_report_job_id": 141692961309,
    "latest_pages_build_version": "7fea547092e78f7d65c8c10432b1e768dba17448",
    "latest_build_run_id": 46373802366,
    "latest_build_job_id": 141696517341,
    "latest_pages_run_id": 46373802345,
    "latest_deploy_job_id": 141696686974,
    "latest_report_job_id": 141696785822,
    "artifact_id": 15355746420,
    "verified_at": "2026-11-30T07:27:41Z",
    "notes": "WIKI-only biography-route repair. MAIN already has person-first src/content/people/ephxs.md and reiinnaa.md. WIKI already had structured Cast overlays, dossier snapshots, Quotes/Relationships and the shared Moments Submission Side Door Episode, but neither character had a dedicated narrative module or narrativeRequired guard; the character routes therefore fell back to generic profile copy. Added distinct WIKI-specific narratives for Ephxs and Reiinnaa and made both required. No MAIN prose or duplicate Episode was added. At the Run254 cross-check, Panda/Eos WALTZ was represented in MAIN and the WIKI structured dossier/Episode, but its visible WIKI Cast narrative gap was not caught; Run343 separately repaired that Cast layer. Candy WINTER remains represented; no duplicate Episode was added. Reader commit 67059e9 passed Build Underlords Wiki run 46372579420 and Pages run 46372579421. Concurrent WIKI HamitteY biography commits 1b1a3fa and 40a9774 were preserved; the latest main head 40a9774 also passed build run 46372970005 and Pages run 46372969983, with wiki-build and wiki-preview statuses success. Run257 current-production recheck: current WIKI main 7fea547092e78f7d65c8c10432b1e768dba17448 passed Build run 46373802366 and Pages production deployment run 46373802345 (deploy job 141696686974, report job 141696785822). Deployment log explicitly says preview=false and pages_build_version exactly 7fea547092e78f7d65c8c10432b1e768dba17448; artifact 15355746420. The Ephxs and Reiinnaa person-first routes remain live. Concurrent HamitteY reader changes in the same WIKI head were preserved and not authored by this BACKROOM repair."
  },
  {
    "id": "backroom-pass35-celeana-trigger-image",
    "status": "source_blocked_uninspected",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-35.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-35.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-35.md"
    ],
    "receipt_ids": [
      "850499110141558814",
      "850498788299636747"
    ],
    "attachment_ids": [
      "850498788299636747"
    ],
    "files": [],
    "notes": "The reverse-Marie-Kondo line is Ren's joke characterization. Trigger screenshot remains uninspected; do not turn it into literal animal preferences, taxidermy, or a hobby."
  },
  {
    "id": "backroom-pass35-tae-roach-casualty-screenshot",
    "status": "source_blocked_uninspected",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-35.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-35.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-35.md"
    ],
    "receipt_ids": [
      "870839877246275625",
      "870839877002993684"
    ],
    "attachment_ids": [
      "870839877002993684"
    ],
    "files": [],
    "notes": "The text-only casualty line is now separately integrated and verified in the active Tae Cast narrative and Roach Running Gag. This row tracks only attachment 870839877002993684; the binary remains uninspected, so exact mechanics, image contents, and media credits stay unpublished."
  },
  {
    "id": "backroom-pass36-img-8410-visual-hold",
    "status": "source_blocked_uninspected",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-36.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-36.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-36.md"
    ],
    "receipt_ids": [
      "973675315169738804"
    ],
    "attachment_ids": [
      "IMG_8410.png"
    ],
    "files": [],
    "notes": "The image is a visual hold. Preserve surrounding text separately; do not describe image content before inspection."
  },
  {
    "id": "backroom-war-room-2022-2023-raw-zip",
    "status": "source_blocked_unavailable",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/manifest.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/rabbit-holes-pass-61.md"
    ],
    "receipt_ids": [],
    "files": [],
    "notes": "The original 6 war room.zip is named in metadata, but its raw backing bytes are unavailable in this runtime. Reopen only if the ZIP or an equivalent recoverable transcript is supplied; do not substitute public announcements."
  },
  {
    "id": "photo-submissions-aggregate-handoffs-open-run258",
    "finding": "Photo Submissions remains pending: 28/28 named candidate files and 34/34 cumulative headings are dispositioned (16 reader-covered, 14 workflow-verified, 3 source/provenance-blocked, 1 superseded). No unrepresented file-level text-safe A/B remains, but the two aggregate handoffs remain open and the distinct accepted A/B remainder is unknown/not certified/not zero.",
    "source": "archive-miner-photo-submissions-2021 · archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates.md + site-candidates-hourly.md",
    "status": "pending_publication",
    "clearance": "UNRESOLVED_AGGREGATE_HANDOFF",
    "publicRoutes": [],
    "files": [],
    "notes": "Run797 2026-12-01T00:46:32Z: the Ansun Cast narrative layer is now repaired; MAIN /people/ansun already carried both scenes. WIKI dossier and existing Episodes were already present, but the rendered Cast story omitted the April COLORS setup and October NightLife pre-launch image. Reader commit 4def1f62c9c2c5f96cfae9834e2951594338beb7 passed build 46547464342 and Pages run 46547464039 (deploy/report success; preview=false; exact pages_build_version; artifact 15440300210 contains the rendered Cast paragraph). The older Run303 Grimlee pending-verification note is superseded by the Run304 artifact/deploy verification and must not be treated as still pending. This aggregate family row remains pending_publication because two aggregate handoffs remain open and accepted A/B remainder is unknown/not certified/not zero. Do not infer exhaustion or advance the Photo cursor.\nRun310 2026-12-01T00:58:43Z: checkpoint-first publication-debt audit on archive-miner-photo-submissions-2021 at HEAD/last_consumed d45d441feca0110e9495f49b13df9666982bb45c. Read the current checkpoint, both aggregate handoffs, both integrator handoffs, manifest, integration-state, open-questions, receipt-index and media-index; reconciled against MAIN's current channel override/person ledger and WIKI's structured Cast/Episode rows. No unrepresented file-level text-safe A/B or new WIKI reader gap was found. The most recent reader gap (Ansun's April COLORS setup + October NightLife pre-launch image) is already integrated and verified at 4def1f62c9c2c5f96cfae9834e2951594338beb7; build 46547464342; Pages deploy 46547464039; artifact 15440300210. The aggregate family row remains pending_publication: 28 named files / 34 headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded), 0 unrepresented text-safe A/B in the classified set, two aggregate handoffs open, distinct accepted A/B remainder unknown/not certified/not zero. Exact source dependencies remain in run310_audit; no reader path changed and no Photo consumed SHA advanced.\nRun323 2026-12-01: checkpoint-first cross-surface audit against current MAIN channel/person pages and WIKI Cast/dossier/narrative/Episode/route resolver. The 28 named candidate files and 34 aggregate headings remain classified: 14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded; 0 unrepresented file-level text-safe A/B in that classified set. Two aggregate handoffs remain open; accepted A/B remainder is still unknown/not certified/not zero. The one newly found reader defect was HamitteY's selected WIKI run39 Cast narrative using he/him despite unconfirmed pronouns; repaired name-first and deployed on WIKI commit 94ea2324d015a1450b2db4a70fe8b02908b68601 (build 46569903761/job 142378165611; Pages run 46569903807, build job 142378165923, deploy job 142378427737, report job 142378541633; wiki-build and wiki-preview statuses success on exact commit). MAIN /people/hamittey already used name/neutral phrasing; no duplicate MAIN copy. Source candidate site-candidate-2026-08-27-0010-hamittey-entry-to-flowers.md; receipts 800632681950871552 and 819966871330750494 (Lobby role/map context 800632847504769055). No new A/B, no new Episode, no media description or creator/capturer/featured credit.\nRemaining dependencies: winner→poster bridge 795646309440815114; missing reply parents 835940038549569627 and 872535327926009928; inaccessible original media 835598011547516950 and 850373606083919892; Type-X context 897041554089332737; Mërcy identity/context 907472763281887304; event-channel audience/visibility; unsupported media credits. Process each safe text candidate independently; do not infer exhaustion or zero remainder.\nRun323 artifact-audit correction: GitHub Pages artifact 15450260793 (SHA-256 e71cd968db6a6dbb83ff54d743fc1faa9105f14957d0bdffe61911a8f59ab9c9) for reader commit 94ea2324d015a1450b2db4a70fe8b02908b68601 was extracted and inspected. The visible /characters/hamittey narrative was already name-neutral via the dedicated helper and contained Petty Crimes; the edited character-biographies-run39.ts copy was a dormant alternate, not the rendered narrative. Its cleanup is a fallback-safety correction, not a reader-facing page change. No new A/B or visible gap was found in this candidate. The aggregate family remains pending_publication with two handoffs open and accepted A/B remainder unknown/not certified/not zero.\nRun341 2026-12-01T08:54:03.365Z: checkpoint-first Photo Submissions cross-surface audit at miner HEAD/last_consumed d45d441feca0110e9495f49b13df9666982bb45c. No next missing text-safe Cast/dossier/Episode item was found. Checked candidate source files: site-candidate-2026-08-26-2210-nhou-self-poop-reaction.md (812921630560092200; existing Nhou Cast Petty Crimes + Episode); site-candidate-2026-08-26-2210-newcomers-to-photoshoot.md (Lena 811307210042638386 / 811307380625244212 / 819661719185129504; Tamika 819094231175266315 / 820766022272811008; Crystalia 808952593152999434 / 812217820729311255; existing dossiers/Cast); site-candidate-2026-08-26-2310-quiet-profile-spines.md (Acoryuie 829140715128094720; Lilly 811708075354226768; Ten 811388130233679872; existing dossiers and visible Cast narratives); site-candidate-2026-08-26-2310-dean-support-tech-bridge.md (826306036632649749 / 826306043750907914 / 826306057352642591 / 828856418080653342 / 835356396219269200 / 849485682870583316; existing Dean dossier/Episode); site-candidate-2026-08-26-2110-photoshoot-event-commands.md (904887320279396372 / 915994853228281897 / 915994951878340658 / 923268688151445544; Gabu Cast/runbook already present); site-candidate-2026-08-25-0845-stalker-schedule-overrun.md (854029437342056510 / 857726839391518722 / 858218763420827658 / 858525835572281363 / 859080523488690176; existing STALKER Episode and Yoza Cast/dossier); site-candidate-2026-08-25-1045-waltz-partner-production.md (865351719114113045 / 866931278216298516; existing KOREA/Woohyuk and Bishop/Tofu dossiers/Cast). The two aggregate handoffs remain open; 28/28 candidate files and 34/34 headings are dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded), 0 unrepresented file-level text-safe A/B, accepted A/B remainder unknown_not_certified_not_zero. Exact blockers remain: winner→poster 795646309440815114; missing parents 835940038549569627 / 872535327926009928; uninspected originals 835598011547516950 / 850373606083919892; Type-X context 897041554089332737; Mërcy identity/context 907472763281887304; event-channel audience/visibility and unsupported maker/capturer/featured credits. No WIKI reader path changed and no consumed-SHA advance; keep pending_publication, not exhausted. Current pre-Run341 WIKI production marker 99a022184b1d77a89bacdcdbfdc5f64e94e177ec, build 46608514067, Pages deploy 46608513899, artifact 15466418173 (666 HTML pages / 26,996 internal references); metadata-only state/ledger update is being validated by the next build/deploy.\nRun344: Ren/Tae WALTZ caption attribution corrected and Cast-visible on both WIKI character routes; this is one candidate-level repair, not aggregate closure. 28 named files / 34 headings remain dispositioned; 2 aggregate handoffs remain open; 3 source/provenance holds and 1 superseded heading remain; accepted A/B remainder unknown_not_certified_not_zero.\nRun362 2026-12-01T15:39:25Z: the YｏＣｈａｎ9 Scary candidate (`site-candidate-2026-08-25-1245-yochan9-scary-eyes.md`; receipts 900068070364684408 / 900196282289774612) was already present in MAIN /people/yochan9 and the WIKI Cast record/dossier, but the WIKI structured Episode was missing. Added `/episodes/yochan9-scary-eyes-2021/` and indexed the exact `👀` caption in the Cast quote section. WIKI reader commit 6364cbb99342a39a78f94f528b3e8dee3d08c80e passed build 46681480514/job 142763745460 and Pages deploy 46681480284 (build job 142763874415, deploy job 142764221695, report job 142764404238), preview=false; artifact 15503729575 (sha256:2db928827183275e6a25ad00a7970249b98be1c11ec17f653e13db7569441d55) was inspected and contains both the Cast Episode link/quote and the Episode page. MAIN already carried the person-first scene and was verified live on 72d6d85972b2f0b6edd0d3781c043da1da0eb4a0 (run 46676404286/job 142745362534). This candidate-level WIKI repair does not close the family: 28/28 named files and 34/34 headings remain dispositioned; two aggregate handoffs remain open; accepted A/B remainder remains unknown_not_certified_not_zero; source/provenance holds remain. No Photo consumed-SHA advance.\nRun375 2026-12-01T19:00Z: full assigned Photo Submissions cross-surface audit at miner HEAD d45d441feca0110e9495f49b13df9666982bb45c. Re-read checkpoint.md, findings.md, open-questions.md, manifest.md, integration-state.md, media-index.md, receipt-index.md, both cumulative handoffs, the exhaustion handoff/audit, and all 28 named site-candidate files. Reconciled 34 cumulative headings against current MAIN person pages/event override and WIKI Cast dossiers/Episodes. No unrepresented file-level text-safe A/B and no current rendered reader gap were found.\nAlready-covered examples: site-candidate-2026-08-25-0545-anayss.md (849378136923832320 / 849378339021520957 / 850859310183088128) is in MAIN /people/anayss + event story and WIKI Anayss Cast/dossier + beach-example-photos-five-minute-launch-2021; site-candidate-2026-08-25-0645-early-repeat-cohort.md is in MAIN event copy and WIKI LEXI/Laila/Miihi Cast dossiers; site-candidate-2026-08-25-2045-gilli-ren-repeat-example-pair.md (871516734203527198 / 871516826079731712 / 876518547826819121 / 876519248116219915) is in MAIN and WIKI gilli-ren-august-example-photos-2021; site-candidate-2026-08-25-0945-family-deadline-elasticity.md (907316247161614426 / 910066620104310825 / 911677800908472430) is in MAIN and the active WIKI Family deadline Episode; site-candidate-2026-08-26-2010-love-theme-resolved.md (807324522075652176 / 807911063990566912) is in MAIN and WIKI photoshoot-love-theme-announcement-2021; site-candidates.md section Tips lane now has a direct July receipt (862299611249770507) is in MAIN and WIKI photoshoot-waltz-entrants-become-partners-2021; site-candidate-2026-08-25-1745-mafia-correction-aftershocks.md (835940155058946059 / 835981780900642876 / 836029764804149298 / 836029867464065054) is in MAIN and WIKI juicy-cookie-crop-editor-paradox-2021. No duplicate prose was added.\nInventory remains 28/28 named files classified; 34/34 cumulative headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B; 2 aggregate handoffs remain open; distinct accepted A/B remainder remains unknown_not_certified_not_zero, not zero. Keep WAITING/pending_publication; do not advance the Photo cursor or declare family exhaustion.\nExact holds: winner-to-poster bridge 795646309440815114; missing reply parents 835940038549569627 / 872535327926009928; inaccessible original media 835598011547516950 / 850373606083919892; Type-X context 897041554089332737; Mërcy identity/context 907472763281887304; event-channel audience/visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits. No reader paths changed this run.\nCurrent MAIN production marker 2b3b4570435822921bcf73420c0b8819e46e6579 (run 46718851049/job 142898376777); current WIKI production Pages version a5389232c21584d3aa9a01c0f3a4cfee75799341 (build 46720645882/job 142904805877; Pages 46720645915/deploy job 142905201794; preview=false; artifact 15526693951).\nRun391 2026-12-01T20:04:06.536Z: WIKI aggregate handoff recheck at miner HEAD d45d441feca0110e9495f49b13df9666982bb45c. The 00:10 HamitteY candidate (800632487029112863 / 800632681950871552 / 800632847504769055 / 819966871330750494) is already in the active HamitteY Cast narrative and dossier; the early-repeat candidate is already represented in the LEXI, Laila, and Miihi Cast narratives/dossiers (all listed receipt IDs in sourceFiles/receiptIds). Inspected the current WIKI Pages artifact 15534875713 from main f599ecabe4185728c4ae8a177080363bfe4012dd; the four character routes are present. No WIKI reader file changed. Build 46732318792 and Pages deploy 46732318458 succeeded. The WIKI state append was committed as bb809bb9297e2f8924418f0454328d97ab331632. Keep status pending_publication: 28/28 named files and 34/34 headings dispositioned, 0 unrepresented file-level text-safe A/B, 2 aggregate handoffs open, accepted A/B remainder unknown_not_certified_not_zero. Exact source holds remain in the existing row; do not mark family exhausted.\nRun394 2026-12-01T21:11:40.705Z: checkpoint-first assigned Photo audit at HEAD/last_consumed d45d441feca0110e9495f49b13df9666982bb45c. Reconciled both cumulative handoffs against current MAIN person/event owners and WIKI Cast/dossier/Episode owners. Persephone's apology; Lena/Tamika/Crystalia onboarding; Sye's hundred-tries → Example Photos progression; Ansun's Colors/NightLife example-image work; Gabu's Photoshoot Event commands; Cookie's separate anonymous follow-up; Dora/Lapis Waltz pairings; WolfPhenix's Stalker prompt; and Suzimasu's Festival title-card beat are already represented. No new text-safe A/B or rendered Cast/Episode gap; no reader paths changed. Inventory remains 28/28 named files and 34/34 headings dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded), 0 unrepresented file-level text-safe A/B, 2 aggregate handoffs open, accepted A/B remainder unknown_not_certified_not_zero. Exact holds remain 795646309440815114; 835940038549569627 / 872535327926009928; 835598011547516950 / 850373606083919892; 897041554089332737; 907472763281887304; event-channel audience/visibility; unsupported media credits. Keep pending_publication; do not mark family exhausted or advance Photo consumed SHA.\nRun397 2026-12-01T22:02:00Z: checkpoint-first direct-branch review of archive-miner-photo-submissions-2021 at HEAD/last_consumed d45d441feca0110e9495f49b13df9666982bb45c. Re-read both aggregate handoffs, integration-state, exhausted handoff, 00:10 HamitteY and early-repeat candidate files, findings, receipts, people addendum and rabbit holes. Compared the four named entrants against current MAIN biographies and WIKI Cast narratives/dossiers: HamitteY, LEXI, Laila and Miihi already carry the relevant entry/status and LOVE→Lonely→Flowers chronology. WIKI reader paths unchanged; no new Episode, duplicate prose or media attribution. Keep this aggregate row pending_publication: 28/28 named candidate files and 34/34 headings remain dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented file-level text-safe A/B; two aggregate handoffs remain open; accepted A/B remainder unknown_not_certified_not_zero. Exact blockers remain winner→poster 795646309440815114; missing reply parents 835940038549569627 / 872535327926009928; inaccessible original media 835598011547516950 / 850373606083919892; Type-X context 897041554089332737; Mërcy identity/context 907472763281887304; event-channel audience/visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits. No Photo consumed-SHA advance or family closure.\n2026-12-02T01:10:50Z: assigned Photo audit at miner HEAD d45d441feca0110e9495f49b13df9666982bb45c. Rechecked 28/28 candidate files / 34/34 headings (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented text-safe A/B; 2 aggregate handoffs remain open; accepted A/B remainder unknown_not_certified_not_zero. Current MAIN and WIKI sources already carry the text-safe candidates: HamitteY/Flowers; LEXI/Laila/Miihi early-repeat; Ren/Dora sentence rule and repair path; DarkAsrai/Aizzy ferris wheel; Han's three-week return; NightLife live rule patch; Confident Kitten text-only repeat; Type-X and Mërcy participant facts. No reader paths changed. Exact holds: winner→poster 795646309440815114; missing parents 835940038549569627 / 872535327926009928; uninspected Confident Kitten media 835598011547516950 / 850373606083919892; Type-X 897041554089332737; Mërcy 907472763281887304; event audience/visibility; unsupported maker/capturer/featured credits. MAIN live 6aca8c26132a8b6db22f670005b9be0a9334f2d6 (run 46785583385/job 143134551649 SUCCESS); WIKI live e1f2f76e968a12a1a91f115033b476bf9adc2400 (build 46785684318/job 143134898729 SUCCESS; Pages 46785684293/job 143135181275 SUCCESS, preview=false, artifact 15560245021). Keep pending_publication; no Photo cursor advance.\nRun409 2026-12-02T02:10Z: the assigned Photo branch remains at HEAD/last_consumed d45d441feca0110e9495f49b13df9666982bb45c with no miner delta. The named candidate site-candidate-2026-08-27-0010-hamittey-entry-to-flowers.md (receipts 800632487029112863 / 800632681950871552 / 800632847504769055 / 819966871330750494) is already represented; this run repaired residual copy defects rather than inventing a new A/B claim. MAIN src/content/people/hamittey.md replaced the unsupported `for himself` with name-first `Hami`; commit 0cc0f6654ad2f9550c37bade26db99364ca1a34d passed Cloudflare production run 46792029473/job 143156597162 with exact live-marker match. WIKI src/data/character-biographies-hamittey.ts removed `herself` from the Water-saviour Petty Crimes line. WIKI's Aug 3 2021 welcome-back Episode now uses HamitteY/Hami instead of unsupported pronouns, and the duplicate earlier entry was removed; see the WIKI episode repair row. WIKI final reader commit b79973b852c0600f4c1393b3fb405f4831df44a9 passed Astro build 46792756242/job 143159064349 and Pages deploy 46792756442 (build 143159120038, deploy 143159405748, report 143159528693), preview=false, exact Pages build version; artifact 15561983737 SHA-256 0976e98867cc949db199d2f2f8870c329bf71c71238f643267d2c396e78b5e4d was extracted and verified at characters/hamittey/index.html. The page has exactly one Aug 3 welcome-back Episode; `She TRUE-REPLIES` / `she forgot she had the screenshot` are absent; name-first replacements are present. No new source A/B, no new image description, and no MADE BY/CAPTURED BY/FEATURING credit.\nThis is a reader-copy repair only; the Photo family remains pending_publication with two aggregate handoffs open and accepted A/B remainder unknown_not_certified_not_zero. Do not mark the family exhausted or advance the Photo cursor. Run411: the next named Photo candidates are already represented on MAIN and WIKI; no reader gap. Two cumulative handoffs remain open, accepted A/B remainder remains unknown/not certified/not zero, and the exact source blockers remain item-level. No duplicate Cast prose or Episode added. Concurrent WIKI Candy Cast copy-depth repair is now integrated_verified on the WIKI-only narrative path; MAIN already had the person-first Candy page. This is not a new A/B finding and does not close the two open aggregate handoffs.\nRun413 2026-12-02T02:57:45Z: Han and Cookie candidate scenes are already represented on MAIN and WIKI; no reader gap. Current WIKI artifact 15563549898 was extracted and inspected, including Han Cast/Episode and Cookie/Gilli Cast + juicy-cookie-crop-editor-paradox-2021 Episode. Aggregate Photo remains pending_publication; 0 unrepresented text-safe file-level A/B, 2 aggregate handoffs open, accepted A/B remainder unknown_not_certified_not_zero. Exact blockers retained: 795646309440815114, 835940038549569627, 872535327926009928, 835598011547516950, 850373606083919892, 897041554089332737, 907472763281887304.\nRun415 final verification refresh 2026-12-02T03:46:19Z: WIKI main advanced concurrently from 20d72 to f4bc4563809843fb3d909594c2ea9b884a5babbe for a separate Sye biography edit; that edit was preserved and is included in the current successful build. Build run 46804899737/job 143200328458 and Pages run 46804899747 (build 143200329093, deploy 143200538626, report 143200650508) succeeded; exact pages_build_version f4bc4563809843fb3d909594c2ea9b884a5babbe. Artifact 15568760413 SHA-256 98267bd7c9c196c26984885f888cc978e1bbba8051d873f294b221c209fbe6de was extracted and inspected: 670 HTML pages / 27,305 internal references. Persephone, Aizzy and Grimlee Cast/Episode routes remain present; Laila, Miihi, HamitteY, Sye, Ansun, Han and Cookie pages/scenes remain present. Main production now also verifies at 6a9ef4ca538c1d9437885976ad11a5091e2efe2c (run 46805427977/job 143202137313). No reader path changed by this run; aggregate remains pending_publication with two handoffs open and A/B remainder unknown_not_certified_not_zero.\n\nRun415 final current WIKI verification refresh 2026-12-02T03:59:30Z: WIKI main 549e0f944e873d7b953f709d1d4760af265e0d0c passed Build 46805763560/job 143203266604 and Pages 46805763570 (build 143203323209, deploy 143203550764, report 143203642366), preview=false; exact pages_build_version matches. Artifact 15567653475 SHA-256 4c58a3acf726d7175589d4d1555e18408e76c87c549f4fa778c5f6a9c7b0e140, 670 HTML pages / 27,305 internal references. The three legacy rows are integrated_verified against this current reader artifact; aggregate remains pending_publication. MAIN live marker 0f3c5f9 verified in Cloudflare run 46806334614/job 143205188409. No reader content changed by this verification update.\n\nRun424 2026-12-02T07:09:47.254Z: 28/28 named files and 34/34 headings dispositioned; 0 actionable text-safe file-level A/B; 2 aggregate handoffs open; accepted A/B remainder unknown_not_certified_not_zero. Current ledger parity: 45 integrated_verified, 1 pending_publication aggregate, 1 source_blocked_uninspected original-media row. No reader path changed and no consumed SHA advanced. Exact source dependencies are recorded in INTEGRATION_STATE.md Run424.\nRun424 verification close 2026-12-02T07:14:03.270Z: metadata commit 991c036 built successfully; Pages attempt cancelled by newer pushes. Descendant f37523ad7303a4569e9cd87758b74e305a5d9a03 contains this ledger/state update and passed Build 46830529605 plus Pages 46830529559 (deploy/report 143286478660 / 143286587384), preview=false, exact version, artifact 15580010389. Aggregate remains pending_publication; no reader path or consumed SHA changed.\nRun427 2026-12-02T09:05Z: checkpoint-first cross-surface audit found no unrepresented text-safe A/B or current Cast/Episode gap. HamitteY's Flowers material is already in the active run39 Cast narrative; LEXI's narrative module is included by the eager character-biographies glob; Laila and Miihi have explicit modules; the contest-launch genealogy and Dora repair already have Episode ownership. 28/28 named files and 34/34 aggregate headings remain dispositioned (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 actionable text-safe file-level A/B; 2 aggregate handoffs remain open; accepted A/B remainder unknown_not_certified_not_zero. Exact holds: 795646309440815114 winner→poster bridge; 835940038549569627 / 872535327926009928 missing reply parents; 835598011547516950 / 850373606083919892 inaccessible originals; 897041554089332737 Type-X context; 907472763281887304 Mërcy identity/context; event-channel audience/visibility; unsupported MADE BY/CAPTURED BY/FEATURING credits. Keep pending_publication / UNRESOLVED_AGGREGATE_HANDOFF; no reader path or consumed SHA changed. Run report: integration-state/run-427-photo-submissions-no-gap.md.\nRun431 2026-12-02T10:12:22.480Z: Mërcy's displayed-name-only Family participation claim (receipt 907472763281887304) is already present in Cast route /characters/mercy-display-name-2021 and Gabu runbook Episode; current main-branch Pages artifact 15589784061 was extracted and inspected. Recorded this public subclaim as integrated_verified only. Stable identity/context and attachment remain held; aggregate remains pending_publication with two open handoffs and accepted A/B remainder unknown_not_certified_not_zero. No WIKI reader path changed.\nRun439 2026-12-02T12:25:16Z: Photo owner re-read checkpoint.md first, both cumulative handoffs, findings, manifest, receipt index, open questions, integration-state and exhausted handoff at branch HEAD d45d441feca0110e9495f49b13df9666982bb45c = last_consumed_sha. Selected next text-safe candidates Syv (850889189578768415 / 900109479109095494), Ghostt (895202127616569365 / 900159114997095494), Marsy (797940012574179338), Dean/Support Tech (826306057352642591 / 828856418080653342 / 835356396219269200 / 849485682870583316), and quiet-profile spines (Acoryuie/Juniper, Lilly, Ten) already have MAIN and WIKI reader owners. Inventory remains 28/28 named files, 34/34 headings (14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded), 0 unrepresented file-level text-safe A/B, 2 aggregate handoffs open, accepted A/B remainder unknown_not_certified_not_zero. Keep this row pending_publication; no reader path or consumed SHA changed. Exact source holds remain winner→poster 795646309440815114; missing reply parents 835940038549569627 / 872535327926009928; inaccessible originals 835598011547516950 / 850373606083919892; Type-X 897041554089332737; Mërcy identity/context 907472763281887304; event visibility and unsupported media credits.\nRun445 2026-12-02T14:44:41.754Z: checkpoint-first Photo cross-surface no-gap audit at HEAD/last_consumed d45d441feca0110e9495f49b13df9666982bb45c; no miner delta. Nhou self-reaction candidate (site-candidate-2026-08-26-2210-nhou-self-poop-reaction.md; 812921630560092200) is already in the visible MAIN Petty Crimes body and WIKI Cast narrative. Newcomer chronology candidate (site-candidate-2026-08-26-2210-newcomers-to-photoshoot.md; Lena 811307210042638386 / 811307380625244212 / 819661719185129504; Tamika 819092697377013790 / 819094043824619540 / 819094231175266315 / 820766022272811008; Crystalia 808952044291227658 / 808952593152999434 / 812217820729311255) is already in MAIN bios and active WIKI Cast modules. LEXI/Laila/Miihi early-repeat and HamitteY/Flowers remain covered. No reader path changed. Inventory unchanged: 28/28 named files, 34/34 headings (15 reader-covered / 15 workflow-verified / 3 source-provenance-blocked / 1 superseded), 0 actionable text-safe file-level A/B, 2 aggregate handoffs open, accepted A/B remainder unknown_not_certified_not_zero. Exact holds retained; keep pending_publication, do not close or advance consumed SHA.\nRun446 2026-12-02T15:23:48Z: the existing quiet-profile-spines candidate is now fully reader-covered on both surfaces. MAIN /people/acoryuie, /people/lilly and /people/ten already contain the person-first stories and match live production commit 26f7a10dbe7d47b372ad24d823a26bebfdced38d (Cloudflare run 46907754738/job 143554514145; all three source blobs match). WIKI had the structured dossiers and existing Acoryuie Photoshoot Episode, but the rendered Acoryuie Cast route still selected a generic fallback. Added the dedicated person-first Acoryuie narrative and pinned it as the final explicit override. WIKI reader commit 78cb576e0ff527e9d89b674eb780feb66a81daf2 passed build 46913885530/job 143576417676 and Pages deploy 46913885898 (deploy job 143576768207, report 143577018784; preview=false; exact pages_build_version). Artifact 15624102425 SHA-256 4454b48e026f88c422ed2ed78ff668f0484d04b6554dbf24ab75477ca45175dd; built characters/acoryuie/index.html inspected (HTML SHA-256 7d58dcd2b4a67f31339062992ff330ffb1cdb35e991df568151c006ee4936009), 670 HTML pages / 26,617 internal references. Candidate receipts: 829140715128094720, 835675459324870656, 854860607747391548, 937176973833285712, 727964643922018324, 727964930682126368, 811708075354226768, 743806415860400228, 743806495782862849, 760607629973782531, 760607647371624549, 811388130233679872. This is a reader-layer repair, not new A/B or family closure. Inventory now 16 reader-covered / 14 workflow-verified / 3 source/provenance-blocked / 1 superseded; 2 aggregate handoffs remain open; accepted A/B remainder unknown_not_certified_not_zero. Exact holds unchanged: winner→poster 795646309440815114; missing parents 835940038549569627 / 872535327926009928; inaccessible media 835598011547516950 / 850373606083919892; Type-X context 897041554089332737; Mërcy identity/context 907472763281887304; event-channel visibility; unsupported media credits. Do not close the aggregate row or advance Photo consumed SHA.\nRun447 2026-12-02T15:32Z: assigned Photo branch checkpoint-first audit at HEAD/last_consumed d45d441feca0110e9495f49b13df9666982bb45c; no branch delta. Current candidate inventory remains 28/28 named files / 34/34 headings: 16 reader-covered, 14 workflow-verified, 3 source/provenance-blocked, 1 superseded; 0 unrepresented text-safe file-level A/B; 2 aggregate handoffs open; accepted A/B remainder unknown_not_certified_not_zero. No reader path changed. Exact holds: 795646309440815114; missing parents 835940038549569627 / 872535327926009928; uninspected originals 835598011547516950 / 850373606083919892; Type-X 897041554089332737; Mërcy 907472763281887304; event visibility; unsupported maker/capturer/featured credits. Current WIKI main 091e5b1d44f595e4c2ed6c665c104ef788735ba2 passed Build 46915072647 and Pages 46915072651 (artifact 15624713270, preview=false). MAIN live reader remains 26f7a10dbe7d47b372ad24d823a26bebfdced38d (Cloudflare run 46907754738); current master changes since are archive-intake-only. Keep pending_publication; do not declare exhaustion or advance Photo cursor.\nRun449 2026-12-02T16:05Z: current Photo source branch remains at HEAD/last_consumed d45d441feca0110e9495f49b13df9666982bb45c; no delta. Reconciled the 28-file / 34-heading inventory with MAIN and WIKI reader owners. No reader gap or WIKI path changed this run. Latest Photo-specific WIKI Cast repair remains Run446 Acoryuie: src/data/character-biographies-acoryuie.ts + src/data/character-page-data.ts, commit 78cb576e0ff527e9d89b674eb780feb66a81daf2, build 46913885530, Pages 46913885898, artifact 15624102425 inspected. Current WIKI main 6ffa9dbbc62d7216b6471aaf5a170986f1015922 passed build 46920428476 and Pages deploy 46920428484; artifact 15626902228. Two aggregate handoffs remain open; accepted A/B remainder unknown_not_certified_not_zero. Exact holds: 795646309440815114; 835940038549569627 / 872535327926009928; 835598011547516950 / 850373606083919892; 897041554089332737; 907472763281887304; event-channel visibility; unsupported media credits. Keep pending_publication; do not close or advance Photo consumed SHA.\n\nRun453 2026-12-02T16:55:16Z: revalidated the 2026-08-27 00:10 candidate cohort against both current readers. MAIN's HamitteY, LEXI, Laila and Miihi person pages already contain the Lobby/Photoshoot chronology. WIKI's live Pages artifact 15630264387 (sha256:b1b06f36507c01e4a90968af46987435f2b89892391e15d886be6a05c3e15195) was extracted; characters/hamittey, /lexi, /laila and /miihi all contain the corresponding person-first narrative. Build 46927521417 and production Pages deploy 46927521419 succeeded, preview=false, exact Pages version 52b3c8459264004041e560f2c79ef0c761a94202; 670 HTML files / 27,297 internal references. MAIN production commit 54bcc8595bd66fa90cd13153f7b3f6461e8e405c passed Cloudflare run 46925726381/job 143619862848 with exact live marker. No reader paths changed; this is a verification repair, not a new A/B finding or family closure. 28/28 files and 34/34 headings remain dispositioned; 2 aggregate handoffs remain open; accepted A/B remainder remains unknown_not_certified_not_zero.\nRun456 2026-12-02T18:15:16.931Z: checkpoint-first review of assigned branch archive-miner-photo-submissions-2021 at HEAD/last_consumed d45d441feca0110e9495f49b13df9666982bb45c; no branch delta. Cross-surface comparison rechecked current Cast narratives, dossiers and existing Episodes. Inventory remains 28/28 named candidate files and 34/34 headings dispositioned (16 reader-covered, 14 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented text-safe file-level A/B; 2 aggregate handoffs open; accepted A/B remainder unknown_not_certified_not_zero. Text-safe examples already represented include Sye NEW YEAR (796514531010019328), Gilli/Ren Example Photos (871516734203527198, 871516826079731712, 876518547826819121, 876519248116219915, 876863548733681695), Anayss BEACH (849378136923832320, 849378339021520957, 850859310183088128), HamitteY Flowers (800632487029112863, 800632681950871552, 800632847504769055, 819966871330750494), and LEXI/Laila/Miihi early-repeat context. Remaining exact holds: winner→poster 795646309440815114; missing reply parents 835940038549569627 / 872535327926009928; inaccessible Confident Kitten originals 835598011547516950 / 850373606083919892; Type-X context 897041554089332737; Mërcy identity/context 907472763281887304; event-channel visibility; unsupported maker/capturer/featured credits. No WIKI reader paths changed; no new Episode; keep pending_publication.\n\nRun498 / 2026-12-03T22:57:56Z: assigned Photo Submissions current-head review directly on archive-miner-photo-submissions-2021 at HEAD/last_consumed d45d441feca0110e9495f49b13df9666982bb45c. Checkpoint-first review of checkpoint.md, site-candidates.md, site-candidates-hourly.md, integration-state.md and open-questions.md found no branch delta and no unrepresented text-safe file-level A/B. Inventory remains 28/28 named files / 34/34 headings dispositioned (16 reader-covered, 14 workflow-verified, 3 source/provenance-blocked, 1 superseded); 0 unrepresented text-safe A/B; 2 aggregate handoffs open; accepted A/B remainder unknown_not_certified_not_zero. Exact holds: winner→poster 795646309440815114; missing reply parents 835940038549569627 / 872535327926009928; inaccessible Confident Kitten originals 835598011547516950 / 850373606083919892; Type-X context/media 897041554089332737; Mërcy identity/context 907472763281887304; event-channel visibility; unsupported maker/capturer/featured credits. No WIKI reader path changed, no Episode added, no Photo consumed-SHA advance. Keep pending_publication; do not mark family exhausted.\nRun503 2026-12-04T02:01Z: checkpoint-first assigned Photo Submissions review found no next text-safe Cast/dossier/Episode gap. The HamitteY entry→Flowers, LEXI/Laila/Miihi early-repeat entry context, Acoryuie/Lilly/Ten quiet-profile spines, and Dean/Beansprout Support Tech bridge are already present in the corresponding WIKI Cast narratives/dossier snapshots/Episode owner. The exact files reviewed are site-candidate-2026-08-27-0010-hamittey-entry-to-flowers.md, site-candidate-2026-08-27-0010-early-repeat-entry-context.md, site-candidate-2026-08-26-2310-quiet-profile-spines.md, and site-candidate-2026-08-26-2310-dean-support-tech-bridge.md on archive-miner-photo-submissions-2021 at HEAD/last_consumed_sha d45d441feca0110e9495f49b13df9666982bb45c. No WIKI reader path changed; no duplicate Cast prose or Episode. Keep pending_publication: two aggregate handoffs remain open, 3 source/provenance-blocked headings and 1 superseded, accepted A/B remainder unknown_not_certified_not_zero. Do not close family or advance Photo consumed SHA. Exact dependencies remain 795646309440815114, 835940038549569627, 872535327926009928, 835598011547516950, 850373606083919892, 897041554089332737, 907472763281887304, event-channel visibility, and unsupported media credits.",
    "last_verified_at": "2026-12-02T16:55:16Z",
    "last_verified_head_sha": "52b3c8459264004041e560f2c79ef0c761a94202",
    "build_run_id": 46785684318,
    "build_conclusion": "success",
    "deploy_run_id": 46785684293,
    "deploy_conclusion": "success",
    "verified_existing_routes": [
      "/episodes/colors-moodboard-before-opening-2021/",
      "/episodes/photoshoot-love-theme-announcement-2021/",
      "/characters/shiyax/"
    ],
    "verified_source_paths": [
      "src/data/integrator-episodes.ts",
      "src/data/dossier-snapshots/ansun.md",
      "src/data/dossier-snapshots/anayss.md",
      "src/data/character-biographies-shiyax.ts",
      "src/data/cast-run1531-wall-shiyax.ts"
    ],
    "lastReviewedAt": "2026-12-02T01:10:50Z",
    "lastReviewedHead": "d45d441feca0110e9495f49b13df9666982bb45c",
    "lastVerifiedAt": "2026-12-02T01:15:57Z",
    "lastMainMetadataCommit": "9021375219bc670b300dc29e9d8c39347feb36a2",
    "lastMainProductionRun": 46785583385,
    "lastWikiMetadataCommit": "cf0ac7f1702194551926f5f700701ff25d0cd745",
    "lastWikiBuildRun": 46515097823,
    "lastWikiPagesRun": 46515098029,
    "lastMainFollowupCommit": "ba71924217afef3d34726615b3725688f39a0869",
    "lastMainFollowupRun": 46515431349,
    "lastWikiFollowupCommit": "a7e91ab8f6b47d8f274a80fc4e69d25d07b6a65a",
    "lastWikiFollowupBuildRun": 46515495305,
    "lastWikiFollowupPagesRun": 46515495381,
    "run301_audit": {
      "reader_commit": "ec0d8a76eedb07a16408ad0f1b05be2d7ac7d1cb",
      "build_run": 46525086648,
      "pages_run": 46525086813,
      "pages_artifact_id": 15429600769,
      "build_status": "success",
      "pages_status": "success",
      "built_output_verified": true,
      "public_url": "https://bossmugen.github.io/underlords-wiki/",
      "verified_at": "2026-11-30T22:15:48Z",
      "aggregate_handoffs_remaining": 2,
      "source_provenance_blocked_headings": 3,
      "superseded_headings": 1,
      "unrepresented_file_level_text_safe_ab": 0,
      "accepted_ab_remainder": "unknown_not_certified"
    },
    "run310_audit": {
      "reviewed_at": "2026-12-01T00:58:43Z",
      "source_branch": "archive-miner-photo-submissions-2021",
      "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
      "source_files": [
        "checkpoint.md",
        "site-candidates.md",
        "site-candidates-hourly.md",
        "integrator-handoff-2026-08-26.md",
        "integrator-handoff-2026-08-27.md",
        "integrator-handoff-2026-10-30-exhausted.md",
        "manifest.md",
        "integration-state.md",
        "open-questions.md",
        "receipt-index.md",
        "media-index.md"
      ],
      "named_candidate_files_classified": 28,
      "aggregate_headings_dispositioned": 34,
      "reader_covered": 14,
      "workflow_verified": 16,
      "source_provenance_blocked": 3,
      "superseded": 1,
      "unrepresented_file_level_text_safe_ab": 0,
      "aggregate_handoffs_remaining": 2,
      "accepted_ab_remainder": "unknown_not_certified_not_zero",
      "reader_paths_changed": [],
      "reader_gap_found": false,
      "consumed_sha_advanced": false,
      "blocked_receipt_ids": [
        "795646309440815114",
        "835940038549569627",
        "872535327926009928",
        "835598011547516950",
        "850373606083919892",
        "897041554089332737",
        "907472763281887304"
      ]
    },
    "reviewResult": "No next missing text-safe Cast/Episode item or rendered WIKI reader gap; two aggregate handoffs remain open and accepted A/B remainder is not certified.",
    "sourceFiles": [
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/checkpoint.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-27-0010-hamittey-entry-to-flowers.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-27-0010-early-repeat-entry-context.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/receipts-2026-08-27-0010.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates-hourly.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/integrator-handoff-2026-10-30-exhausted.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/mining-pass-2026-10-30-2230-exhaustion-audit.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/receipt-index.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/media-index.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/integration-state.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/open-questions.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/findings.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/people.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/motifs.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/timeline.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/rabbit-holes-2026-08-26-2010.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/rabbit-holes-2026-08-26-2110.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/rabbit-holes-2026-08-26-2210.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/rabbit-holes-2026-08-26-2310.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/rabbit-holes-2026-08-27-0010.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-26-0245-dora-sentence-overlay-repair.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-26-2010-photoshoot-launch-genealogy.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-25-1745-mafia-correction-aftershocks.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-25-2145-deleted-user-placeholder-correction.md",
      "src/content/people/hamittey.md",
      "src/content/people/lexi.md",
      "src/content/people/laila.md",
      "src/content/people/miihi.md",
      "src/content/people/confident-kitten-50951.md",
      "src/content/people/ren.md",
      "src/content/people/darkasrai.md",
      "src/content/people/han.md",
      "src/lib/photo-submissions-overrides.ts",
      "src/data/character-page-data.ts",
      "src/data/character-biographies-hamittey.ts",
      "src/data/dossier-snapshots/hamittey.md",
      "src/data/character-biographies-lexi.ts",
      "src/data/character-biographies-miihi.ts",
      "src/data/character-biographies-laila.ts",
      "src/data/character-biographies-ren.ts",
      "src/data/dossier-snapshots/ren.md",
      "src/data/integrator-episodes.ts",
      "src/data/dossier-snapshots/darkasrai.md",
      "src/data/cast-run1620-photo-submissions-aizzy.ts",
      "src/data/character-biographies-han.ts",
      "src/data/cast-run1610-photo-submissions.ts",
      "src/data/integrator-episodes-run316-photo-confident-kitten.ts"
    ],
    "receiptIds": [
      "800632487029112863",
      "800632681950871552",
      "800632847504769055",
      "819966871330750494",
      "798420116374552596",
      "798420201569517598",
      "798420225716518932",
      "798420339910377504",
      "798420570072416277",
      "805668415489835008",
      "811621070733049886",
      "818519188774977577",
      "800197411184050256",
      "800197418440327239",
      "800197628763045898",
      "805686930972737556",
      "812055517882613810",
      "818481503155650623",
      "769955396320231434",
      "769955774154801173",
      "769955847752777728",
      "805842449753833482",
      "812025598058561578",
      "819449931655807026",
      "872536647093338212",
      "872536796846768199",
      "872636046922379324",
      "795646309440815114",
      "835940038549569627",
      "872535327926009928",
      "835598011547516950",
      "850373606083919892",
      "897041554089332737",
      "907472763281887304",
      "894617321711210547",
      "894735368291778570",
      "894722781277716561",
      "878749916485283891",
      "910066620104310825",
      "917785205962600458"
    ],
    "lastReaderPathsChanged": [],
    "lastCrossSurfaceChecked": {
      "main": [
        "src/content/people/hamittey.md",
        "src/content/people/lexi.md",
        "src/content/people/laila.md",
        "src/content/people/miihi.md",
        "src/content/people/confident-kitten-50951.md",
        "src/content/people/ren.md",
        "src/content/people/darkasrai.md",
        "src/content/people/han.md",
        "src/lib/photo-submissions-overrides.ts"
      ],
      "wiki": [
        "src/data/character-page-data.ts",
        "src/data/character-biographies-hamittey.ts",
        "src/data/dossier-snapshots/hamittey.md",
        "src/data/character-biographies-lexi.ts",
        "src/data/character-biographies-miihi.ts",
        "src/data/character-biographies-laila.ts",
        "src/data/character-biographies-ren.ts",
        "src/data/dossier-snapshots/ren.md",
        "src/data/integrator-episodes.ts",
        "src/data/dossier-snapshots/darkasrai.md",
        "src/data/cast-run1620-photo-submissions-aizzy.ts",
        "src/data/character-biographies-han.ts",
        "src/data/cast-run1610-photo-submissions.ts",
        "src/data/integrator-episodes-run316-photo-confident-kitten.ts"
      ]
    },
    "run394_audit": {
      "reviewed_at": "2026-12-01T21:11:40.705Z",
      "source_branch": "archive-miner-photo-submissions-2021",
      "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
      "source_files": [
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/checkpoint.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates-hourly.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/integrator-handoff-2026-10-30-exhausted.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/mining-pass-2026-10-30-2230-exhaustion-audit.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/receipt-index.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/media-index.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/integration-state.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/open-questions.md"
      ],
      "named_candidate_files_classified": 28,
      "aggregate_headings_dispositioned": 34,
      "reader_covered": 14,
      "workflow_verified": 16,
      "source_provenance_blocked": 3,
      "superseded": 1,
      "unrepresented_file_level_text_safe_ab": 0,
      "aggregate_handoffs_remaining": 2,
      "accepted_ab_remainder": "unknown_not_certified_not_zero",
      "reader_paths_changed": {
        "main": [],
        "wiki": []
      },
      "reader_gap_found": false,
      "consumed_sha_advanced": false,
      "blocked_receipt_ids": [
        "795646309440815114",
        "835940038549569627",
        "872535327926009928",
        "835598011547516950",
        "850373606083919892",
        "897041554089332737",
        "907472763281887304"
      ],
      "no_publication_reason": "The next candidate-level items checked are already represented by the current MAIN person/event owners and WIKI Cast/dossier/Episode owners. No new public text is justified; aggregate handoffs remain open."
    },
    "run408_audit": {
      "reviewed_at": "2026-12-02T01:10:50Z",
      "source_branch": "archive-miner-photo-submissions-2021",
      "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
      "last_consumed_sha": "d45d441feca0110e9495f49b13df9666982bb45c",
      "named_candidate_files_classified": 28,
      "aggregate_headings_dispositioned": 34,
      "reader_covered": 14,
      "workflow_verified": 16,
      "source_provenance_blocked": 3,
      "superseded": 1,
      "unrepresented_file_level_text_safe_ab": 0,
      "aggregate_handoffs_remaining": 2,
      "accepted_ab_remainder": "unknown_not_certified_not_zero",
      "reader_paths_changed": [],
      "no_reader_gap": true,
      "consumed_sha_advanced": false,
      "blocked_receipt_ids": [
        "795646309440815114",
        "835940038549569627",
        "872535327926009928",
        "835598011547516950",
        "850373606083919892",
        "897041554089332737",
        "907472763281887304"
      ],
      "main_live": {
        "commit": "6aca8c26132a8b6db22f670005b9be0a9334f2d6",
        "run_id": 46785583385,
        "job_id": 143134551649,
        "conclusion": "success",
        "live_marker": "exact commit matched"
      },
      "wiki_live": {
        "commit": "e1f2f76e968a12a1a91f115033b476bf9adc2400",
        "build_run_id": 46785684318,
        "build_job_id": 143134898729,
        "pages_run_id": 46785684293,
        "deploy_job_id": 143135181275,
        "artifact_id": 15560245021,
        "pages_build_version": "e1f2f76e968a12a1a91f115033b476bf9adc2400",
        "preview": false,
        "conclusion": "success",
        "url": "https://bossmugen.github.io/underlords-wiki/"
      },
      "checked_sources": [
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/checkpoint.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/findings.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/people.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/motifs.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/timeline.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/receipt-index.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/media-index.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/open-questions.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/rabbit-holes-2026-08-26-2010.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/rabbit-holes-2026-08-26-2110.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/rabbit-holes-2026-08-26-2210.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/rabbit-holes-2026-08-26-2310.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/rabbit-holes-2026-08-27-0010.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates-hourly.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-27-0010-hamittey-entry-to-flowers.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-27-0010-early-repeat-entry-context.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-26-0245-dora-sentence-overlay-repair.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-26-2010-photoshoot-launch-genealogy.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-25-1745-mafia-correction-aftershocks.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-25-2145-deleted-user-placeholder-correction.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/integrator-handoff-2026-10-30-exhausted.md",
        "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/mining-pass-2026-10-30-2230-exhaustion-audit.md"
      ],
      "main_checked_paths": [
        "src/content/people/hamittey.md",
        "src/content/people/lexi.md",
        "src/content/people/laila.md",
        "src/content/people/miihi.md",
        "src/content/people/confident-kitten-50951.md",
        "src/content/people/ren.md",
        "src/content/people/darkasrai.md",
        "src/content/people/han.md",
        "src/lib/photo-submissions-overrides.ts"
      ],
      "wiki_checked_paths": [
        "src/data/character-page-data.ts",
        "src/data/character-biographies-hamittey.ts",
        "src/data/dossier-snapshots/hamittey.md",
        "src/data/character-biographies-lexi.ts",
        "src/data/character-biographies-miihi.ts",
        "src/data/character-biographies-laila.ts",
        "src/data/character-biographies-ren.ts",
        "src/data/dossier-snapshots/ren.md",
        "src/data/integrator-episodes.ts",
        "src/data/dossier-snapshots/darkasrai.md",
        "src/data/cast-run1620-photo-submissions-aizzy.ts",
        "src/data/character-biographies-han.ts",
        "src/data/cast-run1610-photo-submissions.ts",
        "src/data/integrator-episodes-run316-photo-confident-kitten.ts"
      ],
      "candidates": [
        {
          "file": "site-candidate-2026-08-27-0010-hamittey-entry-to-flowers.md",
          "receipts": [
            "800632487029112863",
            "800632681950871552",
            "800632847504769055",
            "819966871330750494"
          ],
          "disposition": "already represented on both surfaces"
        },
        {
          "file": "site-candidate-2026-08-27-0010-early-repeat-entry-context.md",
          "receipts": [
            "798420116374552596",
            "798420201569517598",
            "798420225716518932",
            "798420339910377504",
            "798420570072416277",
            "805668415489835008",
            "811621070733049886",
            "818519188774977577",
            "800197411184050256",
            "800197418440327239",
            "800197628763045898",
            "805686930972737556",
            "812055517882613810",
            "818481503155650623",
            "769955396320231434",
            "769955774154801173",
            "769955847752777728",
            "805842449753833482",
            "812025598058561578",
            "819449931655807026"
          ],
          "disposition": "already represented on both surfaces"
        },
        {
          "file": "site-candidate-2026-08-26-0245-dora-sentence-overlay-repair.md",
          "receipts": [
            "872536647093338212",
            "872536796846768199",
            "872636046922379324"
          ],
          "unresolved_parent": "872535327926009928",
          "disposition": "MAIN Ren/event and WIKI Ren Cast/dossier + dora-sentence-edit-repair-2021 Episode"
        },
        {
          "file": "site-candidate-2026-08-26-2010-photoshoot-launch-genealogy.md",
          "receipts": [
            "786703100148056065",
            "793921733169905694",
            "795646309440815114",
            "796494831949185034",
            "797596292485742612"
          ],
          "disposition": "launch genealogy represented; winner→poster bridge remains blocked"
        },
        {
          "file": "site-candidate-2026-08-25-1745-mafia-correction-aftershocks.md",
          "receipts": [
            "835940155058946059",
            "835981780900642876",
            "836029764804149298",
            "836029867464065054"
          ],
          "unresolved_parent": "835940038549569627",
          "disposition": "represented; missing parent remains unresolved"
        },
        {
          "file": "site-candidate-2026-08-25-2145-deleted-user-placeholder-correction.md",
          "receipts": [
            "456226577798135808",
            "835651832176181248",
            "836029867464065054",
            "856170973497786393"
          ],
          "disposition": "superseded retraction; no single-person placeholder dossier"
        },
        {
          "file": "site-candidates-hourly.md#DarkAsrai takes Aizzy to the ferris wheel for Popstar",
          "receipts": [
            "caption: Posing with @Aizzy on the ferris wheel; stable mention 536863103342608385"
          ],
          "disposition": "MAIN DarkAsrai page/event and WIKI DarkAsrai dossier/Aizzy Cast relationship/DarkAsrai Takes Aizzy to the Ferris Wheel Episode"
        },
        {
          "file": "site-candidates-hourly.md#NightLife gets hot-patched after the doors are already open",
          "receipts": [
            "894617321711210547",
            "894735368291778570",
            "894722781277716561"
          ],
          "disposition": "MAIN event copy and WIKI structured event history"
        },
        {
          "file": "site-candidates-hourly.md#Han retirement lasted three weeks",
          "receipts": [
            "878749916485283891",
            "910066620104310825",
            "917785205962600458"
          ],
          "disposition": "MAIN Han page/event and WIKI Han Cast"
        }
      ],
      "verification_closed_at": "2026-12-02T01:15:57Z"
    },
    "lastVerifiedHead": "e1f2f76e968a12a1a91f115033b476bf9adc2400",
    "pages_build_version": "e1f2f76e968a12a1a91f115033b476bf9adc2400",
    "pages_artifact_id": 15560245021,
    "public_url": "https://bossmugen.github.io/underlords-wiki/",
    "lastMainProductionCommit": "6aca8c26132a8b6db22f670005b9be0a9334f2d6",
    "lastMainProductionConclusion": "success",
    "blockedReceiptIds": [
      "795646309440815114",
      "835940038549569627",
      "872535327926009928",
      "835598011547516950",
      "850373606083919892",
      "897041554089332737",
      "907472763281887304"
    ],
    "last_review": {
      "run": "Run445",
      "reviewed_at": "2026-12-02T14:44:41.754Z",
      "source_branch": "archive-miner-photo-submissions-2021",
      "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
      "last_consumed_sha": "d45d441feca0110e9495f49b13df9666982bb45c",
      "inventory": {
        "named_candidate_files_classified": 28,
        "aggregate_headings_dispositioned": 34,
        "reader_covered": 15,
        "workflow_verified": 15,
        "source_provenance_blocked": 3,
        "superseded": 1,
        "unrepresented_file_level_text_safe_ab": 0,
        "actionable_text_safe_candidate_files_remaining": 0,
        "aggregate_handoffs_remaining": 2,
        "accepted_ab_remainder": "unknown_not_certified_not_zero"
      },
      "candidate_files_checked": [
        {
          "file": "site-candidate-2026-08-26-2210-nhou-self-poop-reaction.md",
          "receipts": [
            "812921630560092200"
          ]
        },
        {
          "file": "site-candidate-2026-08-26-2210-newcomers-to-photoshoot.md",
          "receipts": [
            "811307210042638386",
            "811307380625244212",
            "819661719185129504",
            "819092697377013790",
            "819094043824619540",
            "819094231175266315",
            "820766022272811008",
            "808952044291227658",
            "808952593152999434",
            "812217820729311255"
          ]
        },
        {
          "file": "site-candidate-2026-08-27-0010-early-repeat-entry-context.md",
          "receipts": [
            "798420116374552596",
            "798420201569517598",
            "798420225716518932",
            "798420339910377504",
            "798420570072416277",
            "805668415489835008",
            "811621070733049886",
            "818519188774977577",
            "800197411184050256",
            "800197418440327239",
            "800197628763045898",
            "805686930972737556",
            "812055517882613810",
            "818481503155650623",
            "769955396320231434",
            "769955774154801173",
            "769955847752777728",
            "805842449753833482",
            "812025598058561578",
            "819449931655807026"
          ]
        },
        {
          "file": "site-candidate-2026-08-27-0010-hamittey-entry-to-flowers.md",
          "receipts": [
            "800632487029112863",
            "800632576280363019",
            "800632681950871552",
            "800632847504769055",
            "819966871330750494"
          ]
        }
      ],
      "reader_paths_checked": {
        "main": [
          "src/content/people/nhou.md",
          "src/content/people/lena.md",
          "src/content/people/tamika.md",
          "src/content/people/crystalia.md"
        ],
        "wiki": [
          "src/data/character-biographies-nhou.ts",
          "src/data/character-biographies-photo-submissions-lena-tamika.ts",
          "src/data/character-biographies-run257-photo-crystalia.ts",
          "src/data/character-biographies-lexi.ts",
          "src/data/character-biographies-laila.ts",
          "src/data/character-biographies-miihi.ts",
          "src/data/character-page-data.ts",
          "src/data/cast.ts",
          "src/data/cast-run1631-photo-submissions-tamika.ts"
        ]
      },
      "reader_paths_changed": {
        "main": [],
        "wiki": []
      },
      "blocked_receipt_ids": [
        "795646309440815114",
        "835940038549569627",
        "872535327926009928",
        "835598011547516950",
        "850373606083919892",
        "897041554089332737",
        "907472763281887304"
      ],
      "disposition": "No next missing text-safe Cast/Episode item or visible reader gap. Nhou's self-reaction is in the visible MAIN Petty Crimes body and WIKI Cast narrative; Lena/Tamika/Crystalia chronology is in MAIN bios and active WIKI Cast narratives. Keep aggregate pending; no reader path or consumed SHA changed.",
      "main_live": {
        "commit": "21e3bae257de5601c053b447c305fedd7a231fd2",
        "run_id": 46900966565,
        "job_id": 143530102794,
        "status": "success_exact_live_marker",
        "url": "https://ccc6ca8a.underlords.pages.dev",
        "public_source_changes_since_live": []
      },
      "wiki_live": {
        "commit": "719fde6b0ccbc4cb41ca4dde425f684d5d489ff9",
        "build_run": 46905149953,
        "pages_run": 46905150043,
        "artifact_id": 15617632162,
        "artifact_sha256": "sha256:caa720f54d4d56e289727a7a9db97ac86f6f24c49e980b5ae601664986bc7f51",
        "preview": false,
        "status": "success",
        "url": "https://bossmugen.github.io/underlords-wiki/"
      }
    },
    "last_reviewed_at": "2026-12-02T16:55:16Z",
    "last_review_run": "Run453",
    "remaining_candidate_count": "0 unrepresented text-safe file-level candidates; 2 aggregate handoffs open; 3 source/provenance-blocked headings; 1 superseded; accepted A/B remainder unknown_not_certified_not_zero",
    "no_reader_change": true,
    "concurrent_reader_repairs": [
      {
        "person": "Candy",
        "path": "src/data/character-biographies-candy.ts",
        "source_family": "BACKROOM Pass61 / existing Candy Lobby-Wall-WINTER material",
        "previous_commit": "1e19d4b3c11f1fec3a2b6e9f5e1d138e43aae367",
        "previous_failure": {
          "run": 46795998585,
          "context": "wiki-build",
          "reason": "Candy person-first biography is too thin (1412 words; 1500-word guard).",
          "pages_run": 46795998607,
          "pages_conclusion": "failure"
        },
        "repair_commit": "b3b96b44d19d507df98643af6e7a378c9e0e9d3b",
        "build_run": 46796143989,
        "build_job": 143170606010,
        "build_status": "success",
        "pages_run": 46796143966,
        "pages_build_job": 143170606063,
        "deploy_job": 143170896972,
        "report_job": 143171012322,
        "pages_build_version": "b3b96b44d19d507df98643af6e7a378c9e0e9d3b",
        "preview": false,
        "status": "integrated_verified",
        "note": "Copy-depth repair of already-integrated Candy material. MAIN already has the person-first biography. No new A/B finding and no duplicate Episode; Photo aggregate family remains pending."
      }
    ],
    "reader_gap_found": false,
    "reader_paths_changed": [],
    "candidate_verifications": [
      {
        "candidate": "Han Photoshoot fake-retirement/return",
        "source_files": [
          "site-candidates.md#Han's one-month retirement remains a clean tiny arc",
          "site-candidates-hourly.md#Han enters the contest like okay fine and then accidentally stays"
        ],
        "receipt_ids": [
          "878749916485283891",
          "910066620104310825",
          "917785205962600458"
        ],
        "main_reader_paths": [
          "src/content/people/han.md"
        ],
        "wiki_reader_paths": [
          "src/data/character-biographies-han.ts",
          "src/data/dossier-snapshots/han.md",
          "src/data/integrator-episodes.ts#han-photoshoot-one-more-2021"
        ],
        "main_production_run": 46798699206,
        "wiki_build_run": 46798771147,
        "wiki_pages_run": 46798771241,
        "wiki_artifact_id": 15563549898,
        "verified_at": "2026-12-02T02:57:45Z"
      },
      {
        "candidate": "Cookie crop-rule/shared-grievance scene",
        "source_files": [
          "site-candidate-2026-08-25-1745-mafia-correction-aftershocks.md",
          "site-candidates.md#The no-editing rule creates a tiny shared grievance, not just Cookie's scene"
        ],
        "receipt_ids": [
          "835940155058946059",
          "835981780900642876",
          "836029764804149298",
          "836029867464065054"
        ],
        "unresolved_parent": "835940038549569627",
        "main_reader_paths": [
          "src/content/people/cookie.md",
          "src/content/people/gilli.md"
        ],
        "wiki_reader_paths": [
          "src/data/character-biographies-gilli.ts",
          "src/data/integrator-episodes.ts#juicy-cookie-crop-editor-paradox-2021"
        ],
        "main_production_run": 46798699206,
        "wiki_build_run": 46798771147,
        "wiki_pages_run": 46798771241,
        "wiki_artifact_id": 15563549898,
        "verified_at": "2026-12-02T02:57:45Z"
      }
    ],
    "last_reviewed_head": "d45d441feca0110e9495f49b13df9666982bb45c",
    "run453_audit": {
      "at": "2026-12-02T16:55:16Z",
      "source_branch": "archive-miner-photo-submissions-2021",
      "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
      "main_live_commit": "54bcc8595bd66fa90cd13153f7b3f6461e8e405c",
      "main_production_run": 46925726381,
      "main_production_job": 143619862848,
      "main_live_marker_matched": true,
      "wiki_reader_commit": "52b3c8459264004041e560f2c79ef0c761a94202",
      "wiki_build_run": 46927521417,
      "wiki_build_job": 143626440468,
      "wiki_pages_run": 46927521419,
      "wiki_pages_deploy_job": 143626706142,
      "wiki_pages_report_job": 143626948796,
      "wiki_pages_build_version": "52b3c8459264004041e560f2c79ef0c761a94202",
      "wiki_pages_preview": false,
      "wiki_artifact_id": 15630264387,
      "wiki_artifact_sha256": "sha256:b1b06f36507c01e4a90968af46987435f2b89892391e15d886be6a05c3e15195",
      "wiki_built_output_verified": true,
      "wiki_built_output_paths": [
        "characters/hamittey/index.html",
        "characters/lexi/index.html",
        "characters/laila/index.html",
        "characters/miihi/index.html"
      ],
      "wiki_built_output_contains": {
        "hamittey": "January 17 Lobby self-report Wichita / Underlords / 23 and March 12 Flowers entry",
        "lexi": "Okaa-san / LoliParadise / S8 and return for LOVE, Lonely, Flowers",
        "laila": "Gilli's 1.637-second welcome/role handoff and LOVE, Lonely, Flowers returns",
        "miihi": "Lobby welcome and returns for LOVE, Lonely, Flowers before later Wall evidence summons"
      },
      "no_reader_paths_changed": true,
      "candidate_files": [
        {
          "file": "site-candidate-2026-08-27-0010-hamittey-entry-to-flowers.md",
          "person": "HamitteY",
          "receipt_ids": [
            "800632487029112863",
            "800632681950871552",
            "800632847504769055",
            "819966871330750494"
          ]
        },
        {
          "file": "site-candidate-2026-08-27-0010-early-repeat-entry-context.md",
          "person": "LEXI",
          "receipt_ids": [
            "798420116374552596",
            "798420201569517598",
            "798420225716518932",
            "798420339910377504",
            "798420570072416277",
            "805668415489835008",
            "811621070733049886",
            "818519188774977577"
          ]
        },
        {
          "file": "site-candidate-2026-08-27-0010-early-repeat-entry-context.md",
          "person": "Laila",
          "receipt_ids": [
            "800197411184050256",
            "800197418440327239",
            "800197628763045898",
            "805686930972737556",
            "812055517882613810",
            "818481503155650623"
          ]
        },
        {
          "file": "site-candidate-2026-08-27-0010-early-repeat-entry-context.md",
          "person": "Miihi",
          "receipt_ids": [
            "769955396320231434",
            "769955774154801173",
            "769955847752777728",
            "805842449753833482",
            "812025598058561578",
            "819449931655807026"
          ]
        }
      ],
      "candidate_inventory": {
        "named_files": 28,
        "classified": 28,
        "aggregate_headings": 34,
        "dispositioned": 34,
        "reader_covered": 16,
        "workflow_verified": 14,
        "source_provenance_blocked": 3,
        "superseded": 1,
        "unrepresented_text_safe_ab": 0,
        "actionable_text_safe_candidate_files_remaining": 0,
        "aggregate_handoffs_remaining": 2,
        "accepted_ab_remainder": "unknown_not_certified_not_zero"
      },
      "main_reader_paths_checked": [
        "src/content/people/hamittey.md",
        "src/content/people/lexi.md",
        "src/content/people/laila.md",
        "src/content/people/miihi.md"
      ],
      "wiki_reader_paths_checked": [
        "src/data/character-biographies-hamittey.ts",
        "src/data/character-biographies-lexi.ts",
        "src/data/character-biographies-laila.ts",
        "src/data/character-biographies-miihi.ts",
        "src/data/character-page-data.ts",
        "src/data/dossier-snapshots/hamittey.md",
        "src/data/dossier-snapshots/lexi.md",
        "src/data/dossier-snapshots/laila.md",
        "src/data/dossier-snapshots/miihi.md"
      ],
      "reader_paths_changed": {
        "main": [],
        "wiki": []
      },
      "no_publication_reason": "The next text-safe file-level candidates are already represented on both surfaces. The remaining aggregate subclaims require missing reply parents, accessible approved originals, unresolved Type-X/Mërcy context, event-channel visibility, or support for maker/capturer/featured-person credits."
    }
  },
  {
    "id": "main-hq-wall-origin-ren-person-first-run259",
    "status": "integrated_verified",
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/checkpoint.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-2045.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/receipt-delta-2026-08-25-2045.md"
    ],
    "receipt_ids": [
      "746933977511624736",
      "746937809880875018",
      "746937826645639209",
      "747910237121413300",
      "747910257187094629",
      "890248339898134548",
      "890248638931038258",
      "890248742769406003",
      "890249377589907466",
      "890249410246766693",
      "927030617122701352"
    ],
    "files": [
      "src/data/dossier-snapshots/ren.md",
      "src/data/integrator-episodes-wall-20260829.ts"
    ],
    "main_reader_paths_checked": [
      "src/pages/archive/wall.astro",
      "src/lib/wall-archive-exhibits.ts",
      "src/content/people/ren.md"
    ],
    "main_reader_status": "already_reader_covered_no_edit",
    "reader_commit": "55c926e90a039cefba5d0231630b1aa9563eacd9",
    "reader_build_run_id": 46409627884,
    "reader_build_job_id": 141816848686,
    "reader_pages_run_id": 46409627926,
    "reader_deploy_job_id": 141817080437,
    "reader_report_job_id": 141817214143,
    "latest_pages_build_version": "55c926e90a039cefba5d0231630b1aa9563eacd9",
    "latest_build_run_id": 46409627884,
    "latest_build_job_id": 141816848686,
    "latest_pages_run_id": 46409627926,
    "latest_deploy_job_id": 141817080437,
    "latest_report_job_id": 141817214143,
    "artifact_id": 15372564282,
    "verified_at": "2026-11-30T11:29:05Z",
    "notes": "WIKI-only person-first repair. MAIN already publishes the Wall opening and dual Hall-of-Fame/Wall-of-Shame framing in src/lib/wall-archive-exhibits.ts and src/pages/archive/wall.astro; Ren's MAIN bio already carries the Hall-of-Fame/People's-history read. WIKI Ren dossier had the summary but omitted the opening exchange: Mugen tags Ren, then Rooks thanks her for saving the material. Added that lived handoff and linked the existing Wall arc. Extended the existing wall-shame-worthfull-history Episode with the opening, the 2021 Fame audit, and the additional participants rather than creating a duplicate Episode. Build succeeded: 658 pages, built-site audit 26,658 internal references, including /episodes/wall-shame-worthfull-history/. Pages deployment succeeded with preview=false and pages_build_version exactly equal to reader_commit. No attachment contents were inferred; POSTED BY, MADE BY, CAPTURED BY, and FEATURING remain distinct."
  },
  {
    "id": "photo-anthos-bio-voice-repair-run262",
    "family": "PHOTO_SUBMISSIONS",
    "finding": "Anthos's structured Cast dossier now describes her relationships, recurring jokes, and practical work without visible archive-report caveats; it remains distinct from the richer MAIN biography.",
    "source_branch": "archive-miner-photo-submissions-2021",
    "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
    "source_files": [
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/checkpoint.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-26-2010-photoshoot-launch-genealogy.md"
    ],
    "receipt_ids": [
      "786703100148056065",
      "793921733169905694",
      "793566824985264139",
      "795646309440815114",
      "796494831949185034",
      "797596292485742612",
      "747261485528383638"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-30",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/anthos"
    ],
    "files": [
      "src/data/dossier-snapshots/anthos.md",
      "src/data/character-biographies-anthos.ts"
    ],
    "wiki_reader_paths_changed": [
      "src/data/dossier-snapshots/anthos.md"
    ],
    "main_reader_paths_changed": [
      "src/content/people/anthos.md"
    ],
    "main_reader_commit": "4c522322e36ef3582d2ee50841b0d67fabbdf652",
    "main_production_run": 46422334790,
    "main_production_job": 141860407195,
    "main_live_verification": "success_exact_live_marker",
    "wiki_reader_commit": "1b9627a9ed09b7176f9bf764be7e0d1b14cbec88",
    "wiki_build_run": 46420609010,
    "wiki_build_job": 141854490581,
    "wiki_pages_run": 46420608982,
    "wiki_pages_jobs": [
      141854703745,
      141854855443
    ],
    "wiki_pages_build_version": "1b9627a9ed09b7176f9bf764be7e0d1b14cbec88",
    "wiki_verification": "success_exact_head_build_and_pages_deploy",
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/",
    "canonLocks": [
      "The January contest invitation is promotional intent; no winner-to-poster bridge or resulting poster is claimed.",
      "No physical embrace or caretaker relationship is inferred from the Rooks voice-chat request.",
      "Town-crier language remains a joke, not a formal office.",
      "No MADE BY / CAPTURED BY / FEATURING attribution is inferred."
    ],
    "remainingAggregateHandoffs": 2,
    "remainingSourceBlockedHeadings": 3,
    "supersededHeadings": 1,
    "distinctAcceptedABRemainderStatus": "unknown_not_certified_not_zero",
    "notes": "Copy-quality repair only; no new A/B fact or duplicate Episode. The WIKI dossier uses its own structured Cast treatment rather than copying MAIN prose. The Photo family remains pending_publication / review_overdue. MAIN follow-up: clarified the poster invitation to say entrants knew how to enter, not that any entry became the poster. Final MAIN reader commit 4c522322e36ef3582d2ee50841b0d67fabbdf652 passed production run 46422334790/job 141860407195 with exact live marker. WIKI current Pages version 321ece9c8ff8a3e5131c1b6384af6f3e103b77bf passed build 46421869977 and Pages deploy 46421869612 (preview=false).\nRun301: The Cast narrative had only a generic January-call reference while the structured dossier and Photoshoot Contest Launch Episode held the prehistory. Folded Mugen's December planning and Anthos's Jan 4 poster invitation / Jan 6 rules-and-prizes / Jan 9 first-contest call into Anthos's lived contest-operator story; no poster outcome inferred.",
    "main_reader_prior_commit": "1a701ec965ca858f2177b65d10c45a3a449384fb",
    "main_deployment_url": "https://81bc3278.underlords.pages.dev",
    "wiki_current_live_head": "321ece9c8ff8a3e5131c1b6384af6f3e103b77bf",
    "wiki_current_live_build_run": 46421869977,
    "wiki_current_live_build_job": 141858799659,
    "wiki_current_live_pages_run": 46421869612,
    "wiki_current_live_pages_deploy_job": 141859052441,
    "wiki_current_live_pages_report_job": 141859183947,
    "wiki_current_live_pages_build_version": "321ece9c8ff8a3e5131c1b6384af6f3e103b77bf",
    "wiki_current_live_preview": false,
    "verifiedAt": "2026-11-30T12:52:51.230Z",
    "readerPaths": [
      "/characters/anthos"
    ],
    "source_candidate_file": "site-candidate-2026-08-26-2010-photoshoot-launch-genealogy.md",
    "mainReaderStatus": "already_reader_covered_no_change",
    "mainReaderPaths": [
      "src/content/people/anthos.md"
    ],
    "run301": {
      "reader_commit": "ec0d8a76eedb07a16408ad0f1b05be2d7ac7d1cb",
      "build_run": 46525086648,
      "pages_run": 46525086813,
      "pages_artifact_id": 15429600769,
      "build_status": "success",
      "pages_status": "success",
      "built_output_verified": true,
      "public_url": "https://bossmugen.github.io/underlords-wiki/",
      "verified_at": "2026-11-30T22:15:48Z"
    }
  },
  {
    "id": "photo-miihi-early-repeat-rich-cast-bio-repair-run264",
    "family": "PHOTO_SUBMISSIONS",
    "finding": "Miihi's WIKI Cast story now includes her October 2020 Lobby welcome and her return for LOVE, Lonely, and Flowers before the Wall's later one-word evidence summons. The MAIN biography already carried this chronology; the WIKI dossier had the structured note, but the visible narrative module omitted it.",
    "source_branch": "archive-miner-photo-submissions-2021",
    "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
    "source_files": [
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/checkpoint.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-27-0010-early-repeat-entry-context.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/people-index-addendum-2026-08-27-0010.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/receipts-2026-08-27-0010.md"
    ],
    "receipt_ids": [
      "769955396320231434",
      "769955774154801173",
      "769955847752777728",
      "805842449753833482",
      "812025598058561578",
      "819449931655807026"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-30",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/miihi/"
    ],
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-miihi.ts",
      "src/data/character-bios-run1364-miihi.ts",
      "src/data/character-page-data.ts"
    ],
    "wiki_existing_reader_paths": [
      "src/data/dossier-snapshots/miihi.md",
      "src/data/cast-run1614-photo-submissions-early-entrants.ts",
      "src/data/cast.ts"
    ],
    "wiki_reader_commit": "de9c60e0c33b79bc1ac81dfa79c34932a14f21d1",
    "wiki_build_run": 46424909717,
    "wiki_build_job": 141869268107,
    "wiki_build_status": "success",
    "wiki_pages_run": 46424909644,
    "wiki_pages_jobs": [
      141869329968,
      141869692748,
      141869845795
    ],
    "wiki_pages_status": "success",
    "wiki_pages_build_version": "de9c60e0c33b79bc1ac81dfa79c34932a14f21d1",
    "wiki_pages_artifact_id": 15379294864,
    "wiki_verification": "success_exact_head_build_and_pages_deploy; preview=false; built route /characters/miihi/index.html; built-site audit passed",
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/",
    "main_reader_paths_checked": [
      "src/content/people/miihi.md"
    ],
    "main_reader_status": "already_person_first_and_live_no_new_main_edit",
    "main_reader_commit": "45fe0ac8b0c5c4eaf65fd97d25e0f43fe253df0c",
    "main_production_run": 46422632067,
    "main_production_job": 141861579835,
    "main_live_verification": "success_exact_live_marker; no public MAIN file changed in Run264",
    "canonLocks": [
      "The 2020-10-25 Lobby exchange does not preserve Miihi's own IGN / club / age answer; do not infer her October 2020 game-club status or role from current exporter arrays.",
      "The stable Miihi account is distinct from Korea/Milk; shared display suffix is not an identity bridge.",
      "The three Photo Submissions entries establish POSTED BY Miihi only; MADE BY, CAPTURED BY, and FEATURING remain unresolved."
    ],
    "remainingAggregateHandoffs": 2,
    "remainingSourceBlockedHeadings": 3,
    "supersededHeadings": 1,
    "distinctAcceptedABRemainderStatus": "unknown_not_certified_not_zero",
    "notes": "WIKI-only reader-completeness repair, not a new A/B discovery or new Episode. The main site already has the entry-to-Photoshoot chronology in Miihi's person-first biography; WIKI's dossier snapshot and Cast index already carried the facts, but the visible narrative page omitted the early creative-round lane. The repair folds the Lobby welcome and three returns into Miihi's existing character story rather than appending a receipt report. No uninspected image contents or media credits were published. The Photo family remains open; do not mark it exhausted or advance its consumed SHA from this copy repair.",
    "verifiedAt": "2026-12-02T16:55:16Z",
    "files": [
      "src/data/character-biographies-miihi.ts",
      "src/data/character-bios-run1364-miihi.ts",
      "src/data/character-page-data.ts"
    ],
    "run453": {
      "at": "2026-12-02T16:55:16Z",
      "source_branch": "archive-miner-photo-submissions-2021",
      "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
      "main_live_commit": "54bcc8595bd66fa90cd13153f7b3f6461e8e405c",
      "main_production_run": 46925726381,
      "main_production_job": 143619862848,
      "main_live_marker_matched": true,
      "wiki_reader_commit": "52b3c8459264004041e560f2c79ef0c761a94202",
      "wiki_build_run": 46927521417,
      "wiki_build_job": 143626440468,
      "wiki_pages_run": 46927521419,
      "wiki_pages_deploy_job": 143626706142,
      "wiki_pages_report_job": 143626948796,
      "wiki_pages_build_version": "52b3c8459264004041e560f2c79ef0c761a94202",
      "wiki_pages_preview": false,
      "wiki_artifact_id": 15630264387,
      "wiki_artifact_sha256": "sha256:b1b06f36507c01e4a90968af46987435f2b89892391e15d886be6a05c3e15195",
      "wiki_built_output_verified": true,
      "wiki_built_output_paths": [
        "characters/hamittey/index.html",
        "characters/lexi/index.html",
        "characters/laila/index.html",
        "characters/miihi/index.html"
      ],
      "wiki_built_output_contains": "Lobby welcome plus LOVE / Lonely / Flowers returns before the later Wall evidence summons",
      "no_reader_paths_changed": true,
      "wiki_built_output_path": "characters/miihi/index.html",
      "classification": "current_live_artifact_revalidation_of_already_integrated_candidate"
    }
  },
  {
    "id": "backroom-fight-club-ricochet-attribution-correction-run264",
    "family": "BACKROOM",
    "finding": "Corrected the Rich / Ricochet conflation in the WIKI Cast narrative and index. The Dec. 31, 2022 Fight Club couch memory belongs to Ricochet / dragonrichard, not Rich / DragonRich; Rich's biography now centers his own stripclub couch-potato and later voice-room behavior. The correct Fight Club-to-Ricochet episode remains the sole structured episode for that couch callback.",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-03.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-03.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-03.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/rabbit-holes.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/manifest.md"
    ],
    "receipt_ids": [
      "696926320357277777",
      "696926349499039764",
      "697342774764372028",
      "699798390858448969",
      "707408767339331645",
      "756650337028276244",
      "756650372411687056",
      "756650632152088629",
      "1059017270162108416"
    ],
    "files": [
      "src/data/character-biographies-rich.ts",
      "src/data/wiki.ts"
    ],
    "main_reader_paths_checked": [
      "src/content/people/rich.md",
      "src/content/people/gilli.md",
      "src/content/people/anthos.md",
      "src/content/records-events.json"
    ],
    "main_reader_paths_changed": [
      "src/content/people/rich.md",
      "src/content/people/gilli.md"
    ],
    "main_reader_commits": [
      "6e64a7e2806bf009968a76ecd40c5def035bfd62",
      "2d59725543b623232ed701a6a8438e7e5859acb8"
    ],
    "main_live_commit": "2d59725543b623232ed701a6a8438e7e5859acb8",
    "main_production_run": 46425478669,
    "main_production_job": 141871234438,
    "main_live_verification": "success_exact_live_marker",
    "reader_commit": "95fce2bf397c47cd4628a2fa930318595c316117",
    "wiki_reader_commits": [
      "e2765d92de07bb195310a34bcb45307979e8c734",
      "c19d036460cb0af8df4c59633b9275b6d0a336fd",
      "95fce2bf397c47cd4628a2fa930318595c316117"
    ],
    "wiki_build_run": 46425648011,
    "wiki_build_job": 141871781083,
    "wiki_pages_run": 46425647985,
    "wiki_pages_jobs": [
      141871781422,
      141872024447,
      141872168760
    ],
    "wiki_pages_build_version": "ed4961426226c766b04cd99cb478cc79112504b0",
    "wiki_latest_build_run": 46425884533,
    "wiki_latest_build_job": 141872584509,
    "wiki_latest_pages_run": 46425884545,
    "wiki_latest_deploy_job": 141872868171,
    "wiki_latest_report_job": 141873031284,
    "wiki_latest_pages_build_version": "02feae286e8fad5848c3cfadb81b52d9b6c3d74e",
    "wiki_latest_artifact_id": 15381755840,
    "integratedDate": "2026-11-30",
    "clearance": "PUBLIC",
    "status": "integrated_verified",
    "publicRoutes": [
      "/characters/rich/",
      "/episodes/fight-club-to-ricochet-couch-2020-2022/"
    ],
    "verified_at": "2026-11-30T13:12:12Z",
    "remainingBackroomFileHandoffs": 3,
    "distinctAcceptedABRemainderStatus": "unknown_not_certified_not_zero",
    "notes": "WIKI-only Cast/index correction plus separate MAIN biography voice cleanup; no duplicate Episode and no identical prose mirror. The 2022 couch message 1059017270162108416 is Ricochet / dragonrichard (stable account 459696170759880745), not Rich / DragonRich. MAIN already carried the identity split. Removed stale core episode fight-club-upholstered; the correct WIKI episode fight-club-to-ricochet-couch-2020-2022 remains with Ricochet, Gilli, Sota, and Anthos. STALKER and Anthos-vs-Anthos material were already covered on both surfaces. No image content or maker/capture credits inferred. The BACKROOM family remains open; 3/60 file-level handoffs remain exact-media holds and distinct accepted A/B remainder is uncertified."
  },
  {
    "id": "august-reunion-wall-throwback-shames-genealogy-run267",
    "family": "AUGUST_REUNION",
    "finding": "The Wall's retrospective/shame language is already self-aware by March 2021, with a February 2022 self-audit by Key; the later reunion-era archaeology is a mutation of an older habit, not its beginning.",
    "source_branch": "archive-miner/aug-2026-living-ensemble-hourly",
    "source_head": "fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b",
    "source_files": [
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/checkpoint.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/site-candidates.md#4-wall-throwback-shames-did-not-start-in-2026"
    ],
    "receipt_ids": [
      "820514157710671882",
      "946484073768054815"
    ],
    "status": "integrated_verified",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/episodes/wall-shame-worthfull-history/"
    ],
    "files": [
      "src/data/integrator-episodes-wall-20260829.ts"
    ],
    "main_reader_paths_checked": [
      "src/pages/archive/wall.astro",
      "src/lib/wall-archive-exhibits.ts"
    ],
    "main_reader_status": "already_reader_covered_no_edit",
    "wiki_reader_paths_changed": [
      "src/data/integrator-episodes-wall-20260829.ts"
    ],
    "reader_commit": "d9607d9431db8b8918802dd1737bf5cbb9f1b50a",
    "build_run_id": 46431861142,
    "build_job_id": 141893421982,
    "build_conclusion": "success",
    "pages_run_id": 46431861140,
    "deploy_job_id": 141893698279,
    "report_job_id": 141893870545,
    "pages_conclusion": "success",
    "pages_build_version": "d9607d9431db8b8918802dd1737bf5cbb9f1b50a",
    "artifact_id": 15383983906,
    "verified_at": "2026-11-30T13:47:36Z",
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/",
    "notes": "WIKI-only repair. MAIN already carries the March 2021 Woohyuk line and February 2022 Key self-audit in src/pages/archive/wall.astro / src/lib/wall-archive-exhibits.ts. WIKI's existing wall-shame-worthfull-history Episode lacked this early retrospective genealogy, so the existing Episode was extended and Woohyuk + Key were added to cast; no duplicate Episode or copied MAIN prose. No media was inspected or inferred. Family remains open; this is one subcandidate, not closure of the August Reunion intake."
  },
  {
    "id": "photo-hamittey-pronoun-neutrality-copy-repair-run796",
    "status": "integrated_verified",
    "source": "archive-miner-photo-submissions-2021:archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-27-0010-hamittey-entry-to-flowers.md",
    "source_receipt_ids": [
      "800632681950871552",
      "819966871330750494"
    ],
    "finding": "The earlier correction made the MAIN biography, WIKI dossier, and WIKI rich helper name-neutral. A later rendered-route audit found that the selected run39 Cast narrative still retained gendered wording; the actual visible-route correction is separately recorded in Run323.",
    "files": [
      "src/data/character-biographies-hamittey.ts",
      "src/data/dossier-snapshots/hamittey.md",
      "src/data/character-bios-run256-photo-hamittey.ts",
      "src/data/character-biographies-run39.ts",
      "src/data/integrator-episodes-20260830-0501.ts",
      "src/data/integrator-episodes-20260829-1334.ts"
    ],
    "publicRoutes": [
      "/people/hamittey",
      "/characters/hamittey"
    ],
    "mainReaderCommit": "a8bddef7cd9fc33261434490d3861e4779fbbea9",
    "mainBuildRun": 46435323743,
    "mainBuildConclusion": "success",
    "mainLiveCommit": "a8bddef7cd9fc33261434490d3861e4779fbbea9",
    "wikiReaderCommit": "c18adb43708e468c0fa213179fb23f41d0ae6c20",
    "wikiBuildRun": 46435900224,
    "wikiBuildConclusion": "success",
    "wikiPagesDeployRun": 46435900597,
    "wikiPagesDeployConclusion": "success",
    "wikiPagesBuildVersion": "c18adb43708e468c0fa213179fb23f41d0ae6c20",
    "verification": {
      "verifiedAt": "2026-11-30T14:00:53Z",
      "main": "Cloudflare build/deploy and exact live-marker step succeeded on the reader commit.",
      "wiki": "Astro build and GitHub Pages deploy succeeded; wiki-build and wiki-preview status contexts are success on the exact reader commit."
    },
    "note": "This is a copy-quality repair, not a new source claim. The source candidate's blank Flowers attachment remains POSTED BY HamitteY; MADE BY / CAPTURED BY / FEATURING are unresolved. The Photo Submissions family remains open: 28 named candidate files / 34 headings, 2 aggregate handoffs open, 3 source/provenance-blocked, accepted A/B remainder not certified zero.",
    "mainReaderPaths": [
      "src/content/people/hamittey.md"
    ],
    "wikiReaderPaths": [
      "src/data/character-biographies-hamittey.ts",
      "src/data/dossier-snapshots/hamittey.md",
      "src/data/character-bios-run256-photo-hamittey.ts"
    ],
    "readerPaths": [
      "/characters/hamittey"
    ],
    "source_candidate_file": "site-candidate-2026-08-27-0010-hamittey-entry-to-flowers.md",
    "receipt_ids": [
      "800632487029112863",
      "800632681950871552",
      "800632847504769055",
      "819966871330750494"
    ],
    "mainReaderStatus": "already_reader_covered_no_change",
    "run301": {
      "reader_commit": "ec0d8a76eedb07a16408ad0f1b05be2d7ac7d1cb",
      "build_run": 46525086648,
      "pages_run": 46525086813,
      "pages_artifact_id": 15429600769,
      "build_status": "success",
      "pages_status": "success",
      "built_output_verified": true,
      "public_url": "https://bossmugen.github.io/underlords-wiki/",
      "verified_at": "2026-11-30T22:15:48Z"
    },
    "notes": "\nRun301: The rendered Cast route resolves HamitteY to character-biographies-run39.ts, not the rich character-bios-run256-photo-hamittey.ts helper; [id].astro suppresses rich overview/history when a narrative exists. Folded the exact Jan 17 Lobby self-ID and Mar 12 Flowers post into the rendered narrative and removed archive-report caveats.\nRun323 scope clarification: the actual rendered Cast narrative in character-biographies-run39.ts still contained he/him wording after the earlier dossier/rich-helper repair. That remaining visible-route defect is corrected and verified in photo-hamittey-rendered-cast-pronoun-neutrality-run323. Do not treat the earlier helper/dossier repair alone as proof the visible route was neutral.\nRun409: the selected Cast narrative's Water-saviour Petty Crimes line is name-first; the Aug 3 2021 Episode uses HamitteY/Hami rather than unsupported pronouns. The earlier duplicate episode entry was removed; the richer `hamittey-welcome-back-evidence` entry is retained once. Final artifact 15561983737 inspected at characters/hamittey/index.html; build 46792756242 and Pages 46792756442 succeeded on exact main commit b79973b852c0600f4c1393b3fb405f4831df44a9.",
    "run409": {
      "reader_commit": "b79973b852c0600f4c1393b3fb405f4831df44a9",
      "build_run": 46792756242,
      "build_job": 143159064349,
      "pages_run": 46792756442,
      "pages_build_job": 143159120038,
      "pages_deploy_job": 143159405748,
      "pages_report_job": 143159528693,
      "pages_build_version": "b79973b852c0600f4c1393b3fb405f4831df44a9",
      "pages_artifact_id": 15561983737,
      "pages_artifact_sha256": "sha256:0976e98867cc949db199d2f2f8870c329bf71c71238f643267d2c396e78b5e4d",
      "pages_preview": false,
      "built_output_path": "characters/hamittey/index.html",
      "built_output_verified": true,
      "built_output_checks": [
        "one Aug 3 2021 welcome-back Episode remains",
        "duplicate Forgot I Had This / Welcome Back From Vacation entry absent",
        "unsupported She TRUE-REPLIES / she forgot she had the screenshot absent",
        "HamitteY TRUE-REPLIES directly / Hami had forgotten the screenshot was still saved present"
      ],
      "verified_at": "2026-12-02T02:10:00Z"
    },
    "verifiedAt": "2026-12-02T16:55:16Z",
    "run453": {
      "at": "2026-12-02T16:55:16Z",
      "source_branch": "archive-miner-photo-submissions-2021",
      "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
      "main_live_commit": "54bcc8595bd66fa90cd13153f7b3f6461e8e405c",
      "main_production_run": 46925726381,
      "main_production_job": 143619862848,
      "main_live_marker_matched": true,
      "wiki_reader_commit": "52b3c8459264004041e560f2c79ef0c761a94202",
      "wiki_build_run": 46927521417,
      "wiki_build_job": 143626440468,
      "wiki_pages_run": 46927521419,
      "wiki_pages_deploy_job": 143626706142,
      "wiki_pages_report_job": 143626948796,
      "wiki_pages_build_version": "52b3c8459264004041e560f2c79ef0c761a94202",
      "wiki_pages_preview": false,
      "wiki_artifact_id": 15630264387,
      "wiki_artifact_sha256": "sha256:b1b06f36507c01e4a90968af46987435f2b89892391e15d886be6a05c3e15195",
      "wiki_built_output_verified": true,
      "wiki_built_output_paths": [
        "characters/hamittey/index.html",
        "characters/lexi/index.html",
        "characters/laila/index.html",
        "characters/miihi/index.html"
      ],
      "wiki_built_output_contains": "Wichita / Underlords / 23 Lobby self-report and March 12 Flowers entry",
      "no_reader_paths_changed": true,
      "wiki_built_output_path": "characters/hamittey/index.html",
      "classification": "current_live_artifact_revalidation_of_already_integrated_candidate"
    }
  },
  {
    "id": "backroom-anayss-battle-briefing-bio-fold-run269",
    "finding": "Fold Anayss's autumn 2021 conquest-briefing dress-code bit into the existing person-first Cast biography.",
    "source": "archive-miner/backroom-deals-2026-08-24 · archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates.md#Battle Dress Code; receipts.md#Contest fashion/stripper language; receipts 890022112847355905, 890757214166483025, 892559436030300170, 893281612089921566, 895110804741980160, 895827982428553308, 910320565007552542, 910329276786692116",
    "status": "integrated_verified",
    "integratedDate": "2026-11-30",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/anayss/"
    ],
    "files": [
      "src/data/character-bios-officers-anayss-deep.ts"
    ],
    "mainReaderPaths": [
      "src/content/people/anayss.md"
    ],
    "mainStatus": "already_reader_covered",
    "notes": "WIKI already had the structured Episode anayss-battle-briefing-dress-code-2021 and its Cast dossier link. The missing layer was the visible Anayss character narrative. The new paragraph joins real class/tower instructions, the rotating outfit themes, the N A K E Y/PJs/swimsuits call, and Gabu's reply into one person-shaped read. MAIN already carries the same scene in its own biography; no prose was mirrored and no duplicate Episode was created. Visible archive-report caveats were removed from this biography's overview/history; hard boundaries remain backstage in canonNotes."
  },
  {
    "id": "august-reunion-oyasumi-unsellable-items-cast-bio-fold-run270",
    "family": "AUGUST_REUNION",
    "finding": "Fold Oyasumi's March 2023 callback to an older unsellable-items prank against Ansun into the existing person-first Cast narrative.",
    "source_branch": "archive-miner/aug-2026-living-ensemble-hourly",
    "source_head": "fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b",
    "source_files": [
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/checkpoint.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run05-site-candidates.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run05-findings.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run05-receipts.md"
    ],
    "receipt_ids": [
      "1089196588016074903"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-30",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/oyasumi/"
    ],
    "files": [
      "src/data/character-biographies-oyasumi.ts"
    ],
    "mainReaderPaths": [
      "src/content/people/oyasumi.md"
    ],
    "mainStatus": "already_reader_covered",
    "wikiExistingReaderPaths": [
      "src/data/dossier-snapshots/oyasumi.md"
    ],
    "wikiReaderPathsChanged": [
      "src/data/character-biographies-oyasumi.ts"
    ],
    "readerCommit": "64d271b0a994977ee08fc35056defca6b9daabb1",
    "buildRunId": 46443696407,
    "buildJobId": 141935267682,
    "buildConclusion": "success",
    "pagesRunId": 46443696383,
    "deployJobId": 141935619191,
    "reportJobId": 141935785490,
    "pagesBuildVersion": "64d271b0a994977ee08fc35056defca6b9daabb1",
    "pagesArtifactId": 15391850335,
    "pagesPreview": false,
    "verifiedAt": "2026-11-30T14:52:49Z",
    "notes": "WIKI-only narrative-completeness repair. MAIN already carries the person-first scene in src/content/people/oyasumi.md; WIKI's structured Cast dossier already carried the claim in src/data/dossier-snapshots/oyasumi.md, but the visible narrative biography did not. Folded into the existing Evidence cop keeps reopening his own case section rather than adding an event-ledger paragraph. The quote is SAID BY Oyasumi; five Nusna_Yippee reactions. No original item, game mechanic, other participant, reply parent, or media content was inferred. Astro built /characters/oyasumi/index.html; 660 HTML files and 26,743 internal references passed audit. Pages deployed with preview=false and exact pages_build_version. August Reunion remains 26/27 file-level handoffs; distinct accepted A/B remainder remains unknown / not certified / not zero."
  },
  {
    "id": "photo-sye-new-year-frontstage-backstage-cast-bio-fold-run271",
    "family": "PHOTO_SUBMISSIONS",
    "finding": "Fold Sye's New Year Photoshoot post—the hundred-try production note beside its quoted hopeful line, followed by her Example Photos reference set—into the existing WIKI Cast narrative.",
    "source_branch": "archive-miner-photo-submissions-2021",
    "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
    "source_files": [
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/checkpoint.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates.md#Sye logs in for the photoshoot itself",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-26-1445-sye-new-year-frontstage-backstage.md"
    ],
    "receipt_ids": [
      "796514531010019328"
    ],
    "source_attachment_ids": [
      "796514530498576414"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-30",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/sye/"
    ],
    "files": [
      "src/data/character-biographies-sye.ts"
    ],
    "mainReaderPaths": [
      "src/content/people/sye.md"
    ],
    "mainStatus": "already_reader_covered",
    "wikiExistingReaderPaths": [
      "src/data/dossier-snapshots/sye.md"
    ],
    "wikiReaderPathsChanged": [
      "src/data/character-biographies-sye.ts"
    ],
    "readerCommit": "ab428d11974dc45f8ff5040ed5a5d3285aa1ba49",
    "buildRunId": 46447321888,
    "buildJobId": 141948103218,
    "buildConclusion": "success",
    "pagesBuildVersion": "ab428d11974dc45f8ff5040ed5a5d3285aa1ba49",
    "pagesPreview": false,
    "wikiPreviewStatus": "success",
    "verifiedAt": "2026-11-30",
    "notes": "WIKI-only narrative-completeness repair. MAIN's Sye biography already carries the full person-first scene, and WIKI's structured dossier already carried the claim; the visible Cast narrative module omitted it. Folded into the existing 2021 section rather than adding a second Episode or an archive-report paragraph. The message is POSTED BY Sye; the quoted New Year line's original author is not assigned. The three Example Photos images are POSTED BY Sye; no MADE BY, CAPTURED BY, or FEATURING credit or visual description was added. Reader build and the same-commit wiki-preview status both succeeded. This is one completed subcandidate, not closure of the Photo family."
  },
  {
    "id": "photo-nhou-self-poop-cast-bio-fold-run272",
    "finding": "Nhou's own account appears among the 💩 reactions on his Lonely submission; the WIKI Cast Petty Crimes narrative now carries the person-level beat, and the existing Episode's pronouns are corrected.",
    "source": "archive-miner-photo-submissions-2021 · archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-26-2210-nhou-self-poop-reaction.md",
    "source_receipt_ids": [
      "812921630560092200"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-30",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/nhou",
      "/episodes/nhou-lonely-self-poop-reaction-2021"
    ],
    "files": [
      "src/data/character-biographies-nhou.ts",
      "src/data/integrator-episodes.ts"
    ],
    "main_reader_status": "existing_main_person_story_verified_no_reader_change",
    "main_reader_paths": [
      "src/content/people/nhou.md"
    ],
    "main_reader_live_commit": "a8bddef7cd9fc33261434490d3861e4779fbbea9",
    "main_workflow_run": 46435323743,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "main_live_url": "https://underlords.pages.dev/people/nhou/",
    "wiki_reader_status": "integrated_verified_cast_narrative_and_episode_copy_repair",
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-nhou.ts",
      "src/data/integrator-episodes.ts"
    ],
    "wiki_reader_commit": "e8f641a85fea6ae863f32d8c81872da092921356",
    "wiki_build_run": 46451210403,
    "wiki_build_job": 141961936277,
    "wiki_pages_run": 46451210423,
    "wiki_pages_build_job": 141962369609,
    "wiki_pages_report_job": 141962686694,
    "wiki_pages_build_version": "e8f641a85fea6ae863f32d8c81872da092921356",
    "wiki_pages_preview": false,
    "wiki_live_verification": "success_exact_pages_build_version",
    "live_url": "https://bossmugen.github.io/underlords-wiki/characters/nhou/",
    "verifiedAt": "2026-11-30T15:32:56.654Z",
    "note": "MAIN src/content/people/nhou.md already had the scene in Petty Crimes, and the WIKI dossier already carried the structured claim. The missing layer was the visible WIKI Cast narrative; the beat is now folded into the existing Petty Crimes section. The already-existing Episode nhou-lonely-self-poop-reaction-2021 was retained, corrected from she/her to he/him to follow Mugs' explicit 2026-09-20 he/him correction; the conflicting she/her wording remains preserved in the miner candidate, not public canon, and tightened so it no longer displays a maker/captor caveat. No new Episode, role, relationship, creator, photographer, or featured-person claim was added. Reaction timing and intent remain unresolved.",
    "wiki_state_commit": "f0396272e7f2d9e656597f5471329f8149581206",
    "wiki_state_build_run": 46451624691,
    "wiki_state_build_job": 141963398931,
    "wiki_state_pages_run": 46451625512,
    "wiki_state_pages_build_job": 141963869456,
    "wiki_state_pages_report_job": 141964467498,
    "wiki_state_pages_build_version": "f0396272e7f2d9e656597f5471329f8149581206",
    "wiki_state_verification": "success_exact_pages_build_version",
    "wiki_state_verified_at": "2026-11-30T15:34:50Z",
    "pronoun_correction": "user_confirmed_he_him_2026-09-20"
  },
  {
    "id": "backroom-moments-side-door-voice-repair-run273",
    "family": "BACKROOM",
    "finding": "Tightened the existing Moments Side Door Episode so the shared Ethereal/Forsaken visitor pattern reads as a lived UL scene rather than a source-report caveat block. This is a voice/reader repair to an already-integrated candidate, not a new A/B finding or a new Episode.",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-60.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-60.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-60.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-60.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/rabbit-holes.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/manifest.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-61.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-61.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-61.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-61.md"
    ],
    "receipt_ids": [
      "871220461395124304",
      "871220484782567425",
      "879237597300408341",
      "887091618992242740",
      "887271925544546344",
      "891842910838988800",
      "891843127713890355",
      "895299124923080754",
      "898155892124581929"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-30",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/episodes/moments-submission-side-door-2021/",
      "/events/photoshoot-contest-2021/",
      "/people/ephxs/",
      "/people/reiinnaa/"
    ],
    "files": [
      "src/data/integrator-episodes.ts"
    ],
    "mainReaderPathsChanged": [
      "src/content/records-events.json",
      "src/content/people/ephxs.md",
      "src/content/people/reiinnaa.md"
    ],
    "mainReaderCommit": "f68c967af11a3ed31a6f41eb7053176953a591ea",
    "mainProductionRun": 46453123008,
    "mainProductionJob": 141968721943,
    "mainLiveUrl": "https://f047a5df.underlords.pages.dev",
    "mainLiveVerification": "success_exact_master_build_deploy_live_marker; 305 pages; 132 public person bodies; 10,500 internal hrefs across 306 HTML files",
    "wikiReaderPathsChanged": [
      "src/data/integrator-episodes.ts"
    ],
    "wikiReaderCommit": "ab63a3929d02943eafbae4a982bb1afde7bcfdb4",
    "wikiBuildRun": 46453132678,
    "wikiBuildConclusion": "success",
    "wikiPagesRun": 46453228762,
    "wikiPagesBuildVersion": "67560996f140b67eb754e7985a615985ce240270",
    "wikiPagesArtifactId": 15393789687,
    "wikiPagesPreview": false,
    "wikiVerification": "success_exact_descendant_build_and_pages_deploy; descendant 67560996 includes reader commit ab63a392; wiki-preview status success",
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/",
    "verifiedAt": "2026-11-30T15:44:19.201Z",
    "remainingBackroomFileHandoffs": 3,
    "distinctAcceptedABRemainderStatus": "unknown_not_certified_not_zero",
    "notes": "The three visitor submissions were already present in MAIN biographies/event data and the WIKI Episode; this run removed visible source-housekeeping from the public story and made the social mechanism clearer. MAIN keeps the richer event/person prose; WIKI keeps the structured Episode. No image content, maker, photographer, capturer, or featured-person credit was inferred. The three source attachments remain uninspected. The first Pages run for reader commit ab63a392 was superseded by a concurrent state commit; descendant 67560996 includes the reader commit and was built/deployed with preview=false. BACKROOM remains open and unconsumed; do not treat this repair as a family-completion claim."
  },
  {
    "id": "main-hq-anayss-otter-videos-run274",
    "finding": "Anayss's one-off otter-video interest is recorded as a small Petty Crimes detail, not a recurring motif.",
    "source": "archive-miner/main-hq-hourly · archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-25-0245.md",
    "source_receipt_ids": [
      "752227579771224124",
      "752227616878100551"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/anayss/"
    ],
    "files": [
      "src/data/dossier-snapshots/anayss.md",
      "src/data/character-bios-officers-anayss-deep.ts"
    ],
    "main_reader_status": "integrated_verified",
    "main_reader_path": "src/content/people/anayss.md",
    "main_reader_commit": "a2aad87bed4118df9fec5d7c9a1df646946a757a",
    "wiki_reader_commit": "7847828ff33c2f245e161b4908564370fa670a97",
    "wiki_build_run": 46670133136,
    "wiki_build_job": 142722765077,
    "wiki_build_status": "success",
    "wiki_pages_check": "wiki-preview",
    "wiki_pages_status": "success",
    "wiki_pages_run": 46670133156,
    "wiki_pages_deploy_job": 142723292566,
    "wiki_pages_report_job": 142723497673,
    "wiki_pages_build_version": "7847828ff33c2f245e161b4908564370fa670a97",
    "wiki_pages_preview": false,
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/characters/anayss/",
    "wiki_live_verification": "success_exact_pages_build_version_and_built_artifact_content",
    "verifiedAt": "2026-12-01T14:41:54Z",
    "note": "MAIN src/content/people/anayss.md already carries the one-off otter-video detail in Petty Crimes, and the WIKI dossier already held its structured claim. This run fills the missing visible Cast Petty Crimes layer in src/data/character-bios-officers-anayss-deep.ts. The wording stays a single personal-interest confession, not a recurring otter habit. Built output verified at characters/anayss/index.html; no image content is involved.",
    "main_state_commit": "ffb41cf60eefc6016d1f8f259804cfde57b41dfb",
    "main_state_workflow_run": 46455262946,
    "main_state_workflow_job": 141976394463,
    "main_state_verification": "success_exact_master_build_deploy_live_marker",
    "main_metadata_initial_commit": "06f381099717aa6f6514ef8ecae54163617e2281",
    "main_metadata_initial_workflow_run": 46455023288,
    "main_metadata_initial_failure": "verify-site-integration.mjs:53 TypeError: ledger.statuses was an object, expected an iterable array; clearanceLevels was restored to its required array schema.",
    "main_metadata_repair_commit": "ffb41cf60eefc6016d1f8f259804cfde57b41dfb",
    "main_metadata_repair_workflow_run": 46455262946,
    "wiki_state_commit": "e5cedd518a0e0b1cdda82e4f3abfc177a32a1702",
    "wiki_state_build_run": 46455099791,
    "wiki_state_build_job": 141975802669,
    "wiki_state_pages_run": 46455099795,
    "wiki_state_pages_build_job": 141976103455,
    "wiki_state_pages_report_job": 141976265414,
    "wiki_state_pages_build_version": "e5cedd518a0e0b1cdda82e4f3abfc177a32a1702",
    "wiki_state_pages_preview": false,
    "wiki_state_verified_at": "2026-11-30T15:52:06Z",
    "wikiReaderPathsChanged": [
      "src/data/character-bios-officers-anayss-deep.ts"
    ],
    "wiki_pages_build_job": 142722994926,
    "wiki_pages_artifact_id": 15498949001,
    "wiki_pages_artifact_digest": "sha256:633ee92da7187126690ee9dcac6a2b5721302a4bcc1216ecf47e347feac3cb93",
    "wiki_built_output_verified": true,
    "wiki_built_html_count": 668,
    "wiki_built_html_path": "characters/anayss/index.html"
  },
  {
    "id": "photo-gabu-runbook-cast-voice-repair-run275",
    "family": "PHOTO_SUBMISSIONS",
    "finding": "Person-first copy repair: preserve Gabu's existing Photoshoot/Saber runbook scene while removing visible archive/canon caveats from the Cast biography; lightly tighten the matching MAIN biography. No new A/B fact or Episode.",
    "source_branch": "archive-miner-photo-submissions-2021",
    "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
    "source_files": [
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/checkpoint.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-26-2110-photoshoot-event-commands.md"
    ],
    "receipt_ids": [
      "904887320279396372",
      "904887320883396658",
      "915994853228281897",
      "915994854578864148",
      "915994951878340658",
      "915994952721395753",
      "923268688151445544"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-30",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/gabu/"
    ],
    "files": [
      "src/data/dossier-snapshots/gabu.md",
      "src/data/character-biographies-narrative.ts"
    ],
    "mainReaderPathsChanged": [
      "src/content/people/gabu.md"
    ],
    "mainReaderCommit": "99f757d86b77fb4d436b693fbc8927846603f5ba",
    "mainProductionRun": 46458699795,
    "mainProductionJob": 141988666218,
    "mainLiveVerification": "success_exact_master_build_deploy_live_marker",
    "mainLiveCommit": "99f757d86b77fb4d436b693fbc8927846603f5ba",
    "wikiReaderPathsChanged": [
      "src/data/dossier-snapshots/gabu.md"
    ],
    "wikiReaderCommit": "04f26d4a7c08e25b811abf3cec6b1ef1a4d2deac",
    "wikiBuildRun": 46458783346,
    "wikiBuildJob": 141988955929,
    "wikiBuildConclusion": "success",
    "wikiPagesRun": 46458783345,
    "wikiPagesDeployJob": 141989344504,
    "wikiPagesReportJob": 141989510738,
    "wikiPagesBuildVersion": "04f26d4a7c08e25b811abf3cec6b1ef1a4d2deac",
    "wikiPagesArtifactId": 15396563660,
    "wikiPagesPreview": false,
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/characters/gabu/",
    "verifiedAt": "2026-11-30T16:11:25Z",
    "notes": "MAIN already had the person-first Photoshoot/Saber runbook scene; this pass removed meta wording around the Mia welcome handoff, the sea-animal interest, and the scheduled/public FESTIVAL close. WIKI already had the same scene and the structured Episode gabu-photoshoot-saber-runbook-2021, but its visible Cast dossier repeatedly narrated source/canon caveats. Rewrote the dossier body as a person-first story, retaining the shy-to-dumdum progression, Bulbasaur/hydration shorthand, the human-maintained Saber reminders, the FAMILY deadline handoff with Anthos, Sye's design suggestion and Gabu's immediate uptake, the Barrels→Broken Contests rename, the sea-animal detour, the 2026 'who knows all the answers' callback, and the Lobby welcome. WIKI frontmatter claims/antiFanon/source metadata remain intact; visible receipt lists and anti-fanon paragraphs were removed. No claim that Gabu programmed Saber, no appointment chronology, no formal handover, and no new Episode. The Sep.20 scheduled FESTIVAL close / Sep.24 public close dates remain visible without an invented explanation. This is a voice repair to an already-integrated candidate, not a new A/B finding and not Photo-family closure. Candidate inventory remains 28 named files / 34 headings: 14 reader-covered, 16 workflow-verified, 3 source/provenance-blocked, 1 superseded; two aggregate handoffs remain open and distinct accepted A/B remainder is unknown / not certified / not zero.\nRun301: The structured dossier and Episode already held the runbook, but the rendered Cast narrative only mentioned a generic Photoshoot reminder. Folded the pinned command templates and 23.520-second date correction into Gabu's existing calendar-maintenance paragraph; no new Episode.",
    "readerPaths": [
      "/characters/gabu"
    ],
    "source_candidate_file": "site-candidate-2026-08-26-2110-photoshoot-event-commands.md",
    "mainReaderStatus": "already_reader_covered_no_change",
    "mainReaderPaths": [
      "src/content/people/gabu.md"
    ],
    "run301": {
      "reader_commit": "ec0d8a76eedb07a16408ad0f1b05be2d7ac7d1cb",
      "build_run": 46525086648,
      "pages_run": 46525086813,
      "pages_artifact_id": 15429600769,
      "build_status": "success",
      "pages_status": "success",
      "built_output_verified": true,
      "public_url": "https://bossmugen.github.io/underlords-wiki/",
      "verified_at": "2026-11-30T22:15:48Z"
    }
  },
  {
    "id": "backroom-fuskameme-voice-repair-run276",
    "family": "BACKROOM",
    "finding": "Rewrote the existing FUSKAmeme Cast dossier as a person-first Photoshoot entrance, removing the visible uninspected-image caveat from the narrative while retaining media provenance/inspection limits in Gallery metadata. No new A/B finding or Episode.",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-44.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-44.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-44.md"
    ],
    "receipt_ids": [
      "842575530704371773"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-30",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/fuskameme/"
    ],
    "files": [
      "src/data/dossier-snapshots/fuskameme.md"
    ],
    "mainReaderPathsChanged": [
      "src/content/people/fuskameme.md"
    ],
    "mainReaderCommit": "99a98ba4581a3a13b28eac2766c16e450bfd0a13",
    "mainProductionRun": 46462616400,
    "mainProductionJob": 142002646054,
    "mainLiveVerification": "success_exact_master_build_deploy_live_marker",
    "wikiReaderPathsChanged": [
      "src/data/dossier-snapshots/fuskameme.md"
    ],
    "wikiReaderCommit": "db67e37da9aeac8ba6dad3a090b9501a1ca20766",
    "wikiBuildRun": 46462623460,
    "wikiBuildJob": 142002670038,
    "wikiBuildStatus": "success",
    "wikiPagesRun": 46462623540,
    "wikiPagesDeployJob": 142002984462,
    "wikiPagesBuildVersion": "db67e37da9aeac8ba6dad3a090b9501a1ca20766",
    "wikiPagesArtifactId": 15398812931,
    "wikiPagesPreview": false,
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/characters/fuskameme/",
    "verifiedAt": "2026-11-30T16:31:00Z",
    "notes": "Copy repair only. The public story no longer narrates source housekeeping; the image remains uninspected in Gallery metadata. No visual description, author/capture/featured-person attribution, formal role, or contest placement. MAIN carries the richer character beat; WIKI keeps the concise Cast dossier and structured Episodes/Gallery sections. BACKROOM remains open and unconsumed."
  },
  {
    "id": "photo-ren-relax-emote-caption-wiki-cast-fold-run277",
    "family": "PHOTO_SUBMISSIONS",
    "finding": "Fold Ren's RELAX custom-emote-only caption into the existing WIKI Cast narrative. MAIN already carries the person-first beat; WIKI's dossier and combined Ren/Ghostt Episode already carry the receipts, but the visible Cast narrative module omitted Ren's own use of the server's visual vocabulary.",
    "source_branch": "archive-miner-photo-submissions-2021",
    "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
    "source_files": [
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/checkpoint.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-25-1945-ren-relax-custom-emotes.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates-hourly.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/receipts.md"
    ],
    "receipt_ids": [
      "842600913633148938",
      "842600913410457600",
      "900159114997530644"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-30",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/ren/",
      "/episodes/ren-ghostt-custom-emote-photo-captions-2021"
    ],
    "main_reader_status": "already_person_first_and_live_no_reader_change",
    "main_reader_path": "src/content/people/ren.md",
    "wiki_reader_status": "integrated_verified",
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-ren.ts"
    ],
    "wiki_existing_reader_paths": [
      "src/data/dossier-snapshots/ren.md",
      "src/data/integrator-episodes.ts#ren-ghostt-custom-emote-photo-captions-2021"
    ],
    "wiki_reader_commit": "479eff215f8caaf3ed2a75f6f4665c0cc66d04e0",
    "wiki_build_run": 46468576154,
    "wiki_build_job": 142023906524,
    "wiki_build_status": "success",
    "wiki_pages_run": 46468576215,
    "wiki_pages_deploy_job": 142024303911,
    "wiki_pages_report_job": 142024454125,
    "wiki_pages_build_version": "479eff215f8caaf3ed2a75f6f4665c0cc66d04e0",
    "wiki_pages_artifact_id": 15401543340,
    "wiki_pages_preview": false,
    "wiki_preview_status": "success",
    "wiki_build_pages": 660,
    "wiki_internal_references_audited": 26743,
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/characters/ren/",
    "verifiedAt": "2026-11-30T17:02:24Z",
    "note": "WIKI-only narrative-completeness repair. The MAIN biography already described Ren's RELAX emote caption and the seven-date Example Photos work; the WIKI structured dossier already held the claim and provenance, and the existing Ren/Ghostt Episode already owned the cross-person custom-emote pattern. Added one person-first sentence inside Ren's existing quote/language section rather than adding a receipt paragraph or duplicate Episode. The caption remains SAID BY Ren; the attachment remains POSTED BY Ren; the two people in the image are not identified and no MADE BY/CAPTURED BY credit is assigned. The ~12.7-second edit remains backstage because the final export does not preserve the pre-edit text. Exact Pages deployment used preview=false and pages_build_version equals the reader commit. Ledger schema repair: required files array restored after build validator reported 'Integration ledger entry is missing id, status, or files.' on metadata commits  f4541936c1c87d420f5782bd37f862338850e110, c61fb08e6d07738cd4cc4154d45616b11079534a, and 49bdd44c8326749d208db64b5c75c40500474c9a. Reader commit 479eff... had already built and deployed successfully; this correction is metadata-only.",
    "files": [
      "src/data/character-biographies-ren.ts"
    ]
  },
  {
    "id": "aug-run09-ghoulie-wall-threshold-wiki-narrative-run280",
    "family": "AUGUST_REUNION",
    "finding": "Fold Ghoulie's March 13, 2021 Wall threshold scene into the visible WIKI Cast narrative and add a structured Incident entry. MAIN already carries the person-first scene.",
    "source_branch": "archive-miner/aug-2026-living-ensemble-hourly",
    "source_head": "fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b",
    "source_files": [
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/checkpoint.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run09-site-candidates.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run09-receipts.md"
    ],
    "receipt_ids": [
      "820328769863942214",
      "820328791925719054",
      "820328829204955186",
      "820328892085829661",
      "820328998470680626",
      "820329005218529310",
      "820408470394109983",
      "820408504392089680",
      "820409830212108308",
      "820409843197411388",
      "820508486822920213",
      "820508501516091432"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-30",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/people/baby-lyssa/",
      "/characters/baby-lyssa/",
      "/episodes/ghoulie-strip-club-threshold-2021/"
    ],
    "files": [
      "src/data/character-biographies-baby-lyssa.ts",
      "src/data/integrator-episodes.ts"
    ],
    "main_reader_status": "already_present_no_reader_change",
    "main_reader_path": "src/content/people/baby-lyssa.md",
    "main_reader_commit": "7d80af8310c8a7ab23b2eced55d12a96802bde87",
    "wiki_reader_status": "integrated_verified",
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-baby-lyssa.ts",
      "src/data/integrator-episodes.ts"
    ],
    "wiki_existing_reader_paths": [
      "src/data/dossier-snapshots/baby-lyssa.md"
    ],
    "wiki_reader_commit": "49bdd44c8326749d208db64b5c75c40500474c9a",
    "wiki_verified_commit": "952af703c4a9a004494e2673310bf61950889141",
    "wiki_build_run": 46469586491,
    "wiki_build_job": 142027510986,
    "wiki_build_status": "success",
    "wiki_pages_run": 46469586657,
    "wiki_pages_deploy_job": 142028015261,
    "wiki_pages_report_job": 142028171219,
    "wiki_pages_build_version": "952af703c4a9a004494e2673310bf61950889141",
    "wiki_pages_artifact_id": 15400984693,
    "wiki_pages_preview": false,
    "wiki_preview_status": "success",
    "wiki_build_pages": 661,
    "wiki_internal_references_audited": 26786,
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/characters/baby-lyssa/",
    "verifiedAt": "2026-11-30T17:07:53Z",
    "note": "WIKI-only narrative-completeness repair. The MAIN Baby Lyssa biography already carried the March 13 strip-club threshold scene; its Chronicle also already dates the Discord guild object to April 3, 2020 at 5:40 PM PDT and distinguishes that from March club founding. WIKI's structured Baby Lyssa dossier already had the March 13 claim, but the visible Cast narrative omitted the morning scene. Folded it into the existing 'She gets dragged toward UL while still saying MAYBE?' section and added one discrete Wall threshold Incident with the same-day Rooks 'you saw nothing' / 'I SAW IT' echo. This is a same-day callback, not a durable-duo claim. The image-only subcandidate R09-01-image0 is source_blocked: archived asset image0-c0320dcda40cd9cb.png is absent from the miner branch tree and remains uninspected. No visual description or image was published; text-safe scene copy is integrated. The guild-object timestamp stays MAIN-only because WIKI has no History/chronology route; no identical prose was mirrored. The first build on reader commit 49bdd44 failed because the pre-existing Run277 Ren ledger row lacked its required top-level files array; this was a ledger-schema failure, not a source compile error. The current metadata repair commit 952af added that array and successfully built/deployed the reader content. Exact final Pages deployment used preview=false and pages_build_version matched 952af.",
    "blocked_subcandidates": [
      {
        "id": "R09-01-image0",
        "source_file": "hourly-2026-08-26-run09-receipts.md",
        "attachment_id": "820328769654620230",
        "archived_asset": "image0-c0320dcda40cd9cb.png",
        "status": "source_blocked",
        "reason": "The exact archived binary is absent from the archive-miner branch tree and remains uninspected; no visual description or image was published. Text-safe scene copy is integrated."
      }
    ],
    "wiki_media_status_commit": "80f659ab13eb521a7a84e050fef8717dc84f77cb",
    "wiki_media_status_build_run": 46471827075,
    "wiki_media_status_build_job": 142035430165,
    "wiki_media_status_build_status": "success",
    "wiki_media_status_pages_run": 46471827074,
    "wiki_media_status_deploy_job": 142035714052,
    "wiki_media_status_report_job": 142035869306,
    "wiki_media_status_pages_build_version": "80f659ab13eb521a7a84e050fef8717dc84f77cb",
    "wiki_media_status_pages_preview": false,
    "wiki_media_status_artifact_id": 15404355652,
    "wiki_media_status_verifiedAt": "2026-11-30T17:19:21Z"
  },
  {
    "id": "backroom-pass58-zyrcant-akariel-hard-canon-correction",
    "finding": "Kept Akariel and Zyrcant separate under hard user-confirmed canon; removed Akariel-specific Wall/WALTZ/DUSK material from Zyrcant's Cast story, held uncertain Voice Challenge/2020 task attribution rather than assigning it to either person, and restored the independent Mugen Server 1-to-Server 2 migration context naming Zyrcant alongside Apollo and Chilly.",
    "source": "Direct user-confirmed identity split; BACKROOM archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-58.md, findings-pass-58.md, receipts-pass-58.md; prior WIKI Cast narrative at src/data/character-biographies-zyrcant.ts@2a4539f77194fb250092ba962f7ea614511783f8 for the previously published Mugen migration note; MAIN src/content/people/zyrcant.md and src/content/people/akariel.md.",
    "source_candidate_disposition": "reconciled_against_user_confirmed_canon_not_published_as_identity_merge",
    "source_receipt_ids": [
      "799125253363073034",
      "799125329297145866",
      "799125366220390411",
      "865313236172537866"
    ],
    "status": "integrated",
    "integratedDate": "2026-11-30",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/zyrcant"
    ],
    "files": [
      "src/data/character-biographies-zyrcant.ts",
      "src/data/dossier-snapshots/zyrcant.md"
    ],
    "main_reader_status": "verified",
    "main_reader_paths": [
      "src/content/people/zyrcant.md"
    ],
    "wiki_reader_status": "verified",
    "wiki_reader_commit": "03cd991ef94bb31e60fada3ccf013c516a7e85c6",
    "wiki_build_run": 46477689557,
    "wiki_build_job": 142049192741,
    "wiki_pages_run": 46477689264,
    "wiki_pages_deploy_job": 142056535403,
    "wiki_pages_report_job": 142056706910,
    "wiki_pages_build_version": "03cd991ef94bb31e60fada3ccf013c516a7e85c6",
    "wiki_pages_preview": false,
    "wiki_pages_artifact_id": 15407140555,
    "verifiedAt": "2026-11-30T17:52:55Z",
    "note": "Both reader surfaces now carry the independent Mugen migration context in different forms: MAIN biography paragraph/claim; WIKI Cast narrative plus structured dossier claim. The identity merge itself is not published. Akariel-only Wall/WALTZ/DUSK material was removed from Zyrcant. Voice Challenge and the October 2020 task remain unattributed pending direct author/receipt mapping. The former Amaurot deputy role remains user-confirmed for Zyrcant; it is not a UL Officer appointment. The earlier main build failures were caused by unrelated Run281 Sye destination / screenshot-withheld metadata; the other integrator corrected those, and final production run 46477963957 succeeded on exact live marker 679b2d4.",
    "receiptIds": [
      "799125253363073034",
      "799125329297145866",
      "799125366220390411",
      "865313236172537866"
    ],
    "main_reader_commit": "269c8f363d422438cb385187b8ada0d5c441f7ec",
    "main_workflow_run": 46477963957,
    "main_workflow_job": 142057157809,
    "main_production_commit": "679b2d4bf1be2ca45142ec0dad7d12ced0cc3150",
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "main_built_pages": 306,
    "main_built_internal_hrefs": 10503,
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/characters/zyrcant/"
  },
  {
    "id": "backroom-pass57-yoza-person-first-canon-repair-run285",
    "finding": "Yoza's 2021 Lobby → STALKER → WALTZ entry and 2025 Where Winds Meet return are now integrated as a person-first Cast story, lived relationships, quotes, Petty Crimes, and a searchable Episode. Akariel remains separate from Zyrcant.",
    "source": "archive-miner/backroom-deals-2026-08-24 · archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-57.md",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-57.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-57.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-57.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/people-index-pass-57.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-57.md"
    ],
    "source_receipt_ids": [
      "858213570532737044",
      "858213623759765514",
      "858213646202044447",
      "858214084313612319",
      "858218763420827658",
      "862475078327336980",
      "862475248473210940"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-30",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/qin-mu",
      "/episodes/yoza-lobby-to-stalker-2021"
    ],
    "files": [
      "src/data/integrator-cast-run1071-louvre-qin-mu.ts",
      "src/data/cast-through-run1514.ts",
      "src/data/character-biographies-all.ts",
      "src/data/character-page-data.ts",
      "src/data/integrator-episodes.ts",
      "src/data/character-biographies-qin-mu.ts",
      "src/data/dossier-snapshots/qin-mu.md"
    ],
    "main_reader_status": "integrated_verified",
    "main_reader_path": "src/content/people/yoza.md",
    "main_reader_sha": "ce137c93b9b7bab42031b4c7dbfd3d3859608034",
    "wiki_reader_status": "integrated_verified",
    "wiki_reader_path": "src/data/character-biographies-qin-mu.ts",
    "wiki_reader_commit": "5ee32ef1bc00b3e14b614cd4186ec5a135c0d672",
    "wiki_build_run": 46483018922,
    "wiki_build_job": 142075103905,
    "wiki_pages_run": 46483018673,
    "wiki_pages_build_job": 142075103492,
    "wiki_pages_deploy_job": 142076236929,
    "wiki_pages_report_job": 142076474129,
    "wiki_pages_build_version": "9a7cc809ef00d711ba55df35f334ae1ad0ea9e63",
    "live_url": "https://bossmugen.github.io/underlords-wiki/characters/qin-mu/",
    "verifiedAt": "2026-11-30T18:21:39Z",
    "note": "MAIN reader commit b12596977f3d912c2544e43d3f287b9a3b90ceb6 passed run 46481163002/job 142068539321; the subsequent MAIN state/ledger commit a6461aa655c8f0a79f98de013c74f98292f9262d passed run 46482392216/job 142072892275 and Cloudflare's live production marker matched that exact commit. WIKI reader commit 5ee32ef1bc00b3e14b614cd4186ec5a135c0d672 passed build run 46481587890/job 142070061058 and Pages run 46481587754; preview=false, exact pages_build_version 5ee32ef1bc00b3e14b614cd4186ec5a135c0d672, artifact 15408140931. The prior MAIN alias conflation was removed. The prior WIKI dossier snapshot was keyed as yoza while the active Cast id was qin-mu, and an imported Cast helper still combined Akariel / Zyrcant; both defects are corrected. The STALKER/WALTZ attachments remain uninspected; no image-content or maker/capturer/featured-person attribution. BACKROOM remains open: 3 exact-media holds; accepted A/B remainder unknown_not_certified_not_zero; no miner consumed SHA advance. First Run285 metadata commit aa0c64987891bfff1b8121efff7ad89c1ef784b8 failed build run 46482787621 and Pages run 46482787229 because the files array listed the deleted dossier path as if it still existed. The reader commit 5ee32ef1bc00b3e14b614cd4186ec5a135c0d672 had already passed its build and Pages deployment. The stale path is removed from this active files list; its deletion remains documented in the integration state. Follow-up metadata correction commit 9a7cc809ef00d711ba55df35f334ae1ad0ea9e63 passed Build Underlords Wiki run 46483018922/job 142075103905 and Pages run 46483018673 (build job 142075103492, deploy job 142076236929, report job 142076474129); preview=false, exact pages_build_version 9a7cc809ef00d711ba55df35f334ae1ad0ea9e63, artifact 15408308275. The active files list now contains only extant reader files; the removed yoza.md snapshot is documented in the note.",
    "wiki_pages_artifact_id": 15408308275,
    "wiki_pages_preview": false,
    "wiki_metadata_fix_commit": "9a7cc809ef00d711ba55df35f334ae1ad0ea9e63"
  },
  {
    "id": "backroom-pass27-ghoulie-panda-cast-relationship-run286",
    "family": "BACKROOM",
    "finding": "Added reciprocal Cast relationship links and lived relationship notes for Ghoulie/Panda. MAIN already carries the person-first scene; WIKI already had the September self-filing Episode and Panda-side receipt claim, but the reciprocal Cast relationship graph and Ghoulie's side of the dossier were incomplete. Restored the orphan Tofu receipt-claim text heading in the Baby Lyssa dossier.",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-27.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-27.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-27.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-27.md"
    ],
    "receipt_ids": [
      "850529949764419614",
      "850530007591026738",
      "862431231978766367",
      "862431406012629042",
      "862431450477494282",
      "862431535348449300",
      "862431599744385064",
      "885359004728049695",
      "885359019974340638",
      "885359256193364009",
      "885359294772555817",
      "885363732761423932"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-30",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/baby-lyssa/",
      "/characters/panda/"
    ],
    "files": [
      "src/data/cast.ts",
      "src/data/cast-run1628-backroom-ghoulie-panda.ts",
      "src/data/dossier-snapshots/baby-lyssa.md",
      "src/data/dossier-snapshots/panda.md"
    ],
    "mainReaderStatus": "already_present_no_reader_change",
    "mainReaderPaths": [
      "src/content/people/baby-lyssa.md",
      "src/content/people/panda.md"
    ],
    "mainLiveCommit": "a6461aa655c8f0a79f98de013c74f98292f9262d",
    "mainLiveVerification": "success_exact_master_build_deploy_live_marker",
    "mainProductionRun": 46482392216,
    "mainProductionJob": 142072892275,
    "wikiReaderStatus": "integrated_verified",
    "wikiReaderPathsChanged": [
      "src/data/cast.ts",
      "src/data/cast-run1628-backroom-ghoulie-panda.ts",
      "src/data/dossier-snapshots/baby-lyssa.md",
      "src/data/dossier-snapshots/panda.md"
    ],
    "wikiReaderCommit": "ef9d8c70943b6bf5cfae596b32330b0603aff6b5",
    "wikiBuildRun": 46486681008,
    "wikiBuildJob": 142088005645,
    "wikiBuildStatus": "success",
    "wikiBuildPages": 662,
    "wikiInternalReferencesAudited": 26833,
    "wikiAuditWarnings": [
      "/characters/key",
      "/characters/torr"
    ],
    "wikiPagesStatus": "success",
    "wikiPreviewStatus": "success",
    "wikiPagesBuildVersion": "ef9d8c70943b6bf5cfae596b32330b0603aff6b5",
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/",
    "verifiedAt": "2026-11-30T18:40:00Z",
    "note": "WIKI-only relationship-graph repair because MAIN already has the richer person-first story. The active Cast now links Ghoulie ↔ Panda with a note describing the June return greeting, July kitchen/dishes blame-shift, and September self-filing callback. The WIKI dossier snapshots now cross-link both people; Baby Lyssa's June/July claim was added and the orphan Tofu metadata block was restored to a text-bearing claim. Existing Wall self-filing Episode was reused; no duplicate Episode or copied MAIN prose. The three Tofu attachment binaries remain uninspected and are not described. Domestic-comedy language is not literal cohabitation, romance, or family status. The WIKI build's two existing site-audit warnings are the orphan routes /characters/key and /characters/torr, unrelated to these changes. Pages status wiki-preview=success is attached to the exact reader commit; the Pages workflow's separate run ID/artifact ID was not surfaced by the status connector. Metadata/state commit bfad18a5d7b2b718b06fa7b47437f8a8a98f8f99 also passed Build Underlords Wiki run 46487383915/job 142090486078 and the exact-commit wiki-preview status succeeded. Pages workflow run/artifact IDs were not exposed by the status payload.",
    "wikiMetadataCommit": "bfad18a5d7b2b718b06fa7b47437f8a8a98f8f99",
    "wikiMetadataBuildRun": 46487383915,
    "wikiMetadataBuildJob": 142090486078,
    "wikiMetadataBuildStatus": "success",
    "wikiMetadataPagesStatus": "success",
    "wikiMetadataPagesBuildVersion": "bfad18a5d7b2b718b06fa7b47437f8a8a98f8f99",
    "wikiMetadataLiveUrl": "https://bossmugen.github.io/underlords-wiki/",
    "wikiMetadataVerifiedAt": "2026-11-30T18:43:43Z"
  },
  {
    "id": "main-hq-0145-gilli-pond-dyingfox-run287",
    "family": "MAIN_HQ",
    "finding": "Connect the Pond entry in Gilli's Emotional Support Collection to DyingFox's rendered nickname at the display-name layer, without dating the nickname or literalizing the joke.",
    "source": "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-0145.md",
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-0145.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-26-0145.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/receipt-delta-2026-08-26-0145.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/checkpoint.md"
    ],
    "source_receipt_ids": [
      "763958467207102494",
      "1005656275528454184"
    ],
    "receipt_ids": [
      "763958467207102494",
      "1005656275528454184"
    ],
    "receiptIds": [
      "763958467207102494",
      "1005656275528454184"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-30",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/gilli/"
    ],
    "files": [
      "src/data/dossier-snapshots/gilli.md"
    ],
    "mainReaderStatus": "integrated_verified",
    "mainReaderPaths": [
      "src/content/people/gilli.md"
    ],
    "mainReaderCommit": "cfa4a13a07ee90cb072a3a6898389183d006a9a7",
    "mainProductionRun": 46488913040,
    "mainProductionJob": 142095849325,
    "mainLiveCommit": "cfa4a13a07ee90cb072a3a6898389183d006a9a7",
    "mainLiveVerification": "success_exact_master_build_deploy_live_marker",
    "mainBuiltPages": 306,
    "mainBuiltInternalHrefs": 10505,
    "wikiReaderStatus": "integrated_verified",
    "wikiReaderPathsChanged": [
      "src/data/dossier-snapshots/gilli.md"
    ],
    "wikiReaderCommit": "dd8039bdb8e1a46575999932eeaed9b60726ba7e",
    "wikiBuildRun": 46488918893,
    "wikiBuildJob": 142095869448,
    "wikiBuildStatus": "success",
    "wikiBuildPages": 662,
    "wikiInternalReferencesAudited": 26833,
    "wikiAuditWarnings": [],
    "wikiPagesRun": 46488918833,
    "wikiPagesDeployJob": 142096185132,
    "wikiPagesReportJob": 142096365714,
    "wikiPagesBuildVersion": "dd8039bdb8e1a46575999932eeaed9b60726ba7e",
    "wikiPagesArtifactId": 15411246271,
    "wikiPagesPreview": false,
    "wikiPreviewStatus": "success",
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/characters/gilli/",
    "verifiedAt": "2026-11-30T18:56:27Z",
    "note": "MAIN folds the Pond→DyingFox link into Gilli's existing profile-collection story; WIKI records it as a structured Cast claim and relatedPeople link. The prose is not mirrored. No new Episode was created because this is a nickname/relationship detail, not a standalone incident. Nickname coinage, assigner, and date remain unresolved; no ownership, kinship, or closeness rank is inferred. The Anthos↔Rooks comfort, Ansun hydration takeover, and Ansun Wall Shame/Fame subcandidates from the same file were already reader-covered and were not duplicated. Main HQ remains pending publication at 21/47 file-level handoffs. WIKI ledger validation: initial metadata commit d15feb69b78894c118123de8b8dacd436f6e642b failed audit:site because files incorrectly included the MAIN-only src/content/people/gilli.md path. Corrected to WIKI-local src/data/dossier-snapshots/gilli.md in 64697cf641594a19a256967bc569caa857e8ea96; corrected build and Pages deploy passed. publicRoutes now lists only /characters/gilli/; MAIN route is recorded separately in mainPublicRoutes.",
    "mainPublicRoutes": [
      "/people/gilli/"
    ],
    "wikiMetadataCommit": "64697cf641594a19a256967bc569caa857e8ea96",
    "wikiMetadataBuildRun": 46490368661,
    "wikiMetadataBuildJob": 142101041772,
    "wikiMetadataBuildStatus": "success",
    "wikiMetadataPagesRun": 46490368600,
    "wikiMetadataDeployJob": 142101339762,
    "wikiMetadataReportJob": 142101502158,
    "wikiMetadataPagesBuildVersion": "64697cf641594a19a256967bc569caa857e8ea96",
    "wikiMetadataPagesArtifactId": 15411417047,
    "wikiMetadataPagesPreview": false,
    "wikiMetadataStatus": "success",
    "metadataVerifiedAt": "2026-11-30T19:00:47Z"
  },
  {
    "id": "photo-ghostt-nightlife-scary-cast-bio-fold-run293",
    "family": "PHOTO_SUBMISSIONS",
    "finding": "Ghostt's visible WIKI Cast narrative now carries the October 5 image-only NightLife entry into the October 19 Scary two-emote post, folding the contrast into the existing Wall-mode character read rather than creating another event-shaped paragraph.",
    "source": "archive-miner-photo-submissions-2021 · archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-25-1445-ghostt-scary-worryshrug.md",
    "source_branch": "archive-miner-photo-submissions-2021",
    "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
    "source_files": [
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/checkpoint.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-25-1445-ghostt-scary-worryshrug.md"
    ],
    "receipt_ids": [
      "895202127616569365",
      "900159114997530644"
    ],
    "status": "integrated_verified",
    "clearance": "PUBLIC",
    "files": [
      "src/data/character-biographies-ghostt.ts"
    ],
    "publicRoutes": [
      "/characters/ghostt/"
    ],
    "mainReaderPaths": [
      "src/content/people/ghostt.md"
    ],
    "mainReaderStatus": "already_person_first_and_live_no_reader_change",
    "wikiReaderPathsChanged": [
      "src/data/character-biographies-ghostt.ts"
    ],
    "readerCommit": "10b881a6a71ab2669bf069b481b14d69c0ed6912",
    "buildRunId": 46503436907,
    "buildJobId": 142147262250,
    "buildConclusion": "success",
    "pagesRunId": 46503437214,
    "pagesBuildJobId": 142147262568,
    "pagesDeployJobId": 142147591728,
    "pagesReportJobId": 142147796213,
    "pagesBuildVersion": "10b881a6a71ab2669bf069b481b14d69c0ed6912",
    "pagesArtifactId": 15418652334,
    "pagesPreview": false,
    "verification": "success_exact_pages_build_version_preview_false",
    "liveUrl": "https://bossmugen.github.io/underlords-wiki/characters/ghostt/",
    "verifiedAt": "2026-11-30T20:12:36Z",
    "notes": "WIKI-only Cast narrative completeness repair. MAIN src/content/people/ghostt.md already carries the NightLife-to-Scary contrast; WIKI dossier claims and the existing ren-ghostt-custom-emote-photo-captions-2021 Episode already carried the structured facts, but the visible Cast narrative had only the Scary emote/reaction beat. No duplicate Episode or dossier claim was added. Images remain visually uninspected; no creator, capturer, featured person, or contest placement is inferred. This is a copy repair to an accepted candidate, not a new A/B discovery or Photo-family closure."
  },
  {
    "id": "photo-suzimasu-festival-title-card-cast-fold-run294",
    "family": "PHOTO_SUBMISSIONS",
    "finding": "Fold Suzi's Festival title-card beat into the existing WIKI Cast biography; keep the same-author adjacency and theatrical presentation as a person-level habit, not a new Episode.",
    "source_branch": "archive-miner-photo-submissions-2021",
    "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
    "source_files": [
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates.md#Suzimasu titles the shot before he drops it"
    ],
    "receipt_ids": [
      "888475643845685258"
    ],
    "source_attachment_ids": [],
    "status": "integrated_verified",
    "integratedDate": "2026-11-30",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/suzimasu/"
    ],
    "files": [
      "src/data/character-biographies-suzimasu.ts"
    ],
    "mainReaderPaths": [
      "src/content/people/suzimasu.md"
    ],
    "mainStatus": "already_reader_covered",
    "wikiExistingReaderPaths": [
      "src/data/dossier-snapshots/suzimasu.md"
    ],
    "wikiReaderPathsChanged": [
      "src/data/character-biographies-suzimasu.ts"
    ],
    "readerCommit": "2ab5ab55911bd8630a6cb3c6177b58a94172d2e2",
    "buildRunId": 46507646729,
    "buildJobId": 142162115956,
    "buildConclusion": "success",
    "pagesBuildVersion": "2ab5ab55911bd8630a6cb3c6177b58a94172d2e2",
    "pagesDeployRunId": 46507646966,
    "pagesPreview": false,
    "wikiPreviewStatus": "success",
    "verifiedAt": "2026-11-30",
    "notes": "WIKI-only Cast narrative-completeness repair. MAIN src/content/people/suzimasu.md already carried the title-card beat; WIKI dossier-snapshots/suzimasu.md already had the dated claim, Episodes row, and Gallery note, but the visible Cast narrative omitted it. Folded into the existing RUNNING GAG section; no new Episode and no duplicate dossier prose. The accessible handoff gives the image-upload message ID 888475643845685258; the title-card message ID is not separately surfaced. No image content or maker/captor/featured credit inferred."
  },
  {
    "id": "main-hq-rummy-courtroom-petty-crimes-cast-fold-run295",
    "finding": "Rummy's Wall defense/prosecution relationship thread now also carries Cookie's echo of the August 2024 stink accusation and Tofu's September question proposing a Cookie/Rummy stink-off.",
    "source": "archive-miner/main-hq-hourly · archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-0345.md, hourly-findings-2026-08-25-0345.md, open-questions-2026-08-25-0345.md; archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-25-0245.md#Rummy stink competition",
    "source_candidate_files": [
      "site-candidates-2026-08-25-0345.md",
      "hourly-findings-2026-08-25-0345.md",
      "open-questions-2026-08-25-0345.md",
      "hourly-findings-2026-08-25-0245.md#Rummy stink competition"
    ],
    "source_receipt_ids": [
      "973671748769812510",
      "1261939531209248831",
      "1273451792826372187",
      "927328382033727519",
      "1046359093734023209",
      "1046359386278338640",
      "1046359448253382747",
      "1262144146639163513",
      "1273452793931370547",
      "1273452859115180113",
      "1283840497617735792"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/rummy"
    ],
    "files": [
      "src/data/character-biographies-rummy.ts"
    ],
    "main_reader_status": "existing_main_bio_verified_no_change",
    "main_reader_path": "src/content/people/rummy.md",
    "wiki_reader_status": "integrated_verified",
    "wiki_reader_commit": "7847828ff33c2f245e161b4908564370fa670a97",
    "wiki_build_run": 46670133136,
    "wiki_build_job": 142722765077,
    "wiki_pages_run": 46670133156,
    "wiki_pages_build_job": 142722994926,
    "wiki_pages_deploy_job": 142723292566,
    "wiki_pages_report_job": 142723497673,
    "wiki_pages_build_version": "7847828ff33c2f245e161b4908564370fa670a97",
    "wiki_pages_artifact_id": 15498949001,
    "wiki_pages_preview": false,
    "live_url": "https://bossmugen.github.io/underlords-wiki/",
    "verifiedAt": "2026-12-01T14:41:54Z",
    "note": "MAIN src/content/people/rummy.md already carries the fuller person-first stink sequence and the WIKI dossier already records the proposed stink-off as a structured Running Gag. This run fills the missing visible Cast relationship detail in src/data/character-biographies-rummy.ts: Cookie repeats the charge and Tofu asks whether Cookie and Rummy have a stink-off. No actual contest is asserted and the attached 20240912_102251.jpg remains uninspected. The earlier BLING image IMG_1535.png remains source-blocked.",
    "source_files_read": [
      "checkpoint.md",
      "manifest.md",
      "integration-state.md",
      "site-candidates-2026-08-25-0345.md",
      "hourly-findings-2026-08-25-0345.md",
      "receipt-delta-2026-08-26-0345.md",
      "open-questions-2026-08-25-0345.md",
      "open-questions-2026-08-26-0345-delta.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/checkpoint.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-25-0245.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates.md"
    ],
    "source_blocked_assets": [
      "IMG_1535.png",
      "20240912_102251.jpg"
    ],
    "wiki_reader_build_run": 46508734296,
    "wiki_reader_build_job": 142165970670,
    "wiki_reader_pages_run": 46508734220,
    "wiki_reader_pages_build_job": 142166083363,
    "wiki_reader_pages_deploy_job": 142166511194,
    "wiki_reader_pages_report_job": 142166661396,
    "wiki_reader_pages_build_version": "aa70a58f7a5a9e97e1b959c349bcdab1f2f8f6f0",
    "wiki_reader_pages_artifact_id": 15422585253,
    "wiki_reader_pages_preview": false,
    "wiki_verified_commit": "11c522a613e5e0978d32e61b12c6686caf80b2a2",
    "wiki_metadata_build_run": 46509744919,
    "wiki_metadata_build_job": 142169532565,
    "wiki_metadata_pages_run": 46509744764,
    "wiki_metadata_pages_build_job": 142169532166,
    "wiki_metadata_pages_deploy_job": 142169864552,
    "wiki_metadata_pages_report_job": 142170090528,
    "wiki_metadata_pages_build_version": "11c522a613e5e0978d32e61b12c6686caf80b2a2",
    "wiki_metadata_pages_artifact_id": 15423205873,
    "wiki_metadata_pages_preview": false,
    "wikiReaderPathsChanged": [
      "src/data/character-biographies-rummy.ts"
    ],
    "wiki_build_status": "success",
    "wiki_pages_artifact_digest": "sha256:633ee92da7187126690ee9dcac6a2b5721302a4bcc1216ecf47e347feac3cb93",
    "wiki_built_output_verified": true,
    "wiki_built_html_count": 668,
    "wiki_live_verification": "success_exact_pages_build_version_and_built_artifact_content",
    "wiki_pages_check": "wiki-preview",
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/characters/rummy/",
    "wiki_built_html_path": "characters/rummy/index.html"
  },
  {
    "id": "backroom-pass42-tae-sota-context-dignity-cast-fold-run295",
    "family": "BACKROOM",
    "finding": "Tae's Wall exhibit had an explanatory Context footnote; she disliked Sota's sentimental 'for your dignity' framing but refused when he offered to remove the context. Folded into the existing Cast narrative rather than creating another event-shaped paragraph.",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-42.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-42.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-42.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-42.md"
    ],
    "source_receipt_ids": [
      "946594818614788096",
      "946595539112321064",
      "946595875495489577",
      "946595965199065129",
      "946596138033774652",
      "946596349007257601"
    ],
    "source_attachment_ids": [
      "946594817763328060",
      "946594818082082826",
      "946594818379894874"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-30",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/tae/",
      "/episodes/tae-sota-wall-context-dignity-2022/"
    ],
    "files": [
      "src/data/character-biographies-tae.ts"
    ],
    "mainReaderPaths": [
      "src/content/people/tae.md"
    ],
    "mainReaderStatus": "already_reader_covered",
    "mainLiveCommit": "1ab45b798b3007dae154c82efe15feb013d74396",
    "mainLiveVerification": "success_exact_master_build_deploy_live_marker",
    "mainProductionRun": 46505996991,
    "mainProductionJob": 142156268627,
    "wikiExistingReaderPaths": [
      "src/data/dossier-snapshots/tae.md",
      "src/data/integrator-episodes.ts#tae-sota-wall-context-dignity-2022"
    ],
    "wikiReaderPathsChanged": [
      "src/data/character-biographies-tae.ts"
    ],
    "wikiReaderCommit": "be4eb7e9a83380371aad627134932eaae5098e43",
    "wikiBuildRun": 46507348948,
    "wikiBuildJob": 142161056700,
    "wikiPagesRun": 46507348898,
    "wikiPagesDeployJob": 142161447457,
    "wikiPagesReportJob": 142161680463,
    "wikiPagesBuildVersion": "be4eb7e9a83380371aad627134932eaae5098e43",
    "wikiPagesArtifactId": 15421930551,
    "wikiPagesPreview": false,
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/characters/tae/",
    "readerVerifiedAt": "2026-11-30T20:34:14Z",
    "verifiedAt": "2026-11-30T20:43:39Z",
    "note": "WIKI-only Cast narrative-completeness repair. MAIN already had the scene; WIKI already had the structured Episode and dossier claim, but the Cast biography omitted it. Added the exchange to Tae's existing Screenshot Court section. The three screenshots remain visually uninspected; no visual description, no historical real-age claim, and no creator/capturer/featured-person inference. Key's self-audit and Gilli's direct OG-wall-shamer reply from the same Pass42 file were already present on both surfaces. Mugen's 'Litrally started it' antecedent remains unresolved and is not used as Wall-founder/origin proof. Kiro/HicUUOOOOGH remains the user-confirmed identity; the Pass43 'Who's kiro' line is not used to undo that lock. Current WIKI Pages production version 2532202407998cf2ef9e53400c0598b55a5d2526 (run 46509487110, artifact 15421249346, preview=false) included this reader commit as an ancestor. BACKROOM remains open: 57/60 file-level handoffs dispositioned, 3 exact-media holds, accepted A/B remainder unknown/not certified/not zero, last_consumed_sha remains null."
  },
  {
    "id": "backroom-pass44-lexi-photoshoot-cast-fold-run296",
    "family": "BACKROOM",
    "finding": "LEXI's repeated LOVE, Lonely, and Flowers Photo Submissions participation is now folded into the visible Cast biography as a recurring creative habit. MAIN already carried the fuller person story; WIKI already had the structured claim and Episodes list.",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-44.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-44.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-44.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-44.md"
    ],
    "source_receipt_ids": [
      "805668415489835008",
      "811621070733049886",
      "818519188774977577"
    ],
    "source_attachment_ids": [
      "805668415121522749",
      "811621069680017408",
      "818519188368785418"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-30",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/lexi/"
    ],
    "files": [
      "src/data/character-biographies-lexi.ts"
    ],
    "mainReaderPaths": [
      "src/content/people/lexi.md"
    ],
    "mainReaderStatus": "already_reader_covered",
    "mainLiveCommit": "044940ddd2c69af85bf774a8314042e829e1af50",
    "mainProductionRun": 46510734653,
    "mainProductionJob": 142173025765,
    "mainLiveVerification": "success_exact_master_build_deploy_live_marker",
    "wikiExistingReaderPaths": [
      "src/data/dossier-snapshots/lexi.md"
    ],
    "wikiReaderPathsChanged": [
      "src/data/character-biographies-lexi.ts"
    ],
    "wikiReaderCommit": "be70807bb1842662eb48c0a098d693cf29bb9ed0",
    "wikiBuildRun": 46512000976,
    "wikiBuildJob": 142177530823,
    "wikiBuildStatus": "success",
    "wikiPagesRun": 46512000778,
    "wikiPagesBuildJob": 142177529945,
    "wikiPagesDeployJob": 142177846681,
    "wikiPagesReportJob": 142178018171,
    "wikiPagesBuildVersion": "be70807bb1842662eb48c0a098d693cf29bb9ed0",
    "wikiPagesArtifactId": 15421754624,
    "wikiPagesPreview": false,
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/characters/lexi/",
    "readerVerifiedAt": "2026-11-30T21:00:52Z",
    "verifiedAt": "2026-11-30T21:00:52Z",
    "note": "WIKI-only Cast narrative-completeness repair. MAIN src/content/people/lexi.md already carried the three dated submissions, and WIKI dossier-snapshots/lexi.md already had the structured claim and LOVE→Lonely→Flowers Episodes entry; the visible Cast narrative module did not. Added one person-first paragraph to the existing MUGEN OPENS THE DOOR section. No new Episode, no duplicate dossier prose, and no copied MAIN wording. All three image attachments remain uninspected; no visual description or MADE BY / CAPTURED BY / FEATURING credit is inferred. Pass44 Nhou New Year and FUSKAmeme items are already reader-covered; the three Moments labels remain a convention with unresolved mechanism. BACKROOM remains open: 57/60 file-level handoffs dispositioned, three exact-media holds remain, accepted A/B remainder unknown/not certified/not zero, and last_consumed_sha remains null."
  },
  {
    "id": "backroom-pass20-27-ghoulie-eos-wall-witness-quote-run300",
    "status": "integrated_verified",
    "clearance": "public",
    "source": "archive-miner/backroom-deals-2026-08-24 · site-candidates-pass-20.md + site-candidates-pass-27.md",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-20.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-27.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-20.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-20.md"
    ],
    "receipt_ids": [
      "862419333966987274"
    ],
    "finding": "Baby Lyssa says she has Wall-worthy material but Eos is “too vanilla to shame me”; this is her one-scene teasing description of Eos as the missing witness in that Wall exchange.",
    "publicRoutes": [
      "/characters/baby-lyssa/"
    ],
    "files": [
      "src/data/dossier-snapshots/baby-lyssa.md",
      "src/data/character-biographies-baby-lyssa.ts"
    ],
    "reader_commit": "45c76c2c53ae83679bb2a170fcc9febeae174f05",
    "build_run_id": 46520945129,
    "pages_deploy_run_id": 46520944961,
    "pages_deploy_job_id": 142209539968,
    "pages_artifact_id": 15426816868,
    "built_output_verification": "The deployed Pages artifact contains “too vanilla to shame me” and “Wall-worthy material” in characters/baby-lyssa/index.html.",
    "deployment_url": "https://bossmugen.github.io/underlords-wiki/characters/baby-lyssa/",
    "notes": "Pass20 and Pass27 are derivative handoffs for one receipt and were counted once. The dossier adds the structured Eos relationship; the Cast biography folds the witness-capture joke into Ghoulie's person-first story. No new Episode, no image description, no global personality verdict."
  },
  {
    "id": "photo-cast-narrative-route-guard-run301",
    "status": "integrated_verified",
    "source": "archive-miner-photo-submissions-2021 · cross-surface rendered-route audit Run301",
    "files": [
      "src/data/character-page-data.ts"
    ],
    "readerPaths": [
      "/characters/dean",
      "/characters/gabu",
      "/characters/hamittey",
      "/characters/anthos"
    ],
    "notes": "Added Dean, Gabu, and HamitteY to narrativeRequired (Anthos was already required). The character route prefers a resolved narrative and does not render the rich bio overview/history when one exists, so hidden helper/dossier content cannot be counted as visible Cast prose. Guard is covered by the successful Run301 Astro build and GitHub Pages deployment.",
    "run301": {
      "reader_commit": "ec0d8a76eedb07a16408ad0f1b05be2d7ac7d1cb",
      "build_run": 46525086648,
      "pages_run": 46525086813,
      "pages_artifact_id": 15429600769,
      "build_status": "success",
      "pages_status": "success",
      "built_output_verified": true,
      "public_url": "https://bossmugen.github.io/underlords-wiki/",
      "verified_at": "2026-11-30T22:15:48Z"
    }
  },
  {
    "id": "backroom-pass40-tumbleweed-family-tree-episode-run301",
    "family": "BACKROOM",
    "finding": "The Tumbleweed remained a practical fake-family reference in May 2022: a Wall participant realized they had a sibling; another member called it one crazy family tree and directed them to Gilli or Mugen for the map.",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-40.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-40.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-40.md"
    ],
    "source_receipt_ids": [
      "981410104425472000",
      "981416137327783936",
      "981416227266236439"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-30",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/episodes/tumbleweed-family-tree-returns-2026/"
    ],
    "files": [
      "src/data/integrator-episodes.ts",
      "src/data/character-biographies-anthos.ts"
    ],
    "mainReaderPaths": [
      "src/content/people/anthos.md"
    ],
    "mainReaderStatus": "verified",
    "mainReaderCommit": "6f9e12c98e2c498f4e0431154fc348cbe5d0eb23",
    "mainLiveVerification": "success_exact_live_marker",
    "wikiExistingReaderPaths": [
      "src/data/integrator-episodes.ts"
    ],
    "wikiReaderPathsChanged": [
      "src/data/character-biographies-anthos.ts"
    ],
    "wikiReaderCommit": "45c76c2c53ae83679bb2a170fcc9febeae174f05",
    "wikiBuildRun": 46520945129,
    "wikiBuildStatus": "success",
    "wikiPagesRun": 46520944961,
    "wikiPagesArtifactId": 15426816868,
    "wikiPagesPreview": false,
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/episodes/tumbleweed-family-tree-returns-2026/",
    "readerVerifiedAt": "2026-11-30T22:00:07Z",
    "verifiedAt": "2026-12-01T02:01:32.957Z",
    "notes": "This entry marks only the WIKI side: the structured Episode already existed and its file blob is unchanged from verified reader commit 45c76c2c53ae83679bb2a170fcc9febeae174f05 (Build 46520945129; Pages 46520944961; preview=false; artifact 15426816868). The current WIKI main still contains the same Episode. The concurrent WIKI reader commit ec0d8a76eedb07a16408ad0f1b05be2d7ac7d1cb was separately verified by Run301 Build 46525086648 and Pages 46525086813, artifact 15429600769. No WIKI reader edit or duplicate prose by this integration run. MAIN has a new person-first paragraph in Anthos's biography, but remains pending verification until exact Cloudflare production commit/build is confirmed. The speaker label Rich/Ricochet remains unresolved; no identity is assigned. MAIN cross-surface verification closed Run301's pending item: Cloudflare production run 46524415350/job 142221486975 built/deployed exact MAIN reader commit 6f9e12c98e2c498f4e0431154fc348cbe5d0eb23 and confirmed the live marker. WIKI's own Episode remains at reader commit 45c76c2c53ae83679bb2a170fcc9febeae174f05; no WIKI reader change. Current WIKI main bdf2665d2a706b60d20f5e29e93c790bafab29f2 passed build 46526797040 and preview/deploy 46526796596. WIKI Cast narrative gap repair: src/data/character-biographies-anthos.ts folds the May 2022 Tumbleweed lookup into Anthos's person story without duplicating the structured Episode. Reader commit 52f318da958c56151d9286812bee13788f304a2a; wiki-build 46557548738/job 142336334924 SUCCESS; Pages 46557549102 jobs 142336547859/142336677487 SUCCESS; artifact 15443253595; pages_build_version exactly 52f318da958c56151d9286812bee13788f304a2a; preview=false. Built artifact inspected: characters/anthos/index.html contains the new heading and Tumbleweed scene. MAIN Anthos copy cleanup commit f04cedfffd8fc11c9c0e0db7ca1177c4bcd81cd9; production run 46557806058/job 142337173472 SUCCESS; 305 pages, 10,512 internal hrefs, live marker matched exact commit; deployment https://2b315df1.underlords.pages.dev. This is a cross-surface biography/voice repair, not a new A/B finding or duplicate Episode. Run313 WIKI voice cleanup commit f60793bf6a3ad2f5fefa957e73661f13ee2db726 removed remaining public archive-report framing from Anthos's Cast narrative while retaining the Tumbleweed afterlife scene. wiki-build 46559476937/job 142342934366 SUCCESS (664 pages); Pages 46559476932 deploy job 142343157850 and report job 142343285095 SUCCESS; artifact 15444362904; pages_build_version exactly f60793bf6a3ad2f5fefa957e73661f13ee2db726; preview=false. Built HTML inspected: Tumbleweed heading and scene present; old archive-report phrasing absent. Existing build warnings: possible orphan /characters/key and /characters/torr plus pre-existing dynamic route conflicts; build passed.",
    "mainProductionCommit": "6f9e12c98e2c498f4e0431154fc348cbe5d0eb23",
    "mainWorkflowRun": 46524415350,
    "mainWorkflowJob": 142221486975,
    "mainBuiltPages": 306,
    "mainBuiltInternalHrefs": 10508,
    "mainDeploymentUrl": "https://4d43f7c8.underlords.pages.dev",
    "wikiCastReaderCommit": "f60793bf6a3ad2f5fefa957e73661f13ee2db726",
    "wikiCastBuildRun": 46559476937,
    "wikiCastBuildJob": 142342934366,
    "wikiCastBuildStatus": "success",
    "wikiCastPagesRun": 46559476932,
    "wikiCastPagesDeployJob": 142343157850,
    "wikiCastPagesReportJob": 142343285095,
    "wikiCastPagesArtifactId": 15444362904,
    "wikiCastPagesBuildVersion": "f60793bf6a3ad2f5fefa957e73661f13ee2db726",
    "wikiCastPagesPreview": false,
    "wikiCastBuiltPageCount": 664,
    "wikiCastBuiltOutputVerified": true,
    "wikiCastVerifiedAt": "2026-12-01T02:14:50Z",
    "wikiReaderStatus": "integrated_verified_cast_narrative_and_voice",
    "mainCopyRepairCommit": "f04cedfffd8fc11c9c0e0db7ca1177c4bcd81cd9",
    "mainCopyRepairBuildRun": 46557806058,
    "mainCopyRepairJob": 142337173472,
    "mainCopyRepairProductionCommit": "f04cedfffd8fc11c9c0e0db7ca1177c4bcd81cd9",
    "mainCopyRepairLiveVerification": "success_exact_live_marker",
    "mainCopyRepairDeploymentUrl": "https://2b315df1.underlords.pages.dev",
    "mainCopyRepairBuiltPages": 305,
    "mainCopyRepairInternalHrefs": 10512,
    "mainCopyRepairVerifiedAt": "2026-12-01T02:01:32.957Z",
    "wikiCastSceneCommit": "52f318da958c56151d9286812bee13788f304a2a",
    "wikiCastSceneBuildRun": 46557548738,
    "wikiCastScenePagesRun": 46557549102,
    "wikiCastSceneArtifactId": 15443253595,
    "wikiCastVoiceCleanupCommit": "f60793bf6a3ad2f5fefa957e73661f13ee2db726",
    "wikiCastOldArchiveReportPhrasesRemoved": true
  },
  {
    "id": "backroom-pass40-rich-dead-account-visual-source-blocked-run301",
    "family": "BACKROOM",
    "finding": "Xuseio posted three images tagging Rich, Mugen, and Ren; Mugen replied that she only did 'this' to dead accounts and thought Rich was not coming back. The exact action remains inside uninspected images.",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-40.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-40.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-40.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/rabbit-holes-pass-40.md"
    ],
    "source_receipt_ids": [
      "1089078883174862900",
      "1089207785553661986"
    ],
    "media_attachment_ids": [
      "1089078882428276846",
      "1089078882742833172",
      "1089078883019665468"
    ],
    "media_file_names": [
      "IMG_2016-4b11b855eff6663e.png",
      "IMG_2017-bd7cd6c3a53258fb.png",
      "IMG_2018-25e34d66b4d7edcc.png"
    ],
    "status": "source_blocked_uninspected",
    "clearance": "PUBLIC",
    "publicRoutes": [],
    "files": [],
    "main_reader_status": "source_blocked_uninspected_binary",
    "wiki_reader_status": "source_blocked_uninspected_binary",
    "attachment_ids": [
      "1089078882428276846",
      "1089078882742833172",
      "1089078883019665468"
    ],
    "notes": "Pass40 visual-only subcandidate. Xuseio posted the images; Mugen replied with the text, but the action denoted by 'this' remains unresolved. The exact binaries are not present in the accessible handoff. Do not describe pixels, claim Mugen cleared inventory, or infer the prank/mechanic. This hold does not block the separate text-safe Tumbleweed candidate."
  },
  {
    "id": "photo-grimlee-cast-narrative-repair-run303",
    "family": "PHOTO_SUBMISSIONS",
    "finding": "Grimlee is a recurring 2021 Photo Submissions entrant, not a one-off: four official posts under father.grim span WALTZ, DUSK TIL DAWN, POPSTAR and WINTER. The visible WIKI Cast biography now carries that repeat-participation read and the captionless pattern in Petty Crimes.",
    "source_branch": "archive-miner-photo-submissions-2021",
    "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
    "source_candidate_file": "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates-hourly.md#Grimlee was quietly in this thing for months",
    "source_files": [
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/checkpoint.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates-hourly.md"
    ],
    "receipt_ids": [
      "864030989507624960",
      "872752786582937600",
      "878410496716443678",
      "917748209730875403"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-30",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/grimlee/",
      "/episodes/grimlee-four-rounds-no-caption-2021/"
    ],
    "files": [
      "src/data/character-biographies-grimlee.ts",
      "src/data/character-page-data.ts"
    ],
    "main_reader_status": "already_present_no_reader_change",
    "main_reader_paths": [
      "src/content/people/grimlee.md",
      "src/lib/photo-submissions-overrides.ts"
    ],
    "wiki_reader_status": "integrated_verified_cast_narrative",
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-grimlee.ts",
      "src/data/character-page-data.ts"
    ],
    "readerCommit": "7a9a529fc17de175998606a2e36b8be1c780acea",
    "buildRunId": 46531349819,
    "buildJobId": 142239145439,
    "buildConclusion": "success",
    "wikiPreviewStatus": "pending_fresh_artifact",
    "wikiPagesPreview": false,
    "wikiPagesTarget": "https://bossmugen.github.io/underlords-wiki/",
    "wikiLiveVerification": "success_pages_deploy_preview_false_exact_pages_build_version",
    "verifiedAt": "2026-11-30T22:55:16Z",
    "notes": "MAIN already had the person-first Photoshoot chronology and no reader edit was needed. WIKI already had the structured dossier and Episode `grimlee-four-rounds-no-caption-2021`, but the actual Cast route lacked a narrative module and did not require one. Added a distinct person-first Cast story and Petty Crimes caption detail; kept the existing Episode. No pronouns inferred. POSTED BY remains separate from MADE BY / CAPTURED BY / FEATURING; blank captions are a small recurring detail, not a personality diagnosis. This is a reader-completeness repair to an accepted candidate, not a new A/B discovery or family closure. MAIN verification detail: current MAIN master still has the same `src/content/people/grimlee.md` bytes as the previously verified reader commit f216f71aef362f39ad1bb63d2986bcdaa4fb5189 (compare shows no Grimlee biography change after that commit); production run 46234836101/job 141258467679 passed the exact live-marker check. WIKI metadata ledger commit a41bd48eb143a440d7107689643e05e015def5c7 passed build 46529771728; its preview run 46529771704 was cancelled at npm install when the following metadata-only state commit dc7ae71c519476fc8ae2239206624b18b1b8f33a arrived. State commit build 46529800130 succeeded; reader deployment remains the successful commit-attached wiki-preview check on 6fb6afd86bc5138cdfb4d47a0aefd134117ed80f. Correction after built-output audit: the artifact from run 46530256321 contains the Grimlee Cast page but not the new narrative; it renders the dossier fallback. The initial `wiki-preview` success was therefore insufficient. Status downgraded to `pending_verification`. Explicit import/override added in `src/data/character-page-data.ts` (8988dc8b42e630dbe24e8aeaa3cdba6220628a3c); narrative module refreshed in 7a9a529fc17de175998606a2e36b8be1c780acea. Latest source commit passed `wiki-build` run 46531349819. Waiting for a fresh Pages artifact and successful deployment; do not advance Photo consumed SHA or call this candidate integrated yet.\nRun304 verification closeout (2026-11-30): Build Underlords Wiki run 46531587920/job 142246621146 succeeded on 0b7d1edbba342ed0a9fb0454a7cb6de40fdbb412. Pages run 46531587950 succeeded; deploy job 142247094890 and report job 142247214584 succeeded, preview=false. Deploy log confirms Pages `pages_build_version` 0b7d1edbba342ed0a9fb0454a7cb6de40fdbb412 and artifact 15432401929. Downloaded artifact SHA-256 78dcab3a7d2e2e77c5cb5c19e0f8ab17cca0d141135e49f6373326bab2b07866; inspected nested `./characters/grimlee/index.html` (13,056 bytes): `THE RETURNING NAME IN THE QUEUE`, `Petty Crimes`, `Caption budget: zero`, and all four WALTZ / DUSK TIL DAWN / POPSTAR / WINTER references are present. The prior artifact from run 46530256321 genuinely lacked the Cast narrative; this new artifact closes that exact output defect. Candidate is now integrated_verified. MAIN already had the person-first story and remains unchanged; WIKI-only because its Cast route was missing the narrative layer. Existing Episode retained; no new Episode, no image credit, no pronouns inferred, no maker/captor/featured-person attribution. This is a reader-completeness repair to an accepted candidate, not new A/B and not Photo-family closure.",
    "main_reader_commit": "f216f71aef362f39ad1bb63d2986bcdaa4fb5189",
    "main_production_run": 46234836101,
    "main_production_job": 141258467679,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "main_live_commit": "f216f71aef362f39ad1bb63d2986bcdaa4fb5189",
    "main_reader_file_unchanged_since_verified_commit": true,
    "wiki_metadata_commit": "a41bd48eb143a440d7107689643e05e015def5c7",
    "wiki_metadata_build_run": 46529771728,
    "wiki_metadata_build_status": "success",
    "wiki_metadata_preview_run": 46529771704,
    "wiki_metadata_preview_status": "cancelled_by_followup_state_commit_at_npm_install",
    "wiki_state_commit": "dc7ae71c519476fc8ae2239206624b18b1b8f33a",
    "wiki_state_build_run": 46529800130,
    "wiki_state_build_status": "success",
    "wiki_state_preview_status": "not_triggered_metadata_only",
    "wikiArtifactAuditRun": 46530256321,
    "wikiArtifactAuditResult": "failed_reader_output_check",
    "wikiArtifactMissing": [
      "THE RETURNING NAME IN THE QUEUE",
      "Petty Crimes",
      "Caption budget: zero",
      "the explicit Grimlee Cast intro"
    ],
    "wikiFixCommits": [
      "8988dc8b42e630dbe24e8aeaa3cdba6220628a3c",
      "7a9a529fc17de175998606a2e36b8be1c780acea"
    ],
    "wikiBuildRunId": 46531587920,
    "wikiBuildJobId": 142246621146,
    "wikiBuildConclusion": "success",
    "wikiPagesRunId": 46531587950,
    "wikiDeployJobId": 142247094890,
    "wikiReportJobId": 142247214584,
    "wikiPagesConclusion": "success",
    "wikiPagesBuildVersion": "0b7d1edbba342ed0a9fb0454a7cb6de40fdbb412",
    "wikiArtifactId": 15432401929,
    "wikiArtifactSha256": "78dcab3a7d2e2e77c5cb5c19e0f8ab17cca0d141135e49f6373326bab2b07866",
    "wikiArtifactAudit": {
      "path": "characters/grimlee/index.html",
      "bytes": 13056,
      "contains": [
        "THE RETURNING NAME IN THE QUEUE",
        "Petty Crimes",
        "Caption budget: zero",
        "WALTZ",
        "DUSK TIL DAWN",
        "POPSTAR",
        "WINTER"
      ],
      "result": "pass"
    }
  },
  {
    "id": "backroom-pass08-bishop-tofu-waltz-cast-fold-run305",
    "family": "BACKROOM",
    "finding": "Tofu's Wall-of-Shame verdict on Bishop turns into a July WALTZ partner scene. MAIN and the WIKI dossiers/Episode already carried it; the visible WIKI Cast narrative did not.",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-08.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-08.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-08.md"
    ],
    "source_receipt_ids": [
      "858524623900246037",
      "858524758470295562",
      "858526388516421642",
      "858529556301217833",
      "858904763193360384",
      "858904854184460290",
      "858904891875524608",
      "862299611249770507",
      "864916822716186664",
      "866931278216298516"
    ],
    "source_attachment_ids": [
      "866931277654917140"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-30",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/tofu/"
    ],
    "files": [
      "src/data/character-biographies-tofu.ts"
    ],
    "mainReaderPaths": [
      "src/content/people/tofu.md"
    ],
    "mainReaderStatus": "already_reader_covered",
    "wikiExistingReaderPaths": [
      "src/data/dossier-snapshots/tofu.md",
      "src/data/dossier-snapshots/bishopthaguru.md",
      "src/data/integrator-episodes.ts#teaching-tofu-to-waltz"
    ],
    "wikiReaderPathsChanged": [
      "src/data/character-biographies-tofu.ts"
    ],
    "wikiReaderCommit": "cd3b565f1261a8c888b381a65f5cd262b4b4b9f4",
    "wikiBuildRun": 46538655085,
    "wikiBuildJob": 142271250886,
    "wikiPagesRun": 46538655065,
    "wikiPagesDeployJob": 142271609604,
    "wikiPagesReportJob": 142271739233,
    "wikiPagesBuildVersion": "cd3b565f1261a8c888b381a65f5cd262b4b4b9f4",
    "wikiPagesArtifactId": 15434218424,
    "wikiPagesArtifactDigest": "sha256:ba83d1de1fa0e741bec7cae147979cf7a65c9cfd87d21a8770716529c0b71744",
    "wikiPagesPreview": false,
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/characters/tofu/",
    "readerVerifiedAt": "2026-11-30T23:41:20Z",
    "verifiedAt": "2026-11-30T23:42:00Z",
    "note": "WIKI-only Cast narrative-completeness repair. MAIN already had the person-first Bishop/Tofu section; WIKI's Tofu and Bishop dossier snapshots and structured teaching-tofu-to-waltz Episode already carried the scene, but Tofu's visible Cast narrative omitted it. Folded the scene into Tofu's existing person-first biography; no new Episode or duplicate dossier. Pass08 Shiya `Relax Refresh Renew` is already on MAIN and WIKI through the earlier Photoshoot-captions integration; no duplicate. `Broken Contests` etymology remains a negative result and was not published. Attachment 866931277654917140 remains uninspected; no visual description, creator/capturer/featured-person inference, or romance label."
  },
  {
    "id": "main-hq-rummification-run306",
    "family": "MAIN_HQ",
    "finding": "Snow's March 1, 2023 Wall line `Rummification strikes even the debate team` extends the Rumfection joke vocabulary; WIKI records it in Rummy's structured Cast dossier and distinct narrative.",
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "source_candidate_file": "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1852-addendum.md",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1852-addendum.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-25-1852-addendum.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/receipt-delta-2026-08-25-1852-addendum.md"
    ],
    "source_receipt_ids": [
      "1080615874957946950"
    ],
    "media_attachment_ids": [
      "1080615874760822825"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-30",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/rummy/"
    ],
    "files": [
      "src/data/dossier-snapshots/rummy.md",
      "src/data/character-biographies-rummy.ts"
    ],
    "main_reader_status": "integrated_verified",
    "main_reader_paths": [
      "src/content/people/rummy.md",
      "src/pages/lore/spelling-crimes.astro"
    ],
    "main_reader_commit": "210c15bbb2c3696fb66027f6006cc272ee251236",
    "main_production_run": 46540727362,
    "main_production_job": 142278397192,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "wiki_reader_status": "integrated_verified",
    "wiki_reader_paths_changed": [
      "src/data/dossier-snapshots/rummy.md",
      "src/data/character-biographies-rummy.ts"
    ],
    "readerCommit": "33a4a1543e661a093166585601c7e9a035552aac",
    "buildRunId": 46540776169,
    "buildJobId": 142278562787,
    "buildConclusion": "success",
    "wikiPagesRun": 46540776138,
    "wikiPagesBuildJob": 142278563530,
    "wikiPagesDeployJob": 142278814262,
    "wikiPagesReportJob": 142278930839,
    "wikiPagesBuildVersion": "33a4a1543e661a093166585601c7e9a035552aac",
    "wikiPagesArtifactId": 15435932234,
    "wikiPagesPreview": false,
    "wikiPagesTarget": "https://bossmugen.github.io/underlords-wiki/",
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/characters/rummy/",
    "wikiArtifactPath": "characters/rummy/index.html",
    "wikiArtifactAudit": "Rummification phrase present in built HTML",
    "verifiedAt": "2026-11-30T23:57:44Z",
    "notes": "MAIN and WIKI use the same source differently: MAIN folds it into Rummy's existing person-first Rumfection story and the Spelling Crimes culture index; WIKI records the structured Cast claim and distinct narrative. No new Episode. Snow's attachment remains uninspected; no image description or inference about what was struck. The 17:45 Rummy/Bubbles text items were already covered; Namo GIF remains source-blocked. Scar/Gilli harem escalation was already present on MAIN and WIKI. Main HQ remains 17/47 file-level handoffs; accepted A/B remainder unknown/not certified/not zero."
  },
  {
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "readerCommit": "8f23a1a51c776389e22ae2af4fbad6b7071d6907",
    "wikiReaderCommit": "8f23a1a51c776389e22ae2af4fbad6b7071d6907",
    "buildRunId": 46544644217,
    "buildJobId": 142292031931,
    "buildConclusion": "success",
    "wikiPagesRun": 46544888193,
    "wikiPagesBuildJob": 142292887928,
    "wikiPagesDeployJob": 142293139950,
    "wikiPagesReportJob": 142293284679,
    "wikiPagesBuildVersion": "d25fc4ff787335c7d81e50749b8e63959c45ea3a",
    "wikiPagesArtifactId": 15437477930,
    "wikiPagesArtifactDigest": "sha256:ffa03c61d6e641b2ca1e7a9430f234c136a78c1c53cb6c7d086b750e58029654",
    "wikiPagesPreview": false,
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/",
    "readerVerifiedAt": "2026-12-01T00:24:35Z",
    "verifiedAt": "2026-12-01T00:25:00Z",
    "id": "august-snow-oldman-cast-narrative-run307",
    "family": "AUGUST_REUNION",
    "finding": "Snow's old-man reputation is a running room-wide bit from the fake fiftieth and MySpace Grandpa through 2022 forgetfulness jokes to the 2026 reunion's Mesozoic/Babylonian exaggerations. The Cast narrative now carries that full arc rather than stopping at the early age jokes.",
    "source_branch": "archive-miner/aug-2026-living-ensemble-hourly",
    "source_head": "fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b",
    "source_candidate_file": "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/site-candidates.md#Old Man Snow",
    "source_files": [
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/checkpoint.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/site-candidates.md"
    ],
    "source_receipt_ids": [
      "748575587022536726",
      "748575666202476615",
      "748575770275741727",
      "928733566488174643",
      "928733629021032589",
      "928739116928098304"
    ],
    "publicRoutes": [
      "/characters/snow/"
    ],
    "files": [
      "src/data/character-biographies-snow.ts"
    ],
    "main_reader_status": "already_reader_covered",
    "main_reader_paths": [
      "src/content/people/snow.md"
    ],
    "wikiExistingReaderPaths": [
      "src/data/dossier-snapshots/snow.md"
    ],
    "wikiReaderPathsChanged": [
      "src/data/character-biographies-snow.ts"
    ],
    "wikiArtifactPath": "characters/snow/index.html",
    "wikiArtifactAudit": "pass: built HTML contains `Mesozoic buddy` and `raining nude bush hours`",
    "notes": "MAIN already carried the full old-man story; WIKI's structured dossier had the claim, but the visible Cast narrative stopped earlier. Added one synthesized 2020–2026 reputation section. No year-by-year event ledger and no image description."
  },
  {
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "readerCommit": "8f23a1a51c776389e22ae2af4fbad6b7071d6907",
    "wikiReaderCommit": "8f23a1a51c776389e22ae2af4fbad6b7071d6907",
    "buildRunId": 46544644217,
    "buildJobId": 142292031931,
    "buildConclusion": "success",
    "wikiPagesRun": 46544888193,
    "wikiPagesBuildJob": 142292887928,
    "wikiPagesDeployJob": 142293139950,
    "wikiPagesReportJob": 142293284679,
    "wikiPagesBuildVersion": "d25fc4ff787335c7d81e50749b8e63959c45ea3a",
    "wikiPagesArtifactId": 15437477930,
    "wikiPagesArtifactDigest": "sha256:ffa03c61d6e641b2ca1e7a9430f234c136a78c1c53cb6c7d086b750e58029654",
    "wikiPagesPreview": false,
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/",
    "readerVerifiedAt": "2026-12-01T00:24:35Z",
    "verifiedAt": "2026-12-01T13:45:59Z",
    "id": "main-hq-snow-bushes-cast-narrative-run307",
    "family": "MAIN_HQ",
    "finding": "The November 4, 2020 Wall throwback about Snow being left naked in the bushes now appears in the visible WIKI Cast biography, folded into his existing room-reputation story. The claimed picture remains uninspected and is not described.",
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "source_candidate_file": "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-0345.md#Snow bushes callback",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-0345.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-26-0345.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/receipt-delta-2026-08-26-0345.md"
    ],
    "source_receipt_ids": [
      "754138916931502080",
      "754138929997021226",
      "754138974221631518",
      "773639722797891624",
      "773639756390203404",
      "773641063256424498"
    ],
    "publicRoutes": [
      "/characters/snow/"
    ],
    "files": [
      "src/data/character-biographies-snow.ts"
    ],
    "main_reader_status": "integrated_verified",
    "main_reader_paths": [
      "src/lib/archive-receipts-extra.ts",
      "src/pages/lore/old-man-snow.astro"
    ],
    "wikiExistingReaderPaths": [
      "src/data/dossier-snapshots/snow.md"
    ],
    "wikiReaderPathsChanged": [
      "src/data/character-biographies-snow.ts"
    ],
    "wikiArtifactPath": "characters/snow/index.html",
    "wikiArtifactAudit": "pass: built HTML contains `raining nude bush hours`",
    "notes": "WIKI Cast and dossier already contain the Snow bushes story. MAIN's Snow profile remained publication: review and was not promoted; Run355 publishes the text-only callback on the existing /lore/old-man-snow/ page. The `i have picture` line remains a text claim only; no image, visual description, maker/capturer/featured-person credit, or original-incident date claim is added. MAIN reader commit d5df739 was verified first on 801bb306 (run 46659285284/job 142684116283), then the current live descendant cadd69e494214996051702a6832e66334398e855 was independently verified by run 46659642485/job 142685400812. WIKI reader content is unchanged; current state/ledger commit 4846350 was deployed with preview=false and exact pages_build_version.",
    "main_reader_route": "/lore/old-man-snow/",
    "main_reader_commit": "d5df739adfb530eeb8f9780cd0db6dff6fbc21dc",
    "main_build_run": 46659285284,
    "main_build_job": 142684116283,
    "main_production_commit": "801bb3068aa6338295916ca1dd297b565e0e50d4",
    "main_production_run": 46659285284,
    "main_production_job": 142684116283,
    "main_live_verification": "success_exact_live_marker_after_final_record_commit",
    "main_build_result": "Astro build succeeded; 306 pages; verify:dist passed; 132 public person Markdown bodies; 10,546 internal hrefs across 307 generated pages; /lore/old-man-snow/index.html generated.",
    "main_current_master_head": "801bb3068aa6338295916ca1dd297b565e0e50d4",
    "main_verified_at": "2026-12-01T13:44:31.420Z",
    "main_public_routes": [
      "/lore/old-man-snow/"
    ],
    "wikiCurrentMainHead": "4846350fae56665ffb5f03b7d17756267ecec6a4",
    "wikiCurrentBuildRun": 46659610746,
    "wikiCurrentBuildJob": 142685494712,
    "wikiCurrentPagesRun": 46659610588,
    "wikiCurrentPagesDeployJob": 142685815197,
    "wikiCurrentPagesReportJob": 142686083355,
    "wikiCurrentPagesBuildVersion": "4846350fae56665ffb5f03b7d17756267ecec6a4",
    "wikiCurrentPagesArtifactId": 15494885090,
    "wikiCurrentPagesPreview": false,
    "wikiCurrentVerification": "Run355 state/ledger commit 4846350fae56665ffb5f03b7d17756267ecec6a4 passed current WIKI build and Pages deployment; preview=false; exact pages_build_version matched; Snow Cast and dossier remain present.",
    "mainCurrentMasterHead": "a817a0f644cfc9384d286417d52b1eefe51d82bd",
    "mainCurrentLiveCommit": "cadd69e494214996051702a6832e66334398e855",
    "mainCurrentLiveRun": 46659642485,
    "mainCurrentLiveJob": 142685400812,
    "mainCurrentLiveVerification": "success_exact_live_marker_matched_cadd69e49; /lore/old-man-snow/index.html generated; 306 pages built."
  },
  {
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "readerCommit": "8f23a1a51c776389e22ae2af4fbad6b7071d6907",
    "wikiReaderCommit": "8f23a1a51c776389e22ae2af4fbad6b7071d6907",
    "buildRunId": 46544644217,
    "buildJobId": 142292031931,
    "buildConclusion": "success",
    "wikiPagesRun": 46544888193,
    "wikiPagesBuildJob": 142292887928,
    "wikiPagesDeployJob": 142293139950,
    "wikiPagesReportJob": 142293284679,
    "wikiPagesBuildVersion": "d25fc4ff787335c7d81e50749b8e63959c45ea3a",
    "wikiPagesArtifactId": 15437477930,
    "wikiPagesArtifactDigest": "sha256:ffa03c61d6e641b2ca1e7a9430f234c136a78c1c53cb6c7d086b750e58029654",
    "wikiPagesPreview": false,
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/",
    "readerVerifiedAt": "2026-12-01T00:24:35Z",
    "verifiedAt": "2026-12-01T00:25:00Z",
    "id": "august-key-woohyuk-cast-narrative-run307",
    "family": "AUGUST_REUNION",
    "finding": "Key's 2021 Woohyuk vehicle-plan exchange is now folded into Key's visible WIKI Cast story as a compact relationship portrait: literal clarification, escalating absurdity, then the failed `dont tell mugs` secrecy clause.",
    "source_branch": "archive-miner/aug-2026-living-ensemble-hourly",
    "source_head": "fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b",
    "source_candidate_file": "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/site-candidates.md#Key and Woohyuk car escalation",
    "source_files": [
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/site-candidates.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run02-receipts.md"
    ],
    "source_receipt_ids": [
      "1536936223891922995"
    ],
    "publicRoutes": [
      "/characters/key/"
    ],
    "files": [
      "src/data/character-biographies-key.ts"
    ],
    "main_reader_status": "already_reader_covered",
    "main_reader_paths": [
      "src/content/people/key.md"
    ],
    "wikiExistingReaderPaths": [
      "src/data/dossier-snapshots/key.md"
    ],
    "wikiReaderPathsChanged": [
      "src/data/character-biographies-key.ts"
    ],
    "wikiArtifactPath": "characters/key/index.html",
    "wikiArtifactAudit": "pass: built HTML contains `THE ONLY THING KEY TRIED`",
    "notes": "MAIN already had the full person-first scene and WIKI dossier already had its structured Episode/claim. Added only the missing Cast narrative layer; no duplicate Episode and no real-violence/relationship inference."
  },
  {
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "readerCommit": "8f23a1a51c776389e22ae2af4fbad6b7071d6907",
    "wikiReaderCommit": "8f23a1a51c776389e22ae2af4fbad6b7071d6907",
    "buildRunId": 46544644217,
    "buildJobId": 142292031931,
    "buildConclusion": "success",
    "wikiPagesRun": 46544888193,
    "wikiPagesBuildJob": 142292887928,
    "wikiPagesDeployJob": 142293139950,
    "wikiPagesReportJob": 142293284679,
    "wikiPagesBuildVersion": "d25fc4ff787335c7d81e50749b8e63959c45ea3a",
    "wikiPagesArtifactId": 15437477930,
    "wikiPagesArtifactDigest": "sha256:ffa03c61d6e641b2ca1e7a9430f234c136a78c1c53cb6c7d086b750e58029654",
    "wikiPagesPreview": false,
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/",
    "readerVerifiedAt": "2026-12-01T00:24:35Z",
    "verifiedAt": "2026-12-01T00:25:00Z",
    "id": "august-tae-search-crash-cast-narrative-run307",
    "family": "AUGUST_REUNION",
    "finding": "Tae's August 2026 search-crash exchange is now folded into her existing Screenshot Court/Wall section, connecting her hope of leaving an impression to the search function's dramatic response to her name.",
    "source_branch": "archive-miner/aug-2026-living-ensemble-hourly",
    "source_head": "fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b",
    "source_candidate_file": "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/site-candidates.md#Tae search crash",
    "source_files": [
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/site-candidates.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run02-receipts.md"
    ],
    "source_receipt_ids": [
      "1536935166122008636"
    ],
    "publicRoutes": [
      "/characters/tae/"
    ],
    "files": [
      "src/data/character-biographies-tae.ts"
    ],
    "main_reader_status": "already_reader_covered",
    "main_reader_paths": [
      "src/content/people/tae.md"
    ],
    "wikiExistingReaderPaths": [
      "src/data/dossier-snapshots/tae.md"
    ],
    "wikiReaderPathsChanged": [
      "src/data/character-biographies-tae.ts"
    ],
    "wikiArtifactPath": "characters/tae/index.html",
    "wikiArtifactAudit": "pass: built HTML contains `I DID THE SAME THING AND IT CRASHED MY PC`",
    "notes": "MAIN and WIKI dossier already had the exchange; the visible Cast narrative did not. No cause was assigned to either crash."
  },
  {
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "readerCommit": "8f23a1a51c776389e22ae2af4fbad6b7071d6907",
    "wikiReaderCommit": "8f23a1a51c776389e22ae2af4fbad6b7071d6907",
    "buildRunId": 46544644217,
    "buildJobId": 142292031931,
    "buildConclusion": "success",
    "wikiPagesRun": 46544888193,
    "wikiPagesBuildJob": 142292887928,
    "wikiPagesDeployJob": 142293139950,
    "wikiPagesReportJob": 142293284679,
    "wikiPagesBuildVersion": "d25fc4ff787335c7d81e50749b8e63959c45ea3a",
    "wikiPagesArtifactId": 15437477930,
    "wikiPagesArtifactDigest": "sha256:ffa03c61d6e641b2ca1e7a9430f234c136a78c1c53cb6c7d086b750e58029654",
    "wikiPagesPreview": false,
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/",
    "readerVerifiedAt": "2026-12-01T00:24:35Z",
    "verifiedAt": "2026-12-01T00:25:00Z",
    "id": "august-ren-breaststroke-cast-narrative-run307",
    "family": "AUGUST_REUNION",
    "finding": "Ren's four-year custody of Mugs's breaststroke typo is now visible in the WIKI Cast biography as a recurring memory/quote-keeping behavior; the structured WIKI running-gag entry and MAIN spelling-crimes material were already present.",
    "source_branch": "archive-miner/aug-2026-living-ensemble-hourly",
    "source_head": "fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b",
    "source_candidate_file": "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/site-candidates.md#Mugen spelling breaststroke",
    "source_files": [
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/site-candidates.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run02-receipts.md"
    ],
    "source_receipt_ids": [
      "973675315169738804",
      "973676738573918298",
      "1537087561283928194"
    ],
    "publicRoutes": [
      "/characters/ren/"
    ],
    "files": [
      "src/data/character-biographies-ren.ts"
    ],
    "main_reader_status": "already_reader_covered",
    "main_reader_paths": [
      "src/content/people/ren.md",
      "src/pages/lore/spelling-crimes.astro"
    ],
    "wikiExistingReaderPaths": [
      "src/data/dossier-snapshots/ren.md#Breaststroke"
    ],
    "wikiReaderPathsChanged": [
      "src/data/character-biographies-ren.ts"
    ],
    "wikiArtifactPath": "characters/ren/index.html",
    "wikiArtifactAudit": "pass: built HTML contains `breaststroke`",
    "notes": "This is a person-first Cast fold, not a new spelling-crimes page. The crop itself was not used as a visual source."
  },
  {
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "readerCommit": "8f23a1a51c776389e22ae2af4fbad6b7071d6907",
    "wikiReaderCommit": "8f23a1a51c776389e22ae2af4fbad6b7071d6907",
    "buildRunId": 46544644217,
    "buildJobId": 142292031931,
    "buildConclusion": "success",
    "wikiPagesRun": 46544888193,
    "wikiPagesBuildJob": 142292887928,
    "wikiPagesDeployJob": 142293139950,
    "wikiPagesReportJob": 142293284679,
    "wikiPagesBuildVersion": "d25fc4ff787335c7d81e50749b8e63959c45ea3a",
    "wikiPagesArtifactId": 15437477930,
    "wikiPagesArtifactDigest": "sha256:ffa03c61d6e641b2ca1e7a9430f234c136a78c1c53cb6c7d086b750e58029654",
    "wikiPagesPreview": false,
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/",
    "readerVerifiedAt": "2026-12-01T00:24:35Z",
    "verifiedAt": "2026-12-01T00:25:00Z",
    "id": "main-hq-ren-collective-moo-braincell-run307",
    "family": "MAIN_HQ",
    "finding": "Ren's August 31, 2021 answer to Baby Lyssa's `what is` in the Moo thread — `Collective Moo braincell` — is now a person-first read on both surfaces and a structured WIKI Running Gag; later shared-braincell messages are related house usage, not proven direct derivation.",
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "source_candidate_file": "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-0345.md#Ren naming live nonsense",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-0345.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-26-0345.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/receipt-delta-2026-08-26-0345.md"
    ],
    "source_receipt_ids": [
      "882377528977805323",
      "882378727248506901",
      "1080596156784054352",
      "1120885020354162788"
    ],
    "publicRoutes": [
      "/characters/ren/"
    ],
    "files": [
      "src/data/character-biographies-ren.ts",
      "src/data/dossier-snapshots/ren.md"
    ],
    "main_reader_status": "integrated_verified",
    "main_reader_paths": [
      "src/content/people/ren.md"
    ],
    "main_reader_commit": "a43d1ac90249374877f392e10b8fa55f625dba7b",
    "main_production_run": 46544498266,
    "main_production_job": 142291518971,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "main_live_commit": "a43d1ac90249374877f392e10b8fa55f625dba7b",
    "wikiReaderPathsChanged": [
      "src/data/character-biographies-ren.ts",
      "src/data/dossier-snapshots/ren.md"
    ],
    "wikiArtifactPath": "characters/ren/index.html",
    "wikiArtifactAudit": "pass: built HTML contains `Collective Moo braincell` and `breaststroke`",
    "notes": "MAIN reader paragraph is live at the exact verified production commit. WIKI adds the visible character read plus the structured Running Gag. No claim that UL invented shared-braincell humor or that the Moo line originated later wording."
  },
  {
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "readerCommit": "20779f0107955ed2a375258a4cf324d3989de246",
    "wikiReaderCommit": "20779f0107955ed2a375258a4cf324d3989de246",
    "buildRunId": 46546745317,
    "buildJobId": 142299374511,
    "buildConclusion": "success",
    "wikiPagesRun": 46546745372,
    "wikiPagesBuildJob": 142299420349,
    "wikiPagesDeployJob": 142299668078,
    "wikiPagesReportJob": 142299827365,
    "wikiPagesBuildVersion": "20779f0107955ed2a375258a4cf324d3989de246",
    "wikiPagesArtifactId": 15438922316,
    "wikiPagesArtifactDigest": "sha256:5d19ec89615b997f5ac2a57037ec330dcb31c4634b78b2468d448aba1400ddd0",
    "wikiPagesPreview": false,
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/characters/gilli/",
    "readerVerifiedAt": "2026-12-01T00:38:45Z",
    "verifiedAt": "2026-12-01T00:38:45Z",
    "id": "backroom-pass42-key-gilli-og-wall-shamer-cast-fold-run308",
    "family": "BACKROOM",
    "finding": "Gilli's direct reply to Key's February 24, 2022 Wall self-audit is now folded into her own person-first WIKI Cast narrative. It deepens her old-hand Wall reputation and the room's lived memory without creating a second event entry.",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_candidate_file": "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-42.md#Key — auditing his own Wall appearances",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-42.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-42.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-42.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-42.md"
    ],
    "source_receipt_ids": [
      "946484073768054815",
      "946563974328119307"
    ],
    "publicRoutes": [
      "/characters/gilli/"
    ],
    "files": [
      "src/data/character-biographies-gilli.ts"
    ],
    "main_reader_status": "already_reader_covered",
    "main_reader_paths": [
      "src/content/people/gilli.md"
    ],
    "wikiExistingReaderPaths": [
      "src/data/character-biographies-key.ts",
      "src/data/dossier-snapshots/gilli.md",
      "src/data/integrator-episodes-wall-20260829.ts"
    ],
    "wikiReaderPathsChanged": [
      "src/data/character-biographies-gilli.ts"
    ],
    "wikiArtifactPath": "characters/gilli/index.html",
    "wikiArtifactAudit": "pass: downloaded GitHub Pages artifact 15438922316; built characters/gilli/index.html contains `OG wall of shamer here uwu` and the new Petty Crimes/camera-roll paragraph.",
    "notes": "MAIN already carries the direct Key/Gilli scene in Gilli's person-first biography. WIKI already had Key's self-audit in Key's Cast narrative, Gilli's structured dossier claim, and the existing Wall-history Episode; only Gilli's own Cast narrative was missing her side of the exchange. Folded it into the existing Petty Crimes/camera-roll passage. No duplicate Episode, no founder/first-poster claim, and no media inspection or visual attribution."
  },
  {
    "id": "photo-ansun-colors-nightlife-cast-narrative-fold-run797",
    "finding": "Ansun's April COLORS reference-board setup and October NightLife pre-launch image now sit inside his person-first WIKI Cast story. MAIN already carried both scenes; the WIKI dossier and Episodes already existed.",
    "source": "archive-miner-photo-submissions-2021 · archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates.md and site-candidates-hourly.md",
    "source_receipt_ids": [],
    "source_receipt_ids_note": "The prior association of 894617321711210547 with Ansun's October 4 09:05 blank-caption image is disputed. The Photo receipt index maps the same ID to Mugen's 09:09 NightLife opening. Keep the ID out of attributed receipts until a source-level correction resolves the conflict. The April 2 COLORS message IDs remain unsurfaced; no IDs are invented.",
    "source_timestamp_notes": [
      "2021-04-02 09:03:24 and 09:04:56 — Ansun posted the Example Photos header and two blank-caption reference images; exact message IDs not surfaced",
      "2021-04-02 to 2021-04-05 — Anayss, Gilli, and Ren added reference uploads before Mugen opened COLORS",
      "2021-09-12 — Ren posted the Example Photos Credits to Ansun header",
      "2021-10-04 09:03 — Mugen's known NightLife sample",
      "2021-10-04 09:05 — Ansun's blank-caption NightLife image; exact message ID unresolved because 894617321711210547 is also mapped to Mugen's 09:09 opening in the Photo receipt index",
      "2021-10-04 09:09 — Mugen opened NightLife Magazine"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-11-30",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/ansun/",
      "/episodes/colors-moodboard-before-opening-2021/",
      "/episodes/ansun-nightlife-prelaunch-image-2021/"
    ],
    "files": [
      "src/data/character-biographies-ansun.ts",
      "src/data/character-biographies-all.ts",
      "src/data/character-page-data.ts"
    ],
    "main_reader_status": "existing_main_bio_verified_no_change",
    "main_reader_path": "src/content/people/ansun.md",
    "main_reader_commit": "2ddaea4b52a5ba1c5bfa20791453de466dbe9269",
    "main_live_commit": "9602333f56090f2436c4ec226fcaa1c422c4bdf9",
    "main_live_url": "https://underlords.pages.dev/",
    "main_workflow_run": 46547842065,
    "main_workflow_job": 142303178810,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "wiki_reader_status": "integrated_verified",
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-ansun.ts",
      "src/data/character-biographies-all.ts",
      "src/data/character-page-data.ts"
    ],
    "wiki_reader_commit": "4def1f62c9c2c5f96cfae9834e2951594338beb7",
    "wiki_build_run": 46547464342,
    "wiki_build_job": 142301881379,
    "wiki_pages_run": 46547464039,
    "wiki_pages_deploy_job": 142302087533,
    "wiki_pages_report_job": 142302211585,
    "wiki_pages_build_version": "4def1f62c9c2c5f96cfae9834e2951594338beb7",
    "wiki_pages_artifact_id": 15440300210,
    "wiki_pages_preview": false,
    "live_url": "https://bossmugen.github.io/underlords-wiki/",
    "episode_routes": [
      "/episodes/colors-moodboard-before-opening-2021/",
      "/episodes/ansun-nightlife-prelaunch-image-2021/"
    ],
    "verifiedAt": "2026-12-01T00:46:32Z",
    "wiki_live_verification": "success_exact_pages_build_version_and_built_artifact_content",
    "notes": "WIKI-only Cast narrative repair. MAIN /people/ansun already carried both scenes. The WIKI dossier and both Episodes were retained; no new Episode, duplicate MAIN prose, image description, or MADE BY/CAPTURED BY/FEATURING credit. Initial artifact audits after the first two attempts showed the older run39/rich biography still winning; the final explicit override in character-page-data.ts made the dedicated person-first biography render. Final artifact 15440300210 contains the April 2 COLORS setup, Ren's September 12 credit, and October 4 NightLife beat. The WIKI reader commit passed Astro build and Pages deployment with preview=false and exact Pages version. Receipt correction: 894617321711210547 is now held as a source_receipt_conflict, not an attributed Ansun receipt, because the Photo receipt index maps the same ID to Mugen's 09:09 opening. The 09:05 timestamp remains in the candidate handoff; the ID does not.",
    "source_receipt_conflicts": [
      "894617321711210547"
    ]
  },
  {
    "id": "photo-confident-kitten-cast-episode-repair-run318",
    "family": "PHOTO_SUBMISSIONS",
    "finding": "The visible WIKI Cast route for confident_kitten_50951 now has a person-first narrative and its existing dossier's MAFIA→BEACH Episode link now resolves to a real structured Episode.",
    "source": "archive-miner-photo-submissions-2021 · archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/people-index.md#confident_kitten_50951",
    "source_files": [
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/people-index.md"
    ],
    "receipt_ids": [
      "835598011547516950",
      "850373606083919892"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/confident-kitten-50951/",
      "/episodes/confident-kitten-mafia-beach-2021/"
    ],
    "files": [
      "src/data/character-biographies-confident-kitten.ts",
      "src/data/integrator-episodes-run316-photo-confident-kitten.ts",
      "src/data/character-page-data.ts"
    ],
    "main_reader_status": "already_present_no_reader_change",
    "main_reader_paths": [
      "src/content/people/confident-kitten-50951.md",
      "src/lib/photo-submissions-overrides.ts"
    ],
    "wiki_reader_status": "integrated_verified_cast_narrative_and_episode",
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-confident-kitten.ts",
      "src/data/integrator-episodes-run316-photo-confident-kitten.ts",
      "src/data/character-page-data.ts"
    ],
    "readerCommit": "a342918dfd60fdc3c00d2da1a41d9c9261532a18",
    "buildRunId": 46562109815,
    "buildJobId": 142351933729,
    "buildConclusion": "success",
    "pagesRunId": 46562109829,
    "deployJobId": 142352163543,
    "reportJobId": 142352257497,
    "pagesBuildVersion": "a342918dfd60fdc3c00d2da1a41d9c9261532a18",
    "pagesArtifactId": 15446885134,
    "pagesArtifactSha256": "b6a5b0f0a0644094f4d23a74df57cb4b07fe5e633fda1affe70c2c61dab50161",
    "pagesPreview": false,
    "wikiLiveVerification": "success_exact_pages_build_version_and_built_html_content",
    "verifiedAt": "2026-12-01T02:35:33Z",
    "notes": "WIKI-only reader-completeness repair. MAIN already has the person page and Photo Submissions channel treatment; no MAIN reader copy was duplicated. The WIKI Cast record/dossier existed, but the character route had no narrative override and did not require one; the dossier's Episode link had no matching Episode object. Added a dedicated person-first Cast narrative with Petty Crimes, created the structured MAFIA→BEACH Episode, and explicitly wired/required the narrative in character-page-data.ts. Built artifact inspected: characters/confident-kitten-50951/index.html (12,928 bytes) contains the new Cast heading, Petty Crimes, both receipt IDs and the two-round line; episodes/confident-kitten-mafia-beach-2021/index.html (11,978 bytes) exists and contains both receipt IDs and the Episode title. No image content was inferred; no pronouns, stable account-ID merge, MADE BY, CAPTURED BY or FEATURING credit was added. The displayed handle remains the displayed handle. GitHub Pages deploy log confirms preview=false and pages_build_version exactly matches reader commit. Source precision correction: both receipt IDs are listed in people-index.md itself; receipt-index.md does not contain this handle/IDs and is not cited as the source for this candidate.",
    "source_candidate_file": "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/people-index.md#confident_kitten_50951",
    "runNumber": 318
  },
  {
    "id": "photo-hamittey-rendered-cast-pronoun-neutrality-run323",
    "family": "PHOTO_SUBMISSIONS",
    "finding": "A dormant alternate HamitteY narrative in character-biographies-run39.ts contained unsupported he/him wording and was cleaned to prevent future resolver regression. The built /characters/hamittey page was already name-neutral through the dedicated helper; this was not a visible reader-content change.",
    "source": "archive-miner-photo-submissions-2021:archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-27-0010-hamittey-entry-to-flowers.md",
    "source_candidate_file": "site-candidate-2026-08-27-0010-hamittey-entry-to-flowers.md",
    "source_receipt_ids": [
      "800632681950871552",
      "800632847504769055",
      "819966871330750494"
    ],
    "receipt_ids": [
      "800632681950871552",
      "800632847504769055",
      "819966871330750494"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/hamittey/"
    ],
    "files": [
      "src/data/character-biographies-run39.ts"
    ],
    "main_reader_status": "existing_main_reader_verified_no_change",
    "main_reader_paths": [
      "src/content/people/hamittey.md"
    ],
    "main_reader_live_commit": "4004db2988beeb63cb8526bf0c0ac18fe026d24d",
    "main_workflow_run": 46567304538,
    "main_workflow_job": 142369395574,
    "main_live_verification": "success_exact_live_marker_on_reader_commit",
    "wiki_reader_status": "integrated_verified_fallback_cleanup_no_visible_route_delta",
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-run39.ts"
    ],
    "wiki_reader_commit": "94ea2324d015a1450b2db4a70fe8b02908b68601",
    "wiki_build_run": 46569903761,
    "wiki_build_job": 142378165611,
    "wiki_pages_run": 46569903807,
    "wiki_pages_build_job": 142378165923,
    "wiki_pages_deploy_job": 142378427737,
    "wiki_pages_report_job": 142378541633,
    "wiki_pages_preview": false,
    "wiki_live_verification": "success_wiki_build_and_pages_deploy_on_exact_current_main_head",
    "live_url": "https://bossmugen.github.io/underlords-wiki/characters/hamittey/",
    "verifiedAt": "2026-12-01T03:38:46Z",
    "note": "Built artifact 15450260793 from reader commit 94ea2324d015a1450b2db4a70fe8b02908b68601 was inspected. The visible narrative in /characters/hamittey is already rendered from the dedicated name-neutral helper, contains zero gendered pronouns, and includes Petty Crimes; the edited run39 copy was not the active narrative in this artifact. This commit safely neutralized the dormant alternate/fallback copy only. Do not count this as a reader-facing publication or as a missing-scene repair. No new A/B claim, Episode, media description, or creator/capturer/featured-person credit.",
    "runNumber": 323,
    "visible_route_delta": false,
    "wiki_pages_artifact_id": 15450260793,
    "wiki_pages_artifact_sha256": "e71cd968db6a6dbb83ff54d743fc1faa9105f14957d0bdffe61911a8f59ab9c9"
  },
  {
    "id": "photo-confident-kitten-original-media-uninspected-run323",
    "family": "PHOTO_SUBMISSIONS",
    "status": "source_blocked_uninspected",
    "source_branch": "archive-miner-photo-submissions-2021",
    "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
    "source_files": [
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/people-index.md#confident_kitten_50951",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates.md#Visual rabbit remains blocked by actual binary access"
    ],
    "receipt_ids": [
      "835598011547516950",
      "850373606083919892"
    ],
    "main_reader_status": "text_already_integrated_media_uninspected",
    "wiki_reader_status": "text_already_integrated_media_uninspected",
    "files": [],
    "publicRoutes": [],
    "clearance": "PUBLIC",
    "note": "Only the visual-inspection subcandidate for confident_kitten_50951 is source-blocked. The text-only Mafia→Beach Cast/Episode is already integrated and verified in photo-confident-kitten-cast-episode-repair-run318. The exact receipt IDs have no corresponding binary paths in the current photo-miner branch tree (zero path matches), and the aggregate Visual rabbit handoff says transcript references are available but image bytes are not. Do not describe pixels or infer MADE BY / CAPTURED BY / FEATURING. This hold does not block other text-safe Photo candidates or the Photo family as a whole.",
    "notes": "\nRun439 2026-12-02T12:25:16Z: exact binary availability unchanged; keep only the visual-inspection subcandidate source_blocked_uninspected. Text-only Mafia→Beach participation remains integrated_verified; no pixels or maker/capturer/featured-person credit added.\n\nRun453 2026-12-02T16:55:16Z: exact original binaries remain unavailable for approved inspection; keep this visual-only subcandidate source_blocked_uninspected. No image description or creator/capturer/featured-person credit added."
  },
  {
    "id": "main-hq-daya-mugen-cycle-cast-fold-run326",
    "family": "MAIN_HQ",
    "finding": "Daya's October 26, 2022 three-beat description of Mugen's quick-outburst / nap / SCREM rhythm is folded into Daya's visible Cast biography as familiar peer humor.",
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/checkpoint.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-2110.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-26-2110.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/receipt-delta-2026-08-26-2110.md"
    ],
    "receipt_ids": [
      "1034897408489947157",
      "1034897442522546276",
      "1034897502824050749",
      "1034897586622058556"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/daya/"
    ],
    "files": [
      "src/data/character-biographies-daya.ts"
    ],
    "main_reader_status": "already_reader_covered",
    "main_reader_paths_checked": [
      "src/content/people/daya.md"
    ],
    "wiki_reader_status": "integrated_verified",
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-daya.ts"
    ],
    "wiki_reader_commit": "d40b55d7b1b75d4e3ef1c394e02c696efd34c14a",
    "wiki_build_run": 46574576732,
    "wiki_build_job": 142393741520,
    "wiki_pages_run": 46574576700,
    "wiki_pages_deploy_job": 142393985041,
    "wiki_pages_report_job": 142394090381,
    "wiki_pages_build_version": "d40b55d7b1b75d4e3ef1c394e02c696efd34c14a",
    "wiki_pages_artifact_id": 15450919564,
    "wiki_pages_artifact_digest": "sha256:cb6346b6c17ab63bcfab531225393a0e769c8cca8ba1985b2550aca0810798ff",
    "wiki_pages_preview": false,
    "wiki_latest_live_commit": "3178a1edfba688654f9336faedaf7bcc5a99115a",
    "wiki_latest_live_build_run": 46575476901,
    "wiki_latest_live_pages_run": 46575476821,
    "wiki_latest_live_pages_artifact_id": 15452163989,
    "wiki_latest_live_pages_artifact_digest": "sha256:7e7fd6f3b6e86aba21bc5a02b4797e33a88c561d3db2ffa1907032a0412aeea5",
    "verifiedAt": "2026-12-01T04:25:05Z",
    "note": "WIKI-only Cast narrative repair: MAIN already carried the quote in Daya's person-first biography and WIKI's structured dossier already held the claim. The Wall screenshot remains uninspected; no image description or maker/capturer attribution was added. No Episode was created. A subsequent unrelated WIKI Photo/WALTZ commit 3178a1e also built and deployed preview=false; its artifact still contains this passage."
  },
  {
    "id": "main-hq-oyasumi-tankhead94-front-door-cast-fold-run326",
    "family": "MAIN_HQ",
    "finding": "Oyasumi's early TankHead94 recognition, February Lobby self-identification, Officer-era progression, and May 2023 welcome are synthesized in the visible Cast biography as one front-door arc.",
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/checkpoint.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-2210.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-26-2210.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/receipt-delta-2026-08-26-2210.md"
    ],
    "receipt_ids": [
      "935580241680805988",
      "947022860793294858",
      "1109752477378678894"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/oyasumi/"
    ],
    "files": [
      "src/data/character-biographies-oyasumi.ts"
    ],
    "main_reader_status": "already_reader_covered",
    "main_reader_paths_checked": [
      "src/content/people/oyasumi.md"
    ],
    "wiki_reader_status": "integrated_verified",
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-oyasumi.ts"
    ],
    "wiki_reader_commit": "d40b55d7b1b75d4e3ef1c394e02c696efd34c14a",
    "wiki_build_run": 46574576732,
    "wiki_build_job": 142393741520,
    "wiki_pages_run": 46574576700,
    "wiki_pages_deploy_job": 142393985041,
    "wiki_pages_report_job": 142394090381,
    "wiki_pages_build_version": "d40b55d7b1b75d4e3ef1c394e02c696efd34c14a",
    "wiki_pages_artifact_id": 15450919564,
    "wiki_pages_artifact_digest": "sha256:cb6346b6c17ab63bcfab531225393a0e769c8cca8ba1985b2550aca0810798ff",
    "wiki_pages_preview": false,
    "wiki_latest_live_commit": "3178a1edfba688654f9336faedaf7bcc5a99115a",
    "wiki_latest_live_build_run": 46575476901,
    "wiki_latest_live_pages_run": 46575476821,
    "wiki_latest_live_pages_artifact_id": 15452163989,
    "wiki_latest_live_pages_artifact_digest": "sha256:7e7fd6f3b6e86aba21bc5a02b4797e33a88c561d3db2ffa1907032a0412aeea5",
    "verifiedAt": "2026-12-01T04:25:05Z",
    "note": "WIKI-only Cast narrative repair: MAIN already carried the pre-Lobby TankHead94 bridge and May 2023 welcome; WIKI's structured dossier already held both claims. The Cast story now joins them. The 2022 age field remains unpublished; no appointment chronology was inferred from export-time role arrays. A subsequent unrelated WIKI Photo/WALTZ commit 3178a1e also built and deployed preview=false; its artifact still contains this passage."
  },
  {
    "id": "main-hq-kiro-ansun-affection-cast-fold-run326",
    "family": "MAIN_HQ",
    "finding": "Ansun's April 4, 2023 public `youre so unserious` affection is folded into Kiro's existing identity-play / Wall-defendant narrative rather than left as a detached receipt.",
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/checkpoint.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-2310.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-26-2310.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/receipt-delta-2026-08-26-2310.md"
    ],
    "receipt_ids": [
      "1092195111401697411",
      "1092195161611702312",
      "1092195231094558930",
      "1092939466261397607"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/kiro/"
    ],
    "files": [
      "src/data/character-biographies-kiro.ts"
    ],
    "main_reader_status": "already_reader_covered",
    "main_reader_paths_checked": [
      "src/content/people/kiro.md"
    ],
    "wiki_reader_status": "integrated_verified",
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-kiro.ts"
    ],
    "wiki_reader_commit": "d40b55d7b1b75d4e3ef1c394e02c696efd34c14a",
    "wiki_build_run": 46574576732,
    "wiki_build_job": 142393741520,
    "wiki_pages_run": 46574576700,
    "wiki_pages_deploy_job": 142393985041,
    "wiki_pages_report_job": 142394090381,
    "wiki_pages_build_version": "d40b55d7b1b75d4e3ef1c394e02c696efd34c14a",
    "wiki_pages_artifact_id": 15450919564,
    "wiki_pages_artifact_digest": "sha256:cb6346b6c17ab63bcfab531225393a0e769c8cca8ba1985b2550aca0810798ff",
    "wiki_pages_preview": false,
    "wiki_latest_live_commit": "3178a1edfba688654f9336faedaf7bcc5a99115a",
    "wiki_latest_live_build_run": 46575476901,
    "wiki_latest_live_pages_run": 46575476821,
    "wiki_latest_live_pages_artifact_id": 15452163989,
    "wiki_latest_live_pages_artifact_digest": "sha256:7e7fd6f3b6e86aba21bc5a02b4797e33a88c561d3db2ffa1907032a0412aeea5",
    "verifiedAt": "2026-12-01T04:25:05Z",
    "note": "WIKI-only Cast narrative repair: MAIN already carried Ansun's line and WIKI's structured dossier already contained the public affection. The Cast biography now lets it interact with the `Who's kiro` routine. `I love you` remains ordinary affectionate peer language, not a romance claim; no Episode was created. A subsequent unrelated WIKI Photo/WALTZ commit 3178a1e also built and deployed preview=false; its artifact still contains this passage."
  },
  {
    "id": "main-hq-gabu-alabama-reassurance-cast-run327",
    "family": "MAIN_HQ",
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-0545.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-26-0545.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/receipt-delta-2026-08-26-0545.md"
    ],
    "source_receipt_ids": [
      "770333362899386418",
      "770335186407260203"
    ],
    "finding": "Gabu's Alabama/Tumbleweed one-line reassurance to Rooks now appears in the person-first WIKI Cast biography; MAIN already carried the lived scene and the broader trope page.",
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/gabu/"
    ],
    "files": [
      "src/data/character-biographies-narrative.ts"
    ],
    "main_reader_status": "existing_main_bio_verified_no_change",
    "main_reader_path": "src/content/people/gabu.md",
    "main_reader_live_commit": "5809fd99dd2074462306078c4c984918a255c602",
    "wiki_reader_status": "integrated_verified",
    "wiki_reader_paths": [
      "src/data/character-biographies-narrative.ts"
    ],
    "wiki_reader_commit": "d398ee752c305ddacf17646ee4d49439d95f95fc",
    "wiki_build_run": 46578086523,
    "wiki_build_job": 142405510309,
    "wiki_pages_run": 46578086412,
    "wiki_pages_build_job": 142405570772,
    "wiki_pages_deploy_job": 142405780504,
    "wiki_pages_report_job": 142405867716,
    "wiki_pages_build_version": "d398ee752c305ddacf17646ee4d49439d95f95fc",
    "wiki_pages_artifact_id": 15454155558,
    "wiki_pages_artifact_sha256": "8e2a99905ba8512e26b0f12617200fdca6973773d5ca0de3ea051985d004029b",
    "built_output_verified": true,
    "verified_routes": [
      "/characters/gabu/"
    ],
    "live_url": "https://bossmugen.github.io/underlords-wiki/",
    "verifiedAt": "2026-12-01T04:52:17.583Z",
    "note": "MAIN src/content/people/gabu.md already contains the person-first Alabama/Tumbleweed callback and src/content/records-tropes.json carries the broader motif; the WIKI dossier snapshot already held the structured claim. This adds only the missing WIKI Cast narrative. No biological family, literal romance, or formal role is inferred."
  },
  {
    "id": "photo-gilli-beach-example-cast-fold-run329",
    "finding": "Anayss's June 1 Beach example post followed by her June 5 own entry now appears in the active Cast story as the same practical streak that keeps events moving; Gilli's opening, the existing Beach Episode and dossier remain the structured event record.",
    "source": "archive-miner-photo-submissions-2021 · archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates-hourly.md#Beach gets a mood board in five minutes flat — CORRECTED; #Ren quietly becomes one of the people keeping the visual brief alive; #Gilli and Ren overlap on Aug. 1 instead of one person owning the job; companion person candidate: archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-25-0545-anayss.md",
    "source_receipt_ids": [
      "849378136923832320",
      "849378339021520957",
      "850859310183088128",
      "871516734203527198",
      "871516826079731712",
      "876518547826819121",
      "876519248116219915",
      "876863548733681695"
    ],
    "source_receipt_ids_note": "Known IDs cover Anayss's June 1 example post, Gilli's June 1 BEACH opening, Anayss's June 5 BEACH entry, the August 1 and August 15 Gilli/Ren example posts, and Gilli's POPSTAR opening. The first Gilli June 1 example post and Anthos's two June 1 example posts are timestamped in the cumulative candidate handoff but their message IDs were not surfaced there or in the receipt index; no IDs were invented.",
    "source_timestamp_notes": [
      "2021-06-01 13:00 — Gilli posts the first BEACH Example Photos image; exact message ID not surfaced",
      "2021-06-01 13:04 — Anthos adds two example images; exact message IDs not surfaced",
      "2021-06-01 13:05 — Anayss adds an example image (849378136923832320)",
      "2021-06-01 13:06 — Gilli opens BEACH submissions (849378339021520957)",
      "2021-06-05 — Anayss posts her own blank-caption BEACH entry (850859310183088128)",
      "2021-08-01 — Gilli posts Example Photos (871516734203527198); Ren follows 22 seconds later (871516826079731712)",
      "2021-08-15 — Gilli posts Example Photos (876518547826819121); Ren follows (876519248116219915); Gilli opens POPSTAR the next morning (876863548733681695)"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-12-02",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/gilli/",
      "/episodes/beach-example-photos-five-minute-launch-2021/",
      "/episodes/gilli-ren-august-example-photos-2021/",
      "/characters/anayss/"
    ],
    "files": [
      "src/data/character-biographies-gilli.ts",
      "src/data/character-biographies-run39.ts"
    ],
    "main_reader_status": "existing_main_bio_verified_no_change",
    "main_reader_path": "src/content/people/gilli.md",
    "main_reader_commit": "5809fd99dd2074462306078c4c984918a255c602",
    "main_live_commit": "5809fd99dd2074462306078c4c984918a255c602",
    "main_workflow_run": 46578425467,
    "main_workflow_job": 142406640005,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "main_live_url": "https://underlords.pages.dev/",
    "main_deployment_preview_url": "https://554c49a1.underlords.pages.dev",
    "wiki_reader_status": "integrated_verified",
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-gilli.ts",
      "src/data/character-biographies-run39.ts"
    ],
    "wiki_reader_commit": "68226fd1a806fe1d37de00438f474cf735e137eb",
    "wiki_build_run": 46899274435,
    "wiki_build_job": 143524068546,
    "wiki_pages_run": 46899274723,
    "wiki_pages_deploy_job": 143524382694,
    "wiki_pages_report_job": 143524546438,
    "wiki_pages_build_version": "68226fd1a806fe1d37de00438f474cf735e137eb",
    "wiki_pages_artifact_id": 15615227921,
    "wiki_pages_artifact_digest": "sha256:89692b83e663c3a7c8d5d916c5dfe33c9fd537f5fc0ffee3de3fc7459b5668b7",
    "wiki_pages_preview": false,
    "live_url": "https://bossmugen.github.io/underlords-wiki/",
    "episode_routes": [
      "/episodes/beach-example-photos-five-minute-launch-2021/",
      "/episodes/gilli-ren-august-example-photos-2021/"
    ],
    "verifiedAt": "2026-12-02T14:13:33Z",
    "wiki_live_verification": "success_exact_pages_build_version_and_built_artifact_content",
    "notes": "WIKI-only visible Cast narrative repair. MAIN src/content/people/gilli.md already carried the BEACH launch and August shared-example scenes. The structured WIKI dossier and existing Episodes were retained; no duplicate Episode or identical MAIN prose was added. The WIKI build passed with 666 pages; UL site audit passed with two warnings; built-site audit passed with 666 HTML files and 27,028 internal references. The deployed artifact's characters/gilli/index.html contains the new June/Anayss/August passages, and the existing BEACH Episode route contains its known receipt IDs. No image description or MADE BY/CAPTURED BY/FEATURING credit was inferred. Run443: the Anayss source candidate was previously treated as covered because MAIN biography, WIKI dossier and Beach Episode existed, but the active WIKI Cast narrative lacked the helper→entrant behavior. Folded into the existing Anayss section; no duplicate Episode, no identical MAIN prose, and no MADE BY/CAPTURED BY/FEATURING attribution. Current Pages artifact contains the new paragraph at characters/anayss/index.html.",
    "source_candidate_files": [
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-25-0545-anayss.md"
    ],
    "wiki_verification": "success_exact_pages_build_version_and_built_artifact_content",
    "wiki_final_state_commit": "93cbd7d12d3f43ce496ecc04af1355d9155ce205",
    "wiki_final_state_build_run": 46899928173,
    "wiki_final_state_build_job": 143526403006,
    "wiki_final_state_pages_run": 46899928200,
    "wiki_final_state_pages_deploy_job": 143526785306,
    "wiki_final_state_pages_report_job": 143527021800,
    "wiki_final_state_pages_build_version": "93cbd7d12d3f43ce496ecc04af1355d9155ce205",
    "wiki_final_state_pages_artifact_id": 15615791359,
    "wiki_final_state_pages_artifact_digest": "sha256:af1998b2e8abc7d0a38d91e9c0c20b22a14f361a38530ef260df1122030f0682",
    "wiki_final_state_pages_preview": false,
    "wiki_final_state_html_path": "characters/anayss/index.html",
    "wiki_final_state_html_sha256": "9407a9fa4b063f9d5bfcffb08c7c423016a5ad9dc3de20c88922cf4317531098",
    "wiki_final_state_verification": "success_exact_pages_build_version_and_built_artifact_content",
    "main_additional_reader_paths": [
      "src/content/people/anayss.md"
    ],
    "main_additional_reader_blob_sha": "434b1e97df0620409b3d821f29cf0206da49e3df",
    "main_additional_reader_live_commit": "f9a2870949c038b89f18e7b1cafd6d6797a468ed",
    "main_additional_reader_workflow_run": 46899966465,
    "main_additional_reader_workflow_job": 143526537577,
    "main_additional_reader_live_verification": "success_exact_live_marker"
  },
  {
    "id": "photo-waltz-entrant-counterpart-cross-round-run331",
    "finding": "WALTZ's named counterparts came from the same Photoshoot participant pool: Eos had posted MAFIA in April; Panda named Eos in July as `with my only @Eos`; Ren named Tae `the bestie` in July, and Tae later posted SCARY in October. Ren's WALTZ caption names Tae, not Eos.",
    "source": "archive-miner-photo-submissions-2021 · archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-25-1145-waltz-participants-as-partners.md",
    "source_receipt_ids": [
      "835588639068782633",
      "864701966230880266",
      "865078249850929162",
      "900770811525361705",
      "866784597924904995",
      "866784631663099914",
      "866784675677732864"
    ],
    "source_receipt_ids_note": "835588639068782633 is Eos's April MAFIA post; 864701966230880266 is Panda/Marian Kage's July WALTZ post and exact `with my only @Eos` caption; 865078249850929162 is Ren's July `bestie` caption for Tae; 900770811525361705 is Tae's October SCARY entry; 866784597924904995 / 866784631663099914 / 866784675677732864 are the July Wall dare/reply sequence. Captions are attributed to their posters; no image maker/capturer/featured-person credit is inferred.",
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/eos/",
      "/episodes/photoshoot-waltz-entrants-become-partners-2021/",
      "/characters/ren/",
      "/characters/tae/"
    ],
    "files": [
      "src/data/dossier-snapshots/eos.md",
      "src/data/integrator-episodes.ts",
      "src/data/dossier-snapshots/ren.md",
      "src/data/character-biographies-ren.ts",
      "src/data/character-biographies-tae.ts"
    ],
    "main_reader_status": "integrated_verified",
    "main_reader_path": "src/lib/photo-submissions-overrides.ts",
    "main_reader_commit": "42b7c27db410a6db69b93283afe8c9eed00d8e75",
    "main_live_commit": "42b7c27db410a6db69b93283afe8c9eed00d8e75",
    "main_workflow_run": 46623864176,
    "main_workflow_job": 142560344395,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "main_live_url": "https://underlords.pages.dev/",
    "wiki_reader_status": "integrated_verified_cast_and_dossier_correction",
    "wiki_reader_paths_changed": [
      "src/data/dossier-snapshots/ren.md",
      "src/data/character-biographies-ren.ts",
      "src/data/character-biographies-tae.ts"
    ],
    "wiki_existing_reader_paths": [
      "src/data/dossier-snapshots/eos.md",
      "src/data/integrator-episodes.ts"
    ],
    "wiki_reader_commit": "4cf1084caff94fc082e1064b3e8c95ed1dfd6d80",
    "wiki_build_run": 46624190889,
    "wiki_build_job": 142561468423,
    "wiki_pages_run": 46624190974,
    "wiki_pages_deploy_job": 142561744863,
    "wiki_pages_report_job": 142562158227,
    "wiki_pages_build_version": "4cf1084caff94fc082e1064b3e8c95ed1dfd6d80",
    "wiki_pages_artifact_id": 15474861052,
    "wiki_pages_preview": false,
    "live_url": "https://bossmugen.github.io/underlords-wiki/",
    "episode_routes": [
      "/episodes/photoshoot-waltz-entrants-become-partners-2021/"
    ],
    "verifiedAt": "2026-12-01T10:15:00Z",
    "wiki_live_verification": "success_exact_pages_build_version_and_built_artifact_content",
    "notes": "Run331's WALTZ Episode and Panda/Eos dossier content remain; the earlier statement that no WIKI reader change was required was incomplete. Run344 found that Ren's July 14 `With the bestie` caption names Tae, not Eos; the Ren dossier had incorrectly assigned it to Eos. Corrected the Ren dossier claim/relationship block and folded the lived July WALTZ + Wall dare + October SCARY sequence into the visible Ren and Tae Cast biographies. Existing Episode retained; no duplicate Episode, photo description, maker/capturer/featured credit, romance, or literal exclusivity inference. MAIN Ren attribution corrected in src/content/people/ren.md; MAIN channel-owner beat remains in src/lib/photo-submissions-overrides.ts. MAIN exact production commit 42b7c27db410a6db69b93283afe8c9eed00d8e75 passed run 46623864176/job 142560344395 with exact live marker. WIKI reader commit 4cf1084caff94fc082e1064b3e8c95ed1dfd6d80 passed build 46624190889/job 142561468423 (667 pages / 27,029 internal references) and Pages run 46624190974; deploy 142561744863/report 142562158227 succeeded, preview=false, exact pages_build_version. Artifact 15474861052 inspected; Ren and Tae HTML routes contain the new relationship prose and corrected attribution. An initial WIKI commit failed TypeScript parsing due an extra brace at character-biographies-tae.ts:33; corrected before the final successful build/deploy. Photo family remains open with two aggregate handoffs and unknown/not-certified/not-zero A/B remainder.",
    "main_reader_paths": [
      "src/lib/photo-submissions-overrides.ts",
      "src/content/people/ren.md"
    ],
    "wiki_reader_paths": [
      "src/data/dossier-snapshots/ren.md",
      "src/data/character-biographies-ren.ts",
      "src/data/character-biographies-tae.ts",
      "src/data/integrator-episodes.ts"
    ],
    "wiki_built_output_verified": true,
    "wiki_artifact_sha256": "sha256:27df096004e192a507730886b92960fc4e121e9f8cdbd197898f62721ff2198c",
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/"
  },
  {
    "id": "backroom-pass11-gabu-winter-anniversary-cast-fold-run332",
    "finding": "Gabu's WINTER opening celebrated the Photoshoot's first successful year and invited participants into another year with them.",
    "source": "archive-miner/backroom-deals-2026-08-24 · archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-11.md#Winter 2021 — anniversary copy was still looking forward",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-11.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-11.md"
    ],
    "source_receipt_ids": [
      "917558535850692649"
    ],
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/gabu",
      "/episodes/photoshoot-first-anniversary-last-shoot-2021"
    ],
    "files": [
      "src/data/character-biographies-narrative.ts"
    ],
    "episode_id": "photoshoot-first-anniversary-last-shoot-2021",
    "main_reader_path": "src/content/people/gabu.md",
    "main_reader_commit": "43a1cf4252d9df4bfd2094cbcde877f290410420",
    "main_workflow_run": 46589774326,
    "main_workflow_job": 142444476329,
    "main_live_verification": "success_exact_live_marker",
    "wiki_reader_path": "src/data/character-biographies-narrative.ts",
    "wiki_reader_commit": "50fafbb984c8003ce6d6a89a3260557a5f15fb3e",
    "wiki_build_run": 46589778940,
    "wiki_build_job": 142444477600,
    "wiki_pages_run": 46589778944,
    "wiki_pages_deploy_job": 142444701869,
    "wiki_pages_report_job": 142444818558,
    "wiki_pages_build_version": "50fafbb984c8003ce6d6a89a3260557a5f15fb3e",
    "wiki_pages_artifact_id": 15458274436,
    "wiki_pages_preview": false,
    "wiki_verification": "success_exact_pages_build_version_preview_false",
    "verifiedAt": "2026-12-01T06:23:39.670Z",
    "candidate_hold": "Only the Dec 6 Gabu opening is folded into the biographies. The later last-shoot/popular-demand comparison is not expanded here; do not imply a planned farewell or a shutdown decision from this candidate.",
    "notes": "MAIN's Photo Submissions event timeline and WIKI's existing Episode already carry the chronology. This pass folds the Dec 6 opening into Gabu's person-first biography on MAIN and the WIKI Cast narrative. No new Episode was created. The Pass11 candidate explicitly holds the later last-shoot comparison pending the exact later receipt; this bio fold does not claim a planned farewell, permanent closure, or shutdown decision."
  },
  {
    "id": "backroom-pass16-gillibear-anabun-waltz-cast-fold-run333",
    "status": "integrated_verified",
    "source": "archive-miner/backroom-deals-2026-08-24 · archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-16.md#Gilli + Anayss — Gillibear / Anabun and WALTZ",
    "files": [
      "src/data/character-biographies-gilli.ts"
    ],
    "receiptIds": [
      "747978044685287424",
      "755761495517954198",
      "755761625897762908",
      "760116581643583498",
      "862749386660511764",
      "862749433418219520"
    ],
    "notes": "WIKI-only Cast narrative fold. MAIN already carries the relationship in src/content/people/gilli.md and src/content/people/anayss.md; WIKI already had the structured Gilli claim, Anayss-side narrative, and shared WALTZ Episode. The missing layer was Gilli's own person-first Cast narrative. Added one paragraph to the Early UL section; no duplicate Episode and no mirrored prose. WIKI build 46592336060 / job 142452973570 succeeded, including sync:dossiers, audit:site, Astro build, and audit:built; /characters/gilli/index.html was generated. wiki-preview status is success for reader commit b165e74ebe71c4bce61a108ef86cf8c7e141ced4 at https://bossmugen.github.io/underlords-wiki/. The submitted image remains uninspected; no image description or maker/capturer/featured-person attribution is added."
  },
  {
    "id": "backroom-pass19-ren-gilli-hydration-prehistory-run337",
    "status": "integrated_verified",
    "source": "archive-miner/backroom-deals-2026-08-24 · archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-19.md#Hydration prequel — Ren's self care police",
    "files": [
      "src/data/character-biographies-ren.ts",
      "src/data/character-biographies-gilli.ts",
      "src/data/dossier-snapshots/gilli.md"
    ],
    "receiptIds": [
      "812180781442531388",
      "816127767971102730",
      "830897163533680711",
      "831258088115535933",
      "831952041944809532",
      "834874392847712316",
      "835669503245418546",
      "862382300963799060"
    ],
    "publicRoutes": [
      "/characters/ren/",
      "/characters/gilli/"
    ],
    "mainReaderPaths": [
      "src/content/people/gilli.md"
    ],
    "mainReaderCommit": "5cade90e7e85dd1deec3dae74fe6a48def2f8831",
    "mainProductionRun": 46601066653,
    "mainProductionJob": 142482093180,
    "mainLiveCommit": "b4b8884ad10ee6050766a4e31242cc97fa944c9d",
    "wikiReaderCommit": "901981daac7504cc22fb9bb3f97452327aed992d",
    "wikiBuildRun": 46599889096,
    "wikiBuildJob": 142478163092,
    "wikiPagesRun": 46599889178,
    "wikiPagesDeployJob": 142478474931,
    "wikiPagesReportJob": 142478583811,
    "wikiPagesBuildVersion": "901981daac7504cc22fb9bb3f97452327aed992d",
    "wikiPagesArtifactId": 15462339239,
    "wikiPagesPreview": false,
    "verifiedAt": "2026-12-01T07:40:44Z",
    "notes": "WIKI-only Cast narrative fold plus structured Gilli claim. Ren's care style now includes the self-care-police prehistory; Gilli's biography shows her April 22 use of the shared Drink Water / Eat Food Reminder lane and the overlap between their voices. The existing ren-self-care-police-hydration-2021 Episode and Ren dossier claim remain the structured timeline/provenance owners; no duplicate Episode. MAIN Gilli reader commit 5cade90e7e85dd1deec3dae74fe6a48def2f8831; its first successful build ran on b58e5d3f361d37935dd084ac043e16d11c87a093 after the Mugen frontmatter schema repair, run 46600201465/job 142479240517. MAIN ledger metadata commit b4b8884ad10ee6050766a4e31242cc97fa944c9d passed production run 46601066653/job 142482093180 with exact live marker. WIKI reader commit 901981daac7504cc22fb9bb3f97452327aed992d passed build 46599889096/job 142478163092 and Pages 46599889178 (deploy 142478474931, report 142478583811), preview=false, exact pages_build_version, artifact 15462339239; 666 pages and 26,996 internal references audited. Role creation/appointment chronology remains unresolved; no formal governance or literal-violence claim.",
    "mainBuildCommit": "b58e5d3f361d37935dd084ac043e16d11c87a093",
    "mainBuildRun": 46600201465,
    "mainBuildJob": 142479240517,
    "mugenSchemaRepairCommit": "b58e5d3f361d37935dd084ac043e16d11c87a093",
    "mainLiveVerification": "success_exact_master_build_deploy_live_marker"
  },
  {
    "id": "aug-run17-alkey-bag-cart-cast-fold-run342",
    "status": "integrated_verified",
    "source": "archive-miner/aug-2026-living-ensemble-hourly · archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run17-site-candidates.md#ALKEY — THE BAG-CART NAP",
    "source_files": [
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/checkpoint.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run17-site-candidates.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run17-findings.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run17-receipts.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run17-rabbit-holes.md"
    ],
    "source_receipt_ids": [
      "1537960010808828024",
      "1537960402707554325",
      "1538012920611479653",
      "1538012982485983243",
      "1538013105781481532",
      "1538013175063253034",
      "1538013215844208650"
    ],
    "source_branch": "archive-miner/aug-2026-living-ensemble-hourly",
    "source_head": "fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b",
    "classification": "person_first_biography_narrative_repair",
    "finding": "Alkey's one-off airport baggage-cart nap is now folded into the existing WIKI Cast Petty Crimes section. MAIN already carried the full person-first scene, and the WIKI dossier already held the structured claim.",
    "files": [
      "src/data/character-biographies-alkey.ts"
    ],
    "publicRoutes": [
      "/characters/alkey/"
    ],
    "main_reader_path": "src/content/people/alkey.md",
    "main_reader_commit": "8478fe0a06173bf28acb4330b38d2d48f760d9e2",
    "main_production_run": 46610911410,
    "main_production_job": 142515600262,
    "main_live_verification": "success_exact_live_marker",
    "wiki_reader_path": "src/data/character-biographies-alkey.ts",
    "wiki_reader_commit": "6929a51db657f68ad4929e47661dff94ad43eb7d",
    "wiki_build_run": 46613501204,
    "wiki_build_job": 142524461314,
    "wiki_build_status": "success",
    "wiki_preview_status": "success",
    "wiki_preview_target_url": "https://bossmugen.github.io/underlords-wiki/",
    "wiki_pages_preview": false,
    "verifiedAt": "2026-12-01T09:10:11Z",
    "candidate_hold": "One incident only; do not turn it into a recurring workplace habit. No employer, airport name, passenger permission, media description, or maker/capturer attribution is supplied.",
    "notes": "WIKI-only visible Cast repair: the paragraph was folded into Alkey's existing PETTY CRIMES section, not added as an event-ledger paragraph or a new Episode. MAIN src/content/people/alkey.md was checked at the exact live reader commit and already contains the full bag-cart scene; its blob matches current master. WIKI dossier-snapshots/alkey.md already carries the structured claim. The local clone attempt could not resolve github.com, so the GitHub Actions Astro build and Pages success statuses were used for verification; build run 46613501204 / job 142524461314 passed, and wiki-preview reports success at the production Pages URL. The Pages workflow's separate run ID was not exposed by the available status response."
  },
  {
    "id": "backroom-pass61-panda-eos-waltz-cast-fold-run343",
    "status": "integrated_verified",
    "source": "archive-miner/backroom-deals-2026-08-24 · archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-61.md#Panda + Eos — chosen WALTZ pair; findings-pass-61.md; receipts-pass-61.md",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-61.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-61.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-61.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-61.md"
    ],
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_candidate": "Panda + Eos — chosen WALTZ pair",
    "source_receipt_ids": [
      "864701966230880266"
    ],
    "source_attachment_id": "864701965925220382",
    "source_attachment_file": "1626230631321.jpg",
    "source_media_status": "source_blocked_uninspected",
    "classification": "person_first_cast_biography_relationship_fold",
    "finding": "Panda's July 13 WALTZ caption adds a chosen creative-pair moment to the existing Panda/Eos Wall relationship. The missing WIKI Cast narrative layer is now folded into Panda's existing Eos section.",
    "files": [
      "src/data/character-biographies-panda.ts"
    ],
    "publicRoutes": [
      "/characters/panda/"
    ],
    "main_reader_path": "src/content/people/panda.md",
    "main_reader_status": "existing_main_bio_verified_no_change",
    "main_reader_blob_sha": "792ae8286cd83daaaaff8d9510b2da4368a14115",
    "main_live_commit": "c891e783f5b78436f3f870359cfef34bc6dbb97f",
    "main_production_run": 46614874247,
    "main_production_job": 142529220071,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "wiki_reader_path": "src/data/character-biographies-panda.ts",
    "wiki_reader_commit": "9429d5245ec8ffc2d7a1bb1ca50a6395ea653ddb",
    "wiki_build_run": 46618644778,
    "wiki_build_job": 142542240885,
    "wiki_build_status": "success",
    "wiki_pages_run": 46618644888,
    "wiki_pages_deploy_job": 142542510424,
    "wiki_pages_report_job": 142542668411,
    "wiki_pages_status": "success",
    "wiki_pages_build_version": "9429d5245ec8ffc2d7a1bb1ca50a6395ea653ddb",
    "wiki_pages_artifact_id": 15470509987,
    "wiki_pages_artifact_digest": "sha256:bbe55f843a197ab3ed21316349366b82319e2d53644fce5cf9552b4693bb2310",
    "wiki_pages_preview": false,
    "live_url": "https://bossmugen.github.io/underlords-wiki/",
    "built_html_path": "characters/panda/index.html",
    "built_html_verified": true,
    "built_html_contains_caption": true,
    "built_html_count": 667,
    "verifiedAt": "2026-12-01T09:40:09Z",
    "remaining_backroom_file_handoffs": "57/60 dispositioned",
    "remaining_exact_media_holds": 3,
    "accepted_AB_remainder": "unknown_not_certified_not_zero",
    "notes": "WIKI-only Cast narrative repair. MAIN already has a full A WALTZ PARTNER, ALREADY CHOSEN section in src/content/people/panda.md; the current production commit c891e783 includes it and the latest production run's live marker matched that exact commit. WIKI already had the structured Panda dossier claim and the shared photoshoot-waltz-entrants-become-partners-2021 Episode, but the visible Cast narrative in character-biographies-panda.ts lacked the WALTZ choice. Added one paragraph inside HE WILL FILE HIMSELF IF NECESSARY; no new Episode, no duplicated MAIN prose, no image description/creator/capturer/featured-person credit, and no romance/exclusivity claim. The prior Run254 cross-check incorrectly treated dossier/Episode coverage as Cast-narrative coverage; that historical note is corrected above. GitHub Pages build and deployment succeeded for exact commit 9429d52; artifact 15470509987 was extracted and characters/panda/index.html contains the new paragraph and caption. The original image remains uninspected; this text-safe candidate is integrated without closing its media subquestion. BACKROOM remains open and unconsumed."
  },
  {
    "status": "integrated_verified",
    "classification": "person_first_cast_narrative_repair",
    "wiki_reader_commit": "ce6e5c672064eaedc256877a2f54f39b60d99f5e",
    "wiki_deployed_commit": "cf4491ff1776f8704f367217236fcec5bc5ea5bc",
    "wiki_build_run": 46629276641,
    "wiki_build_job": 142579193271,
    "wiki_build_status": "success",
    "wiki_pages_run": 46629276624,
    "wiki_pages_build_job": 142579239075,
    "wiki_pages_deploy_job": 142579549693,
    "wiki_pages_report_job": 142579685799,
    "wiki_pages_status": "success",
    "wiki_pages_build_version": "cf4491ff1776f8704f367217236fcec5bc5ea5bc",
    "wiki_pages_artifact_id": 15478976672,
    "wiki_pages_artifact_digest": "sha256:ec82e1e3d54b0ffb3bddcf47bf4433b0ca97608fa6d0588e4c9daed6e0427899",
    "wiki_pages_preview": false,
    "live_url": "https://bossmugen.github.io/underlords-wiki/",
    "wiki_built_html_count": 667,
    "wiki_built_internal_references": 27031,
    "built_html_verified": true,
    "verifiedAt": "2026-12-01T10:45:43.224Z",
    "id": "aug-run18-freesnow-oyasumi-cast-fold-run345",
    "source": "archive-miner/aug-2026-living-ensemble-hourly · hourly-2026-08-26-run18-site-candidates.md#THE #FREESNOW CUSTODY HEARING",
    "source_files": [
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/checkpoint.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run18-site-candidates.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run18-findings.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run18-receipts.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run18-rabbit-holes.md"
    ],
    "source_receipt_ids": [
      "1537800754939826269",
      "1537815371279503392",
      "1537868061338509453",
      "1537868655801671781",
      "1537868702958223390"
    ],
    "source_branch": "archive-miner/aug-2026-living-ensemble-hourly",
    "source_head": "fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b",
    "finding": "Oyasumi's one-post #freesnow defense now lives in his own Cast story. MAIN Oyasumi and the WIKI Snow dossier already carried the custody scene; this repair adds Oya's part to his biography without promoting the tag into a recurring movement.",
    "files": [
      "src/data/character-biographies-oyasumi.ts"
    ],
    "publicRoutes": [
      "/characters/oyasumi/"
    ],
    "main_reader_path": "src/content/people/oyasumi.md",
    "main_reader_status": "existing_MAIN_person_bio_verified_live_no_change",
    "wiki_reader_path": "src/data/character-biographies-oyasumi.ts",
    "built_html_path": "characters/oyasumi/index.html",
    "candidate_hold": "One reunion-morning incident only; no recurring #freesnow movement or formal detention policy inferred.",
    "notes": "WIKI-only Cast repair. The visible Oyasumi biography now includes Snow's complaint, Oya's #freesnow tag, and Moon's Get back in there you! reply plus kidnapping GIFs. No new Episode or duplicated Snow paragraph.",
    "main_metadata_commit": "dc6b0583ca913dbd94099e40ce42c4e6a1bcc049",
    "main_live_commit": "dc6b0583ca913dbd94099e40ce42c4e6a1bcc049",
    "main_production_run": 46630603847,
    "main_production_job": 142583914840,
    "main_live_url": "https://407b8fec.underlords.pages.dev",
    "main_live_marker_verified": true,
    "main_reader_paths_changed": []
  },
  {
    "status": "integrated_verified",
    "classification": "person_first_cast_narrative_repair",
    "wiki_reader_commit": "ce6e5c672064eaedc256877a2f54f39b60d99f5e",
    "wiki_deployed_commit": "cf4491ff1776f8704f367217236fcec5bc5ea5bc",
    "wiki_build_run": 46629276641,
    "wiki_build_job": 142579193271,
    "wiki_build_status": "success",
    "wiki_pages_run": 46629276624,
    "wiki_pages_build_job": 142579239075,
    "wiki_pages_deploy_job": 142579549693,
    "wiki_pages_report_job": 142579685799,
    "wiki_pages_status": "success",
    "wiki_pages_build_version": "cf4491ff1776f8704f367217236fcec5bc5ea5bc",
    "wiki_pages_artifact_id": 15478976672,
    "wiki_pages_artifact_digest": "sha256:ec82e1e3d54b0ffb3bddcf47bf4433b0ca97608fa6d0588e4c9daed6e0427899",
    "wiki_pages_preview": false,
    "live_url": "https://bossmugen.github.io/underlords-wiki/",
    "wiki_built_html_count": 667,
    "wiki_built_internal_references": 27031,
    "built_html_verified": true,
    "verifiedAt": "2026-12-01T10:45:43.224Z",
    "id": "main-hq-0645-gilli-joshx-lobby-wall-cast-bridge-run345",
    "source": "archive-miner/main-hq-hourly · site-candidates-2026-08-25-0645.md#Spicy Hotpot / Joshx identity bridge; Gilli ↔ Spicy five-month Wall callback",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/checkpoint.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-0645.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-25-0645.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/receipt-delta-2026-08-25-0645.md"
    ],
    "source_receipt_ids": [
      "781708362853122048",
      "781708468561379328",
      "832127093286502400",
      "832127117155893269",
      "885373603653251113",
      "885376581143519263",
      "885376660394881024",
      "885376719572320259"
    ],
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "finding": "Gilli's existing Spicy Hotpot section now starts at the 2020 Lobby greeting where she calls the stable account Josh before its Joshx self-introduction, then carries that recognition into the 2021 Wall callback.",
    "files": [
      "src/data/character-biographies-gilli.ts"
    ],
    "publicRoutes": [
      "/characters/gilli/"
    ],
    "main_reader_path": "src/content/people/gilli.md",
    "main_reader_status": "existing_MAIN_person_bio_verified_live_no_change",
    "wiki_reader_path": "src/data/character-biographies-gilli.ts",
    "built_html_path": "characters/gilli/index.html",
    "candidate_hold": "The exact April 2021 screenshot remains uninspected; no description or creator/capturer credit. The account identity is stable-ID grounded; how Gilli knew Josh beforehand remains unstated.",
    "notes": "WIKI-only Cast repair. The stable account is 186245940699463680; same account is greeted as Josh and self-identifies as Joshx. The visible narrative now connects the 2020 Lobby doorway to the five-month Wall memory without inventing relationship origin or closeness.",
    "main_metadata_commit": "dc6b0583ca913dbd94099e40ce42c4e6a1bcc049",
    "main_live_commit": "dc6b0583ca913dbd94099e40ce42c4e6a1bcc049",
    "main_production_run": 46630603847,
    "main_production_job": 142583914840,
    "main_live_url": "https://407b8fec.underlords.pages.dev",
    "main_live_marker_verified": true,
    "main_reader_paths_changed": []
  },
  {
    "status": "integrated_verified",
    "classification": "person_first_cast_narrative_repair",
    "wiki_reader_commit": "ce6e5c672064eaedc256877a2f54f39b60d99f5e",
    "wiki_deployed_commit": "cf4491ff1776f8704f367217236fcec5bc5ea5bc",
    "wiki_build_run": 46629276641,
    "wiki_build_job": 142579193271,
    "wiki_build_status": "success",
    "wiki_pages_run": 46629276624,
    "wiki_pages_build_job": 142579239075,
    "wiki_pages_deploy_job": 142579549693,
    "wiki_pages_report_job": 142579685799,
    "wiki_pages_status": "success",
    "wiki_pages_build_version": "cf4491ff1776f8704f367217236fcec5bc5ea5bc",
    "wiki_pages_artifact_id": 15478976672,
    "wiki_pages_artifact_digest": "sha256:ec82e1e3d54b0ffb3bddcf47bf4433b0ca97608fa6d0588e4c9daed6e0427899",
    "wiki_pages_preview": false,
    "live_url": "https://bossmugen.github.io/underlords-wiki/",
    "wiki_built_html_count": 667,
    "wiki_built_internal_references": 27031,
    "built_html_verified": true,
    "verifiedAt": "2026-12-01T10:45:43.224Z",
    "id": "main-hq-0645-tofu-cookie-reciprocal-wall-cast-fold-run345",
    "source": "archive-miner/main-hq-hourly · site-candidates-2026-08-25-0645.md#Cookie ↔ Tofu reciprocal Wall warfare; Tofu watermelon slander",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/checkpoint.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-0645.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-25-0645.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/receipt-delta-2026-08-25-0645.md"
    ],
    "source_receipt_ids": [
      "889693920597004300",
      "889693969959755786",
      "889693983662542899",
      "889693999412178996",
      "889694154672701470",
      "1278559244853186580",
      "1278559259059159152",
      "1279306446026178662",
      "1279347674465833000",
      "1279348089039224865",
      "860706792131264534",
      "860707350436249680",
      "860707527230357514"
    ],
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "finding": "Tofu's existing Wall relationship paragraph now folds the 2021 bee-spam charge into the 2024 exact-message screenshot counterattack; the watermelon opinion keeps its follow-up double-down as Petty Crimes rather than becoming a house motif.",
    "files": [
      "src/data/character-biographies-tofu-1602.ts"
    ],
    "publicRoutes": [
      "/characters/tofu/"
    ],
    "main_reader_paths": [
      "src/content/people/tofu.md",
      "src/content/people/cookie.md"
    ],
    "main_reader_status": "existing_MAIN_person_bio_verified_live_no_change",
    "wiki_reader_path": "src/data/character-biographies-tofu-1602.ts",
    "built_html_path": "characters/tofu/index.html",
    "candidate_hold": "The 2021 Cookie screenshot and 2024 Cookie/Tofu screenshots remain uninspected. No visual content, MADE BY, CAPTURED BY, or FEATURING credit was added. The separate COOKIE STARTED IT blame chain remains unresolved.",
    "notes": "WIKI-only Cast repair. The active Tofu 1602 override now shows the 2021 bee-spam accusation, Tofu's promise to repeat it, Cookie's 2024 exposure warning, Tofu's true-reply counter-screenshot, and the watermelon double-down. MAIN Tofu/Cookie pages and the WIKI dossier/Episode already carried the scene; no duplicate Episode was created.",
    "main_metadata_commit": "dc6b0583ca913dbd94099e40ce42c4e6a1bcc049",
    "main_live_commit": "dc6b0583ca913dbd94099e40ce42c4e6a1bcc049",
    "main_production_run": 46630603847,
    "main_production_job": 142583914840,
    "main_live_url": "https://407b8fec.underlords.pages.dev",
    "main_live_marker_verified": true,
    "main_reader_paths_changed": []
  },
  {
    "id": "backroom-pass52-gabu-front-door-cast-run345",
    "status": "integrated_verified",
    "classification": "person_first_cast_narrative_repair",
    "source": "archive-miner/backroom-deals-2026-08-24 · archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-52.md#Gabu — small site-safe person expansion; related attribution correction in #Cen",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-52.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-52.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-52.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-52.md"
    ],
    "source_receipt_ids": [
      "885628704556982332",
      "885628789193838613",
      "885629306565443674",
      "896927530597097533",
      "900473087999496212"
    ],
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_candidate": "Gabu — small site-safe person expansion",
    "finding": "Gabu's September 2021 Discord front-desk work now reads as lived behavior in her WIKI Cast story: the warm intake prompt, role handoff and server map, followed by Ceen's return for NightLife and Scary. MAIN already carried the person-first scene.",
    "files": [
      "src/data/character-biographies-run406.ts"
    ],
    "publicRoutes": [
      "/characters/gabu/"
    ],
    "main_reader_path": "src/content/people/gabu.md",
    "main_reader_status": "existing_main_bio_verified_no_change",
    "main_live_commit": "94033813cfa810634c6d01eb8846ab9b6e6cb147",
    "main_production_run": 46626147958,
    "main_production_job": 142568281269,
    "main_live_verification": "success_exact_live_marker",
    "wiki_reader_path": "src/data/character-biographies-run406.ts",
    "wiki_reader_commit": "d00176d44477aedd869316e1e8a643a5b3825199",
    "wiki_deployed_commit": "cf4491ff1776f8704f367217236fcec5bc5ea5bc",
    "wiki_build_run": 46629276641,
    "wiki_build_job": 142579193271,
    "wiki_build_status": "success",
    "wiki_pages_run": 46629276624,
    "wiki_pages_build_job": 142579239075,
    "wiki_pages_deploy_job": 142579549693,
    "wiki_pages_report_job": 142579685799,
    "wiki_pages_status": "success",
    "wiki_pages_build_version": "cf4491ff1776f8704f367217236fcec5bc5ea5bc",
    "wiki_pages_artifact_id": 15478976672,
    "wiki_pages_artifact_digest": "sha256:ec82e1e3d54b0ffb3bddcf47bf4433b0ca97608fa6d0588e4c9daed6e0427899",
    "wiki_pages_preview": false,
    "live_url": "https://bossmugen.github.io/underlords-wiki/",
    "built_html_path": "characters/gabu/index.html",
    "built_html_verified": true,
    "wiki_built_html_count": 667,
    "wiki_built_internal_references": 27031,
    "verifiedAt": "2026-12-01T10:48:37.726Z",
    "candidate_hold": "The two uncaptioned NightLife and Scary attachments remain visually uninspected. Text-only participation is retained; no image contents or MADE BY / CAPTURED BY / FEATURING attribution is inferred.",
    "notes": "WIKI-only Cast-narrative repair. MAIN Gabu/Ceen biographies already carried the scene; WIKI already had the structured Ceen dossier and Episode cen-gabu-lobby-nightlife-scary-2021. The missing layer was Gabu's own visible Cast story. Rewrote the active September 2021 section in person-first voice; no duplicate Episode, no second Ceen dossier, no invented role title or in-game admission chronology. The first lower-priority run39 edit did not render in the built page; it was removed, and the active run406 module was corrected before final build/deploy. BACKROOM remains open: 57/60 file handoffs dispositioned, three exact-media holds, accepted A/B remainder unknown_not_certified_not_zero, and source branch last_consumed_sha remains null."
  },
  {
    "id": "photo-wolfphenix-person-first-cast-bio-run347",
    "status": "integrated_verified",
    "files": [
      "src/data/character-bios.ts"
    ],
    "source": "archive-miner-photo-submissions-2021 · archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates.md#WolfPhenix — Stalker turns named people into the prompt · receipt 857726839391518722",
    "readerPaths": [
      "/characters/wolfphenix"
    ],
    "wikiBuildRun": 46635636708,
    "wikiBuildJob": 142601263363,
    "wikiPreviewStatus": "success",
    "verifiedAt": "2026-12-01T11:21:46Z",
    "notes": "WIKI-only Cast repair. MAIN src/content/people/wolfphenix.md already carries the fuller person-first story and Petty Crimes, so no duplicate MAIN prose was added. The rendered WIKI rich biography had a year-by-year history scaffold and visible archive/canon caveats. Reworked it around Wolf's visual work and practical planning, Wolfie shorthand, the nineteen-person anniversary portrait and Kaede's response, her collaboration with Sye, planner upkeep, screenshot retrieval, and Mugen's reunion-era shorthand. Folded the STALKER `Ansun uwu` beat into the person story and kept the Tumbleweed tag under the rendered Petty Crimes section. Existing WIKI dossier and Episode `wolfphenix-ansun-uwu-stalker-entry-2021` retained; no duplicate Episode, image description, maker/capturer/featured-person credit, or new factual claim. Astro build 46635636708/job 142601263363 succeeded: 667 HTML pages and built-site audit 27,031 internal references. The `wiki-preview` status on the exact reader commit succeeded and targets the public Pages root. The available workflow response exposed no downloadable artifact or exact Pages build-version field, so no artifact-level HTML inspection is claimed."
  },
  {
    "id": "photo-mugen-nightlife-live-rule-cast-fold-run348",
    "family": "PHOTO_SUBMISSIONS",
    "classification": "person_first_cast_biography_and_source_note_repair",
    "finding": "Mugen's October 4 NightLife location-rule revision is now a timed person-first scene: the round opened at 09:09, an entry had landed by 16:08, the launch post was edited at 16:51:09, and Mugen publicly announced the any-location revision at 16:58:55. The earlier wording is not reconstructed and the entrant is not blamed.",
    "source": "archive-miner-photo-submissions-2021 · archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates-hourly.md#NightLife gets hot-patched after the doors are already open",
    "source_branch": "archive-miner-photo-submissions-2021",
    "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
    "source_files": [
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/checkpoint.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates-hourly.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/receipt-index.md"
    ],
    "source_candidate": "site-candidates-hourly.md#NightLife gets hot-patched after the doors are already open",
    "source_receipt_ids": [
      "894735368291778570"
    ],
    "source_receipt_ids_note": "894735368291778570 is the public location-rule revision. No launch-post ID is asserted. The 16:08 entrant and launch-post edit are retained by timestamps only.",
    "source_receipt_conflicts": [
      "894617321711210547"
    ],
    "source_timestamp_notes": [
      "2021-10-04 09:09 — NightLife opens; launch-post ID not asserted",
      "2021-10-04 16:08 — an official entry is posted by an unresolved stable Deleted User account; no ID or identity asserted",
      "2021-10-04 16:51:09 — launch post carries an edit timestamp; message ID not asserted",
      "2021-10-04 16:58:55 — Mugen publicly announces the location-rule revision; receipt 894735368291778570"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/mugen/"
    ],
    "files": [
      "src/data/character-biographies-mugen.ts",
      "src/data/dossier-snapshots/mugen.md"
    ],
    "mainReaderPathsChanged": [
      "src/content/people/mugen.md"
    ],
    "main_reader_status": "integrated_verified",
    "main_reader_commit": "4c9615555e0c21a9a5c2574f52b2e563c5b4bec8",
    "main_live_commit": "95c79967d02edb53934a8936226c8d9faa3b4d20",
    "main_workflow_run": 46639768103,
    "main_workflow_job": 142615554202,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "main_live_url": "https://underlords.pages.dev/",
    "wiki_reader_status": "integrated_verified",
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-mugen.ts",
      "src/data/dossier-snapshots/mugen.md"
    ],
    "wiki_reader_commit": "b46b7ba65a8238835a4f1f1604e13162ae54d2a5",
    "wiki_build_run": 46639875402,
    "wiki_build_job": 142615919226,
    "wiki_pages_run": 46639875454,
    "wiki_pages_build_job": 142616020124,
    "wiki_pages_deploy_job": 142616234713,
    "wiki_pages_report_job": 142616352053,
    "wiki_pages_build_version": "979165214e6a9f5dc6d7d046e37d2c790bdc026f",
    "wiki_pages_artifact_id": 15484786012,
    "wiki_pages_artifact_digest": "sha256:2616090f6e3d3645288d749f158ec164766850e4ded43e8feabf0f82c793b261",
    "wiki_pages_preview": false,
    "wiki_built_output_verified": true,
    "wiki_built_html_path": "characters/mugen/index.html",
    "wiki_built_html_count": 667,
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/",
    "wiki_live_verification": "success_exact_pages_build_version_and_built_artifact_content",
    "verifiedAt": "2026-12-01T11:48:33Z",
    "notes": "MAIN's event timeline already carried the operational sequence; MAIN Mugen biography now makes the live correction part of the person story. WIKI's dossier claim already carried the structured timing; WIKI Cast biography now folds the same scene into the person-first narrative. No duplicate Episode was created and no identical prose was mirrored. The pre-edit launch body is not preserved; the 16:08 entrant remains unidentified and is not treated as the cause. Receipt 894617321711210547 remains a source conflict: the Photo receipt index maps it to Mugen's 09:09 opening, while the prior WIKI Photo ledger mapped it to Ansun's 09:05 pre-launch image. That ID was removed from attributed receipts and held in source_receipt_conflicts; only 894735368291778570 is attributed to the public correction. No image contents or MADE BY/CAPTURED BY/FEATURING credit inferred. Candidate-level repair only; Photo family remains open with two aggregate handoffs and accepted A/B remainder unknown_not_certified_not_zero."
  },
  {
    "id": "main-hq-rummy-mia-shortness-cast-episode-run349",
    "family": "AUGUST_REUNION_MAIN_HQ",
    "classification": "person_first_cast_and_episode_repair",
    "finding": "The December 2022 Rummy/Mia shortness exchange was already person-first on MAIN and present in the WIKI dossier; WIKI Cast now folds it into Rummy's Petty Crimes, and the Episode index exposes the shift from self-defence to solidarity.",
    "source": "archive-miner/main-hq-hourly · archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-0045.md#Rummy/Mia shortness exchange",
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/checkpoint.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-0045.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-26-0045.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/receipt-delta-2026-08-26-0045.md"
    ],
    "source_receipt_ids": [
      "1055736048203857940",
      "1057867464656044214",
      "1057867534168248402"
    ],
    "status": "integrated_verified",
    "files": [
      "src/data/character-biographies-rummy.ts",
      "src/data/integrator-episodes.ts"
    ],
    "publicRoutes": [
      "/characters/rummy/",
      "/episodes/rummy-mia-shortness-solidarity-2022/"
    ],
    "mainReaderPathsChanged": [],
    "main_reader_status": "already_present",
    "wikiReaderPathsChanged": [
      "src/data/character-biographies-rummy.ts",
      "src/data/integrator-episodes.ts"
    ],
    "wiki_reader_status": "integrated_verified",
    "notes": "MAIN src/content/people/rummy.md already carries the fuller person-first scene; WIKI dossier-snapshots/rummy.md already has the structured claim and short-person appeal section. This commit repairs the missing WIKI Cast synthesis and adds a separate structured Episode. The Nhou/Snow image-dependent subcandidate in the same handoff remains source-blocked; no visual content is described. Run351 verification: current WIKI main 2362124 is built by 46649116071 and deployed to Pages by 46649116513 (preview=false; pages_build_version matches 2362124). Artifact 15489166552 inspected: 667 HTML entries; both routes present and key text rendered. MAIN src/content/people/rummy.md already carried the fuller person-first scene. The separate Nhou/Snow image hold is tracked independently; it does not block this text-safe candidate.",
    "verified_at": "2026-12-01T12:31:00Z",
    "verified_reader_commit": "236212483caa56ff7ddee16f07c657373a8e4531",
    "verified_build_run_id": 46649116071,
    "verified_pages_run_id": 46649116513,
    "verified_pages_build_version": "236212483caa56ff7ddee16f07c657373a8e4531",
    "verified_artifact_id": 15489166552,
    "verified_routes": [
      "/characters/rummy/",
      "/episodes/rummy-mia-shortness-solidarity-2022/"
    ],
    "verified_output_checks": [
      "Both routes exist in the deployed Pages artifact",
      "Rummy Cast page contains “I’m still growing”",
      "Rummy/Mia Episode contains the shortness-solidarity exchange"
    ]
  },
  {
    "id": "aug-2026-xephy-pre-qotd-chronology-correction-run11",
    "family": "AUGUST_REUNION_MAIN_HQ",
    "status": "integrated_verified",
    "source": "archive-miner/aug-2026-living-ensemble-hourly · Run08 Xephy chronology correction",
    "source_branch": "archive-miner/aug-2026-living-ensemble-hourly",
    "source_head": "fcc27ac7c22c79b77449e9202d8c97ec7f773da0",
    "source_files": [
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/checkpoint.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run08-site-candidates.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run08-findings.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run08-receipts.md"
    ],
    "receipt_ids": [
      "1537893209739366430",
      "1537892694867583108",
      "1537892742938763275"
    ],
    "mainReaderPathsChanged": [
      "src/lib/history-chronicle-overrides.ts"
    ],
    "wikiReaderPathsChanged": [],
    "main_reader_status": "integrated_verified",
    "wiki_reader_status": "already_present",
    "main_reader_commit": "673e2c05ce9f22b8d9c452bb4a576c85304362f7",
    "main_build_run_id": 46649250278,
    "main_build_job_id": 142648677468,
    "main_production_live_commit": "673e2c05ce9f22b8d9c452bb4a576c85304362f7",
    "main_build_result": "success; Astro build and verify:dist passed; 306 pages; 10,545 internal hrefs verified",
    "wiki_reader_commit": "236212483caa56ff7ddee16f07c657373a8e4531",
    "wiki_build_run_id": 46649116071,
    "wiki_pages_run_id": 46649116513,
    "wiki_pages_build_version": "236212483caa56ff7ddee16f07c657373a8e4531",
    "wiki_artifact_id": 15489166552,
    "notes": "The Main history chronicle had stale wording that made the QOTD retrieval burst sound like the cause of Xephy's return. It now says Xephy had already reached Mugen before the burst; QOTD is the room hearing the news, not the cause. Main Mugen and Xephy bios already had the correct chronology. WIKI Cast/dossier already had the correct spontaneous-return read, so no duplicate WIKI prose was added. The private DM screenshot remains backstage; no private DM text or image was published.",
    "files": []
  },
  {
    "id": "main-hq-nhou-snow-stripper-knowledge-image-2021",
    "family": "AUGUST_REUNION_MAIN_HQ",
    "status": "source_blocked_uninspected",
    "source": "archive-miner/main-hq-hourly · 2026-08-26 00:45 PDT site-candidate",
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172dfda4bb61b62e2514a8c6d4472600b2a77e6",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/checkpoint.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-0045.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-26-0045.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/receipt-delta-2026-08-26-0045.md"
    ],
    "receipt_ids": [
      "869759473806344202"
    ],
    "attachment_ids": [
      "869759472963301386"
    ],
    "media_filename": "image0-096e1fc2694c504d.jpg",
    "media_size_bytes": 5235058,
    "main_reader_paths_already_present": [
      "src/content/people/nhou.md",
      "src/content/people/snow.md"
    ],
    "wiki_reader_paths_already_present": [
      "src/data/dossier-snapshots/nhou.md",
      "src/data/dossier-snapshots/snow.md"
    ],
    "main_reader_status": "text_already_present_visual_blocked",
    "wiki_reader_status": "text_already_present_visual_blocked",
    "notes": "The text/tagging is already present on both surfaces. The exact attachment binary is absent from the accessible miner-branch intake; no image description, subject inference, or MADE BY/CAPTURED BY/FEATURING credit is permitted. Hold only the image; this does not block the text-safe candidate.",
    "files": []
  },
  {
    "id": "aug-2026-nobu-slide-into-dms-visual-run08",
    "family": "AUGUST_REUNION_MAIN_HQ",
    "status": "source_blocked_uninspected",
    "source": "archive-miner/aug-2026-living-ensemble-hourly · Run08 R8-02",
    "source_branch": "archive-miner/aug-2026-living-ensemble-hourly",
    "source_head": "fcc27ac7c22c79b77449e9202d8c97ec7f773da0",
    "source_files": [
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run08-site-candidates.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run08-findings.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run08-receipts.md"
    ],
    "receipt_ids": [
      "1537894329438445679",
      "1537894660113178644"
    ],
    "media_filename": "Screenshot_20260814_114402_Discord-3d82a402ab680c77.jpg",
    "main_reader_status": "text_context_already_present_visual_blocked",
    "wiki_reader_status": "text_context_already_present_visual_blocked",
    "notes": "Miner visually inspected the direct-message screenshot; the exact binary is not present in the accessible branch. Existing text context already carries the “slide to their DMs” reunion bit. Do not identify the featured person or infer maker/capturer; keep only the visual asset blocked.",
    "files": []
  },
  {
    "id": "aug-2026-anthos-clown-summons-visual-run03",
    "family": "AUGUST_REUNION_MAIN_HQ",
    "status": "source_blocked_uninspected",
    "source": "archive-miner/aug-2026-living-ensemble-hourly · Run03 media addendum / Run08 R8-03 cross-reference",
    "source_branch": "archive-miner/aug-2026-living-ensemble-hourly",
    "source_head": "fcc27ac7c22c79b77449e9202d8c97ec7f773da0",
    "source_files": [
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run03-media.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run03-site-candidates.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run03-findings.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run03-receipts.md"
    ],
    "receipt_ids": [],
    "media_filename": "Screenshot_20260814_122309_Discord-639427c8d08d83f6.jpg",
    "main_reader_status": "text_already_present_visual_blocked",
    "wiki_reader_status": "text_already_present_visual_blocked",
    "notes": "The miner inspected the screenshot, but the binary is absent from the accessible branch and no stable Discord message ID is visible. The text summons already appears in existing Mugen/WIKI material. The featured person is unidentified; do not infer maker, capturer, or featured identity. Keep only the visual asset blocked.",
    "files": []
  },
  {
    "id": "backroom-pass21-ghoulie-watermelon-mustard-cast-fold-run351",
    "status": "integrated_verified",
    "source": "archive-miner/backroom-deals-2026-08-24 · archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-21.md#July 2, 2021 watermelon + mustard tribunal; findings-pass-21.md; receipts-pass-21.md",
    "receipts": [
      "860706777889112075",
      "860707042544320523",
      "860707118825603082"
    ],
    "reason": "MAIN already carries Ghoulie's person-level reaction in src/content/people/baby-lyssa.md. The missing WIKI layer was the visible Cast narrative: the July 2 reaction, Google search, and eighteen-second jump to 'this is some colonizer shit' are now folded into the existing Petty Crimes section, with a structured dossier claim. No new Episode is warranted; this is a small person-level beat, not a separate multi-scene plot. No consumption, visual, maker, capturer, or featured-person claim is made.",
    "reader_paths": [
      "src/data/character-biographies-baby-lyssa.ts",
      "src/data/dossier-snapshots/baby-lyssa.md"
    ],
    "clearance": "PUBLIC",
    "classification": "reader_completeness_repair",
    "integratedOn": "2026-12-01",
    "files": [
      "src/data/character-biographies-baby-lyssa.ts",
      "src/data/dossier-snapshots/baby-lyssa.md"
    ],
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-21.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-21.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-21.md"
    ],
    "receipt_ids": [
      "860706777889112075",
      "860707042544320523",
      "860707118825603082"
    ],
    "wiki_reader_status": "integrated_verified",
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-baby-lyssa.ts",
      "src/data/dossier-snapshots/baby-lyssa.md"
    ],
    "publicRoutes": [
      "/characters/baby-lyssa/"
    ],
    "verified_at": "2026-12-01T13:07:30.382Z",
    "verified_reader_commit": "f5022530c4cd1b8006e228c3cfebf1e8cd27f7ef",
    "verified_build_run_id": 46652455546,
    "verified_build_job_id": 142659960825,
    "verified_pages_run_id": 46652456468,
    "verified_pages_deploy_job_id": 142660245780,
    "verified_pages_report_job_id": 142660437548,
    "verified_pages_build_version": "a6b1a331c9225f73c3221f3777e0ea5520aafc54",
    "verified_artifact_id": 15489904926,
    "verified_artifact_digest": "sha256:8dcad20d3e7e8277cc18781b567ec8035c8d533224bae63906c604307159046b",
    "verified_pages_preview": false,
    "verified_live_url": "https://bossmugen.github.io/underlords-wiki/",
    "verified_routes": [
      "/characters/baby-lyssa/"
    ],
    "verified_output_checks": [
      "Astro build, site graph audit, and built-output audit passed.",
      "Pages deploy job reported preview=false and Pages build version matched a6b1a331c9225f73c3221f3777e0ea5520aafc54.",
      "Downloaded Pages artifact 15489904926; characters/baby-lyssa/index.html contains the new watermelon-mustard / Google-search / colonizer-verdict paragraph."
    ],
    "notes": "undefined Verification: Astro build 46652455546/job 142659960825 succeeded; Pages run 46652456468 deploy job 142660245780 and report job 142660437548 succeeded, preview=false. Artifact 15489904926 (sha256:8dcad20d3e7e8277cc18781b567ec8035c8d533224bae63906c604307159046b) was unpacked and characters/baby-lyssa/index.html checked for the exact new paragraph. Three existing orphan-page warnings (Cen, Key, Torr) remain non-blocking; no audit errors."
  },
  {
    "id": "backroom-pass21-ren-watermelon-curiosity-run351",
    "family": "BACKROOM",
    "status": "integrated_verified",
    "source": "archive-miner/backroom-deals-2026-08-24 · archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-21.md; site-candidates-pass-21.md#The Watermelon-Mustard Tribunal; findings-pass-21.md; receipts-pass-21.md",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-21.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-21.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-21.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-21.md"
    ],
    "receipt_ids": [
      "860707618045296688"
    ],
    "files": [
      "src/data/character-biographies-ren.ts",
      "src/data/dossier-snapshots/ren.md"
    ],
    "publicRoutes": [
      "/characters/ren/"
    ],
    "mainReaderPathsChanged": [
      "src/content/people/ren.md"
    ],
    "main_reader_status": "integrated_verified",
    "wikiReaderPathsChanged": [
      "src/data/character-biographies-ren.ts",
      "src/data/dossier-snapshots/ren.md"
    ],
    "wiki_reader_status": "integrated_verified",
    "notes": "Ren/RV is confirmed as the same person by the current identity mapping. This folds her 'Is it bad I wanna try it' line into Petty Crimes on both surfaces and adds the structured dossier claim. The line is curiosity only, not proof she tried or ate watermelon with mustard. No new Episode is warranted; this is a tiny person-level food preference. Verification: MAIN commit 81d8249097d01814203e2ff41189f1afb65ad44a passed Cloudflare production run 46654276390/job 142666451660; exact live marker matched. WIKI commit 863537e87c50cc704f6e93dc6a6b0c496e349ed3 passed build 46654325656/job 142666587906 and Pages 46654325652 (deploy 142666848546, report 142667027959), preview=false. Artifact 15491981947 (sha256:4db9d8e9e6a3912cb6d8e12b4f8ef18a08a6efd3c7eda1e38d026b2c9e666d00) was unpacked; characters/ren/index.html contains the new paragraph.",
    "verified_at": "2026-12-01T13:17:28.183Z",
    "verified_reader_commit": "863537e87c50cc704f6e93dc6a6b0c496e349ed3",
    "verified_build_run_id": 46654325656,
    "verified_build_job_id": 142666587906,
    "verified_pages_run_id": 46654325652,
    "verified_pages_deploy_job_id": 142666848546,
    "verified_pages_report_job_id": 142667027959,
    "verified_pages_build_version": "863537e87c50cc704f6e93dc6a6b0c496e349ed3",
    "verified_artifact_id": 15491981947,
    "verified_artifact_digest": "sha256:4db9d8e9e6a3912cb6d8e12b4f8ef18a08a6efd3c7eda1e38d026b2c9e666d00",
    "verified_pages_preview": false,
    "verified_live_url": "https://bossmugen.github.io/underlords-wiki/",
    "verified_routes": [
      "/characters/ren/"
    ],
    "verified_output_checks": [
      "Astro build, site graph audit, and built-output audit passed.",
      "Pages deploy job reported preview=false and Pages build version matched 863537e87c50cc704f6e93dc6a6b0c496e349ed3.",
      "Downloaded Pages artifact 15491981947; characters/ren/index.html contains the Ren/RV 'Is it bad I wanna try it' Petty Crimes paragraph."
    ],
    "main_reader_commit": "81d8249097d01814203e2ff41189f1afb65ad44a",
    "main_production_run": 46654276390,
    "main_production_job": 142666451660,
    "main_live_url": "https://779b9e5e.underlords.pages.dev",
    "main_live_verification": "success_exact_master_build_deploy_live_marker"
  },
  {
    "family": "BACKROOM",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-21.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-21.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-21.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-21.md"
    ],
    "clearance": "PUBLIC",
    "classification": "person_first_cast_narrative_repair",
    "status": "integrated_verified",
    "wiki_reader_status": "integrated_verified",
    "main_reader_status": "existing_main_bio_verified_live_no_change",
    "main_live_commit": "81d8249097d01814203e2ff41189f1afb65ad44a",
    "main_production_run": 46654276390,
    "main_production_job": 142666451660,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "verified_at": "2026-12-01T13:43:32Z",
    "notes": "MAIN already carries the person-first scene and its current production commit contains the exact reader text. WIKI structured dossier claims already exist; the missing layer was the visible Cast narrative. No new Episode is warranted. Keep the Oct. 30 underlying charge unidentified; do not infer real age or image content. Verified on WIKI commit 44169b0ea20505ebfb84ec852f39dd84bdc2a25b; build 46656917397/job 142675778515; Pages 46656916713 deploy 142676200955/report 142676365149; preview=false; artifact 15492840761 inspected. Final reader-voice cleanup verified on WIKI commit c58e8d5f870fffb13561752732b247ce4e7e001a; build 46659222790/job 142683890151; Pages 46659222893/deploy 142684266029/report 142684427095; preview=false; artifact 15493492474 inspected. Removed source-note phrasing from Snow/Suzi visible prose; no new source claims.",
    "id": "backroom-pass21-snow-self-file-cast-run354",
    "source": "archive-miner/backroom-deals-2026-08-24 · site-candidates-pass-21.md#Snow preemptive self-shame exploit",
    "source_candidate_file": "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-21.md#Snow preemptive self-shame exploit",
    "source_receipt_ids": [
      "771866252250578945"
    ],
    "finding": "Snow's preemptive self-Wall post shows him treating the Wall like a game whose rules he can beat by filing his own embarrassment first. The existing Nov. 4 voice-chat countermeasure makes the contradiction funnier: sometimes he submits himself; sometimes he moves the good material out of screenshot range.",
    "files": [
      "src/data/character-biographies-snow.ts"
    ],
    "publicRoutes": [
      "/characters/snow/"
    ],
    "main_reader_paths": [
      "src/content/people/snow.md"
    ],
    "wikiReaderPathsChanged": [
      "src/data/character-biographies-snow.ts"
    ],
    "verified_reader_commit": "c58e8d5f870fffb13561752732b247ce4e7e001a",
    "verified_build_run_id": 46659222790,
    "verified_build_job_id": 142683890151,
    "verified_pages_run_id": 46659222893,
    "verified_pages_deploy_job_id": 142684266029,
    "verified_pages_report_job_id": 142684427095,
    "verified_pages_build_version": "c58e8d5f870fffb13561752732b247ce4e7e001a",
    "verified_artifact_id": 15493492474,
    "verified_artifact_digest": "sha256:b5af12f7cc27b916e9f0f2d1841d55f409c0e64f4c5ff9bff67c1fb069423da5",
    "verified_pages_preview": false,
    "verified_live_url": "https://bossmugen.github.io/underlords-wiki/",
    "verified_output_checks": [
      "Astro build, audit:site, and audit:built passed: 668 HTML files and 27,074 internal references.",
      "Pages deploy succeeded with preview=false and exact Pages build version c58e8d5f870fffb13561752732b247ce4e7e001a.",
      "Artifact 15493492474 inspected: Snow/Ren pages contain the self-filing and Fountain-of-Youth story without archive-report caveats.",
      "Artifact 15493492474 inspected: Tofu/Suzi pages contain their person-first watermelon verdict/defense; no video content is described."
    ],
    "verified_routes": [
      "/characters/snow/"
    ]
  },
  {
    "family": "BACKROOM",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-21.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-21.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-21.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-21.md"
    ],
    "clearance": "PUBLIC",
    "classification": "person_first_cast_narrative_repair",
    "status": "integrated_verified",
    "wiki_reader_status": "integrated_verified",
    "main_reader_status": "existing_main_bio_verified_live_no_change",
    "main_live_commit": "81d8249097d01814203e2ff41189f1afb65ad44a",
    "main_production_run": 46654276390,
    "main_production_job": 142666451660,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "verified_at": "2026-12-01T13:43:32Z",
    "notes": "MAIN already carries the person-first scene and its current production commit contains the exact reader text. WIKI structured dossier claims already exist; the missing layer was the visible Cast narrative. No new Episode is warranted. Keep the Oct. 30 underlying charge unidentified; do not infer real age or image content. Verified on WIKI commit 44169b0ea20505ebfb84ec852f39dd84bdc2a25b; build 46656917397/job 142675778515; Pages 46656916713 deploy 142676200955/report 142676365149; preview=false; artifact 15492840761 inspected. Final reader-voice cleanup verified on WIKI commit c58e8d5f870fffb13561752732b247ce4e7e001a; build 46659222790/job 142683890151; Pages 46659222893/deploy 142684266029/report 142684427095; preview=false; artifact 15493492474 inspected. Removed source-note phrasing from Snow/Suzi visible prose; no new source claims.",
    "id": "backroom-pass21-snow-fountain-of-youth-cast-run354",
    "source": "archive-miner/backroom-deals-2026-08-24 · site-candidates-pass-21.md#Snow-old → Fountain-of-Youth mutation",
    "source_candidate_file": "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-21.md#Snow-old → Fountain-of-Youth mutation",
    "source_receipt_ids": [
      "1094846260021842022",
      "1094846569993478155",
      "1094851890057068556"
    ],
    "finding": "The old-man joke acquires a supernatural supply chain: Nobu calls Ren a child, Kiro crowns RV the Fountain of Youth, and Moon blames Snow for handing it over. The Cast pages now tell the same joke from Snow's mock responsibility and Ren's unexpected promotion.",
    "files": [
      "src/data/character-biographies-snow.ts",
      "src/data/character-biographies-ren.ts"
    ],
    "publicRoutes": [
      "/characters/snow/",
      "/characters/ren/"
    ],
    "main_reader_paths": [
      "src/content/people/snow.md",
      "src/content/people/ren.md"
    ],
    "wikiReaderPathsChanged": [
      "src/data/character-biographies-snow.ts",
      "src/data/character-biographies-ren.ts"
    ],
    "verified_reader_commit": "c58e8d5f870fffb13561752732b247ce4e7e001a",
    "verified_build_run_id": 46659222790,
    "verified_build_job_id": 142683890151,
    "verified_pages_run_id": 46659222893,
    "verified_pages_deploy_job_id": 142684266029,
    "verified_pages_report_job_id": 142684427095,
    "verified_pages_build_version": "c58e8d5f870fffb13561752732b247ce4e7e001a",
    "verified_artifact_id": 15493492474,
    "verified_artifact_digest": "sha256:b5af12f7cc27b916e9f0f2d1841d55f409c0e64f4c5ff9bff67c1fb069423da5",
    "verified_pages_preview": false,
    "verified_live_url": "https://bossmugen.github.io/underlords-wiki/",
    "verified_output_checks": [
      "Astro build, audit:site, and audit:built passed: 668 HTML files and 27,074 internal references.",
      "Pages deploy succeeded with preview=false and exact Pages build version c58e8d5f870fffb13561752732b247ce4e7e001a.",
      "Artifact 15493492474 inspected: Snow/Ren pages contain the self-filing and Fountain-of-Youth story without archive-report caveats.",
      "Artifact 15493492474 inspected: Tofu/Suzi pages contain their person-first watermelon verdict/defense; no video content is described."
    ],
    "verified_routes": [
      "/characters/snow/",
      "/characters/ren/"
    ]
  },
  {
    "id": "backroom-pass21-watermelon-mustard-tofu-suzi-cast-fold-run354",
    "family": "BACKROOM",
    "status": "integrated_verified",
    "source": "archive-miner/backroom-deals-2026-08-24 · site-candidates-pass-21.md#The Watermelon-Mustard Tribunal",
    "source_candidate_file": "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-21.md#The Watermelon-Mustard Tribunal",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-21.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-21.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-21.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-21.md"
    ],
    "source_receipt_ids": [
      "860706792131264534",
      "860707527230357514",
      "860707042544320523",
      "860707128837537853"
    ],
    "receipt_ids": [
      "860706792131264534",
      "860707527230357514",
      "860707042544320523",
      "860707128837537853"
    ],
    "finding": "Tofu's watermelon verdict and Suzi's defense of the fruit are now folded into their own person-first Cast narratives. Tofu skips the mustard question and prosecutes watermelon itself; Suzi supplies the viral-reference context and refuses the slander. This is food-opinion/person texture, not proof anyone ate the combination.",
    "files": [
      "src/data/character-biographies-tofu.ts",
      "src/data/character-biographies-suzimasu.ts"
    ],
    "publicRoutes": [
      "/characters/tofu/",
      "/characters/suzimasu/"
    ],
    "mainReaderPathsChanged": [
      "src/content/people/tofu.md",
      "src/content/people/suzimasu.md"
    ],
    "main_reader_status": "existing_main_bio_verified_live_no_change",
    "main_live_commit": "81d8249097d01814203e2ff41189f1afb65ad44a",
    "main_production_run": 46654276390,
    "main_production_job": 142666451660,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "wikiReaderPathsChanged": [
      "src/data/character-biographies-tofu.ts",
      "src/data/character-biographies-suzimasu.ts"
    ],
    "wikiExistingDossierPaths": [
      "src/data/dossier-snapshots/tofu.md",
      "src/data/dossier-snapshots/suzimasu.md"
    ],
    "wiki_reader_status": "integrated_verified",
    "classification": "person_first_cast_narrative_repair",
    "clearance": "PUBLIC",
    "notes": "MAIN already carries the food scene in both person pages. WIKI structured dossier claims already exist for Tofu and Suzi; the missing layer was their visible Cast narrative. Baby Lyssa's Cast scene and Ren's curiosity are already integrated; Woohyuk's sweet-water line is already in his WIKI dossier/Cast; Anthos' `he ATE` referent remains unresolved. No new Episode. Do not claim anyone ate watermelon with mustard; do not describe the uninspected Suzi video. Verified on WIKI commit 41dfd9540c3def98b0f594294a852195f75e4fd7; build 46657815428/job 142678931392; Pages 46657817013/deploy 142679320636/report 142679494619; preview=false; artifact 15494020505 inspected. Final reader-voice cleanup verified on WIKI commit c58e8d5f870fffb13561752732b247ce4e7e001a; build 46659222790/job 142683890151; Pages 46659222893/deploy 142684266029/report 142684427095; preview=false; artifact 15493492474 inspected. Removed source-note phrasing from Snow/Suzi visible prose; no new source claims.",
    "verified_at": "2026-12-01T13:43:32Z",
    "verified_reader_commit": "c58e8d5f870fffb13561752732b247ce4e7e001a",
    "verified_build_run_id": 46659222790,
    "verified_build_job_id": 142683890151,
    "verified_pages_run_id": 46659222893,
    "verified_pages_deploy_job_id": 142684266029,
    "verified_pages_report_job_id": 142684427095,
    "verified_pages_build_version": "c58e8d5f870fffb13561752732b247ce4e7e001a",
    "verified_artifact_id": 15493492474,
    "verified_artifact_digest": "sha256:b5af12f7cc27b916e9f0f2d1841d55f409c0e64f4c5ff9bff67c1fb069423da5",
    "verified_pages_preview": false,
    "verified_live_url": "https://bossmugen.github.io/underlords-wiki/",
    "verified_routes": [
      "/characters/tofu/",
      "/characters/suzimasu/"
    ],
    "verified_output_checks": [
      "Astro build, audit:site, and audit:built passed: 668 HTML files and 27,074 internal references.",
      "Pages deploy succeeded with preview=false and exact Pages build version c58e8d5f870fffb13561752732b247ce4e7e001a.",
      "Artifact 15493492474 inspected: Snow/Ren pages contain the self-filing and Fountain-of-Youth story without archive-report caveats.",
      "Artifact 15493492474 inspected: Tofu/Suzi pages contain their person-first watermelon verdict/defense; no video content is described."
    ]
  },
  {
    "id": "photo-rose-festival-return-cross-branch-run356",
    "family": "PHOTO_SUBMISSIONS",
    "classification": "person_first_cast_history_fold_and_structured_dossier_claim",
    "finding": "Rose's September 16, 2021 image-only FESTIVAL entry adds a second Photo Submissions appearance after her August POPSTAR caption named Aizzy on the ferris wheel; the attachment remains undescribed.",
    "source": "archive-miner/birthdays-pr-vc-deep-2026-08-24-2325 · archive-intake/birthdays-pr-vc-concurrent-mining-2026-08-19/media-2026-09-13-1008-darkasrai-festival-submission.md; timeline-2026-09-13-1008-darkasrai-rose-return.md",
    "source_branch": "archive-miner/birthdays-pr-vc-deep-2026-08-24-2325",
    "source_head": "e626131d172a6beaa297e68416403ae56abd20d8",
    "source_files": [
      "archive-intake/birthdays-pr-vc-concurrent-mining-2026-08-19/checkpoint-2026-09-13-1008-darkasrai-rose-return.md",
      "archive-intake/birthdays-pr-vc-concurrent-mining-2026-08-19/site-candidates-2026-09-04-1301-darkasrai.md",
      "archive-intake/birthdays-pr-vc-concurrent-mining-2026-08-19/deep-findings-2026-09-04-1301-darkasrai-rose-return.md",
      "archive-intake/birthdays-pr-vc-concurrent-mining-2026-08-19/deep-receipts-2026-09-04-1301-darkasrai-rose-return.md",
      "archive-intake/birthdays-pr-vc-concurrent-mining-2026-08-19/media-2026-09-13-1008-darkasrai-festival-submission.md",
      "archive-intake/birthdays-pr-vc-concurrent-mining-2026-08-19/timeline-2026-09-13-1008-darkasrai-rose-return.md"
    ],
    "source_candidate": "media-2026-09-13-1008-darkasrai-festival-submission.md + timeline-2026-09-13-1008-darkasrai-rose-return.md",
    "source_receipt_ids": [
      "888233833135226880",
      "887986397166841906"
    ],
    "source_receipt_ids_note": "888233833135226880 is Rose's image-only post; 887986397166841906 is the announcement defining the September 13–20 FESTIVAL window.",
    "source_receipt_conflicts": [],
    "source_timestamp_notes": [
      "2021-09-16 18:24:08 — Rose posts an image-only FESTIVAL entry; no caption.",
      "The submission window is announced as September 13–20 in receipt 887986397166841906."
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/rose/"
    ],
    "files": [
      "src/data/character-bios-archive.ts",
      "src/data/dossier-snapshots/rose.md"
    ],
    "mainReaderPathsChanged": [
      "src/content/people/rose.md",
      "src/lib/rose-archive-receipts.ts"
    ],
    "main_reader_status": "integrated_verified",
    "main_reader_commit": "dfd204e2f7150a084190c4254bc1b809494107c0",
    "main_live_commit": "dfd204e2f7150a084190c4254bc1b809494107c0",
    "main_workflow_run": 46665112450,
    "main_workflow_job": 142704819668,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "main_live_url": "https://underlords.pages.dev/people/rose/",
    "wiki_reader_status": "integrated_verified",
    "wiki_reader_paths_changed": [
      "src/data/character-bios-archive.ts",
      "src/data/dossier-snapshots/rose.md"
    ],
    "wiki_reader_commit": "5bc51c889bc462c202cc821b668e26b0447e0d8d",
    "wiki_build_run": 46665118609,
    "wiki_build_job": 142704842255,
    "wiki_pages_run": 46665119208,
    "wiki_pages_build_job": 142704845762,
    "wiki_pages_deploy_job": 142705171394,
    "wiki_pages_report_job": 142705337565,
    "wiki_pages_build_version": "5bc51c889bc462c202cc821b668e26b0447e0d8d",
    "wiki_pages_artifact_id": 15496905234,
    "wiki_pages_artifact_digest": "sha256:f4114f4df6021a1564d2887e90290ede06024f1e9c9efaec3c04bf106b5b1694",
    "wiki_pages_preview": false,
    "wiki_built_output_verified": true,
    "wiki_built_html_path": "characters/rose/index.html",
    "wiki_built_html_count": 668,
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/characters/rose/",
    "wiki_live_verification": "success_exact_pages_build_version_and_built_artifact_content",
    "verifiedAt": "2026-12-01T14:15:24Z",
    "notes": "MAIN uses a richer person-first story and a source receipt; WIKI uses a Cast-history fold and structured dossier claim. The existing Aizzy ferris-wheel Episode is retained; no standalone Episode was added. The September 16 attachment remains uninspected and is POSTED BY Rose only. This is one cross-branch Photo Submissions publication item, not a Birthday/PR/VC family takeover and not Photo-family closure."
  },
  {
    "id": "photo-sye-cast-person-first-voice-rewrite-run360",
    "status": "integrated_verified",
    "source": "archive-miner-photo-submissions-2021 · archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-26-1445-sye-new-year-frontstage-backstage.md; receipt 796514531010019328",
    "files": [
      "src/data/character-biographies-sye.ts",
      "src/data/character-bios-officers-deep.ts"
    ],
    "readerPaths": [
      "/characters/sye"
    ],
    "notes": "WIKI-only Cast voice repair to an already accepted Photo Submissions scene, not a new A/B finding. The visible biography now treats Sye as a person first: dry delivery, exact standards, shared Saber work, room-routing that Ren carries forward, practical care, cooking, the communal doodle, Rummy surprise, and the 2026 reunion correction. The separate structured dossier now uses thematic reference beats and a real Petty Crimes list; the rendered route has exactly one Petty Crimes heading. Removed visible archive-narrator / anti-fanon prose from the Cast bio. MAIN /people/sye already carried the accepted New Year Photoshoot and Example Photos story and Petty Crimes; no MAIN reader prose was duplicated. Existing WIKI dossier claims/antiFanon and Episode/quote structures remain the reference layer. No new Episode, no image description, and no MADE BY / CAPTURED BY / FEATURING credit. Reader commits: 2aad2c6bb4c27414670e7baf00fda434b5854c0d (narrative), 3464f0f8f5820922714ca91d100e63472767dda6 (avoid duplicate Petty Crimes heading), 5abdd1f93666d6304aad321a49a1c905046e3618 (structured Cast dossier repair). Final current WIKI main 5116e3ecc1040198cea57f88df551e00c201a5fa includes the concurrent Anayss/Rummy Cast commit without losing these changes. Astro build 46671003348/job 142725877650 SUCCESS: 668 HTML pages and 27,074 internal references; three pre-existing orphan warnings remain for /characters/cen, /characters/key, /characters/torr. GitHub Pages run 46671003401, deploy job 142726351700, report job 142726557605 SUCCESS; preview=false; exact pages_build_version 5116e3ecc1040198cea57f88df551e00c201a5fa. Artifact 15500292259 (sha256 2e8872b7f62d804bba93e5b92eeed758235d4b91015ff18809787f2f94098476) inspected: /characters/sye contains the new person-first narrative, one Petty Crimes section, and none of the old visible archive-caveat phrases."
  },
  {
    "id": "backroom-pass25-tofu-stalker-cast-fold-run358",
    "family": "BACKROOM",
    "finding": "Tofu's June 26, 2021 STALKER caption, “Breaking Raja logic for this pic,” is folded into her existing Cast biography. MAIN already carried the person-level scene; WIKI's structured dossier already had it, but the visible Cast narrative did not.",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_candidate_file": "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-25.md#STALKER / Tofu — Breaking Raja logic for this pic",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-24.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-25.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-25.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-25.md"
    ],
    "source_receipt_ids": [
      "858525835572281363"
    ],
    "source_attachment_ids": [
      "858525835145510912"
    ],
    "status": "integrated_verified",
    "integrated_date": "2026-12-01",
    "clearance": "PUBLIC",
    "public_routes": [
      "/characters/tofu/"
    ],
    "main_reader_paths": [
      "src/content/people/tofu.md"
    ],
    "main_reader_status": "already_reader_covered",
    "main_live_commit": "9043848eca03ca0c1782d09b4af79d52f8b76c00",
    "main_production_run": 46672879214,
    "main_production_job": 142732637804,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "wiki_existing_reader_paths": [
      "src/data/dossier-snapshots/tofu.md"
    ],
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-tofu.ts"
    ],
    "wiki_reader_commit": "d3c3ab887b9a17338f88315832ba1c084305836f",
    "wiki_first_verified_deployed_commit": "7847828ff33c2f245e161b4908564370fa670a97",
    "wiki_first_build_run": 46670133136,
    "wiki_first_pages_run": 46670133156,
    "wiki_first_artifact_id": 15498949001,
    "wiki_first_artifact_digest": "sha256:633ee92da7187126690ee9dcac6a2b5721302a4bcc1216ecf47e347feac3cb93",
    "wiki_current_deployed_commit": "c607288a91038557e6d4d778250addf34a56864e",
    "wiki_current_build_run": 46671562737,
    "wiki_current_build_job": 142728018042,
    "wiki_current_pages_run": 46671562877,
    "wiki_current_deploy_job": 142728377956,
    "wiki_current_report_job": 142728574771,
    "wiki_current_pages_build_version": "c607288a91038557e6d4d778250addf34a56864e",
    "wiki_current_artifact_id": 15499634490,
    "wiki_current_artifact_digest": "sha256:4fe3916926b566a72f8e50e3e98ed58e567858380d46894566ed3e5ffd8af5ec",
    "wiki_pages_preview": false,
    "wiki_built_output_paths": [
      "characters/tofu/index.html"
    ],
    "wiki_built_output_verified": true,
    "media_status": "source_blocked_uninspected",
    "verified_at": "2026-12-01T14:56:00Z",
    "note": "WIKI-only Cast narrative-completeness repair. The MAIN person page and WIKI structured dossier already contained the caption; the active Cast narrative did not. Folded into the existing June–July 2021 section before the WALTZ callback. Current production artifact c607 includes the paragraph. Attachment 858525835145510912 remains uninspected; no visual description or maker/capturer/featured-person credit. No new Episode or duplicate dossier.",
    "files": [
      "src/data/character-biographies-tofu.ts"
    ]
  },
  {
    "id": "backroom-pass27-wall-self-filing-bridge-run358",
    "family": "BACKROOM",
    "finding": "Mugen's July 7, 2021 line, `Yall can just talk here and we won't even need ss`, is the missing midpoint between screenshot-based Wall intake and Ghoulie/Panda posting their own conversation directly in the room.",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_candidate_file": "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-27.md#Wall process — direct self-filing moves earlier",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-27.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-27.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-27.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-27.md"
    ],
    "source_receipt_ids": [
      "862450501617582110"
    ],
    "status": "integrated_verified",
    "integrated_date": "2026-12-01",
    "clearance": "PUBLIC",
    "public_routes": [
      "/episodes/kitchen-evidence-room/"
    ],
    "main_reader_paths": [
      "src/content/records-channels.json",
      "src/content/people/baby-lyssa.md"
    ],
    "main_reader_commit": "9043848eca03ca0c1782d09b4af79d52f8b76c00",
    "main_live_commit": "9043848eca03ca0c1782d09b4af79d52f8b76c00",
    "main_production_run": 46672879214,
    "main_production_job": 142732637804,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "main_live_url": "https://9303a437.underlords.pages.dev",
    "wiki_reader_status": "already_integrated_verified",
    "wiki_existing_reader_paths": [
      "src/data/integrator-episodes-wall-20260828.ts"
    ],
    "wiki_existing_episode_slug": "kitchen-evidence-room",
    "wiki_deployed_commit": "c607288a91038557e6d4d778250addf34a56864e",
    "wiki_build_run": 46671562737,
    "wiki_build_job": 142728018042,
    "wiki_pages_run": 46671562877,
    "wiki_deploy_job": 142728377956,
    "wiki_report_job": 142728574771,
    "wiki_pages_build_version": "c607288a91038557e6d4d778250addf34a56864e",
    "wiki_pages_preview": false,
    "wiki_artifact_id": 15499634490,
    "wiki_artifact_digest": "sha256:4fe3916926b566a72f8e50e3e98ed58e567858380d46894566ed3e5ffd8af5ec",
    "wiki_built_output_paths": [
      "episodes/kitchen-evidence-room/index.html"
    ],
    "wiki_built_output_verified": true,
    "verified_at": "2026-12-01T14:56:00Z",
    "note": "No WIKI reader edit: the existing kitchen-evidence-room Episode already contains Mugen's July 7 quote, and the c607 Pages artifact contains it. MAIN now uses the same source differently: channel history explains the process shift, while Baby Lyssa's bio folds it into the later self-filing arc. No image, relationship, or joke-role inference.",
    "files": [
      "src/data/integrator-episodes-wall-20260828.ts"
    ]
  },
  {
    "id": "backroom-pass28-illien-cast-narrative-repair-run361",
    "family": "BACKROOM",
    "finding": "Illien's August 15 quote-credit exchange and October 1 UL greetings sequence are folded into his visible Cast biography. MAIN already carried the person-first scenes; WIKI's structured dossier already held the claims and episode, but the Cast narrative did not.",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_candidate_file": "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-28.md#Illien person page — bot-action taxonomy / Mugen goodnight; #Illien/Mugen tiny quote artifact",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-28.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-28.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-28.md"
    ],
    "source_receipt_ids": [
      "744241914680836166",
      "744241970842566756",
      "761271525193154561",
      "761271553807089686",
      "761273441553875025",
      "761274177508212766",
      "761274227423969341",
      "761275885822148649"
    ],
    "status": "integrated_verified",
    "integrated_date": "2026-12-01",
    "clearance": "PUBLIC",
    "public_routes": [
      "/characters/illien/"
    ],
    "files": [
      "src/data/character-biographies-illien.ts"
    ],
    "main_reader_paths": [
      "src/content/people/illien.md"
    ],
    "main_reader_status": "already_reader_covered",
    "main_live_commit": "9043848eca03ca0c1782d09b4af79d52f8b76c00",
    "main_production_run": 46672879214,
    "main_production_job": 142732637804,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-illien.ts"
    ],
    "wiki_reader_commit": "cb926fbfaa1fe5f0777eb525f11fd90cfbfe63fd",
    "wiki_initial_build_run": 46675097014,
    "wiki_initial_build_job": 142740626702,
    "wiki_initial_pages_run": 46675097122,
    "wiki_initial_pages_build_job": 142740629929,
    "wiki_initial_build_result": "failed_audit_site_two_preexisting_ledger_rows_missing_files; fixed in this ledger commit",
    "notes": "MAIN already has the quote-credit and UL greetings material in Illien's person-first page; the current master blob matches the exact MAIN live reader commit 9043848eca03ca0c1782d09b4af79d52f8b76c00 (Cloudflare run 46672879214/job 142732637804). WIKI's structured dossier already had the quote and UL greetings claim/Episode, so this is a Cast narrative completeness repair only. WIKI reader commit cb926fbfaa1fe5f0777eb525f11fd90cfbfe63fd plus ledger schema repair 533301b71b10e28f57c276b76e0555788c0fd155 and final reader polish commit f158d6ac49c4883f8d432f49ddbfe3e8ce6e282e are deployed. Build 46675441586/job 142741874082 SUCCESS: 668 pages, 27,074 internal references. Pages 46675441308: build job 142742063706 SUCCESS, deploy job 142742404819 SUCCESS, report job 142742606719 SUCCESS; preview=false; exact pages_build_version f158d6ac49c4883f8d432f49ddbfe3e8ce6e282e. Artifact 15503145412 digest sha256:421381aa6d8c242cb651e68a8e640086534e712e8f4b2cb7c0ddfaeaae120f5d inspected; characters/illien/index.html contains the August quote-credit exchange, UL greetings, bite correction, and goodnight group hug. Initial build 46675097014 failed only because two pre-existing ledger rows lacked required files arrays; Tofu and Pass27 rows were repaired, and the next current-head build passed. No new Episode or duplicate dossier. The Eli commands are pretend social gestures; the August quote is not a formal UL motto.",
    "wiki_reader_current_commit": "f158d6ac49c4883f8d432f49ddbfe3e8ce6e282e",
    "wiki_deployed_commit": "f158d6ac49c4883f8d432f49ddbfe3e8ce6e282e",
    "wiki_build_run": 46675441586,
    "wiki_build_job": 142741874082,
    "wiki_pages_run": 46675441308,
    "wiki_deploy_job": 142742404819,
    "wiki_report_job": 142742606719,
    "wiki_pages_build_version": "f158d6ac49c4883f8d432f49ddbfe3e8ce6e282e",
    "wiki_pages_artifact_id": 15503145412,
    "wiki_pages_artifact_digest": "sha256:421381aa6d8c242cb651e68a8e640086534e712e8f4b2cb7c0ddfaeaae120f5d",
    "wiki_pages_preview": false,
    "wiki_built_output_paths": [
      "characters/illien/index.html"
    ],
    "wiki_built_output_verified": true,
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/",
    "verified_at": "2026-12-01T15:09:11Z"
  },
  {
    "id": "photo-yochan9-scary-episode-run362",
    "family": "PHOTO_SUBMISSIONS",
    "classification": "wiki_episode_and_cast_quote_completeness_repair",
    "finding": "The accepted YｏＣｈａｎ9 Scary entry was already visible in MAIN and in the WIKI structured Episode/dossier, but the active WIKI Cast route fell back to generic compact-page copy. Added a person-first Cast narrative that folds the school-related exit / open-door wording and the later one-emoji SCARY return into the existing profile; no new Episode or A/B claim.",
    "source": "archive-miner-photo-submissions-2021:archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-25-1245-yochan9-scary-eyes.md",
    "source_candidate_file": "site-candidate-2026-08-25-1245-yochan9-scary-eyes.md",
    "source_receipt_ids": [
      "900068070364684408",
      "900196282289774612"
    ],
    "receipt_ids": [
      "900068070364684408",
      "900196282289774612"
    ],
    "media_attachment_ids": [
      "900196281803231272"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/yochan9/",
      "/episodes/yochan9-scary-eyes-2021/"
    ],
    "files": [
      "src/data/cast-run1618-photo-submissions-yochan9.ts",
      "src/data/integrator-episodes-run362-photo-yochan9.ts",
      "src/data/character-biographies-photo-submissions-quiet-profiles.ts",
      "src/data/character-page-data.ts"
    ],
    "main_status": "already_reader_covered_no_change",
    "main_reader_paths": [
      "src/content/people/yochan9.md"
    ],
    "main_reader_live_commit": "72d6d85972b2f0b6edd0d3781c043da1da0eb4a0",
    "main_workflow_run": 46676404286,
    "main_workflow_job": 142745362534,
    "main_live_verification": "success_exact_live_marker_on_existing_reader",
    "wiki_status": "integrated_verified",
    "wiki_reader_paths_changed": [
      "src/data/cast-run1618-photo-submissions-yochan9.ts",
      "src/data/integrator-episodes-run362-photo-yochan9.ts"
    ],
    "wiki_reader_commit": "6364cbb99342a39a78f94f528b3e8dee3d08c80e",
    "wiki_build_run": 46681480514,
    "wiki_build_job": 142763745460,
    "wiki_pages_run": 46681480284,
    "wiki_pages_build_job": 142763874415,
    "wiki_pages_deploy_job": 142764221695,
    "wiki_pages_report_job": 142764404238,
    "wiki_pages_preview": false,
    "wiki_pages_build_version": "6364cbb99342a39a78f94f528b3e8dee3d08c80e",
    "wiki_pages_artifact_id": 15503729575,
    "wiki_pages_artifact_sha256": "sha256:2db928827183275e6a25ad00a7970249b98be1c11ec17f653e13db7569441d55",
    "wiki_built_output_verified": true,
    "wiki_built_output_paths": [
      "characters/yochan9/index.html",
      "episodes/yochan9-scary-eyes-2021/index.html"
    ],
    "wiki_built_output_contains": [
      "YｏＣｈａｎ9 Looked. The Ghosts Danced.",
      "👀",
      "GhostDance",
      "/episodes/yochan9-scary-eyes-2021"
    ],
    "wiki_live_verification": "success_wiki_build_and_pages_deploy_on_exact_main_head",
    "live_url": "https://bossmugen.github.io/underlords-wiki/characters/yochan9/",
    "verifiedAt": "2026-12-02T11:14:34Z",
    "runNumber": 362,
    "visible_route_delta": true,
    "note": "The Scary prompt, caption, and reaction count are grounded in the candidate receipts. The image remains uninspected; no composition, lighting, subject, maker, photographer, or featured-person claim was added. Eleven GhostDance reactions are not a result or ranking. MAIN already carried the person-first scene; WIKI uses a structured Episode and quote rather than mirroring MAIN prose. The Photo family remains pending_publication: two aggregate handoffs are open and the accepted A/B remainder is unknown_not_certified_not_zero.",
    "readerPaths": [
      "src/data/character-biographies-photo-submissions-quiet-profiles.ts#yochan9",
      "src/data/character-page-data.ts#narrativeRequired",
      "src/data/cast-run1618-photo-submissions-yochan9.ts"
    ],
    "wikiReaderCommit": "526ea365c9853c11d01ff2d52af65e79e1a80ee3",
    "wikiBuildRun": 46869063710,
    "wikiBuildJob": 143418085573,
    "wikiBuildStatus": "success",
    "wikiPagesRun": 46869063779,
    "wikiPagesBuildJob": 143418085555,
    "wikiPagesDeployJob": 143418405540,
    "wikiPagesReportJob": 143418617738,
    "wikiPagesArtifactId": 15596887989,
    "wikiPagesArtifactDigest": "sha256:acfe0485c13228aabdd5ff1e9ca86fe3e82b74f80fd7d847220a487f718d0c93",
    "wikiPagesBuildVersion": "526ea365c9853c11d01ff2d52af65e79e1a80ee3",
    "wikiPagesPreview": false,
    "wikiBuiltPages": 670,
    "wikiBuiltInternalReferences": 27297,
    "wikiBuiltOutputVerified": true,
    "wikiVerifiedOutputPaths": [
      "characters/yochan9/index.html"
    ],
    "notes": "\nRun433 2026-12-02T11:14Z: WIKI Cast route /characters/yochan9/ had only the generic `page is deliberately compact` fallback despite an existing structured Episode and source dossier. Added a person-first narrative in the active photoQuietProfiles module, required it in character-page-data.ts, and rewrote the Cast logline to foreground Mugen's `for now` / open-door wording and Yochan9's later SCARY return. MAIN /people/yochan9 already carried the person-first scene, so no MAIN prose was duplicated. Reader commit 526ea365c9853c11d01ff2d52af65e79e1a80ee3 passed Astro build 46869063710/job 143418085573 and GitHub Pages deploy 46869063779 (deploy job 143418405540, report job 143418617738; preview=false; exact pages_build_version). Artifact 15596887989 SHA-256 acfe0485c13228aabdd5ff1e9ca86fe3e82b74f80fd7d847220a487f718d0c93 was extracted: 670 HTML pages / 27,297 internal references; characters/yochan9/index.html contains THE DOOR STAYED OPEN and Petty Crimes, and no longer contains the generic short-version placeholder. First attempt 61e636b36c1203839178f2c310ee47a62ade28da failed at the Vite transform because of a missing comma after the preceding Ten entry; corrected in 526ea365c9853c11d01ff2d52af65e79e1a80ee3 before publication. This is a Cast-copy completion only; Photo aggregate remains pending_publication with two handoffs open and accepted A/B remainder unknown_not_certified_not_zero. No Photo consumed SHA advance."
  },
  {
    "family": "BACKROOM",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "status": "integrated_verified",
    "integrated_date": "2026-12-01",
    "clearance": "PUBLIC",
    "main_reader_status": "already_reader_covered",
    "main_live_commit": "72d6d85972b2f0b6edd0d3781c043da1da0eb4a0",
    "main_production_run": 46676404286,
    "main_production_job": 142745362534,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "wiki_reader_commit": "f6a939b3536bedaed41c53f4a250e7f7f1809aea",
    "wiki_reader_build_run": 46682636076,
    "wiki_reader_build_job": 142767922670,
    "wiki_reader_pages_run": 46682636015,
    "wiki_reader_pages_build_job": 142767922148,
    "wiki_reader_pages_deploy_job": 142768358953,
    "wiki_reader_pages_report_job": 142768539864,
    "wiki_deployed_commit": "346a88526fb2a3c65a554814205d00ccbc21b4bd",
    "wiki_current_live_commit": "346a88526fb2a3c65a554814205d00ccbc21b4bd",
    "wiki_current_live_build_run": 46683728804,
    "wiki_current_live_build_job": 142771816022,
    "wiki_current_live_pages_run": 46683728733,
    "wiki_current_live_pages_build_job": 142771817106,
    "wiki_current_live_deploy_job": 142772231852,
    "wiki_current_live_report_job": 142772411824,
    "wiki_current_live_build_version": "346a88526fb2a3c65a554814205d00ccbc21b4bd",
    "wiki_current_live_artifact_id": 15508230367,
    "wiki_current_live_artifact_digest": "sha256:732e400931737fefb85405d287df94e3e47def24a691a793b073bde6fde6e90e",
    "wiki_current_live_preview": false,
    "wiki_current_live_url": "https://bossmugen.github.io/underlords-wiki/",
    "wiki_built_output_verified": true,
    "verified_at": "2026-12-01T15:50:25Z",
    "id": "backroom-pass29-bee-movie-anthos-cast-repair-run363",
    "finding": "Anthos's Bee Movie script drop and six-day antenna callback are folded into her Cast biography; the existing Episode logline is cleaned of visible source/caveat prose.",
    "source_candidate_file": "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-29.md#The Bee Movie script became a Sota-specific callback within six days",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/manifest.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-29.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-29.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-29.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-29.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/rabbit-holes-pass-29.md"
    ],
    "source_receipt_ids": [
      "756637602995503224",
      "756637608200896617",
      "756637634666823771",
      "756637649938153505",
      "756639925373239378",
      "756639945078210611",
      "758717478691274804",
      "758717489743396904"
    ],
    "public_routes": [
      "/characters/anthos/",
      "/episodes/bee-movie-sota-antennae-2020/"
    ],
    "files": [
      "src/data/character-biographies-anthos.ts",
      "src/data/integrator-episodes.ts"
    ],
    "main_reader_paths": [
      "src/content/people/anthos.md"
    ],
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-anthos.ts",
      "src/data/integrator-episodes.ts"
    ],
    "wiki_built_output_paths": [
      "characters/anthos/index.html",
      "episodes/bee-movie-sota-antennae-2020/index.html"
    ],
    "notes": "MAIN already carried the scene in Anthos's person-first biography. WIKI already had the structured dossier claim and Episode; this closes the visible Cast-narrative gap and removes the Episode's source IDs/uninspected-trigger caveat from the public logline. The unresolved visual trigger remains backstage in the dossier; no claim that Sota read the script aloud. Sota is kept as the source-era name; no identity merge was inferred. Reader commit f6a939 was deployed directly; current live descendant 346a885 also contains the copy."
  },
  {
    "family": "BACKROOM",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "status": "integrated_verified",
    "integrated_date": "2026-12-01",
    "clearance": "PUBLIC",
    "main_reader_status": "already_reader_covered",
    "main_live_commit": "72d6d85972b2f0b6edd0d3781c043da1da0eb4a0",
    "main_production_run": 46676404286,
    "main_production_job": 142745362534,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "wiki_reader_commit": "f6a939b3536bedaed41c53f4a250e7f7f1809aea",
    "wiki_reader_build_run": 46682636076,
    "wiki_reader_build_job": 142767922670,
    "wiki_reader_pages_run": 46682636015,
    "wiki_reader_pages_build_job": 142767922148,
    "wiki_reader_pages_deploy_job": 142768358953,
    "wiki_reader_pages_report_job": 142768539864,
    "wiki_deployed_commit": "346a88526fb2a3c65a554814205d00ccbc21b4bd",
    "wiki_current_live_commit": "346a88526fb2a3c65a554814205d00ccbc21b4bd",
    "wiki_current_live_build_run": 46683728804,
    "wiki_current_live_build_job": 142771816022,
    "wiki_current_live_pages_run": 46683728733,
    "wiki_current_live_pages_build_job": 142771817106,
    "wiki_current_live_deploy_job": 142772231852,
    "wiki_current_live_report_job": 142772411824,
    "wiki_current_live_build_version": "346a88526fb2a3c65a554814205d00ccbc21b4bd",
    "wiki_current_live_artifact_id": 15508230367,
    "wiki_current_live_artifact_digest": "sha256:732e400931737fefb85405d287df94e3e47def24a691a793b073bde6fde6e90e",
    "wiki_current_live_preview": false,
    "wiki_current_live_url": "https://bossmugen.github.io/underlords-wiki/",
    "wiki_built_output_verified": true,
    "verified_at": "2026-12-01T15:50:25Z",
    "id": "backroom-pass30-31-illien-practical-precision-cast-repair-run363",
    "finding": "Illien's practical event-planning contribution and precise wording correction are folded into his existing Cast arc as one useful/precise behavioral read, not two report paragraphs.",
    "source_candidate_file": "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-30.md#Illien Clash of Swords schedule; archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-31.md#Illien semantic QA",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/manifest.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-30.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-30.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-30.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-30.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/rabbit-holes-pass-30.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-31.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-31.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-31.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-31.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/rabbit-holes-pass-31.md"
    ],
    "source_receipt_ids": [
      "721831213098205224",
      "760571781034672170"
    ],
    "public_routes": [
      "/characters/illien/"
    ],
    "files": [
      "src/data/character-biographies-illien.ts"
    ],
    "main_reader_paths": [
      "src/content/people/illien.md"
    ],
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-illien.ts"
    ],
    "wiki_built_output_paths": [
      "characters/illien/index.html"
    ],
    "notes": "MAIN already carried the June Clash of Swords schedule credit and the `obsessive` correction. WIKI's structured Illien dossier already contained the supporting claims; this is a Cast-narrative completeness repair. The schedule and wording correction are folded into existing sections; no new Episode or duplicate dossier was created. Pass30 Suzi multitasking was already present in the WIKI Cast intro; the healer-chase claim and Episode were in the structured dossier and MAIN biography, but the visible Cast narrative omitted the anecdote. That omission was repaired in Run392; see `backroom-pass30-suzi-healer-chase-cast-repair-run392`. Pass31 Illien `alcoholic noodle` remains represented and was not duplicated. Reader commit f6a939 was deployed directly; current live descendant 346a885 also contains the copy."
  },
  {
    "family": "BACKROOM",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "status": "integrated_verified",
    "integrated_date": "2026-12-01",
    "clearance": "PUBLIC",
    "main_reader_status": "already_reader_covered",
    "main_live_commit": "72d6d85972b2f0b6edd0d3781c043da1da0eb4a0",
    "main_production_run": 46676404286,
    "main_production_job": 142745362534,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "wiki_reader_commit": "f6a939b3536bedaed41c53f4a250e7f7f1809aea",
    "wiki_reader_build_run": 46682636076,
    "wiki_reader_build_job": 142767922670,
    "wiki_reader_pages_run": 46682636015,
    "wiki_reader_pages_build_job": 142767922148,
    "wiki_reader_pages_deploy_job": 142768358953,
    "wiki_reader_pages_report_job": 142768539864,
    "wiki_deployed_commit": "346a88526fb2a3c65a554814205d00ccbc21b4bd",
    "wiki_current_live_commit": "346a88526fb2a3c65a554814205d00ccbc21b4bd",
    "wiki_current_live_build_run": 46683728804,
    "wiki_current_live_build_job": 142771816022,
    "wiki_current_live_pages_run": 46683728733,
    "wiki_current_live_pages_build_job": 142771817106,
    "wiki_current_live_deploy_job": 142772231852,
    "wiki_current_live_report_job": 142772411824,
    "wiki_current_live_build_version": "346a88526fb2a3c65a554814205d00ccbc21b4bd",
    "wiki_current_live_artifact_id": 15508230367,
    "wiki_current_live_artifact_digest": "sha256:732e400931737fefb85405d287df94e3e47def24a691a793b073bde6fde6e90e",
    "wiki_current_live_preview": false,
    "wiki_current_live_url": "https://bossmugen.github.io/underlords-wiki/",
    "wiki_built_output_verified": true,
    "verified_at": "2026-12-01T15:50:25Z",
    "id": "backroom-pass31-anthos-tumbleweed-index-cast-repair-run363",
    "finding": "Anthos's pinned Underlords Organisation Update is folded into the existing Tumbleweed/maintenance section as a live social-joke index, not literal genealogy or relationship canon.",
    "source_candidate_file": "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-31.md#The Tumbleweed had a database, and Anthos was updating it",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/manifest.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-31.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-31.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-31.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-31.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/rabbit-holes-pass-31.md"
    ],
    "source_receipt_ids": [
      "760564322182103111",
      "760564355162308609"
    ],
    "public_routes": [
      "/characters/anthos/"
    ],
    "files": [
      "src/data/character-biographies-anthos.ts"
    ],
    "main_reader_paths": [
      "src/content/people/anthos.md"
    ],
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-anthos.ts"
    ],
    "wiki_built_output_paths": [
      "characters/anthos/index.html"
    ],
    "notes": "MAIN already carried the pinned index and label set; WIKI's existing Tumbleweed Episode already represented the object. The Cast biography now folds in the mixed label list and Anthos's maintenance habit. Joke labels such as `wife???` and `boyfriend` are not asserted as literal relationships. `silent but deadly` is preserved only as an index label; its reason remains unresolved and is not treated as a personality trait. Reader commit f6a939 was deployed directly; current live descendant 346a885 also contains the copy."
  },
  {
    "id": "backroom-pass40-mugen-staff-entrance-exam-cast-repair-run364",
    "family": "BACKROOM",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "status": "integrated_verified",
    "integrated_date": "2026-12-01",
    "clearance": "PUBLIC",
    "finding": "Mugen's July 2021 fake staff entrance-exam joke is folded into her existing WIKI Cast narrative; the structured dossier claim is added. The WIKI already had the searchable Kahoot Episode, and MAIN already had the person-first scene.",
    "source_candidate_file": "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-40.md#Fake staff entrance exam -> Kahoot",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-40.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-40.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-40.md"
    ],
    "source_receipt_ids": [
      "869942657189814292",
      "869944680626925639",
      "869945430484607056"
    ],
    "public_routes": [
      "/characters/mugen/",
      "/episodes/entrance-exam-kahoot-2021/"
    ],
    "main_reader_status": "already_reader_covered_no_change",
    "main_reader_paths": [
      "src/content/people/mugen.md"
    ],
    "main_live_commit": "d6d1da3a4009b1016d22a5e08fe037adc64d9fe8",
    "main_production_run": 46683891423,
    "main_production_job": 142772400139,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-mugen.ts",
      "src/data/dossier-snapshots/mugen.md"
    ],
    "wiki_reader_commit": "04687e793dfde8900adbc50a91a214313e9c25dc",
    "wiki_build_run": 46687083353,
    "wiki_build_job": 142783900926,
    "wiki_build_status": "success",
    "wiki_build_pages": 670,
    "wiki_built_internal_references": 27151,
    "wiki_pages_run": 46687082699,
    "wiki_pages_build_job": 142783899400,
    "wiki_pages_deploy_job": 142784302701,
    "wiki_pages_report_job": 142784524806,
    "wiki_pages_build_version": "04687e793dfde8900adbc50a91a214313e9c25dc",
    "wiki_pages_artifact_id": 15509191729,
    "wiki_pages_artifact_sha256": "sha256:281c2a2cf20ca6647e0cdc031d9f002fc0d2f1696486fe5bfb9d9c65b3c410ee",
    "wiki_pages_preview": false,
    "wiki_built_output_verified": true,
    "wiki_built_output_paths": [
      "characters/mugen/index.html"
    ],
    "wiki_built_output_contains": [
      "Mugen could invent a qualification in one sentence; Anayss was already trying to turn it into quiz night.",
      "869942657189814292",
      "entrance-exam-kahoot-2021"
    ],
    "wiki_existing_episode": "src/data/integrator-episodes.ts#entrance-exam-kahoot-2021",
    "wiki_existing_episode_status": "already_present_no_change",
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/characters/mugen/",
    "wiki_live_commit": "04687e793dfde8900adbc50a91a214313e9c25dc",
    "verified_at": "2026-12-01T16:09:59.185Z",
    "note": "MAIN already carries the staff entrance-exam scene in Mugen's Mugs section; no duplicate MAIN prose was added. WIKI's existing Entrance Exam → Kahoot Episode was already searchable; this repair closes the visible Cast-narrative and dossier-claim gap in distinct person-first prose. The first reader attempt e7bd39ca6d53b055ed07323d4b86329fa25a47ba failed because a paragraph separator comma was missing; corrected commit 04687e793dfde8900adbc50a91a214313e9c25dc passed the current Astro build, built-site audit, and Pages deploy with preview=false and exact Pages version. Artifact 15509191729 was extracted; characters/mugen/index.html contains the new Cast paragraph and Episode route. The exam remains joke-language, not a formal hiring/training process. Pass32–35 material sampled this run was already reader-covered and was not duplicated. Pass40 Rich dead-account visual remains source-blocked/unresolved: the image set is uninspected and the text tags @Ricochet while the user canon keeps Rich/DragonRich separate from Ricochet; no identity bridge or visual action was invented. BACKROOM is not family-closed: 57/60 file-level handoffs dispositioned, 3 exact-media holds, distinct accepted A/B remainder unknown/not certified/not zero. No miner consumed cursor advanced.",
    "files": [
      "src/data/character-biographies-mugen.ts",
      "src/data/dossier-snapshots/mugen.md"
    ]
  },
  {
    "id": "backroom-pass10-gabu-sye-saber-cast-repair-run365",
    "family": "BACKROOM",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "status": "integrated_verified",
    "integrated_date": "2026-12-01",
    "clearance": "PUBLIC",
    "classification": "person_first_cast_narrative_repair",
    "finding": "Gabu's 2021 Saber workflow is folded into her WIKI Cast story: she accepts Sye's simpler on/off design, tests the public FESTIVAL close before scheduling production, and later lets Saber close SCARY. MAIN already carried the person-first scene.",
    "source_candidate_file": "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-10.md#A Gabu — Test It Before You Trust It; #B Gabu + Sye — tiny code-review desk",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-10.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-10.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-10.md"
    ],
    "source_receipt_ids": [
      "876635477782966353",
      "876670397666439219",
      "887154953485955084",
      "887166930052579388",
      "890996087488393317",
      "902240809565446245"
    ],
    "public_routes": [
      "/characters/gabu/"
    ],
    "main_reader_status": "already_reader_covered_no_change",
    "main_reader_paths": [
      "src/content/people/gabu.md"
    ],
    "main_live_commit": "f1198f16b965183bd3c21a5fec29a37748d3e06c",
    "main_production_run": 46693244564,
    "main_production_job": 142806112803,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-narrative.ts"
    ],
    "wiki_reader_commit": "117632c0b31ef82126c8cb5c2813ddfe5cf4fb81",
    "wiki_build_run": 46693435866,
    "wiki_build_job": 142806797966,
    "wiki_build_status": "success",
    "wiki_build_pages": 670,
    "wiki_built_internal_references": 27151,
    "wiki_pages_run": 46693435630,
    "wiki_pages_build_job": 142806871062,
    "wiki_pages_deploy_job": 142807292832,
    "wiki_pages_build_version": "117632c0b31ef82126c8cb5c2813ddfe5cf4fb81",
    "wiki_pages_artifact_id": 15511372244,
    "wiki_pages_artifact_sha256": "sha256:eb53a818910c6b8678a8118a5ad5f5f5e8395e3a4cc603668627a94882e49c9d",
    "wiki_pages_preview": false,
    "wiki_built_output_verified": true,
    "wiki_built_output_paths": [
      "characters/gabu/index.html"
    ],
    "wiki_built_output_contains": [
      "The robot gets a runbook; Gabu still checks the date",
      "Sye looked at Gabu's separate open/close events",
      "By SCARY in October, Saber itself was posting the public close"
    ],
    "wiki_existing_episode": "src/data/integrator-episodes.ts#gabu-sye-saber-photoshoot-closure-2021",
    "wiki_existing_episode_status": "already_present_no_change",
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/characters/gabu/",
    "wiki_live_commit": "117632c0b31ef82126c8cb5c2813ddfe5cf4fb81",
    "verified_at": "2026-12-01T16:38:52Z",
    "remaining_candidate_files": {
      "file_handoffs_total": 60,
      "file_handoffs_remaining": 3
    },
    "distinct_accepted_ab_remainder_status": "unknown_not_certified_not_zero",
    "note": "WIKI-only Cast-narrative repair. MAIN's Gabu biography already carried the person-first scene and is live; no duplicate MAIN prose. The WIKI already had the structured gabu-sye-saber-photoshoot-closure-2021 Episode; no duplicate Episode or new dossier claim. The Cast bio now explains the collaboration and Gabu's test-before-production habit. September 20 scheduled close versus Sota's September 24 public close remains unexplained; no bot-failure or extension is inferred. BACKROOM remains open: 57/60 file handoffs dispositioned, 3 exact-media holds, accepted A/B remainder unknown_not_certified_not_zero, last_consumed_sha null.",
    "files": [
      "src/data/character-biographies-narrative.ts"
    ]
  },
  {
    "id": "aug-run14-15-snow-vc-monch-cast-repair-run365",
    "family": "AUGUST_REUNION",
    "source_branch": "archive-miner/aug-2026-living-ensemble-hourly",
    "source_head": "fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b",
    "status": "integrated_verified",
    "integrated_date": "2026-12-01",
    "clearance": "PUBLIC",
    "classification": "person_first_cast_narrative_repair_and_wall_exhibit",
    "finding": "Snow's November 4, 2020 Wall/VC exchange is now a lived character detail: he tries to keep his best material in VC, Anthos calls the feed 'monch', and Zoshaa calls out the one-freezie double standard.",
    "source_candidate_file": "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run14-site-candidates.md#Snow VC/monch/one-freezie; hourly-2026-08-26-run15-site-candidates.md#Snow's best material stays in VC",
    "source_files": [
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run14-site-candidates.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run14-findings.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run14-receipts.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run15-site-candidates.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run15-findings.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run15-receipts.md"
    ],
    "source_receipt_ids": [
      "773643330105245717",
      "773643428893556746",
      "773643501048168448",
      "773644023415046194",
      "773644073465544704"
    ],
    "public_routes": [
      "/characters/snow/"
    ],
    "main_reader_status": "integrated_verified",
    "main_reader_paths": [
      "src/lib/wall-archive-exhibits.ts"
    ],
    "main_live_commit": "f1198f16b965183bd3c21a5fec29a37748d3e06c",
    "main_production_run": 46693244564,
    "main_production_job": 142806112803,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-snow.ts"
    ],
    "wiki_reader_commit": "3ff2f2b15f8e60956bb199ab6128488a4609f21a",
    "wiki_build_run": 46693435866,
    "wiki_build_job": 142806797966,
    "wiki_build_status": "success",
    "wiki_build_pages": 670,
    "wiki_built_internal_references": 27151,
    "wiki_pages_run": 46693435630,
    "wiki_pages_build_job": 142806871062,
    "wiki_pages_deploy_job": 142807292832,
    "wiki_pages_report_job": 142807607046,
    "wiki_pages_build_version": "117632c0b31ef82126c8cb5c2813ddfe5cf4fb81",
    "wiki_pages_artifact_id": 15511372244,
    "wiki_pages_artifact_sha256": "sha256:eb53a818910c6b8678a8118a5ad5f5f5e8395e3a4cc603668627a94882e49c9d",
    "wiki_pages_preview": false,
    "wiki_built_output_verified": false,
    "wiki_built_output_paths": [],
    "wiki_built_output_contains": [],
    "wiki_existing_episode": null,
    "wiki_existing_episode_status": "no_episode_created_person_first_cast_fold",
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/characters/snow/",
    "wiki_live_commit": "117632c0b31ef82126c8cb5c2813ddfe5cf4fb81",
    "verified_at": "2026-12-01T16:38:50Z",
    "remaining_candidate_files": {
      "file_handoffs_total": 27,
      "file_handoffs_remaining": 25
    },
    "distinct_accepted_ab_remainder_status": "unknown_not_certified_not_zero",
    "note": "MAIN owns the scene as a Wall exhibit; WIKI folds it into Snow's existing 2020 Wall/VC character read. The structured Snow dossier already had the claim, so no duplicate dossier or Episode was created. MAIN Snow profile remains publication: review. Build audit and exact Pages deployment passed; the Pages artifact was not extracted for a content-level artifact inspection. The Run14/15 files remain open for their other subcandidates. August inventory remains 25/27 file handoffs (branch note still says 26/27); distinct accepted A/B remainder remains unknown/not_certified/not_zero.",
    "files": [
      "src/data/character-biographies-snow.ts"
    ]
  },
  {
    "id": "photo-laila-cast-narrative-voice-repair-run365",
    "finding": "Laila's early-repeat story now has a dedicated person-first Cast narrative: Gilli's 1.637-second welcome and the LOVE → Lonely → Flowers returns are one lived biography rather than separate event notes.",
    "source": "archive-miner-photo-submissions-2021 · site-candidate-2026-08-27-0010-early-repeat-entry-context.md#_-Laila-_",
    "source_receipt_ids": [
      "800197411184050256",
      "800197418440327239",
      "800197628763045898",
      "805686930972737556",
      "812055517882613810",
      "818481503155650623"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/laila"
    ],
    "files": [
      "src/data/character-biographies-laila.ts",
      "src/data/character-page-data.ts"
    ],
    "sourceFiles": [
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/checkpoint.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-27-0010-early-repeat-entry-context.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/receipts-2026-08-27-0010.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/people-index-addendum-2026-08-27-0010.md"
    ],
    "main_reader_status": "already_reader_covered_no_change",
    "main_reader_paths": [
      "src/content/people/laila.md"
    ],
    "main_reader_commit": "cb420f2824de9cc1efa76e515c4bf281c94aee8e",
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "main_live_commit": "cb420f2824de9cc1efa76e515c4bf281c94aee8e",
    "main_workflow_run": 46694295786,
    "main_workflow_job": 142809884648,
    "main_live_url": "https://underlords.pages.dev/people/laila/",
    "wiki_reader_status": "integrated_verified_cast_narrative_voice_repair",
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-laila.ts",
      "src/data/character-page-data.ts"
    ],
    "wiki_reader_commit": "6de7d92f399a73b001ecc551833f2adbcf91a367",
    "wiki_build_run": 46692641524,
    "wiki_build_job": 142803935401,
    "wiki_build_status": "success",
    "wiki_pages_run": 46692641073,
    "wiki_pages_build_job": 142804072877,
    "wiki_pages_deploy_job": 142804435602,
    "wiki_pages_report_job": 142804628545,
    "wiki_pages_build_version": "6de7d92f399a73b001ecc551833f2adbcf91a367",
    "wiki_pages_preview": false,
    "wiki_pages_artifact_id": 15512197340,
    "wiki_pages_artifact_sha256": "sha256:7713640d8d802c70b0b530849404bc7580965c7dbf3947e0e1a5c70801e475ec",
    "wiki_built_output_verified": true,
    "wiki_built_output_paths": [
      "characters/laila/index.html"
    ],
    "wiki_existing_reader_paths": [
      "src/data/dossier-snapshots/laila.md",
      "src/data/integrator-episodes.ts#photoshoot-love-theme-announcement-2021"
    ],
    "wiki_existing_episode_status": "already_present_retained_no_duplicate",
    "wiki_current_live_commit": "91aa359f1968f2c93a832a39fd89f003e6c926d5",
    "wiki_current_live_build_run": 46695704153,
    "wiki_current_live_build_job": 142814966482,
    "wiki_current_live_pages_run": 46695704071,
    "wiki_current_live_pages_build_job": 142814966908,
    "wiki_current_live_deploy_job": 142815333010,
    "wiki_current_live_report_job": 142815505010,
    "wiki_current_live_pages_build_version": "91aa359f1968f2c93a832a39fd89f003e6c926d5",
    "wiki_current_live_pages_preview": false,
    "wiki_current_live_artifact_id": 15511733695,
    "wiki_current_live_artifact_sha256": "sha256:e8d3b691b0c89e1d4f4f4ebe2caeea790978d160c8c1ca36272def8e17b26573",
    "wiki_current_live_built_output_verified": true,
    "wiki_current_live_built_output_paths": [
      "characters/laila/index.html",
      "characters/gabu/index.html",
      "characters/snow/index.html"
    ],
    "wiki_current_live_built_output_contains": [
      "GILLI WAS ALREADY AT THE DOOR",
      "LOVE, LONELY, FLOWERS",
      "PETTY CRIMES",
      "1.637 seconds later",
      "Attendance: immaculate"
    ],
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/characters/laila/",
    "verifiedAt": "2026-12-02T16:55:16Z",
    "note": "MAIN already carried the fuller person-first biography and its current production commit includes the unchanged page; no MAIN prose was duplicated. The WIKI dossier and the structured Photoshoot Episode were already present, but the visible Cast route lacked a dedicated person-first narrative layer. Added the Laila narrative and made the route narrative-required. The story folds Gilli's welcome, role assignment and tour/rules handoff into the entry-point relationship beat, then treats LOVE → Lonely → Flowers as one recurring-participation pattern. The small section is titled Petty Crimes. The reader commit 6de7d92 passed the WIKI build and Pages deployment with preview=false and exact Pages version; its artifact was extracted and checked. Current deployed descendant 117632c0 also passed build and Pages deployment with preview=false and exact Pages version; its artifact was extracted and checked at characters/laila/index.html. No new Episode, image inspection, identity/age/membership/role claim, literal relationship label, or MADE BY / CAPTURED BY / FEATURING credit. This is a visible Cast voice/completeness repair to an already-integrated candidate, not a new A/B finding or Photo-family closure.",
    "wiki_current_live_verified_at": "2026-12-01T16:49:40Z",
    "run453": {
      "at": "2026-12-02T16:55:16Z",
      "source_branch": "archive-miner-photo-submissions-2021",
      "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
      "main_live_commit": "54bcc8595bd66fa90cd13153f7b3f6461e8e405c",
      "main_production_run": 46925726381,
      "main_production_job": 143619862848,
      "main_live_marker_matched": true,
      "wiki_reader_commit": "52b3c8459264004041e560f2c79ef0c761a94202",
      "wiki_build_run": 46927521417,
      "wiki_build_job": 143626440468,
      "wiki_pages_run": 46927521419,
      "wiki_pages_deploy_job": 143626706142,
      "wiki_pages_report_job": 143626948796,
      "wiki_pages_build_version": "52b3c8459264004041e560f2c79ef0c761a94202",
      "wiki_pages_preview": false,
      "wiki_artifact_id": 15630264387,
      "wiki_artifact_sha256": "sha256:b1b06f36507c01e4a90968af46987435f2b89892391e15d886be6a05c3e15195",
      "wiki_built_output_verified": true,
      "wiki_built_output_paths": [
        "characters/hamittey/index.html",
        "characters/lexi/index.html",
        "characters/laila/index.html",
        "characters/miihi/index.html"
      ],
      "wiki_built_output_contains": "Gilli's 1.637-second welcome and LOVE / Lonely / Flowers returns folded into the doorway story",
      "no_reader_paths_changed": true,
      "wiki_built_output_path": "characters/laila/index.html",
      "classification": "current_live_artifact_revalidation_of_already_integrated_candidate"
    }
  },
  {
    "id": "backroom-pass03-07-anthos-sota-cast-repair-run366",
    "family": "BACKROOM",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "status": "integrated_verified",
    "integrated_date": "2026-12-01",
    "clearance": "PUBLIC",
    "classification": "person_first_cast_narrative_completeness_repair",
    "finding": "Anthos's early Sota dynamic now reads as repeated, deadpan nominations for the explosive end of the problem: a self-match in Fight Club, bomb duty in Keep Talking and Nobody Explodes, and a later separate Defend Boss bomb complaint. The WIKI Cast story now carries the relationship beat; MAIN already had the person-first scenes.",
    "source_candidate_file": "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-03.md#Anthos vs Anthos; site-candidates-pass-07.md#Bomb incompetence/terror has an earlier Anthos scene, but it is a different game",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-03.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-03.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-03.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-07.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-07.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-07.md"
    ],
    "source_receipt_ids": [
      "756650337028276244",
      "756650372411687056",
      "756650632152088629",
      "756597970316689539",
      "756598016869400746",
      "756598050801189037",
      "769739584874479616",
      "769739776848166942"
    ],
    "public_routes": [
      "/characters/anthos/"
    ],
    "main_reader_status": "already_reader_covered_no_change",
    "main_reader_paths": [
      "src/content/people/anthos.md"
    ],
    "main_live_commit": "b0c86ac38f42d71b91b51de5c98e072b3f97b626",
    "main_production_run": 46695312955,
    "main_production_job": 142813545818,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "main_reader_blob_sha": "af94ab51c7840c5934b7a480487733401bc2f46b",
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-anthos.ts"
    ],
    "wiki_reader_commit": "2114fbc9cec71de59f176314a19790fe477b2999",
    "wiki_build_run": 46697804241,
    "wiki_build_job": 142822589510,
    "wiki_build_status": "success",
    "wiki_build_pages": 670,
    "wiki_built_internal_references": 27151,
    "wiki_pages_run": 46697804247,
    "wiki_pages_build_job": 142822589780,
    "wiki_pages_deploy_job": 142823001870,
    "wiki_pages_report_job": 142823184773,
    "wiki_pages_build_version": "2114fbc9cec71de59f176314a19790fe477b2999",
    "wiki_pages_artifact_id": 15514587890,
    "wiki_pages_artifact_sha256": "sha256:49a13981b6a861269e39e33300640ccda9a8881d5a8cc1d9e11aeffc39cf0bcd",
    "wiki_pages_preview": false,
    "wiki_built_output_verified": true,
    "wiki_built_output_paths": [
      "characters/anthos/index.html"
    ],
    "wiki_built_output_contains": [
      "Fight Club matchup",
      "u rlly want me to defuse a bomb",
      "so much trust uwu",
      "Defend Boss alert",
      "September–October 2020"
    ],
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/characters/anthos/",
    "canon_locks": [
      "The Fight Club self-match is a joke proposal, not a literal fight or combat event.",
      "Keep Talking and Nobody Explodes and Dragon Raja Defend Boss are separate bomb scenes; do not merge their mechanics.",
      "Sota's description of Anthos killing the team with bombs is contemporaneous game-chaos language, not proof of intentional sabotage.",
      "Anthos's reaction GIF is a posted response; no maker/capturer/subject attribution is inferred."
    ],
    "notes": "WIKI-only Cast narrative repair. MAIN src/content/people/anthos.md already carried the person-first scenes; its live commit b0c86ac passed Cloudflare run 46695312955/job 142813545818 with the exact live marker, and the current MAIN blob matches that deployed file. WIKI's structured Anthos dossier already held the claims, and the earlier Run264 'covered on both surfaces' note referred to that structured coverage plus the MAIN biography; the visible WIKI Cast narrative was still missing this relationship beat. Folded the Pass03 and Pass07 scenes into the existing September–October 2020 section in src/data/character-biographies-anthos.ts. No new Episode or duplicate dossier. WIKI build 46697804241/job 142822589510 passed (670 HTML pages, 27,151 internal references); Pages 46697804247 build/deploy/report jobs 142822589780/142823001870/142823184773 all succeeded, preview=false, exact Pages build version 2114fbc9cec71de59f176314a19790fe477b2999. Artifact 15514587890 was extracted; characters/anthos/index.html contains the new paragraph and all key wording. BACKROOM remains open: 57/60 file-level handoffs dispositioned, 3 exact-media holds; the distinct accepted A/B candidate remainder remains unknown_not_certified_not_zero. Do not infer the 3 holds are the entire candidate remainder; last_consumed_sha remains null pending completion of the one-time baseline.",
    "integrated_on": "2026-12-01",
    "verified_at": "2026-12-01T17:00:26Z",
    "files": [
      "src/data/character-biographies-anthos.ts"
    ],
    "remaining_candidate_files": {
      "file_handoffs_total": 60,
      "file_handoffs_dispositioned": 57,
      "file_handoffs_remaining": 3,
      "exact_media_holds": 3
    },
    "distinct_accepted_ab_remainder_status": "unknown_not_certified_not_zero"
  },
  {
    "id": "photo-quiet-profile-spines-cast-narrative-repair-run366",
    "finding": "Acoryuie, Lilly and Ten’s accepted quiet-profile spines are now visible as person-first WIKI Cast narratives. MAIN already had the three person-first biographies; the structured WIKI dossiers and the existing Acoryuie Photoshoot Episode remain their reference/event owners.",
    "source": "archive-miner-photo-submissions-2021 · archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-26-2310-quiet-profile-spines.md",
    "source_receipt_ids": [
      "829140715128094720",
      "835675459324870656",
      "854860607747391548",
      "937176973833285712",
      "727964643922018324",
      "727964930682126368",
      "811708075354226768",
      "743806415860400228",
      "743806495782862849",
      "760607629973782531",
      "760607647371624549",
      "811388130233679872"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/acoryuie/",
      "/characters/lilly/",
      "/characters/ten/"
    ],
    "files": [
      "src/data/character-biographies-photo-submissions-quiet-profiles.ts",
      "src/data/character-page-data.ts",
      "src/data/character-biographies-acoryuie.ts"
    ],
    "sourceFiles": [
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/checkpoint.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-26-2310-quiet-profile-spines.md"
    ],
    "main_reader_status": "existing_person_first_bios_verified_no_change",
    "main_reader_paths": [
      "src/content/people/acoryuie.md",
      "src/content/people/lilly.md",
      "src/content/people/ten.md"
    ],
    "wiki_reader_status": "integrated_verified_person_first_cast_narrative_repair",
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-acoryuie.ts",
      "src/data/character-page-data.ts"
    ],
    "wiki_reader_commit": "78cb576e0ff527e9d89b674eb780feb66a81daf2",
    "wiki_build_run": 46913885530,
    "wiki_build_job": 143576417676,
    "wiki_build_status": "success",
    "wiki_pages_run": 46913885898,
    "wiki_pages_jobs": [
      143576417676,
      143576768207,
      143577018784
    ],
    "wiki_pages_deploy_status": "success",
    "wiki_live_verification": "success_exact_main_commit_pages_deploy_and_artifact_inspection",
    "wiki_live_commit": "78cb576e0ff527e9d89b674eb780feb66a81daf2",
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/",
    "wiki_pages_artifact_id": 15624102425,
    "wiki_pages_artifact_sha256": "4454b48e026f88c422ed2ed78ff668f0484d04b6554dbf24ab75477ca45175dd",
    "wiki_built_output_verified": true,
    "wiki_built_output_paths": [
      "characters/acoryuie/index.html"
    ],
    "wiki_built_output_contains": [
      "low-volume returner",
      "Colors and Mafia Photoshoots",
      "welcome back bb",
      "Cinders and Juniper are names attached to the same stable account",
      "Jas invited them into UL",
      "interactions were brief",
      "THE WELCOME BACK WASN’T A RESET",
      "JAS OPENED THE DOOR; THE PEOPLE MADE IT WORTH RETURNING"
    ],
    "verifiedAt": "2026-12-02T15:23:48Z",
    "note": "WIKI-only Cast completeness repair. MAIN already carries Acoryuie, Lilly and Ten as person-first bios; WIKI dossier snapshots remain the structured claim/provenance owners, and the existing Acoryuie Colors/Mafia Photoshoot Episode remains the event owner. The first built-output inspection caught the actual Acoryuie Cast route still selecting the generic THE SHORT VERSION fallback, despite the dedicated narrative file existing. A direct explicit override was pinned in character-page-data.ts after all other overlays. Final reader commit 78cb576e0ff527e9d89b674eb780feb66a81daf2 passed Astro build 46913885530 and Pages deploy 46913885898 (preview=false; exact pages_build_version); artifact 15624102425 was extracted and characters/acoryuie/index.html inspected. 670 HTML pages / 26,617 internal hrefs. No new A/B fact, duplicate dossier, Episode, image description, or MADE BY/CAPTURED BY/FEATURING credit. Photo family remains open with two aggregate handoffs and accepted A/B remainder unknown_not_certified_not_zero.",
    "wiki_pages_build_version": "78cb576e0ff527e9d89b674eb780feb66a81daf2",
    "wiki_preview": false,
    "wiki_built_output_html_sha256": "7d58dcd2b4a67f31339062992ff330ffb1cdb35e991df568151c006ee4936009",
    "wiki_built_output_page_count": 670,
    "wiki_built_output_internal_reference_count": 26617,
    "notes": "\nRun446 2026-12-02T15:23Z: completed the previously missing visible WIKI Cast narrative for ACORYUIE / Juniper from site-candidate-2026-08-26-2310-quiet-profile-spines.md (receipts 829140715128094720, 835675459324870656, 854860607747391548, 937176973833285712). Added the person-first chronology in src/data/character-biographies-acoryuie.ts and explicit active-route registration in src/data/character-page-data.ts. MAIN /people/acoryuie already had the story; existing WIKI dossier/Episode retained, no duplicate Episode or media credit. Reader commit 78cb576e0ff527e9d89b674eb780feb66a81daf2; Build 46913885530; Pages 46913885898 (preview=false); artifact 15624102425. Current WIKI main descendant 091e5b1d44f595e4c2ed6c665c104ef788735ba2 passed Build 46915072647 and Pages 46915072651, artifact 15624713270. This is one Cast-layer completion, not Photo-family closure."
  },
  {
    "id": "photo-bishopthaguru-cast-route-recovery-run368",
    "family": "PHOTO_SUBMISSIONS",
    "classification": "wiki_cast_route_and_person_first_narrative_recovery",
    "finding": "The MAIN person-first biography and WIKI structured dossier/Episode already existed, but BishopThaGuru was absent from allCharacters, so getStaticPaths never emitted a WIKI Cast route. Added him to the archive-cast group, created a dedicated person-first Cast narrative, made the route narrative-required, registered the narrative module, and linked him through Tofu and the Clown Car. This is a reader-completeness repair to an accepted candidate, not a new A/B finding or new Episode.",
    "source_branch": "archive-miner-photo-submissions-2021",
    "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
    "source_candidate_file": "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-25-1045-waltz-partner-production.md",
    "source_files": [
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/checkpoint.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-25-1045-waltz-partner-production.md"
    ],
    "receipt_ids": [
      "866931278216298516"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/bishopthaguru/"
    ],
    "files": [
      "src/data/cast-run1634-photo-submissions-bishop.ts",
      "src/data/cast.ts",
      "src/data/character-biographies-bishopthaguru.ts",
      "src/data/character-page-data.ts",
      "src/data/character-biographies-all.ts"
    ],
    "mainReaderStatus": "already_reader_covered_no_change",
    "mainReaderPaths": [
      "src/content/people/bishopthaguru.md"
    ],
    "mainLiveCommit": "e544a7851328cbac0f3a8ce93d51180e7753b054",
    "mainProductionRun": 46706010708,
    "mainProductionJob": 142852214659,
    "mainLiveVerification": "success_exact_master_build_deploy_live_marker",
    "mainLiveUrl": "https://0ae6f2b0.underlords.pages.dev",
    "wikiReaderStatus": "integrated_verified_cast_route_and_person_first_narrative_recovery",
    "wikiReaderPathsChanged": [
      "src/data/cast-run1634-photo-submissions-bishop.ts",
      "src/data/cast.ts",
      "src/data/character-biographies-bishopthaguru.ts",
      "src/data/character-page-data.ts",
      "src/data/character-biographies-all.ts"
    ],
    "wikiReaderCommit": "6387065e87e1ea1d072ac20d6664d3ea609bc5dd",
    "wikiBuildRun": 46706952692,
    "wikiBuildJob": 142855592634,
    "wikiBuildConclusion": "success",
    "wikiPagesRun": 46706952327,
    "wikiPagesBuildJob": 142855693684,
    "wikiPagesDeployJob": 142856058092,
    "wikiPagesReportJob": 142856266067,
    "wikiPagesDeployStatus": "success",
    "wikiPagesBuildVersion": "6387065e87e1ea1d072ac20d6664d3ea609bc5dd",
    "wikiPagesArtifactId": 15518052273,
    "wikiPagesArtifactSha256": "sha256:2108415887c6e11a6ec30e81ba2d70faac1c368e81db33444ac247d63f58af12",
    "wikiPagesPreview": false,
    "wikiBuiltOutputVerified": true,
    "wikiBuiltOutputPaths": [
      "characters/bishopthaguru/index.html",
      "characters/tofu/index.html",
      "clown-car/index.html",
      "episodes/teaching-tofu-to-waltz/index.html"
    ],
    "wikiBuiltOutputContains": [
      "THE MAP BECOMES A PROP",
      "THE SAME JOKE GETS A WALTZ",
      "Petty Crimes",
      "Teaching @Tofu",
      "BishopThaGuru",
      "bishopthaguru"
    ],
    "wikiCurrentLiveCommit": "fc0915a643b8bca9e0c27cfa2b3f853930b9e13e",
    "wikiCurrentLiveBuildRun": 46707353771,
    "wikiCurrentLivePagesRun": 46707353652,
    "wikiCurrentLivePagesBuildJob": 142857046881,
    "wikiCurrentLivePagesDeployJob": 142857417242,
    "wikiCurrentLivePagesReportJob": 142857590912,
    "wikiCurrentLivePagesBuildVersion": "fc0915a643b8bca9e0c27cfa2b3f853930b9e13e",
    "wikiCurrentLiveArtifactId": 15520240870,
    "wikiCurrentLiveArtifactSha256": "sha256:2472bb7b315504f6331ec2ca0ac0273d88d49a57215b616ac286ef2dbf7c10dd",
    "wikiCurrentLivePreview": false,
    "wikiCurrentLiveBuiltOutputVerified": true,
    "wikiCurrentLiveBuiltOutputPaths": [
      "characters/bishopthaguru/index.html",
      "characters/tofu/index.html",
      "clown-car/index.html"
    ],
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/characters/bishopthaguru/",
    "verifiedAt": "2026-12-01T17:50:25.305Z",
    "runNumber": 368,
    "visibleRouteDelta": true,
    "namedCandidateFilesTotal": 28,
    "cumulativeCandidateHeadingsTotal": 34,
    "readerCovered": 14,
    "workflowVerified": 16,
    "sourceProvenanceBlocked": 3,
    "superseded": 1,
    "unrepresentedFileLevelTextSafeAB": 0,
    "aggregateHandoffsRemaining": 2,
    "distinctAcceptedABRemainderStatus": "unknown_not_certified_not_zero",
    "familyRemainsOpen": true,
    "noNewABFinding": true,
    "noNewEpisode": true,
    "imageInspected": false,
    "makerCreditAdded": false,
    "capturerCreditAdded": false,
    "featuredPersonCreditAdded": false,
    "romanceInferred": false,
    "formalRoleInferred": false,
    "note": "WIKI-only Cast route recovery. MAIN src/content/people/bishopthaguru.md was already a person-first biography, so no duplicate MAIN prose was added. WIKI already had dossier-snapshots/bishopthaguru.md and the teaching-tofu-to-waltz Episode, but Bishop was absent from allCharacters and therefore had no generated Cast page. The new route now exposes the existing dossier/Episode and a distinct Bishop-side narrative; Tofu's existing Cast story remains her side of the exchange. The Wall/feds/file bit remains banter, the WALTZ caption is not treated as romance, and the archive-cast label is descriptive rather than a formal UL appointment. The image/attachment remains uninspected: no image description or MADE BY/CAPTURED BY/FEATURING credit. Photo family remains open: two aggregate handoffs, three source/provenance holds, one superseded item, and an uncertified accepted A/B remainder. Current live descendant fc0915 also includes concurrent Ren/Tae Cast corrections, preserved rather than overwritten."
  },
  {
    "id": "aug-run26-tae-lobby-gabu-cast-fold-run369",
    "family": "AUGUST_REUNION",
    "classification": "person_first_cast_narrative_completion_and_episode_copy_repair",
    "finding": "Tae's 2020 Lobby doorway and 2021 one-afternoon Gabu decree were already visible on MAIN and in the WIKI structured dossier/Episode, but absent from the active WIKI Cast narrative. Folded both into Tae's existing Room use and Running Gags / Wall biography sections; rewrote the existing Episode logline in the site's voice and made Tae's Cast route select the active Run410 narrative. MAIN needed only a visible archive-caveat cleanup.",
    "source_branch": "archive-miner/aug-2026-living-ensemble-hourly",
    "source_head": "fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b",
    "source_candidate_file": "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-27-run26-site-candidates.md",
    "source": "archive-miner/aug-2026-living-ensemble-hourly · archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-27-run26-site-candidates.md",
    "source_files": [
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/checkpoint.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-27-run26-site-candidates.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-27-run26-findings.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-27-run26-receipts.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-27-run26-rabbit-holes.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/open-questions.md"
    ],
    "source_receipt_ids": [
      "748497639779336292",
      "748498799932211300",
      "795297769337782282",
      "795297793861615646",
      "795317429869084702",
      "795317452141494272",
      "758682111749783592",
      "758682194830295040",
      "758682245657001994",
      "758689044313145364",
      "758689999310422057",
      "912585110304460851",
      "912585981268480091",
      "912585110061203486"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/tae/",
      "/episodes/always-vote-out-gabu"
    ],
    "files": [
      "src/data/character-biographies-tae.ts",
      "src/data/character-biographies-run410.ts",
      "src/data/character-page-data.ts",
      "src/data/integrator-episodes.ts",
      "src/data/character-biographies-tae-run455.ts"
    ],
    "main_reader_status": "existing_person_first_bio_verified_copy_cleanup",
    "main_reader_paths": [
      "src/content/people/tae.md"
    ],
    "main_reader_commit": "e544a7851328cbac0f3a8ce93d51180e7753b054",
    "main_workflow_run": 46706010708,
    "main_workflow_job": 142852214659,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "wiki_reader_status": "integrated_verified_person_first_cast_narrative_repair",
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-tae.ts",
      "src/data/character-biographies-run410.ts",
      "src/data/character-page-data.ts",
      "src/data/integrator-episodes.ts",
      "src/data/character-biographies-tae-run455.ts"
    ],
    "wiki_reader_commits": [
      "53c228a768a51738430bd8910c787ee975dbb6af",
      "8cbd37113b72d3cf7097e931e9e476f5af5dae8f",
      "fc0915a643b8bca9e0c27cfa2b3f853930b9e13e"
    ],
    "wiki_reader_commit": "fc0915a643b8bca9e0c27cfa2b3f853930b9e13e",
    "wiki_build_run": 46707353771,
    "wiki_build_job": 142857046440,
    "wiki_build_status": "success",
    "wiki_pages_run": 46707353652,
    "wiki_pages_jobs": [
      142857046881,
      142857417242,
      142857590912
    ],
    "wiki_pages_deploy_status": "success",
    "wiki_pages_preview": false,
    "wiki_pages_artifact_id": 15520240870,
    "wiki_pages_artifact_sha256": "sha256:2472bb7b315504f6331ec2ca0ac0273d88d49a57215b616ac286ef2dbf7c10dd",
    "wiki_pages_build_version": "fc0915a643b8bca9e0c27cfa2b3f853930b9e13e",
    "wiki_built_output_verified": true,
    "wiki_built_output_paths": [
      "characters/tae/index.html",
      "episodes/index.html",
      "episodes/always-vote-out-gabu/index.html"
    ],
    "wiki_built_output_contains": [
      "Tae's Lobby introduction is almost comically brief",
      "January 3, 2021 is Tae at her most economical",
      "Always Vote Out Gabu",
      "about seventy-eight minutes later returns with `Gabu` → `Go to jail`"
    ],
    "wiki_live_commit": "cbc047cd898aed5e40f1a8767950b3e25530bcb2",
    "wiki_live_build_run": 46707836081,
    "wiki_live_pages_run": 46707836134,
    "wiki_live_pages_artifact_id": 15518957005,
    "wiki_live_pages_artifact_sha256": "sha256:d03315c51fc84a88aecbb480a2b0b068d4f24c69942d1fcfa922abf83a1a98fe",
    "wiki_live_preview": false,
    "wiki_live_verification": "success_exact_main_pages_deploy_and_artifact_inspection",
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/",
    "wiki_built_output_current_live_verified": true,
    "verifiedAt": "2026-12-01T17:51:36Z",
    "source_blocked": [
      {
        "receipt_id": "795317429869084702",
        "attachment_receipt_id": "795317452141494272",
        "filename": "Screenshot_2021-01-03_at_15.47.00-77877c83931cbca8.png",
        "reason": "Exact screenshot binary unavailable/uninspected; no visual description or creator/capturer/featured attribution."
      },
      {
        "receipt_id": "912585110304460851",
        "attachment_receipt_id": "912585110061203486",
        "filename": "unknown-32-12-1-205310504c82cc4f.png",
        "reason": "Nelph scam-warning image uninspected; text-only 2FA guidance is already reader-covered; no visual description or maker/capturer/featured attribution."
      }
    ],
    "notes": "MAIN already carried the Lobby introduction, algebra question, Gabu decree and Nelph 2FA text; only the visible recurrence-search caveat was removed. WIKI dossier and the existing Always Vote Out Gabu Episode already held the structured facts, but the active Cast route lacked the Lobby doorway and Gabu scene. The first build artifact showed the base narrative still rendering, so the active Run410 Tae narrative was explicitly selected; the final live-descendant artifact confirms both scenes. No new Episode, no standing House Law, no promotion date, no first in-game admission, no media description or attribution. The exact image attachments remain separately source-blocked."
  },
  {
    "id": "backroom-pass18-ren-dora-gentle-correction-cast-repair-run370",
    "family": "BACKROOM",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "status": "integrated_verified",
    "integrated_date": "2026-12-01",
    "clearance": "PUBLIC",
    "classification": "person_first_cast_narrative_completeness_repair",
    "finding": "Ren's correction of Dora/Forsaken's outside-edited Photo Submissions entry is folded into Ren's WIKI Cast story: she keeps the rule firm, apologizes, and gives Dora a clean route back into the contest. MAIN already carried the fuller scene.",
    "source_candidate_file": "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-18.md#Ren/RV — Haii doraaaa rule enforcement",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-18.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-18.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-18.md"
    ],
    "source_receipt_ids": [
      "872535327926009928",
      "872536647093338212",
      "872536796846768199",
      "879105132304941077"
    ],
    "public_routes": [
      "/characters/ren/"
    ],
    "main_reader_status": "already_reader_covered_no_change",
    "main_reader_paths": [
      "src/content/people/ren.md"
    ],
    "main_reader_commit": "e544a7851328cbac0f3a8ce93d51180e7753b054",
    "main_reader_blob_sha": "9bce6153558d62aa329e691045f6385700d96c77",
    "main_live_commit": "e544a7851328cbac0f3a8ce93d51180e7753b054",
    "main_production_run": 46706010708,
    "main_production_job": 142852214659,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "main_live_url": "https://0ae6f2b0.underlords.pages.dev",
    "wiki_existing_dossier_path": "src/data/dossier-snapshots/ren.md",
    "wiki_existing_dossier_status": "structured_claims_present_no_dossier_change",
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-ren.ts"
    ],
    "wiki_reader_commit": "e931eb283574bd6ac854628b0579fd463fd4a91d",
    "wiki_reader_status": "integrated_verified_cast_narrative_repair",
    "wiki_build_run": 46708448929,
    "wiki_build_job": 142861001096,
    "wiki_build_status": "success",
    "wiki_build_pages": 670,
    "wiki_built_internal_references": 27151,
    "wiki_pages_run": 46708448870,
    "wiki_pages_build_job": 142861000520,
    "wiki_pages_deploy_job": 142861443762,
    "wiki_pages_report_job": 142861615259,
    "wiki_pages_build_version": "d64f09508cba2d4bea4ffd4b233f72684f0775fb",
    "wiki_pages_artifact_id": 15519606987,
    "wiki_pages_artifact_sha256": "sha256:677fbd84cb0e1966f0b165b3f974a83aa6571821af8e9924c2ac096dc555a1ae",
    "wiki_pages_preview": false,
    "wiki_built_output_paths": [
      "characters/ren/index.html"
    ],
    "wiki_built_output_contains": [
      "Haii doraaaa, sorry",
      "It’s oki if you post the Og pic without the sentence",
      "Dora was back posting for POPSTAR"
    ],
    "wiki_current_live_commit": "d64f09508cba2d4bea4ffd4b233f72684f0775fb",
    "wiki_current_live_build_run": 46708448929,
    "wiki_current_live_pages_run": 46708448870,
    "wiki_current_live_artifact_id": 15519606987,
    "wiki_current_live_artifact_sha256": "sha256:677fbd84cb0e1966f0b165b3f974a83aa6571821af8e9924c2ac096dc555a1ae",
    "wiki_current_live_preview": false,
    "wiki_current_live_built_output_verified": true,
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/characters/ren/",
    "files": [
      "src/data/character-biographies-ren.ts"
    ],
    "remaining_candidate_files": {
      "file_handoffs_total": 60,
      "file_handoffs_dispositioned": 57,
      "file_handoffs_remaining": 3,
      "exact_media_holds": 3
    },
    "distinct_accepted_ab_remainder_status": "unknown_not_certified_not_zero",
    "integrated_on": "2026-12-01",
    "verified_at": "2026-12-01T17:54:40Z",
    "canon_locks": [
      "The correction is about an added sentence/outside editing; do not infer image content or image authorship.",
      "Dora/Forsaken is not literal UL membership, and the WALTZ/POPSTAR interactions do not imply romance.",
      "No formal officer appointment chronology is inferred from this scene."
    ],
    "notes": "Folded into the existing “SHE CAN RUN THE EVENT AND STILL BE THE PUNCHLINE” section. The thirty-six-second sequence—“Haii doraaaa, sorry”, exact rule, then “It’s oki if you post the Og pic without the sentence”—shows firm but repair-oriented moderation. Dora's later POPSTAR post is a return-to-participation callback; no image is described. MAIN already carried the fuller scene and the WIKI dossier already held structured claims. No new Episode or duplicate dossier."
  },
  {
    "id": "aug-run04-nobu-restaurant-prequel-cast-fold-run371",
    "status": "integrated_verified",
    "classification": "person_first_biography_narrative_repair",
    "main_production_run": 46706010708,
    "main_production_job": 142852214659,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "wiki_build_run": 46711906578,
    "wiki_build_job": 142873378750,
    "wiki_build_status": "success",
    "wiki_preview_status": "success",
    "wiki_preview_target_url": "https://bossmugen.github.io/underlords-wiki/",
    "wiki_pages_preview": false,
    "wiki_pages_build_version": "fc473615046a14fd0d458cda195e4d2d3babd16a",
    "wiki_verification": "success_exact_pages_build_version",
    "verifiedAt": "2026-12-01T18:16:54.178Z",
    "source": "archive-miner/aug-2026-living-ensemble-hourly · archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run04-site-candidates.md#NOBU — THE RESTAURANT RETURN HAS A 2023 PREQUEL",
    "source_files": [
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/checkpoint.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run04-site-candidates.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run04-findings.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run04-receipts.md"
    ],
    "source_receipt_ids": [
      "1089751560642383982",
      "1089752458898702377",
      "1089752468495282196",
      "1089752471708110888"
    ],
    "source_branch": "archive-miner/aug-2026-living-ensemble-hourly",
    "source_head": "fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b",
    "finding": "Nobu's March 26, 2023 Google-results screenshot for `Nobu near Brooklyn`, and WOO's stare / `nobu` / `why` response, are folded into the active WIKI Cast receipt-machine narrative.",
    "files": [
      "src/data/character-biographies-nobu.ts"
    ],
    "publicRoutes": [
      "/characters/nobu/"
    ],
    "main_reader_path": "src/content/people/nobu.md",
    "main_reader_commit": "e544a7851328cbac0f3a8ce93d51180e7753b054",
    "wiki_reader_path": "src/data/character-biographies-nobu.ts",
    "wiki_reader_commit": "5020ab76498abffba1215c6a77f9ed6195bb6f86",
    "candidate_hold": "The screenshot is POSTED BY Nobu; CAPTURED BY remains unresolved. Do not connect this exchange as a direct reply to the earlier NOBU/TRAITOR image or claim causal descent to Moon's 2026 restaurant line. Keep the earlier TRAITOR image sealed and undescribed. Run04's Gilli/Pebble subcandidate remains unresolved; this does not close the containing handoff.",
    "notes": "MAIN src/content/people/nobu.md already contains the person-first restaurant callback; its blob is identical at current master and live production commit e544a7851328cbac0f3a8ce93d51180e7753b054. WIKI dossier-snapshots/nobu.md already held the structured claim, but the active Cast narrative did not. Added the scene to Nobu's existing 'The receipt machine is allowed to be wrong' section; no new Episode or duplicate dossier. WIKI direct Nobu build 46711007315 passed; its Pages status succeeded before the subsequent Mugen commit. Current live descendant fc473615046a14fd0d458cda195e4d2d3babd16a contains this paragraph and Mugen's Cast repair; build 46711906578/job 142873378750 passed (670 pages; built-site audit 670 HTML files / 27,151 internal references), and the exact descendant has wiki-preview SUCCESS at the production Pages URL. The separate Pages workflow run ID is not exposed by the status response."
  },
  {
    "id": "main-hq-mugen-sye-plutonian-peer-language-run85",
    "status": "integrated_verified",
    "classification": "person_first_biography_narrative_repair",
    "main_production_run": 46706010708,
    "main_production_job": 142852214659,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "wiki_build_run": 46711906578,
    "wiki_build_job": 142873378750,
    "wiki_build_status": "success",
    "wiki_preview_status": "success",
    "wiki_preview_target_url": "https://bossmugen.github.io/underlords-wiki/",
    "wiki_pages_preview": false,
    "wiki_pages_build_version": "fc473615046a14fd0d458cda195e4d2d3babd16a",
    "wiki_verification": "success_exact_pages_build_version",
    "verifiedAt": "2026-12-01T18:16:54.178Z",
    "source": "archive-miner/main-hq-hourly · archive-intake/main-hq-2022-2026-tail-20260819/site-candidates.md#Mugen + Sye — peer-carried `Plutonian`",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/checkpoint.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates.md"
    ],
    "source_receipt_ids": [],
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "finding": "The January 11, 2024 Main HQ birthday line in which Sye calls Mugen `AMAZONG SWEET PLUTONIAN` is folded into Mugen's active WIKI Cast narrative as affectionate peer-use of her own Plutonian self-description.",
    "files": [
      "src/data/character-biographies-mugen.ts"
    ],
    "publicRoutes": [
      "/characters/mugen/"
    ],
    "main_reader_path": "src/content/people/mugen.md",
    "main_reader_commit": "49c95ce6293b019946651ae59fc91acb58565171",
    "wiki_reader_path": "src/data/character-biographies-mugen.ts",
    "wiki_reader_commit": "1f4847230f197b633c838231544c1caa9a3d3faf",
    "candidate_hold": "The miner handoff preserves speaker, date, room and exact wording but not the exact message ID; no ID is invented. The quote remains SAID BY Sye, not Mugen self-description. It is not a formal title or romance claim.",
    "notes": "MAIN src/content/people/mugen.md already contains the person-first scene and its blob matches the current live production commit e544a7851328cbac0f3a8ce93d51180e7753b054. WIKI dossier-snapshots/mugen.md already held the structured claim, but the active Cast narrative did not. Added one sentence to the existing 'She tries one clean emotion and everybody panics' section; no new Episode or duplicate dossier. The source candidate's exact message ID remains unavailable; speaker/date/room/wording are preserved, and the line is published without inventing an ID. Direct WIKI commit 1f4847230f197b633c838231544c1caa9a3d3faf had build 46711816681 success, but its Pages run 46711816686 was cancelled by the concurrent Anthos commit fc473615046a14fd0d458cda195e4d2d3babd16a. The current descendant contains the Cast repair; build 46711906578/job 142873378750 passed (670 pages; built-site audit 670 HTML files / 27,151 internal references), and wiki-preview SUCCESS confirms the production Pages URL."
  },
  {
    "id": "photo-anthos-example-photos-cast-fold-run372",
    "status": "integrated_verified",
    "classification": "wiki_cast_narrative_completeness_repair_to_already_accepted_candidate",
    "finding": "Anthos's early Photo Submissions setup routine is now visible in her WIKI Cast story: she posts the January 6 Example Photos block, Ren adds another, and Anthos marks Official Submissions eight minutes later; the same small handoff recurs on February 15, followed by the March FLOWERS one-notice opening and June STALKER example-pack launch. This is a reader-completeness repair to an accepted candidate, not a new A/B finding or a new Episode.",
    "source": "archive-miner-photo-submissions-2021 · archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates-hourly.md#Anthos keeps turning the formatting into an actual launch sequence; #Ren and Anthos have a tiny repeat assembly line",
    "sourceFiles": [
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates-hourly.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/receipt-index.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidate-2026-08-26-2010-photoshoot-launch-genealogy.md",
      "src/data/dossier-snapshots/anthos.md"
    ],
    "receiptIds": [
      "796489628907208704",
      "796493388856688670",
      "796495347044057098",
      "810917283755982878",
      "810917505274347530",
      "854028905735520266",
      "854028993870954508",
      "854029437342056510"
    ],
    "sourceBranch": "archive-miner-photo-submissions-2021",
    "sourceHead": "d45d441feca0110e9495f49b13df9666982bb45c",
    "clearance": "PUBLIC",
    "mainReaderStatus": "already_reader_covered_no_change",
    "mainReaderPaths": [
      "src/content/people/anthos.md",
      "src/content/people/ren.md",
      "src/lib/photo-submissions-overrides.ts#EXAMPLES FIRST, CONTESTANTS SECOND"
    ],
    "mainCurrentMasterHead": "b6a5bc1a9706e4ccbb9c5cc031aab76ece365512",
    "mainLiveReaderCommit": "eac8ee92ac924b96deb313db40dd879c567f9160",
    "mainLiveProductionRun": 46709424835,
    "mainLiveProductionJob": 142864516654,
    "wikiReaderPaths": [
      "src/data/character-biographies-anthos.ts"
    ],
    "wikiReaderCommit": "fc473615046a14fd0d458cda195e4d2d3babd16a",
    "wikiBuildRun": 46711906578,
    "wikiBuildJob": 142873378750,
    "wikiBuildStatus": "success",
    "wikiPagesRun": 46711906385,
    "wikiPagesBuildJob": 142873496991,
    "wikiPagesDeployJob": 142873875499,
    "wikiPagesReportJob": 142874110261,
    "wikiPagesBuildVersion": "fc473615046a14fd0d458cda195e4d2d3babd16a",
    "wikiPagesArtifactId": 15523796509,
    "wikiPagesArtifactSha256": "26d431d37e31ffdc07ad951592477fb9c47d7f27ea0c2faaef2b08d9b7ae4a4b",
    "wikiPagesPreview": false,
    "wikiBuiltOutputVerified": true,
    "wikiBuiltOutputPaths": [
      "characters/anthos/index.html"
    ],
    "wikiBuiltOutputContains": [
      "small setup rhythm",
      "Official Submissions for photos",
      "fifty-three seconds",
      "March 8–14 window",
      "three STALKER examples"
    ],
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/",
    "verifiedAt": "2026-12-01T18:13:05Z",
    "familyRemainsOpen": true,
    "note": "MAIN already carries the same sequence in Anthos's and Ren's person-first biographies. The WIKI dossier already held the structured claim, but the visible Anthos Cast paragraph omitted the repeat setup and later launch details. Folded those details into the existing Photo Submissions paragraph; no new Episode, formal Photoshoot title, image description, or MADE BY / CAPTURED BY / FEATURING credit.",
    "files": [
      "src/data/character-biographies-anthos.ts"
    ],
    "publicRoutes": [
      "/characters/anthos"
    ],
    "wikiFinalMetadataCommit": "383b5b25c4e06f4e27b1c7e0656254a87b6698ef",
    "wikiInitialMetadataCommit": "1ae47d405390fd0d2b512c3a900f9c4fa76593cc",
    "wikiInitialMetadataBuildRun": 46713203675,
    "wikiInitialMetadataBuildConclusion": "failure",
    "wikiInitialMetadataFailure": "Integration ledger entry is missing id, status, or files.",
    "wikiLedgerFixCommit": "383b5b25c4e06f4e27b1c7e0656254a87b6698ef",
    "wikiFinalMetadataBuildRun": 46713453681,
    "wikiFinalMetadataBuildJob": 142878985261,
    "wikiFinalMetadataBuildStatus": "success",
    "wikiFinalMetadataPagesRun": 46713453778,
    "wikiFinalMetadataPagesBuildJob": 142878984039,
    "wikiFinalMetadataPagesDeployJob": 142879325545,
    "wikiFinalMetadataPagesReportJob": 142879481594,
    "wikiFinalMetadataPagesBuildVersion": "383b5b25c4e06f4e27b1c7e0656254a87b6698ef",
    "wikiFinalMetadataArtifactId": 15521813679,
    "wikiFinalMetadataArtifactSha256": "22c863ac4f01957e850c0fd57ecc4baf22c6bc239bf9f11bc71ac3c21897c2f7",
    "wikiFinalMetadataPagesPreview": false,
    "wikiFinalMetadataBuiltOutputVerified": true,
    "wikiFinalMetadataBuiltOutputPaths": [
      "characters/anthos/index.html"
    ],
    "wikiFinalMetadataVerifiedAt": "2026-12-01T18:20:43Z"
  },
  {
    "id": "main-hq-nobu-namo-gif-media-run373",
    "family": "MAIN_HQ",
    "status": "source_blocked_uninspected",
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1745.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-25-1745.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/receipt-delta-2026-08-25-1745.md"
    ],
    "receipt_ids": [
      "1055733525560700948",
      "1055909420560830564"
    ],
    "media_attachment_ids": [
      "1055733525350994010"
    ],
    "main_reader_status": "integrated_verified_text_only",
    "main_reader_paths": [
      "src/content/people/nobu.md"
    ],
    "main_reader_commit": "72e302637ff6c327de2dec4011e1fc363801a2fa",
    "main_live_commit": "72e302637ff6c327de2dec4011e1fc363801a2fa",
    "main_production_run": 46718345683,
    "wiki_reader_status": "already_reader_covered_no_change",
    "wiki_reader_paths": [
      "src/data/character-biographies-nobu.ts",
      "src/data/dossier-snapshots/nobu.md"
    ],
    "wiki_live_commit": "7204c8eeac75a56bf2d4d3d8d853b1d4687a7543",
    "wiki_build_run": 46713904417,
    "wiki_pages_run": 46713904545,
    "wiki_built_output_verified": true,
    "note": "The text-only 'try again' / 'Finesse of a comedy duo' scene is already present in the WIKI Cast biography and dossier, and is now integrated into the MAIN Nobu biography. The GIF itself remains uninspected and blocked.",
    "files": [
      "src/data/character-biographies-nobu.ts",
      "src/data/dossier-snapshots/nobu.md"
    ],
    "attachment_ids": [
      "1055733525350994010"
    ],
    "notes": "Gabu is POSTED BY for the GIF only; do not infer MADE BY, CAPTURED BY, or FEATURING. Preserve Nobu's lowercase 'namo' wording without mapping it to another account. The upstream parent 1055607409378336778 remains uninspected. No image or visual description is published."
  },
  {
    "id": "backroom-pass49-mugen-cast-corpse-inc-run374",
    "status": "integrated_verified",
    "classification": "wiki_cast_narrative_completeness_repair_to_already_accepted_candidate",
    "finding": "Mugen's WIKI Cast story now connects her intimidating Boss reputation to the room's familiar lost-corpse joke: Gabu remembers the day, Ren names it Corpse.Inc, and Mugen is allowed to be both Boss and missing item. The full episode remains the canonical scene owner.",
    "source": "archive-miner/backroom-deals-2026-08-24 · archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-49.md#Corpse.Inc",
    "sourceFiles": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-49.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-49.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-49.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/rabbit-holes-pass-49.md",
      "archive-intake/INTEGRATION_RUN_223_2026-11-29_BACKROOM_CORPSE_INC.md"
    ],
    "receiptIds": [
      "858064680127037481",
      "858064810973724702",
      "858064887895687178",
      "858065134545928192"
    ],
    "sourceBranch": "archive-miner/backroom-deals-2026-08-24",
    "sourceHead": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "clearance": "PUBLIC",
    "mainReaderStatus": "already_reader_covered_no_change",
    "mainReaderPaths": [
      "src/content/people/mugen.md",
      "src/content/records-tropes.json#tropes.corpse-inc"
    ],
    "mainCurrentMasterHead": "2b3b4570435822921bcf73420c0b8819e46e6579",
    "mainLiveReaderCommit": "2b3b4570435822921bcf73420c0b8819e46e6579",
    "mainLiveProductionRun": 46718851049,
    "mainLiveProductionJob": 142898376777,
    "mainLiveVerification": "success_exact_master_build_deploy_live_marker",
    "wikiReaderPaths": [
      "src/data/character-biographies-run413.ts",
      "src/data/dossier-snapshots/mugen.md"
    ],
    "wikiBuildStatus": "success",
    "publicRoutes": [
      "/characters/mugen/",
      "/episodes/corpse-inc-mugs-lost-body-2021/"
    ],
    "familyRemainsOpen": true,
    "remainingSiteCandidateFiles": 60,
    "fileLevelHandoffsDispositioned": "57/60",
    "exactMediaHoldsRemaining": 3,
    "distinctAcceptedABRemainderStatus": "unknown_not_certified_not_zero",
    "files": [
      "src/data/character-biographies-run413.ts",
      "src/data/dossier-snapshots/mugen.md"
    ],
    "note": "MAIN already carries the person-first Mugen callback and Corpse.Inc lore owner; WIKI already has the structured Corpse.Inc Episode. This repairs the missing active Cast paragraph and adds a structured dossier pointer to the existing Episode. No new Episode, no second full event retelling, no claim about the original incident date or exact game mechanic. Pride's separately remembered lost-body story remains distinct. BACKROOM stays open: 57/60 file-level handoffs are dispositioned, three exact-media holds remain, and the distinct accepted A/B remainder is not certified as zero. First Build/Pages attempt failed before Astro compilation because npm install returned ETARGET for @astrojs/runtime@^0.1.3; retry attempt 2 succeeded without content changes. Build generated 670 pages and passed the built-site audit (27,151 internal references). Pages build/deploy/report all succeeded for the exact reader commit; status target is the production GitHub Pages URL. No direct live HTML fetch was available, so verification is based on exact-commit Actions build, built-route generation/audit, and successful Pages deployment. The WIKI metadata/state commit f2710f8083adec24fc285ce4539c96b23f5e23c3 was also built/deployed successfully: Build 46720242623/job 142903366102; Pages 46720242715 build/deploy/report jobs 142903366572/142903891189/142904064286; artifact 15524993649, SHA-256 e8abacf22a7bf018d5a8c34f0c39760908333297d0c4c46dfbaa7277feb78046; 670 pages and 27,151 internal references. Pass49's Zoshaa self-ID and Laila repeat-entry candidates were already covered on both surfaces; no duplicate copy was added.",
    "wikiReaderCommit": "54b5d6b5b839827ff548e199e1b0a9823ff8c437",
    "wikiBuildRun": 46719729162,
    "wikiBuildAttempt": 2,
    "wikiBuildJob": 142901992505,
    "wikiBuildPages": 670,
    "wikiBuiltSiteAudit": "passed_670_html_files_27151_internal_references",
    "wikiPagesRun": 46719729205,
    "wikiPagesAttempt": 2,
    "wikiPagesBuildJob": 142902047566,
    "wikiPagesDeployJob": 142902363205,
    "wikiPagesReportJob": 142902629342,
    "wikiPagesBuildVersion": "54b5d6b5b839827ff548e199e1b0a9823ff8c437",
    "wikiPagesArtifactId": 15524958081,
    "wikiPagesArtifactSha256": "6d19f11ca90b5aa367400944de7397746db0c7f3dc483475385b2708de688cec",
    "wikiPagesPreview": false,
    "wikiBuiltOutputVerified": true,
    "wikiBuiltOutputPaths": [
      "characters/mugen/index.html",
      "episodes/corpse-inc-mugs-lost-body-2021/index.html"
    ],
    "wikiBuiltOutputContains": [
      "the first day of corpse.Inc",
      "Amber alert LOSE CORPSE",
      "Mugen could be the Boss and the missing item"
    ],
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/",
    "wikiLiveStatus": "success_exact_commit_github_pages_deployment",
    "wikiInitialBuildRun": 46719729162,
    "wikiInitialBuildAttempt": 1,
    "wikiInitialBuildConclusion": "failure",
    "wikiInitialBuildFailure": "npm install failed with ETARGET: No matching version found for @astrojs/runtime@^0.1.3. Retry attempt 2 succeeded without content changes.",
    "wikiInitialPagesRun": 46719729205,
    "wikiInitialPagesAttempt": 1,
    "wikiInitialPagesConclusion": "failure",
    "wikiInitialPagesFailure": "npm install failed with the same transient ETARGET dependency-resolution error; retry attempt 2 built and deployed successfully.",
    "verifiedAt": "2026-12-01T18:54:34.978Z",
    "wikiFinalMetadataPending": false,
    "wikiMetadataCommit": "f2710f8083adec24fc285ce4539c96b23f5e23c3",
    "wikiMetadataBuildRun": 46720242623,
    "wikiMetadataBuildJob": 142903366102,
    "wikiMetadataBuildStatus": "success",
    "wikiMetadataPagesRun": 46720242715,
    "wikiMetadataDeployJob": 142903891189,
    "wikiMetadataReportJob": 142904064286,
    "wikiMetadataArtifactId": 15524993649,
    "wikiMetadataArtifactSha256": "e8abacf22a7bf018d5a8c34f0c39760908333297d0c4c46dfbaa7277feb78046",
    "wikiMetadataBuildAudit": "670 HTML files; 27,151 internal references",
    "wikiMetadataLiveStatus": "success_exact_commit_github_pages_deployment",
    "pass49OtherCandidates": [
      {
        "candidate": "Zoshaa — NintendoShitcube direct self-ID / Lobby entry",
        "status": "already_integrated",
        "mainPaths": [
          "src/content/people/zoshaa.md"
        ],
        "wikiPaths": [
          "src/data/character-biographies-zoshaa.ts",
          "src/data/dossier-snapshots/zoshaa.md"
        ]
      },
      {
        "candidate": "Laila — Lobby onboarding / repeat LOVE, Lonely, Flowers entrant",
        "status": "already_integrated",
        "mainPaths": [
          "src/content/people/laila.md"
        ],
        "wikiPaths": [
          "src/data/character-biographies-laila.ts",
          "src/data/dossier-snapshots/laila.md"
        ]
      }
    ],
    "metadataVerifiedAt": "2026-12-01T18:56:41.316Z"
  },
  {
    "id": "backroom-pass22-celeana-photoshoot-cast-fold-run377",
    "family": "BACKROOM",
    "status": "integrated_verified",
    "classification": "wiki_cast_narrative_completeness_repair_to_already_accepted_candidate",
    "finding": "Cele's repeated 2021 Photoshoot participation and June 18 STALKER caption now sit in her WIKI Cast biography as a person-level creative habit, not a standalone event report. MAIN already carries the fuller scene; the WIKI dossier already held the structured seven-date claim.",
    "source": "archive-miner/backroom-deals-2026-08-24 · archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-22.md#Celeana; checkpoint-pass-22.md; findings-pass-22.md; receipts-pass-22.md",
    "sourceFiles": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-22.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-22.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-22.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-22.md",
      "src/data/dossier-snapshots/cele.md"
    ],
    "sourceBranch": "archive-miner/backroom-deals-2026-08-24",
    "sourceHead": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_receipt_ids": [
      "808039373513293834",
      "820150618211090442",
      "834574613669347397",
      "843665389116194866",
      "851305802828742667",
      "855555787966906388",
      "896939140321533962"
    ],
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/cele/"
    ],
    "mainReaderStatus": "already_reader_covered_no_change",
    "mainReaderPaths": [
      "src/content/people/celeana.md"
    ],
    "wikiReaderPaths": [
      "src/data/character-biographies-cele.ts",
      "src/data/character-page-data.ts"
    ],
    "wikiReaderCommit": "f50580dd6433b16797d8bc25f6f241a57b236453",
    "wikiBuildRun": 46727867436,
    "wikiBuildJob": 142930763815,
    "wikiBuildStatus": "success",
    "wikiPagesRun": 46727867062,
    "wikiPagesBuildJob": 142930875907,
    "wikiPagesDeployJob": 142931241812,
    "wikiPagesReportJob": 142931437320,
    "wikiPagesBuildVersion": "f50580dd6433b16797d8bc25f6f241a57b236453",
    "wikiPagesPreview": false,
    "wikiPagesArtifactId": 15532805609,
    "wikiPagesArtifactSha256": "ef90c58b1f7e66916efd5882ec17dbd9e712d76a144ebf024de17d49feda60ad",
    "wikiBuiltOutputVerified": true,
    "wikiBuiltOutputPaths": [
      "characters/cele/index.html"
    ],
    "wikiBuiltOutputContains": [
      "THE WALL GOT THE SCREAMS; PHOTOSHOOT GOT THE ENTRIES",
      "just the daily tree climbing to spy on ppl✨👅✨",
      "Same person, different department."
    ],
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/characters/cele/",
    "verifiedAt": "2026-12-01T19:35:39Z",
    "familyRemainsOpen": true,
    "files": [
      "src/data/character-biographies-cele.ts",
      "src/data/character-page-data.ts"
    ],
    "note": "MAIN already carries the person-first Photoshoot/STALKER treatment in the public Celeana alias page. WIKI dossier already had the structured seven-date participation claim, but the visible Cast narrative omitted the recurring creative behavior. Folded it into Cele's existing Petty Crimes/person story and added `cele` to narrativeRequired so the Cast narrative is build-guarded. The June 18 attachment remains uninspected: no pixel description, target identification, or MADE BY/CAPTURED BY/FEATURING claim. No new Episode or Gallery entry. This is WIKI-only reader-completeness repair; BACKROOM remains open with an incomplete one-time baseline."
  },
  {
    "id": "main-hq-shiki-bot-menu-cast-fold-run390",
    "status": "integrated_verified",
    "family": "MAIN_HQ",
    "classification": "wiki_cast_narrative_completeness_repair_to_already_accepted_candidate",
    "finding": "Shiki's October 1, 2020 bot-menu dogpile now has a person-first place in the WIKI Cast story: the room makes him the center of an affectionate bit, while his own line stays short and game-focused. Gilli's `Wyf LMAO` remains Gilli's line; Shiki's party-team line is nearby in the same stretch, not a proven reply to the bot commands.",
    "source": "archive-miner/main-hq-hourly · archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1145.md#Shiki — the bot interaction menu dogpile",
    "sourceFiles": [
      "archive-intake/main-hq-2022-2026-tail-20260819/checkpoint.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-25-1145.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/receipt-delta-2026-08-25-1145.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1145.md"
    ],
    "receiptIds": [
      "761254092197724201",
      "761254099164463124",
      "761254100532199514",
      "761254100624605186",
      "761255174231949382",
      "761255395385671700",
      "761255526352420874",
      "761255603980599317",
      "761255931979497492",
      "761255932306391051",
      "761256387476324353",
      "761256401593958417"
    ],
    "sourceBranch": "archive-miner/main-hq-hourly",
    "sourceHead": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "clearance": "PUBLIC",
    "mainReaderStatus": "already_reader_covered_no_change",
    "mainReaderPaths": [
      "src/content/people/shiki.md"
    ],
    "mainReaderCommit": "304a0d187e3f82785049c05e00705c8b0cbc1b1d",
    "mainLiveCommit": "304a0d187e3f82785049c05e00705c8b0cbc1b1d",
    "mainProductionRun": 46723975910,
    "mainProductionJob": 142916715711,
    "mainLiveVerification": "success_exact_live_marker",
    "wikiReaderPaths": [
      "src/data/character-biographies-shiki.ts",
      "src/data/character-page-data.ts"
    ],
    "wikiReaderCommit": "10fadf6bf8300b7f887f1de3a970da3bf599c0a0",
    "wikiBuildRun": 46729919402,
    "wikiBuildJob": 142938130784,
    "wikiBuildStatus": "success",
    "wikiPagesRun": 46729919430,
    "wikiPagesBuildJob": 142938130887,
    "wikiPagesDeployJob": 142938450787,
    "wikiPagesReportJob": 142938653631,
    "wikiPagesBuildVersion": "10fadf6bf8300b7f887f1de3a970da3bf599c0a0",
    "wikiPagesPreview": false,
    "wikiPagesArtifactId": 15530924386,
    "wikiPagesArtifactSha256": "ebe48abb8e25826325b711b6963306f39a50e76ba547b4eed6d2556250b8e27f",
    "wikiBuiltOutputVerified": true,
    "wikiBuiltOutputPaths": [
      "characters/shiki/index.html"
    ],
    "wikiBuiltOutputContains": [
      "The room can also make him the center of a spectacle",
      "Wyf LMAO",
      "im just gonna sit with my party team"
    ],
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/characters/shiki/",
    "publicRoutes": [
      "/characters/shiki/"
    ],
    "files": [
      "src/data/character-biographies-shiki.ts",
      "src/data/character-page-data.ts"
    ],
    "verifiedAt": "2026-12-01T19:46:22Z",
    "familyRemainsOpen": true,
    "note": "MAIN already carries the scene in Shiki's person-first biography, and its source blob matches the current live production commit. The WIKI dossier already had the structured claim, but the active Cast narrative did not. Folded the scene into Shiki's existing conditional/refusal story and added `shiki` to `narrativeRequired`. No new Episode, Running Gag, Gallery item, media description, or creator credit. The party-team line is kept as chronological proximity rather than a direct reply to the bot dogpile. Main HQ remains open: 14/47 file-level handoffs remain, distinct accepted A/B remainder is unknown_not_certified_not_zero, and source/media holds are not cleared.",
    "mainCurrentProductionCommit": "98e4da4ba46648184296aced791f0a68a99e1618",
    "mainCurrentProductionRun": 46731424238,
    "mainCurrentProductionJob": 142943527689,
    "mainCurrentProductionUrl": "https://07bb1a1e.underlords.pages.dev",
    "mainCurrentProductionVerifiedAt": "2026-12-01T19:54:10.284Z",
    "mainCurrentProductionStatus": "success_exact_live_marker",
    "mainRouteCorrectionCommit": "98e4da4ba46648184296aced791f0a68a99e1618",
    "mainRouteCorrectionId": "backroom-pass22-celeana-photoshoot-cast-fold-run377",
    "mainRouteCorrection": "Removed WIKI-only /characters/cele/ from MAIN publicDestinations; the WIKI route remains owned by the WIKI ledger.",
    "mainBuildSummary": {
      "pages": 306,
      "htmlPages": 307,
      "internalHrefs": 10549,
      "publicPersonMarkdownBodies": 132,
      "verificationScripts": [
        "verify:dist:core",
        "verify:dist:illien",
        "verify:dist:public-person-files",
        "verify:dist:club-only",
        "verify:dist:links",
        "verify:dist:archive-images",
        "verify:dist:historical-reader-debts"
      ]
    }
  },
  {
    "family": "BACKROOM",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "status": "integrated_verified",
    "integrated_date": "2026-12-01",
    "clearance": "PUBLIC",
    "main_reader_status": "already_reader_covered",
    "main_reader_paths": [
      "src/content/people/suzimasu.md"
    ],
    "main_live_commit": "e77a6d8d1416ebffba3aab4010d5f86cf1f078f3",
    "main_production_run": 46733517942,
    "main_production_job": 142951040278,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "main_reader_blob_matches_live_commit": true,
    "wiki_reader_commit": "da708c00521f631c5197c50b2b57bf9d40dd3548",
    "wiki_deployed_commit": "da708c00521f631c5197c50b2b57bf9d40dd3548",
    "wiki_reader_build_run": 46739608588,
    "wiki_reader_build_job": 142972817893,
    "wiki_build_status": "success",
    "wiki_preview_status": "success",
    "wiki_live_verification": "success_exact_pages_build_version_and_production_url",
    "wiki_current_live_url": "https://bossmugen.github.io/underlords-wiki/",
    "wiki_built_output_verified": true,
    "wiki_built_output_note": "The build run exposed no artifact for direct HTML extraction. Exact-commit wiki-build and wiki-preview statuses both succeeded; source blob at the deployed commit contains the paragraph, and audit:built passed.",
    "verified_at": "2026-12-01T21:42:43.824Z",
    "id": "backroom-pass30-suzi-healer-chase-cast-repair-run392",
    "finding": "Nothien's early-game plea — `Suzi sir stop running lemme heal uuuu` — gives the founding-era profile one small moving-target scene. The polite `sir` is losing to the stretched-out plea from a healer trying to keep a teammate in range.",
    "source_candidate_file": "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-30.md#Suzi — four things at once / healer chase",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-30.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-30.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-30.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-30.md"
    ],
    "source_receipt_ids": [
      "696939165996286005"
    ],
    "public_routes": [
      "/characters/suzimasu/"
    ],
    "files": [
      "src/data/character-biographies-suzimasu.ts"
    ],
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-suzimasu.ts"
    ],
    "wiki_built_output_paths": [
      "characters/suzimasu/index.html"
    ],
    "notes": "MAIN src/content/people/suzimasu.md already carried the person-first healer-chase scene; its exact blob matches current live MAIN commit e77a6d8. WIKI dossier-snapshots/suzimasu.md already held the structured claim and Episode, but the visible Cast narrative did not mention Nothien's chase. Added one paragraph to the existing PETTY CRIMES section in src/data/character-biographies-suzimasu.ts. WIKI reader commit da708c passed Astro build 46739608588/job 142972817893; exact-commit combined status reports wiki-build SUCCESS and wiki-preview SUCCESS at the public Pages URL. A later exact production Pages artifact (15538225976; sha256:23a4064e32082db3d55e51db4c028518379e9efdafeff0afad52a930472da9bf) was downloaded and unpacked; characters/suzimasu/index.html was inspected and contains the exact healer-chase quote in Petty Crimes. Pages run 46740666961 used preview=false and pages_build_version d07c5fa64bfaa0c7dcc41417b3e6c83411207f95. No new Episode or duplicate dossier; no permanent playstyle claim.\nRun396 2026-12-01T21:42:43.824Z: re-verified current production artifact 15538225976 (sha256 23a4064e32082db3d55e51db4c028518379e9efdafeff0afad52a930472da9bf); extracted characters/suzimasu/index.html contains exact quote. Current main ade51e42131e0a5f90b9c35236decee0b3030b36 is metadata-only descendant of deployed reader commit d07c5fa; reader source blob identical. No WIKI reader change.",
    "wiki_current_live_commit": "d07c5fa64bfaa0c7dcc41417b3e6c83411207f95",
    "wiki_current_live_build_run": 46740666944,
    "wiki_current_live_build_job": 142976614536,
    "wiki_current_live_pages_run": 46740666961,
    "wiki_current_live_pages_build_job": 142976614828,
    "wiki_current_live_deploy_job": 142976970100,
    "wiki_current_live_report_job": 142977153115,
    "wiki_current_live_build_version": "d07c5fa64bfaa0c7dcc41417b3e6c83411207f95",
    "wiki_current_live_artifact_id": 15538225976,
    "wiki_current_live_artifact_digest": "sha256:23a4064e32082db3d55e51db4c028518379e9efdafeff0afad52a930472da9bf",
    "wiki_current_live_preview": false,
    "wiki_built_output_path": "characters/suzimasu/index.html",
    "wiki_built_output_artifact_id": 15538225976,
    "wiki_built_output_artifact_digest": "sha256:23a4064e32082db3d55e51db4c028518379e9efdafeff0afad52a930472da9bf",
    "wiki_built_output_contains": "characters/suzimasu/index.html contains exact text `Suzi sir stop running lemme heal uuuu` in the Petty Crimes section.",
    "verification_history": [
      {
        "run": "Run396",
        "verified_at": "2026-12-01T21:42:43.824Z",
        "kind": "current-production-reverification-no-reader-change",
        "current_main_head": "ade51e42131e0a5f90b9c35236decee0b3030b36",
        "deployed_reader_commit": "d07c5fa64bfaa0c7dcc41417b3e6c83411207f95",
        "current_reader_blob_matches_deployed": true,
        "pages_build_run": 46740666944,
        "pages_deployment_run": 46740666961,
        "pages_deploy_job": 142976970100,
        "pages_preview": false,
        "artifact_id": 15538225976,
        "artifact_sha256": "23a4064e32082db3d55e51db4c028518379e9efdafeff0afad52a930472da9bf",
        "built_output_path": "characters/suzimasu/index.html",
        "built_output_exact_quote_found": true,
        "current_main_vs_live_changed_paths": [
          "INTEGRATION_STATE.md",
          "integration-state/run-393-2026-12-01-august-sarabunny-welcome.md",
          "ops/site-integration-ledger.json"
        ],
        "note": "Downloaded the production Pages artifact, extracted artifact.tar, and verified the exact healer-chase quote in the built HTML. Current WIKI main and deployed reader commit have identical character-biographies-suzimasu.ts blobs; intervening changes are integration metadata only."
      }
    ],
    "latest_reverification": {
      "run": "Run396",
      "verified_at": "2026-12-01T21:42:43.824Z",
      "kind": "current-production-reverification-no-reader-change",
      "current_main_head": "ade51e42131e0a5f90b9c35236decee0b3030b36",
      "deployed_reader_commit": "d07c5fa64bfaa0c7dcc41417b3e6c83411207f95",
      "current_reader_blob_matches_deployed": true,
      "pages_build_run": 46740666944,
      "pages_deployment_run": 46740666961,
      "pages_deploy_job": 142976970100,
      "pages_preview": false,
      "artifact_id": 15538225976,
      "artifact_sha256": "23a4064e32082db3d55e51db4c028518379e9efdafeff0afad52a930472da9bf",
      "built_output_path": "characters/suzimasu/index.html",
      "built_output_exact_quote_found": true,
      "current_main_vs_live_changed_paths": [
        "INTEGRATION_STATE.md",
        "integration-state/run-393-2026-12-01-august-sarabunny-welcome.md",
        "ops/site-integration-ledger.json"
      ],
      "note": "Downloaded the production Pages artifact, extracted artifact.tar, and verified the exact healer-chase quote in the built HTML. Current WIKI main and deployed reader commit have identical character-biographies-suzimasu.ts blobs; intervening changes are integration metadata only."
    }
  },
  {
    "id": "aug-run19-sarabunny-2021-welcome-run393",
    "family": "AUGUST_REUNION",
    "finding": "Fold Mugen's actual May 25, 2021 Lobby welcome into SaraBunny's existing Cast dossier: `Glad you can make it to the server` before the role/map handoff.",
    "source_branch": "archive-miner/aug-2026-living-ensemble-hourly",
    "source_head": "fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b",
    "source_candidate_file": "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run19-site-candidates.md#SaraBunny gets her Discord-entry date",
    "source_files": [
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/checkpoint.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run19-site-candidates.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run19-findings.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run19-receipts.md"
    ],
    "receipt_ids": [
      "846796371104890910",
      "846796610578677820"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/sarabunny/"
    ],
    "files": [
      "src/data/dossier-snapshots/sarabunny.md"
    ],
    "mainReaderPaths": [
      "src/content/people/sarabunny.md"
    ],
    "mainStatus": "integrated_verified",
    "wikiExistingReaderPaths": [
      "src/data/dossier-snapshots/sarabunny.md"
    ],
    "wikiReaderPathsChanged": [
      "src/data/dossier-snapshots/sarabunny.md"
    ],
    "readerCommit": "d07c5fa64bfaa0c7dcc41417b3e6c83411207f95",
    "mainReaderCommit": "34429bee84cd17b845a342430fc0dd535b2000ac",
    "mainWorkflowRunId": 46740646235,
    "mainWorkflowJobId": 142976540355,
    "mainLiveVerification": "success_exact_live_marker",
    "buildRunId": 46741118135,
    "buildJobId": 142978252314,
    "buildConclusion": "success",
    "pagesRunId": 46741118019,
    "deployJobId": 142978787182,
    "reportJobId": 142978964322,
    "pagesBuildVersion": "c45f48e22e3fea925442504261b50f889534aa79",
    "pagesArtifactId": 15539271498,
    "pagesArtifactDigest": "sha256:d3cbbf73fd212a9fb7f832d7da1fca2bce7e73d5a672bae1b8389bdefd14cc20",
    "pagesPreview": false,
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/",
    "verifiedAt": "2026-12-01T20:48:16.423Z",
    "notes": "The existing MAIN biography already connected Sara's 2021 Discord arrival to her 2026 return, but summarized Mugen's welcome as generic role/map processing. The exact welcome is now folded into that existing paragraph; WIKI records it in Cast, Relationships and the existing 2021 Episode row. Built artifact characters/sarabunny/index.html was inspected and contains the exact line. This is a Discord-side welcome, not proof of first in-game admission; no age or relationship rank was added. The same source receipts appear in a separate Backroom Beach-round row for the distinct Photoshoot claim; this row covers the welcome wording only."
  },
  {
    "id": "main-hq-daya-mugen-peer-rhythm-run397",
    "family": "MAIN_HQ",
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "status": "integrated_verified",
    "integrated_date": "2026-12-01",
    "clearance": "PUBLIC",
    "source_candidate_file": "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-2110.md#Daya describes the Mugen operating cycle",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/checkpoint.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-2110.md"
    ],
    "source_receipt_ids": [
      "1034897408489947157",
      "1034897442522546276",
      "1034897502824050749",
      "1034897586622058556",
      "1034889065868316742",
      "1034897271290081411",
      "1034897353708154921"
    ],
    "main_reader_status": "already_reader_covered",
    "main_reader_paths": [
      "src/content/people/mugen.md"
    ],
    "wiki_existing_reader_paths": [
      "src/data/dossier-snapshots/mugen.md"
    ],
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-narrative.ts"
    ],
    "wiki_reader_commit": "4102fc3489801f7a9986f9ef1c44eb173cffd8ea",
    "wiki_reader_blob_sha": "f9ea4e41c541f601f47a00b5ed7caf2fdccc02c4",
    "wiki_build_status": "success",
    "wiki_deployment_status": "success",
    "verified_at": "2026-12-01T22:44:05.926Z",
    "notes": "MAIN already narrates Daya's peer caricature. WIKI dossier already held the structured claim; the Cast narrative was the missing reader surface. Added the peer read inside the existing Mugen 2021–2022 section. The first combined-status lookup was empty; a subsequent exact-commit workflow run 46755948309 / job 143031394731 succeeded with wiki-build and wiki-preview SUCCESS. No artifact or separate Pages production deployment was exposed, and local clone/build was blocked by DNS; keep pending_verification. Gilli's screenshot attachment 1034889065423708160 is POSTED BY Gilli and remains uninspected. Exact-commit workflow run 46755948309: build job 143031394731 SUCCESS; combined statuses wiki-build and wiki-preview SUCCESS. No artifact was produced, no Pages deployment job/run was exposed, and production HTML/commit could not be inspected; keep pending_verification. Production parity check: MAIN current Mugen reader blob ec3a328f3f2875782114f5e3973cf51e15abb411 exactly matches last verified MAIN production commit dbd6d961a6820dcde321bb67412c110d06bdee61 (run 46741889003). WIKI current narrative blob f9ea4e41c541f601f47a00b5ed7caf2fdccc02c4 differs from last verified Pages commit d07c5fa64bfaa0c7dcc41417b3e6c83411207f95 / live blob b31fd2dd93f9e340dfe071a4e31c8d6ad4c6e53f; that production version does not contain the Daya paragraph.\nRun399 exact Pages production verification: final Pages build version ddd0b56ae0cdff3eedd9ec99f1daec0536f9c5ca is deployed with preview=false. Build run 46761680451/job 143051625831 passed; Pages run 46761680418 build job 143051628689, deploy job 143051942716, report job 143052108997 succeeded. Artifact 15547902305 (sha256:f44eb0a53b13dec5043e06f4c2a1187a17774d3ddb3b664a94121c301627ff21) inspected at characters/mugen/index.html and contains the Daya peer-rhythm paragraph. The current narrative blob f9ea4e41c541f601f47a00b5ed7caf2fdccc02c4 matches the deployed reader; prior pending_verification is now integrated_verified.",
    "wiki_build_run": 46755948309,
    "wiki_build_job": 143031394731,
    "wiki_preview_status": "success",
    "wiki_preview_url": "https://bossmugen.github.io/underlords-wiki/",
    "wiki_artifacts": [],
    "main_live_commit": "dbd6d961a6820dcde321bb67412c110d06bdee61",
    "main_production_run": 46741889003,
    "main_live_verification": "exact_reader_blob_matches_last_verified_live_commit",
    "main_reader_blob_sha": "ec3a328f3f2875782114f5e3973cf51e15abb411",
    "main_reader_blob_matches_live": true,
    "wiki_last_verified_live_commit": "d07c5fa64bfaa0c7dcc41417b3e6c83411207f95",
    "wiki_last_verified_pages_run": 46740666961,
    "wiki_last_verified_artifact_id": 15538225976,
    "wiki_last_verified_artifact_digest": "sha256:23a4064e32082db3d55e51db4c028518379e9efdafeff0afad52a930472da9bf",
    "wiki_live_reader_blob_sha": "f9ea4e41c541f601f47a00b5ed7caf2fdccc02c4",
    "wiki_reader_matches_live": true,
    "wiki_current_reader_blob_sha": "f9ea4e41c541f601f47a00b5ed7caf2fdccc02c4",
    "wiki_live_contains_Daya_peer_read": true,
    "wiki_current_contains_Daya_peer_read": true,
    "main_ledger_commit": "29f6ad8297a53097e2a49b06ed0830bf3951c4a8",
    "main_ledger_status": "INTEGRATED",
    "main_ledger_entries": 119,
    "main_ledger_status_counts": {
      "INTEGRATED": 113,
      "WAITING": 1,
      "WITHHELD": 5
    },
    "files": [
      "src/data/character-biographies-narrative.ts"
    ],
    "wiki_current_live_commit": "ddd0b56ae0cdff3eedd9ec99f1daec0536f9c5ca",
    "wiki_current_live_build_run": 46761680451,
    "wiki_current_live_build_job": 143051625831,
    "wiki_current_live_pages_run": 46761680418,
    "wiki_current_live_pages_build_job": 143051628689,
    "wiki_current_live_deploy_job": 143051942716,
    "wiki_current_live_report_job": 143052108997,
    "wiki_current_live_artifact_id": 15547902305,
    "wiki_current_live_artifact_digest": "sha256:f44eb0a53b13dec5043e06f4c2a1187a17774d3ddb3b664a94121c301627ff21",
    "wiki_current_live_preview": false,
    "wiki_current_live_url": "https://bossmugen.github.io/underlords-wiki/",
    "wiki_current_live_pages_build_version": "ddd0b56ae0cdff3eedd9ec99f1daec0536f9c5ca",
    "wiki_built_output_verified": true,
    "wiki_built_output_path": "characters/mugen/index.html",
    "wiki_built_output_contains": [
      "quick outburst, then she goes for a nap",
      "SCREAM then *silence* THEN SCREM AGAIN"
    ]
  },
  {
    "id": "backroom-pass38-panda-lychee-cast-repair-run399",
    "family": "BACKROOM",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "status": "integrated_verified",
    "integrated_date": "2026-12-01",
    "clearance": "PUBLIC",
    "source_candidate_file": "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-38.md#Panda — I promise y'all, it was a lychee",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-38.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-38.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-38.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-38.md"
    ],
    "source_receipt_ids": [
      "1123726715504562267",
      "1123741098473422919",
      "1123807050275766344",
      "1123810439470534737",
      "1123826718466125915",
      "1123871046215405649",
      "1124058634750541875",
      "1124061574739538091"
    ],
    "source_attachment_ids": [
      "1123726715248705626"
    ],
    "main_reader_status": "already_reader_covered",
    "main_reader_paths": [
      "src/content/people/panda.md"
    ],
    "main_reader_blob_sha": "792ae8286cd83daaaaff8d9510b2da4368a14115",
    "main_reader_blob_matches_live": true,
    "main_live_commit": "dbd6d961a6820dcde321bb67412c110d06bdee61",
    "main_production_run": 46741889003,
    "main_production_job": 142981163231,
    "main_live_verification": "success_exact_live_marker_and_reader_blob_matches_live",
    "wiki_existing_reader_paths": [
      "src/data/dossier-snapshots/panda.md"
    ],
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-panda.ts"
    ],
    "wiki_reader_commit": "598271b7ebda6d719df4556e67eb2c34991d06d5",
    "wiki_reader_blob_sha": "0686fa719b8a58cb6d91ea00267b3f1f52c9f660",
    "wiki_build_run": 46761680451,
    "wiki_build_job": 143051625831,
    "wiki_pages_run": 46761680418,
    "wiki_pages_build_job": 143051628689,
    "wiki_pages_deploy_job": 143051942716,
    "wiki_pages_report_job": 143052108997,
    "wiki_pages_build_version": "ddd0b56ae0cdff3eedd9ec99f1daec0536f9c5ca",
    "wiki_pages_artifact_id": 15547902305,
    "wiki_pages_artifact_digest": "sha256:f44eb0a53b13dec5043e06f4c2a1187a17774d3ddb3b664a94121c301627ff21",
    "wiki_pages_preview": false,
    "wiki_deployment_status": "success",
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/",
    "wiki_live_commit": "ddd0b56ae0cdff3eedd9ec99f1daec0536f9c5ca",
    "wiki_built_pages": 671,
    "wiki_internal_references": 27335,
    "wiki_built_output_verified": true,
    "wiki_built_output_paths": [
      "characters/panda/index.html"
    ],
    "wiki_built_output_contains": [
      "fruit trial",
      "i promise y'all, it was a lychee",
      "All hail the shrimp, dough, fishball, scallops, wet paper ball, marshmallow lychee"
    ],
    "media_status": "source_blocked_uninspected",
    "media_attachment_ids": [
      "1123726715248705626"
    ],
    "remaining_candidate_count": "unknown_not_certified_not_zero",
    "file_level_handoff_status": "57/60 dispositioned; 3 exact-media holds",
    "files": [
      "src/data/character-biographies-panda.ts"
    ],
    "notes": "MAIN src/content/people/panda.md already carries the text-level scene and its blob matches the exact live MAIN commit. WIKI dossier-snapshots/panda.md already carries the structured claim; the rendered Cast biography was missing it. Folded into the existing Petty Crimes section, not a new Episode. Text-only: attachment 1123726715248705626 remains uninspected; do not describe the image or claim what Panda made/did. Run399 verified the exact WIKI Pages artifact and production build."
  },
  {
    "id": "backroom-pass40-ricochet-cross-club-cast-fold-run400",
    "family": "BACKROOM",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "status": "integrated_verified",
    "integrated_date": "2026-12-01",
    "clearance": "PUBLIC",
    "finding": "Ricochet's May 2020 cross-club roaming and Mugen's immediate `dw he legal` / next-night `Rich privileges` response now sit in his visible Cast story as low-ceremony familiarity. The speaker is Ricochet / dragonrichard, not Rich / DragonRich.",
    "source_candidate_file": "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-40.md#Rich — dw he legal / Rich privileges",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-40.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-40.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-40.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/rabbit-holes-pass-40.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-40.md"
    ],
    "source_receipt_ids": [
      "710729317109465090",
      "710729332477395024",
      "711055892719599636",
      "711057870015599584"
    ],
    "public_routes": [
      "/characters/ricochet/"
    ],
    "main_reader_status": "already_reader_covered_no_change",
    "main_reader_paths": [
      "src/content/people/ricochet.md"
    ],
    "main_live_commit": "2c6ecda562b72e46efa55e2ce54ebec7e37bb51c",
    "main_production_run": 46764203298,
    "main_production_job": 143060420198,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "wiki_existing_reader_paths": [
      "src/data/dossier-snapshots/ricochet.md"
    ],
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-ricochet.ts"
    ],
    "wiki_reader_commit": "ff2e9ea7647bb47b1c7654d4e64b54ac47a33de8",
    "wiki_build_run": 46765839191,
    "wiki_build_job": 143066153954,
    "wiki_build_status": "success",
    "wiki_build_pages": 671,
    "wiki_built_internal_references": 27335,
    "wiki_pages_run": 46765839152,
    "wiki_pages_build_job": 143066154661,
    "wiki_pages_deploy_job": 143066407875,
    "wiki_pages_report_job": 143066569766,
    "wiki_pages_build_version": "ff2e9ea7647bb47b1c7654d4e64b54ac47a33de8",
    "wiki_pages_artifact_id": 15549596932,
    "wiki_pages_artifact_sha256": "sha256:1b5799706173c7c2bb1c014f209e861ac4beb328d9fdd1fdec1f77cc6a151201",
    "wiki_pages_preview": false,
    "wiki_built_output_verified": true,
    "wiki_built_output_paths": [
      "characters/ricochet/index.html"
    ],
    "wiki_built_output_contains": [
      "That ease with the map predates the later redirect routine.",
      "just in every club's discord for some reason",
      "dw he legal",
      "Rich privileges"
    ],
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/characters/ricochet/",
    "verified_at": "2026-12-01T23:03:02Z",
    "notes": "MAIN src/content/people/ricochet.md already carried the scene and its exact blob matches current Cloudflare production commit 2c6ecda (run 46764203298/job 143060420198); no MAIN reader edit. WIKI dossier-snapshots/ricochet.md already held the structured claim/receipts, but the visible Cast narrative omitted it. Folded into the existing room-grammar section of character-biographies-ricochet.ts; no duplicate Episode or dossier. Built artifact 15549596932 was extracted and characters/ricochet/index.html inspected; the paragraph and all three phrases are present. `Rich privileges` remains joke-language; the exact access referent is unresolved and no formal permission/rank is inferred. Preserve Ricochet ≠ Rich / DragonRich.",
    "source": "archive-miner/backroom-deals-2026-08-24 · archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-40.md#Rich — dw he legal / Rich privileges",
    "integratedDate": "2026-12-01",
    "publicRoutes": [
      "/characters/ricochet/"
    ],
    "files": [
      "src/data/character-biographies-ricochet.ts"
    ],
    "readerPaths": [
      "src/data/character-biographies-ricochet.ts"
    ]
  },
  {
    "id": "backroom-pass44-nhou-new-year-caption-cast-fold-run403",
    "family": "BACKROOM",
    "status": "integrated_verified",
    "finding": "Nhou's January 8, 2021 New Year Photoshoot caption — Dory's `Just keep swimming!`, `Happy New Year :>`, and seventeen cat10 reactions — is now folded into the existing WIKI Cast Photoshoot story. MAIN already carries the fuller person-first version; WIKI's structured dossier already held the claim, but the visible Cast narrative omitted the caption.",
    "source": "archive-miner/backroom-deals-2026-08-24 · archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-44.md#Nhou — before the poop and duck, Just keep swimming",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_candidate_file": "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-44.md#Nhou — before the poop and duck, Just keep swimming",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-44.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-44.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-44.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-44.md"
    ],
    "source_receipt_ids": [
      "797101365020983296"
    ],
    "source_attachment_ids": [
      "797101364571668490"
    ],
    "integratedDate": "2026-12-01",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/nhou/"
    ],
    "files": [
      "src/data/character-biographies-nhou.ts"
    ],
    "mainReaderPaths": [
      "src/content/people/nhou.md"
    ],
    "mainReaderStatus": "already_reader_covered_live",
    "mainLiveCommit": "8c600c2663f318afaaf69ce09887fd671560a391",
    "mainProductionRun": 46700082125,
    "mainProductionJob": 142830842540,
    "wikiExistingReaderPaths": [
      "src/data/dossier-snapshots/nhou.md"
    ],
    "wikiReaderPathsChanged": [
      "src/data/character-biographies-nhou.ts"
    ],
    "wikiReaderCommit": "e239e05cca58870b8215106e0fc329f1710e1e63",
    "wikiArtifactPath": "characters/nhou/index.html",
    "notes": "WIKI-only Cast narrative-completeness repair. MAIN src/content/people/nhou.md already tells the Jan. 8 caption in Petty Crimes; its blob at current MAIN live commit 8c600c2663f318afaaf69ce09887fd671560a391 matches current master. WIKI src/data/dossier-snapshots/nhou.md already held the structured caption/reaction claim, but the visible Cast biography omitted it. Folded the exact Dory caption, Happy New Year :>, and seventeen cat10 reactions into the existing January–July 2021 Photoshoot passage; no new Episode or duplicate dossier. Final reader commit e239e05cca58870b8215106e0fc329f1710e1e63 passed wiki-build run 46772329701/job 143088783429 SUCCESS and wiki-preview SUCCESS on that exact commit (production target https://bossmugen.github.io/underlords-wiki/). An earlier preview attempt on reader commit 62040eda4900c12e1a651d4fafaeef223b0fa5a4 was cancelled during concurrent metadata pushes; its artifact 15553246768 was extracted and the built characters/nhou/index.html contained the caption, New Year line, seventeen cat10 reactions. Final preview artifact ID was not exposed. Attachment 797101364571668490 remains visually uninspected; no image description or MADE BY/CAPTURED BY/FEATURING upgrade.",
    "wikiBuildRun": 46772329701,
    "wikiBuildJob": 143088783429,
    "wikiBuildStatus": "success",
    "wikiPreviewStatus": "success",
    "wikiPreviewTargetUrl": "https://bossmugen.github.io/underlords-wiki/",
    "wikiPagesPreview": false,
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/characters/nhou/",
    "readerVerifiedAt": "2026-12-01T23:42:34Z",
    "verifiedAt": "2026-12-01T23:42:34Z"
  },
  {
    "id": "main-hq-shiyax-jesus-chaos-gif-callback-run402",
    "family": "MAIN_HQ",
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "status": "integrated_verified",
    "clearance": "PUBLIC",
    "source_candidate_file": "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1345.md#ShiyaX — Jesus / Chaos callback",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/checkpoint.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1345.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-25-1345.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/receipt-delta-2026-08-25-1345.md"
    ],
    "receipt_ids": [
      "879948694340911154",
      "879949022574551070",
      "879949114291421204",
      "922880201556365323",
      "922881609269645402"
    ],
    "main_reader_status": "live_verified",
    "main_reader_paths": [
      "src/content/people/shiyax.md"
    ],
    "wiki_existing_reader_paths": [
      "src/data/character-biographies-shiyax.ts",
      "src/data/cast-run1531-wall-shiyax.ts"
    ],
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-shiyax.ts",
      "src/data/cast-run1531-wall-shiyax.ts"
    ],
    "publicRoutes": [
      "/characters/shiyax/"
    ],
    "files": [
      "src/data/character-biographies-shiyax.ts",
      "src/data/cast-run1531-wall-shiyax.ts"
    ],
    "notes": "December 21 Tenor true-reply is folded into the existing August Jesus/Chaos Cast beat and structured claim. MAIN reader blob matches the exact live production commit b6e2532; WIKI Cast page is present in the exact Pages artifact cc05de2. No new Episode. Tenor is POSTED BY ShiyaX, not credited as creator; Mugen's attached screenshot remains undescribed.",
    "mainLiveCommit": "b6e2532cb12a561e9a1ac3c2b08565457ab18c2b",
    "mainProductionRun": 46780921259,
    "mainProductionJob": 143118591000,
    "mainLiveVerification": "success_exact_master_build_deploy_live_marker",
    "mainLiveUrl": "https://6fa2cb99.underlords.pages.dev",
    "wikiBuildRun": 46781069694,
    "wikiBuildJob": 143119113986,
    "wikiBuildStatus": "success",
    "wikiPagesRun": 46781069662,
    "wikiPagesBuildJob": 143119114176,
    "wikiPagesDeployJob": 143119340726,
    "wikiPagesReportJob": 143119449120,
    "wikiPagesStatus": "success",
    "wikiPagesBuildVersion": "cc05de2f9a49c480c0e0c491012e9ef7f471f1b9",
    "wikiPagesPreview": false,
    "wikiPagesArtifactId": 15556986860,
    "wikiPagesArtifactDigest": "sha256:99082cc5af23340b405e7b814699964529e9f55a21f64c7939cb1d77dc8a8c0e",
    "wikiBuiltHtmlCount": 671,
    "wikiBuiltInternalReferences": 27335,
    "wikiBuiltOutputVerified": true,
    "verifiedAt": "2026-12-02T00:45:31.215Z",
    "mainReaderStatus": "live_verified",
    "mainReaderCommit": "5f274c63a4335a26c9e93858b00dfc9307893084",
    "mainReaderBlobSha": "544169a0db50ba251156556aa97e4aa7aadc2b81",
    "mainReaderBlobMatchesLive": true,
    "wikiReaderStatus": "integrated_verified",
    "wikiReaderCommit": "6ad59cef0b3d11cd5695340fe47c89066523bc34",
    "wikiBuiltOutputPaths": [
      "characters/shiyax/index.html"
    ],
    "wikiBuiltOutputContains": [
      "Yall need jesus bad",
      "All I want for christmaaaas is--"
    ],
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/characters/shiyax/"
  },
  {
    "id": "aug-run13-rummy-tumbleweed-wiki-cast-fold-run402",
    "family": "AUGUST_REUNION",
    "source_branch": "archive-miner/aug-2026-living-ensemble-hourly",
    "source_head": "fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b",
    "status": "integrated_verified",
    "clearance": "PUBLIC",
    "source_candidate_file": "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run13-site-candidates.md#Tumbleweed returns as an unusably huge memory tool",
    "source_files": [
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/checkpoint.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run13-site-candidates.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run13-findings.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run13-receipts.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run13-rabbit-holes.md"
    ],
    "receipt_ids": [
      "1537210081467441232",
      "760563376576528465",
      "760574158777221150",
      "760575692994904096"
    ],
    "main_reader_status": "already_reader_covered",
    "main_reader_paths": [
      "src/content/people/rummy.md"
    ],
    "wiki_existing_reader_paths": [
      "src/data/dossier-snapshots/rummy.md"
    ],
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-rummy.ts"
    ],
    "publicRoutes": [
      "/characters/rummy/"
    ],
    "files": [
      "src/data/character-biographies-rummy.ts"
    ],
    "media_status": "source_blocked_uninspected",
    "media_scope": "Only the IMG_3379 visual/revision identity remains blocked; text-safe Cast copy is integrated without image description or creator credit.",
    "notes": "Rummy's 2026 Tumbleweed retrieval is in the existing person-first MAIN story and the WIKI Cast narrative; current Pages artifact cc05de2 contains the Cast line. No new Episode. Only the IMG_3379 visual/revision identity remains source-blocked; no image description or creator credit.",
    "mainLiveCommit": "b6e2532cb12a561e9a1ac3c2b08565457ab18c2b",
    "mainProductionRun": 46780921259,
    "mainProductionJob": 143118591000,
    "mainLiveVerification": "success_exact_master_build_deploy_live_marker",
    "mainLiveUrl": "https://6fa2cb99.underlords.pages.dev",
    "wikiBuildRun": 46781069694,
    "wikiBuildJob": 143119113986,
    "wikiBuildStatus": "success",
    "wikiPagesRun": 46781069662,
    "wikiPagesBuildJob": 143119114176,
    "wikiPagesDeployJob": 143119340726,
    "wikiPagesReportJob": 143119449120,
    "wikiPagesStatus": "success",
    "wikiPagesBuildVersion": "cc05de2f9a49c480c0e0c491012e9ef7f471f1b9",
    "wikiPagesPreview": false,
    "wikiPagesArtifactId": 15556986860,
    "wikiPagesArtifactDigest": "sha256:99082cc5af23340b405e7b814699964529e9f55a21f64c7939cb1d77dc8a8c0e",
    "wikiBuiltHtmlCount": 671,
    "wikiBuiltInternalReferences": 27335,
    "wikiBuiltOutputVerified": true,
    "verifiedAt": "2026-12-02T00:45:31.215Z",
    "mainReaderStatus": "already_reader_covered_live_no_change",
    "mainReaderCommit": "210c15bbb2c3696fb66027f6006cc272ee251236",
    "mainReaderBlobSha": "dbf250107911b6b6078733c98b94ffeef4bb146b",
    "mainReaderBlobMatchesLive": true,
    "wikiReaderStatus": "integrated_verified",
    "wikiReaderCommit": "6ad59cef0b3d11cd5695340fe47c89066523bc34",
    "wikiBuiltOutputPaths": [
      "characters/rummy/index.html"
    ],
    "wikiBuiltOutputContains": [
      "Tumbleweed",
      "Ah yes the *trees*",
      "U can’t even see the name"
    ],
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/characters/rummy/"
  },
  {
    "id": "main-hq-mugen-chicken-nugget-cast-repair-run405",
    "family": "MAIN_HQ",
    "status": "integrated_verified",
    "classification": "person_first_cast_narrative_repair",
    "finding": "Mugen's September 2020 chicken-nugget craving now has a visible Petty Crimes home in the WIKI Cast biography; MAIN already carried the person-first version and the WIKI dossier already held the structured claim.",
    "source": "archive-miner/main-hq-hourly · archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1945.md#Mugen — chicken nugget resurrection",
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "source_channel": "💬｜club-only",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/checkpoint.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-25-1945.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/receipt-delta-2026-08-25-1945.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1945.md"
    ],
    "source_receipt_ids": [
      "755397476298653707",
      "755397510494945370"
    ],
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/mugen/"
    ],
    "mainReaderPaths": [
      "src/content/people/mugen.md"
    ],
    "mainReaderStatus": "already_reader_covered_live_no_change",
    "mainLiveCommit": "35d7af584069969ffcdac75a63e1756127833fbc",
    "mainProductionRun": 46775805278,
    "mainProductionJob": 143100861465,
    "mainLiveVerification": "success_exact_master_build_deploy_live_marker",
    "wikiExistingReaderPaths": [
      "src/data/dossier-snapshots/mugen.md"
    ],
    "wikiReaderPathsChanged": [
      "src/data/character-biographies-mugen.ts"
    ],
    "wikiReaderCommit": "b4647c79adacea8e56ee84feccc964f8254b73a0",
    "wikiBuildRun": 46776826356,
    "wikiBuildJob": 143104385135,
    "wikiBuildStatus": "success",
    "wikiPagesRun": 46776826162,
    "wikiPagesBuildJob": 143104384498,
    "wikiPagesDeployJob": 143104662675,
    "wikiPagesReportJob": 143104788409,
    "wikiPagesStatus": "success",
    "wikiPagesBuildVersion": "b4647c79adacea8e56ee84feccc964f8254b73a0",
    "wikiPagesPreview": false,
    "wikiPagesArtifactId": 15554569550,
    "wikiPagesArtifactDigest": "sha256:719d3586b87b35a793dffd5e84c3d6fda72f644a9c79a6d2ffccc16b17624ab4",
    "wikiBuiltHtmlCount": 671,
    "wikiBuiltInternalReferences": 27335,
    "wikiBuiltOutputVerified": true,
    "wikiBuiltOutputPaths": [
      "characters/mugen/index.html"
    ],
    "wikiBuiltOutputContains": [
      "Petty Crimes",
      "craving chicken nuggets thanks to zoshaa and zepp",
      "havent had them for years but"
    ],
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/characters/mugen/",
    "verifiedAt": "2026-12-02T00:13:24Z",
    "familyRemainsOpen": true,
    "remainingFileHandoffs": "14/47",
    "acceptedABRemainder": "unknown_not_certified_not_zero",
    "candidateHold": "The preceding conversation that triggered the craving is not recovered. Publish only Mugen's exact craving and follow-up; do not assign an unverified cause to Zoshaa or Zepp.",
    "notes": "WIKI-only Cast narrative completeness repair. MAIN already carried the person-first scene; its current blob matches the exact live MAIN production commit. The WIKI dossier already held the structured claim, but the active Cast narrative omitted it. Added a short Petty Crimes section to the existing Mugen Cast biography. No new Episode, no duplicate dossier, no media description, and no recurring food motif.",
    "files": [
      "src/data/character-biographies-mugen.ts"
    ]
  },
  {
    "id": "main-hq-feli-anjou-statue-scene-run406",
    "family": "MAIN_HQ",
    "classification": "person_first_bio_scene_enrichment",
    "status": "integrated_verified",
    "clearance": "PUBLIC",
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "source_channel": "Wall",
    "source_candidate_file": "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1445.md#April 1, 2023 Anjou-statue scene",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/checkpoint.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1445.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-25-1445.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/receipt-delta-2026-08-25-1445.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/open-questions-2026-08-25-1445-delta.md"
    ],
    "receipt_ids": [
      "1091849597434986586",
      "1091849837399519274",
      "1091905217571860490",
      "1091905338191659118"
    ],
    "media_status": "source_blocked_uninspected",
    "media_attachment_ids": [
      "1091849596461928518",
      "1091849596717760552",
      "1091849596956844142",
      "1091849597170765904"
    ],
    "media_scope": "The text-safe Anjou-statue / creativity sequence is published. The four screenshot binaries remain uninspected; no visual description and no MADE BY / CAPTURED BY / FEATURING attribution is published.",
    "mainReaderStatus": "live_verified",
    "mainReaderPathsChanged": [
      "src/content/people/feli.md"
    ],
    "mainReaderCommit": "b6e2532cb12a561e9a1ac3c2b08565457ab18c2b",
    "mainReaderBlobSha": "6948bb241efd8dc424007905a003130da7b53668",
    "mainLiveCommit": "b6e2532cb12a561e9a1ac3c2b08565457ab18c2b",
    "mainProductionRun": 46780921259,
    "mainProductionJob": 143118591000,
    "mainLiveVerification": "success_exact_master_build_deploy_live_marker",
    "mainLiveUrl": "https://6fa2cb99.underlords.pages.dev",
    "wikiReaderStatus": "integrated_verified",
    "wikiReaderPathsChanged": [
      "src/data/character-biographies-feli.ts",
      "src/data/dossier-snapshots/feli.md"
    ],
    "wikiReaderCommit": "cc05de2f9a49c480c0e0c491012e9ef7f471f1b9",
    "wikiBuildRun": 46781069694,
    "wikiBuildJob": 143119113986,
    "wikiBuildStatus": "success",
    "wikiPagesRun": 46781069662,
    "wikiPagesBuildJob": 143119114176,
    "wikiPagesDeployJob": 143119340726,
    "wikiPagesReportJob": 143119449120,
    "wikiPagesStatus": "success",
    "wikiPagesBuildVersion": "cc05de2f9a49c480c0e0c491012e9ef7f471f1b9",
    "wikiPagesPreview": false,
    "wikiPagesArtifactId": 15556986860,
    "wikiPagesArtifactDigest": "sha256:99082cc5af23340b405e7b814699964529e9f55a21f64c7939cb1d77dc8a8c0e",
    "wikiBuiltHtmlCount": 671,
    "wikiBuiltInternalReferences": 27335,
    "wikiBuiltOutputVerified": true,
    "wikiBuiltOutputPaths": [
      "characters/feli/index.html",
      "episodes/moo-eleven-minutes-to-the-wall/index.html"
    ],
    "wikiBuiltOutputContains": [
      "doing this to Anjou's statue",
      "Tae, Yamiyo and Xin",
      "I forgot feli was in this creativity too"
    ],
    "wikiExistingEpisodeRoute": "/episodes/moo-eleven-minutes-to-the-wall/",
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/characters/feli/",
    "publicRoutes": [
      "/people/feli/",
      "/characters/feli/",
      "/episodes/moo-eleven-minutes-to-the-wall/"
    ],
    "familyRemainsOpen": true,
    "remainingFileHandoffs": "14/47",
    "acceptedABRemainder": "unknown_not_certified_not_zero",
    "verifiedAt": "2026-12-02T00:45:31.215Z",
    "files": [
      "src/data/character-biographies-feli.ts",
      "src/data/dossier-snapshots/feli.md"
    ],
    "notes": "The 14:45 handoff's Feli keyboard-defense, Baby Lyssa ONE SECOND double-Wall, and Torr table-kun material were already reader-covered on both surfaces; no duplicate. The missing Anjou-statue detail is now folded into Feli's MAIN biography and WIKI Cast/dossier, while the existing WIKI Episode remains the structured event owner. MAIN and WIKI use different prose. Moon's stable account ID remains unresolved in this Main HQ people-index, so no Moon profile edit was made; `Moon` is retained only as the Wall speaker label in Feli's story.",
    "main_reader_status": "live_verified"
  },
  {
    "id": "backroom-pass60-bobareii-person-first-cast-narrative-run407",
    "status": "integrated_verified",
    "integratedDate": "2026-12-02",
    "source_branch": "bossmugen/underlords:archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-60.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-60.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-60.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-60.md"
    ],
    "candidate": "BobaReii — the Moments entry predates the replacement-account return",
    "receipt_ids": [
      "895299124923080754",
      "898155892124581929",
      "898159542578319390",
      "898159601067896893"
    ],
    "files": [
      "src/data/character-biographies-run254-backroom-visitors.ts",
      "src/data/character-page-data.ts",
      "src/data/cast-run1626-backroom-bobareii.ts",
      "src/data/dossier-snapshots/bobareii.md"
    ],
    "publicRoutes": [
      "/characters/bobareii/"
    ],
    "reader_commit": "503b964ef2002a7a474f56ee1e20a3fd2226a79b",
    "build_run_id": 46786104457,
    "build_job_id": 143136340669,
    "build_result": "success",
    "pages_status": "success",
    "pages_url": "https://bossmugen.github.io/underlords-wiki/characters/bobareii/",
    "summary": "MAIN src/content/people/bobareii.md already carried the person-first NightLife entry and replacement-account return, and its current blob matches the exact live MAIN commit. WIKI already had the structured dossier, Cast entry, and Moments Submission Side Door Episode; the visible Cast narrative and narrativeRequired guard were missing. Added the person-first Cast narrative, then tightened the intro and relationship copy and removed public source-housekeeping/media-uninspected text from the dossier body. Anthos's visible relationship note now says Anthos put BobaReii's name on the NightLife Moments roll call; the transfer-route and maker/capturer/featured boundaries remain in backstage antiFanon/claims metadata. No new Episode, duplicate dossier/Cast entry, image description, or attribution upgrade. Original account ID remains unknown. Final reader commit 503b964ef2002a7a474f56ee1e20a3fd2226a79b passed Astro build 46786104457/job 143136340669 and wiki-preview status SUCCESS; 671 pages generated and built-site audit passed 671 HTML files / 27,335 internal references. The final Pages run ID/artifact was not exposed, so no final-artifact HTML inspection is claimed; earlier artifact 15557949450 from initial reader commit af859... confirmed the narrative before the final copy cleanup.",
    "pages_run_id": null,
    "pages_artifact_id": null,
    "built_output_path": "characters/bobareii/index.html",
    "built_output_generated": true,
    "built_output_inspected": false,
    "build_pages": 671,
    "internal_references": 27335,
    "verified_at": "2026-12-02T01:18:32Z",
    "reader_paths": [
      "src/data/character-biographies-run254-backroom-visitors.ts",
      "src/data/character-page-data.ts",
      "src/data/cast-run1626-backroom-bobareii.ts",
      "src/data/dossier-snapshots/bobareii.md"
    ]
  },
  {
    "id": "backroom-pass26-nhou-nhouwu-duck-petty-crimes-run408",
    "status": "integrated_verified",
    "integratedDate": "2026-12-02",
    "source_branch": "bossmugen/underlords:archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-26.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-26.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-26.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-26.md"
    ],
    "candidate": "Nhou — WALTZ partner prompt / Nhouwu + duck caption / seven Raja-dino hearts",
    "receipt_ids": [
      "865393424504717323"
    ],
    "attachment_ids": [
      "865393422348976169"
    ],
    "files": [
      "src/data/character-biographies-nhou.ts",
      "src/data/dossier-snapshots/nhou.md"
    ],
    "publicRoutes": [
      "/characters/nhou/"
    ],
    "reader_commit": "b213afc470d4933bad9f490f9c26bf576a985540",
    "build_run_id": 46789096156,
    "build_job_id": 143146652827,
    "build_result": "success",
    "pages_status": "success",
    "pages_url": "https://bossmugen.github.io/underlords-wiki/characters/nhou/",
    "summary": "The caption was already present in the six-photo sequence. Added the WALTZ partner-prompt context and seven Raja-dino reactions to the existing Cast Petty Crimes line; added a structured dossier claim and backstage antiFanon boundary. The caption leaves duck unidentified. MAIN src/content/people/nhou.md already carries the person-first Petty Crimes scene and its production marker matched the exact live commit. No new Episode, duplicate photo paragraph, visual description, or identity inference.",
    "pages_run_id": 46789096190,
    "pages_artifact_id": 15561196444,
    "pages_artifact_sha256": "sha256:b1db4cd58e3ecbe3a9236471740b21c323b6cb4df41ece90fd68a28777c24aa9",
    "pages_build_version": "b213afc470d4933bad9f490f9c26bf576a985540",
    "pages_preview": false,
    "built_output_path": "characters/nhou/index.html",
    "built_output_generated": true,
    "built_output_inspected": true,
    "build_pages": 671,
    "internal_references": 27335,
    "verified_at": "2026-12-02T01:42:00Z",
    "reader_paths": [
      "src/data/character-biographies-nhou.ts",
      "src/data/dossier-snapshots/nhou.md"
    ],
    "main_reader_paths": [
      "src/content/people/nhou.md"
    ],
    "main_reader_commit": "8e05ad15227f2b06a05021fbbcf9d35ccca0a6c1",
    "main_production_run_id": 46789067644,
    "main_production_job_id": 143146557893,
    "main_live_marker_verified": true,
    "remaining_file_handoffs": "57/60 dispositioned; 3 exact-media holds",
    "accepted_ab_remainder": "unknown_not_certified_not_zero",
    "consumed_sha_advanced": false
  },
  {
    "id": "hamittey-welcome-back-evidence-episode-pronoun-dedupe-run409",
    "family": "WIKI_EPISODE_COPY_REPAIR",
    "finding": "The Aug 3 2021 HamitteY/Baby Lyssa welcome-back screenshot now appears once in WIKI Episodes, with neutral name-first phrasing.",
    "source": "Existing WIKI Episode reconciliation; no new intake candidate or source A/B claim",
    "status": "integrated_verified",
    "integratedDate": "2026-12-02",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/hamittey/"
    ],
    "files": [
      "src/data/integrator-episodes-20260830-0501.ts",
      "src/data/integrator-episodes-20260829-1334.ts"
    ],
    "source_receipt_ids": [],
    "readerCommit": "b79973b852c0600f4c1393b3fb405f4831df44a9",
    "buildRun": 46792756242,
    "buildJob": 143159064349,
    "pagesRun": 46792756442,
    "pagesBuildJob": 143159120038,
    "pagesDeployJob": 143159405748,
    "pagesReportJob": 143159528693,
    "pagesBuildVersion": "b79973b852c0600f4c1393b3fb405f4831df44a9",
    "pagesArtifactId": 15561983737,
    "pagesArtifactSha256": "sha256:0976e98867cc949db199d2f2f8870c329bf71c71238f643267d2c396e78b5e4d",
    "pagesPreview": false,
    "builtOutputPath": "characters/hamittey/index.html",
    "builtOutputVerified": true,
    "note": "The duplicate `hamittey-forgot-this-vacation-return` entry in the earlier module was removed; the richer `hamittey-welcome-back-evidence` entry is retained. The built Cast route contains exactly one Aug 3 episode, the name-first phrasing, and no unsupported pronoun for HamitteY. This is a WIKI structure/copy repair, not a new episode discovery or Photo candidate."
  },
  {
    "id": "main-hq-august-snow-person-first-cast-voice-repair-run410",
    "finding": "Rewrite Snow's active WIKI Cast narrative as a person-first biography with lived roles, relationships, contradictions, and a Petty Crimes section. Keep the structured dossier and existing Episodes as their own reference owners.",
    "source": "archive-miner/main-hq-hourly · site-candidates-2026-08-25-1545.md; site-candidates-2026-08-25-0645.md; site-candidates-2026-08-26-0345.md; site-candidates-2026-08-26-0045.md; archive-miner/aug-2026-living-ensemble-hourly · hourly-2026-08-26-run14-site-candidates.md; run15-site-candidates.md; run18-site-candidates.md",
    "status": "integrated_verified",
    "integratedDate": "2026-12-02",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/snow/"
    ],
    "files": [
      "src/data/character-biographies-run75-000-run354-snow.ts"
    ],
    "notes": "Active Snow Cast override rewritten in person-first form; chronology is connective tissue, not the section spine. Petty Crimes is the catch-all heading. Structured dossier src/data/dossier-snapshots/snow.md and existing Snow Episodes remain separate owners; no new Episode or mirrored MAIN prose. Reader commit 78bcbdb14a6714f4df2eaae90232380f85198fa6; build run 46793858228 / job 143162896300 SUCCESS; Pages run 46793858252, deploy job 143163255912 and report job 143163352025 SUCCESS, preview=false, pages_build_version exactly 78bcbdb14a6714f4df2eaae90232380f85198fa6; artifact 15563016497."
  },
  {
    "id": "backroom-pass61-candy-front-door-winter-cast-fold-run412",
    "status": "integrated_verified",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_candidate_file": "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-61.md",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-61.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-61.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-61.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/rabbit-holes-pass-61.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-61.md"
    ],
    "receipt_ids": [
      "834467359061311498",
      "834467816999616563",
      "834467865012076604",
      "919512145027301406"
    ],
    "attachment_id": "919512144494608424",
    "media_status": "source_blocked_uninspected",
    "main_reader_path": "src/content/people/candy.md",
    "main_reader_status": "already_live_no_change",
    "main_live_commit": "d9ba87a1c68f0315305f605ce35c3b59ad066040",
    "main_production_run": 46796531080,
    "main_production_job": 143171892274,
    "main_live_marker_verified": true,
    "wiki_reader_paths": [
      "src/data/character-biographies-candy.ts",
      "src/data/character-page-data.ts",
      "src/data/character-bios-platelets.ts"
    ],
    "wiki_reader_commit": "b6df0f3c7fc6fe198c87b0ca94183c7516650634",
    "wiki_build_run": 46797151331,
    "wiki_build_job": 143173975822,
    "wiki_pages_run": 46797151293,
    "wiki_pages_deploy_job": 143174204692,
    "wiki_pages_report_job": 143174322598,
    "wiki_artifact_id": 15565235275,
    "wiki_artifact_sha256": "sha256:e7545b06ec8c39de667a703a0d368b3b9f5c821ce4a721de863a11d42a26d2b5",
    "wiki_pages_preview": false,
    "wiki_built_output_verified": true,
    "wiki_production_url": "https://bossmugen.github.io/underlords-wiki/characters/candy/",
    "consumed_sha_advanced": false,
    "notes": "The MAIN biography and WIKI dossier already carried the Lobby-to-WINTER thread, but the visible WIKI Cast narrative did not. Folded the uncaptioned WINTER submission into Candy's existing person-first Cast biography, pinned that narrative as the active override, and updated the rich Cast profile. No image description, historical — Luna chronology, age field, or creator/captor/featured claim was added.",
    "files": [
      "src/data/character-biographies-candy.ts",
      "src/data/character-page-data.ts",
      "src/data/character-bios-platelets.ts"
    ],
    "failedAttemptCommit": "6b119c101df61c9932c6b20378c5205916f34309",
    "failedBuildRun": 46797599844,
    "failedBuildJob": 143175444309,
    "failedReason": "The first integration-ledger metadata commit omitted the required files array; audit:site rejected the ledger entry. The row is corrected in this follow-up commit.",
    "wiki_metadata_commit": "48fa4865709f82047ffcdd7debc86d6ce318bdea",
    "wiki_metadata_build_run": 46797845033,
    "wiki_metadata_build_job": 143176251220,
    "wiki_metadata_pages_run": 46797845041,
    "wiki_metadata_pages_deploy_job": 143176459514,
    "wiki_metadata_pages_report_job": 143176574771,
    "wiki_metadata_artifact_id": 15565055918,
    "wiki_metadata_artifact_sha256": "sha256:f53a5e279ab185f2c6a21f39db80207e0c648da32f3fa1d2a72273eac8483e51",
    "wiki_metadata_pages_preview": false,
    "wiki_metadata_built_output_verified": true,
    "failed_attempt_commit": "6b119c101df61c9932c6b20378c5205916f34309",
    "failed_build_run": 46797599844,
    "failed_build_job": 143175444309,
    "failed_reason": "Initial metadata row omitted required files array; corrected in the follow-up commit and revalidated successfully."
  },
  {
    "id": "main-hq-zhenxi-lobby-to-wall-speedrun-run412",
    "finding": "The Lobby welcome becomes a Wall filing 6m53s later; the room jokes about 'within 6 minutes of entry' and 'New record?'",
    "source": "archive-miner/main-hq-hourly; archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1645.md; hourly-findings-2026-08-25-1645.md; receipt-delta-2026-08-25-1645.md",
    "status": "integrated_verified",
    "integratedDate": "2026-12-02",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/zhenxi/",
      "/episodes/"
    ],
    "files": [
      "src/data/integrator-episodes.ts",
      "src/data/dossier-snapshots/zhenxi.md"
    ],
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "source_candidate_file": "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1645.md",
    "source_files": [
      "hourly-findings-2026-08-25-1645.md",
      "receipt-delta-2026-08-25-1645.md"
    ],
    "receipt_ids": [
      "845549948506472468",
      "845549982727798814",
      "845550058569072671",
      "845550095118106655",
      "845550152210448414",
      "845550309941444668",
      "845550326572646450",
      "845551682191884339",
      "845551707634139136",
      "845551777184612382",
      "845553640622391316",
      "845553735748419664"
    ],
    "blocked_media_ids": [
      "845549197867876414",
      "845549948287189022"
    ],
    "main_reader_status": "integrated_verified",
    "main_reader_path": "src/lib/wall-archive-exhibits.ts",
    "main_reader_commit": "ad050af40fb7513bd85c89bf9df90715d8e971be",
    "main_build_run": 46797766450,
    "main_build_job": 143175991941,
    "main_live_marker_verified": true,
    "wiki_reader_status": "already_present_no_change",
    "wiki_reader_paths": [
      "src/data/integrator-episodes.ts",
      "src/data/dossier-snapshots/zhenxi.md"
    ],
    "wiki_reader_commit": "48fa4865709f82047ffcdd7debc86d6ce318bdea",
    "wiki_build_run": 46797845033,
    "wiki_build_job": 143176251220,
    "wiki_pages_run": 46797845041,
    "wiki_pages_deploy_job": 143176459514,
    "wiki_pages_report_job": 143176574771,
    "wiki_pages_build_version": "48fa4865709f82047ffcdd7debc86d6ce318bdea",
    "wiki_pages_preview": false,
    "wiki_artifact_id": 15565055918,
    "wiki_artifact_sha256": "sha256:f53a5e279ab185f2c6a21f39db80207e0c648da32f3fa1d2a72273eac8483e51",
    "wiki_built_output_verified": true,
    "wiki_built_output_paths": [
      "characters/zhenxi/index.html",
      "episodes/index.html"
    ],
    "notes": "WIKI already contained the structured Episode and dossier in production; no WIKI reader prose was changed or mirrored. The MAIN Wall exhibit is the complementary reader form. Production artifact 15565055918 confirms the scene in both built paths. The charge remains unknown; the six-minute phrase is Ansun's room characterization, not a stopwatch result; no stable person identity or preloaded-evidence claim is inferred. The two visual attachments remain uninspected."
  },
  {
    "id": "backroom-pass1-roach-taxonomy-cross-surface-verification-run413",
    "family": "BACKROOM",
    "status": "integrated_verified",
    "integratedDate": "2026-12-02",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_candidate_file": "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates.md#Roach / Roachy / Roachable",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates.md"
    ],
    "source_receipt_ids": [
      "799355381540192266",
      "874104057244033024",
      "874106117586812938",
      "874839397281968138",
      "874839536767750224",
      "874839632334954547",
      "890757214166483025"
    ],
    "clearance": "PUBLIC",
    "finding": "The Reaper/roach metaphor becomes Gilli's rival-club taxonomy, then Anayss's usable shorthand for high active headcount. WIKI's canonical owners are the Running Gag and Episode indexes.",
    "publicRoutes": [
      "/gags/",
      "/episodes/roach-roachy-roachable-war-room-2021/"
    ],
    "main_reader_paths": [
      "src/content/people/gilli.md"
    ],
    "main_reader_status": "already_reader_covered_live",
    "main_live_commit": "5dee8c84de7141d121667062000b26f5ac8f1c7e",
    "main_production_run_id": 46800570462,
    "main_production_job_id": 143185649250,
    "main_live_marker_verified": true,
    "wiki_existing_reader_paths": [
      "src/data/integrator-gags.ts",
      "src/data/integrator-episodes.ts"
    ],
    "wiki_reader_paths_changed": [],
    "wiki_reader_commit": "c321f3ae585a53ccd2cd405cba20be2bc56f6a7f",
    "wiki_build_run_id": 46800667956,
    "wiki_build_job_id": 143185978328,
    "wiki_build_status": "success",
    "wiki_build_pages": 670,
    "wiki_build_internal_references": 27296,
    "wiki_pages_run_id": 46800667986,
    "wiki_pages_deploy_job_id": 143186149049,
    "wiki_pages_report_job_id": 143186257417,
    "wiki_pages_build_version": "c321f3ae585a53ccd2cd405cba20be2bc56f6a7f",
    "wiki_pages_artifact_id": 15565538170,
    "wiki_pages_artifact_sha256": "sha256:c27cd927969716bc84afb80965b641ff35ed1664651ab4239add6158a1bfe776",
    "wiki_pages_preview": false,
    "wiki_built_output_verified": true,
    "wiki_built_output_paths": [
      "gags/index.html",
      "characters/gilli/index.html"
    ],
    "wiki_built_output_contains": [
      "Roach / Roachy / Roachable",
      "The Roaches Started Bench-Pressing 220."
    ],
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/gags/",
    "verified_at": "2026-12-02T03:18:49.832Z",
    "files": [
      "src/data/integrator-gags.ts",
      "src/data/integrator-episodes.ts"
    ],
    "reader_paths": [
      "src/data/integrator-gags.ts",
      "src/data/integrator-episodes.ts"
    ],
    "notes": "No WIKI reader edit was needed. The current production Gags page contains the full Roach / Roachy / Roachable genealogy and the Gilli Cast page links the structured Episode. MAIN already has the person-first Gilli passage. No duplicate Cast paragraph or Episode was added. January 14 remains earliest surviving reviewed use, not a proven origin. This does not close BACKROOM; three exact-media holds and the uncertified A/B remainder remain."
  },
  {
    "id": "main-hq-sye-cast-date-repair-run416",
    "finding": "Corrected the WIKI Sye Cast biography's July 2026 date error to the July 1, 2025 public disbanding announcement. The public announcement and boundary were already represented in the WIKI Episode/dossier and MAIN History/Sye page; this is a Cast-copy accuracy repair, not a new Episode.",
    "source": "archive-miner/main-hq-hourly · archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-1910.md#The Full-On Disbanding Announcement · public receipts 1389671015268880404 and 1389671013374820455",
    "status": "integrated_verified",
    "integratedDate": "2026-12-02",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/sye/"
    ],
    "files": [
      "src/data/character-biographies-sye.ts"
    ],
    "receiptIds": [
      "1389671015268880404",
      "1389671013374820455"
    ],
    "mainReaderPaths": [
      "src/content/people/sye.md",
      "src/content/records-2025-2026.json"
    ],
    "mainReaderStatus": "already_reader_correct_live",
    "mainLiveCommit": "8e7f9b9ea3306ed79454eb5ff8e2943e6d9f302f",
    "mainProductionRun": 46805555590,
    "mainProductionJob": 143202561377,
    "mainLiveUrl": "https://d06226c6.underlords.pages.dev",
    "wikiReaderPaths": [
      "src/data/character-biographies-sye.ts"
    ],
    "wikiReaderCommit": "f4bc4563809843fb3d909594c2ea9b884a5babbe",
    "wikiBuildRun": 46804899737,
    "wikiBuildJob": 143200328458,
    "wikiPagesRun": 46804899747,
    "wikiPagesDeployJob": 143200538626,
    "wikiPagesReportJob": 143200650508,
    "wikiPagesBuildVersion": "f4bc4563809843fb3d909594c2ea9b884a5babbe",
    "wikiPagesArtifactId": 15568760413,
    "wikiPagesArtifactDigest": "sha256:98267bd7c9c196c26984885f888cc978e1bbba8051d873f294b221c209fbe6de",
    "wikiPagesPreview": false,
    "wikiBuiltPages": 670,
    "wikiBuiltInternalReferences": 27305,
    "wikiBuiltOutputVerified": true,
    "wikiBuiltOutputPaths": [
      "characters/sye/index.html"
    ],
    "wikiBuiltOutputContains": [
      "July 1, 2025",
      "through the end of July",
      "Only the in-game club is shutting down."
    ],
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/",
    "verifiedAt": "2026-12-02T03:46:19Z",
    "notes": "MAIN History/Sye and the WIKI Episode/dossier already carried the correct public July 1, 2025 announcement; no duplicate Episode or dossier was added. The Cast paragraph was the only WIKI reader copy corrected. The separate Main HQ backstage prelude was withheld as officers-only material; no private HQ text was copied. Build and Pages deployment succeeded with preview=false; the built artifact was extracted and characters/sye/index.html checked for the corrected date and boundary line. Non-fatal site-audit warnings remain: 3 orphan-page warnings and 7 route-collision warnings."
  },
  {
    "id": "main-hq-snow-jag-person-first-bio-fold-run417",
    "finding": "Deepen Snow's active Cast biography with the 2020 JAG Public records charge and Charge 14's Dragon Raja self-repeal. Keep the structured dossier as the claims/receipt owner; do not create a duplicate Episode.",
    "source": "archive-miner/main-hq-hourly @ e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c · archive-intake/main-hq-2022-2026-tail-20260819/checkpoint.md · site-candidates-2026-08-25-1545.md · hourly-findings-2026-08-25-1545.md · receipt-delta-2026-08-25-1545.md · BACKROOM corroboration: archive-miner/backroom-deals-2026-08-24 / archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates.md#Snow JAG Chargebook; findings.md; receipts.md",
    "status": "integrated_verified",
    "integratedDate": "2026-12-03",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/snow/"
    ],
    "files": [
      "src/data/character-biographies-snow.ts",
      "src/data/character-biographies-run75-000-run354-snow.ts"
    ],
    "receiptIds": [
      "741453146529857618",
      "741476655830401114",
      "741429418500685874",
      "741444022408708219",
      "741653180705669126"
    ],
    "mainReaderPaths": [
      "src/content/people/snow.md"
    ],
    "mainReaderStatus": "already_reader_covered",
    "mainLiveCommit": "1b986519227c9d196d76b5993cf6f604f8f526f9",
    "mainProductionRun": 47043890775,
    "mainProductionJob": 144038745435,
    "mainLiveUrl": "https://aa62b843.underlords.pages.dev",
    "wikiReaderPaths": [
      "src/data/character-biographies-snow.ts"
    ],
    "wikiReaderCommit": "4ad53593b4394466c4dfa8fd84bc82993a651bdc",
    "wikiBuildRun": 47219128955,
    "wikiBuildJob": 144656388581,
    "wikiPagesRun": 47219129069,
    "wikiPagesDeployJob": 144656853842,
    "wikiPagesReportJob": 144657010351,
    "wikiPagesBuildVersion": "b9db3b4108ec49c7ba6839bf93e441bd3ceb2f94",
    "wikiPagesArtifactId": 15781530693,
    "wikiPagesArtifactDigest": "sha256:c34525c83e6d5b9d3cac24cd0881138438073b7463321284c92029b804637655",
    "wikiPagesPreview": false,
    "wikiBuiltPages": 670,
    "wikiBuiltInternalReferences": 27305,
    "wikiBuiltOutputVerified": true,
    "wikiBuiltOutputPaths": [
      "characters/snow/index.html"
    ],
    "wikiBuiltOutputContains": [
      "Charge 6 gives the mock court a very specific defendant to protect",
      "Mugens peaceful tea time",
      "Charge 24 drops the courtroom voice",
      "Be a decent human being"
    ],
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/characters/snow/",
    "verifiedAt": "2026-12-03T22:38:20Z",
    "notes": "MAIN uses a shorter person-level angle inside Snow's existing access/privacy section; the full charge list remains on the canonical JAG lore page. WIKI Cast uses the same source differently by spelling out Charge 8's prohibition list and the exact Charge 14 wording. The active WIKI resolver maps snow to run354SnowNarrative; the legacy character-biographies-snow.ts was not edited. The structured Snow dossier already contains the claims, so no dossier or Episode was added. Nemo/Kirk Franklin and Cele/Marie Kondo from the same handoff were already reader-covered and not duplicated. Namo comedy-duo trigger, Mia/Momo parent, and Anayss family screenshots remain unresolved/source-blocked; the 15:45 handoff stays open at file level. Backroom Pass1 JAG handoff is the same 2020 incident already owned by this Main HQ row, so it was merged as corroborating/deepening source material rather than a duplicate candidate. MAIN's existing person-first access/privacy paragraph now adds Charge 6's `Mugens peaceful tea time` and Charge 24's `Be a decent human being` alongside the existing Charge 8/14 details. WIKI's active Cast narrative resolver (run354SnowNarrative) now adds the Charge 6 detail in its distinct narrative treatment; the structured dossier and JAG lore page remain the claims/full-detail owners. MAIN reader commit 1b986519227c9d196d76b5993cf6f604f8f526f9 passed exact-master production run 47043890775/job 144038745435. WIKI reader commit bb0b322dc5a3956ebb9750452663bf93a8196489 passed Astro build 47044245723/job 144039956585 and Pages deploy/report 47044245687 (deploy 144040208589, report 144040313212); exact artifact 15690083492 from main SHA bb0b322 was extracted and characters/snow/index.html inspected for the Charge 6 and Charge 24 lines. No new Episode or JAG page; no unsupported appointment or enforcement claim. Verification correction: run 47044245687 is the repository's preview workflow, not an independently verified production Pages deployment. The exact main-branch preview artifact was built/deployed and inspected, but the new Charge 6 Cast paragraph must remain pending_publication until a production Pages build/deploy for this reader commit is confirmed. The prior 8484da3 JAG narrative remains separately production-verified; the new cross-source detail is not yet counted as live.\n\nRun 12 / Run1642 verification closure: the active Snow Cast overlay is `src/data/character-biographies-run75-000-run354-snow.ts`; the current main Pages build/deployment `b9db3b4108ec49c7ba6839bf93e441bd3ceb2f94` passed Build run 47219128955/job 144656388581 and Pages run 47219129069 (deploy 144656853842, report 144657010351), `preview=false`, artifact 15781530693 (`sha256:c34525c83e6d5b9d3cac24cd0881138438073b7463321284c92029b804637655`). The extracted built artifact contains `characters/snow/index.html` with Charge 6 (`Mugens peaceful tea time`), Charge 24, and `Be a decent human being`. This supersedes the prior preview-only/pending-production note. MAIN's Snow page was already live. No new JAG page or Episode.",
    "previouslyVerifiedWikiReaderCommit": "8484da3d2e7580b782c4893422faa8711c60dee8",
    "previouslyVerifiedWikiBuildRun": 46807312124,
    "previouslyVerifiedWikiPagesRun": 46807312131,
    "previouslyVerifiedWikiPagesDeployJob": 143208654489,
    "previouslyVerifiedWikiPagesReportJob": 143208768411,
    "previouslyVerifiedWikiArtifactId": 15568929473,
    "previouslyVerifiedWikiArtifactDigest": "sha256:8382572c9bf3630a733bba1cd327a6873b63dedca12b06077126684e8e4ca8a7",
    "previouslyVerifiedWikiPagesPreview": false,
    "wikiVerification": "production Pages build/deploy success; exact artifact inspected",
    "wikiProductionVerification": "success",
    "wikiPreviewCommit": "bb0b322dc5a3956ebb9750452663bf93a8196489",
    "wikiPreviewBuildRun": 47044245723,
    "wikiPreviewBuildJob": 144039956585,
    "wikiPreviewPagesRun": 47044245687,
    "wikiPreviewDeployJob": 144040208589,
    "wikiPreviewReportJob": 144040313212,
    "wikiPreviewArtifactId": 15690083492,
    "wikiPreviewArtifactDigest": "sha256:77e7d6e72c02479058cac0c121a681d633f9f40e4828c35db28378363d8b9926",
    "wikiPreviewBuiltOutputVerified": true,
    "wikiPreviewBuiltOutputPaths": [
      "characters/snow/index.html"
    ],
    "wikiPreviewBuiltOutputContains": [
      "Charge 6 gives the mock court a very specific defendant to protect",
      "Mugens peaceful tea time",
      "Charge 24 drops the courtroom voice",
      "Be a decent human being"
    ],
    "wikiPagesBuildJob": 144267384746,
    "wikiBuiltOutputPath": "characters/snow/index.html",
    "note": "Folded the missing Charge 8 Public records offenses clause and Charge 14 Dragon Raja in-game-kids joke into the existing August–December 2020 JAG section of Snow's active person-first biography. Existing Charge 6, Charge 15, Charge 24, and the broader Snow narrative were retained. The full alternate run354 overlay remains unimported because most of its material duplicates the active biography; only the two missing source-backed clauses were added. MAIN src/content/people/snow.md already contains both clauses. No new Episode, policy claim, enforcement claim, or Platelet/minor identity mapping.",
    "wikiProductionCommit": "b9db3b4108ec49c7ba6839bf93e441bd3ceb2f94",
    "wikiProductionBuildRun": 47219128955,
    "wikiProductionBuildJob": 144656388581,
    "wikiProductionPagesRun": 47219129069,
    "wikiProductionDeployJob": 144656853842,
    "wikiProductionReportJob": 144657010351,
    "wikiProductionArtifactId": 15781530693,
    "wikiProductionArtifactDigest": "sha256:c34525c83e6d5b9d3cac24cd0881138438073b7463321284c92029b804637655",
    "wikiProductionPreview": false,
    "wikiProductionBuiltOutputVerified": true,
    "wikiProductionBuiltOutputPaths": [
      "characters/snow/index.html"
    ],
    "wikiProductionBuiltOutputContains": [
      "Mugens peaceful tea time",
      "Charge 24 drops the courtroom voice",
      "Be a decent human being"
    ]
  },
  {
    "id": "aug-reunion-run11-wolf-receipt-hunt-episode-run419",
    "status": "integrated_verified",
    "files": [
      "src/data/integrator-episodes.ts"
    ],
    "source": "archive-miner/aug-2026-living-ensemble-hourly · archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run11-site-candidates.md#WolfPhenix — I FOUND IIIT",
    "sourceBranch": "archive-miner/aug-2026-living-ensemble-hourly",
    "sourceFiles": [
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run11-site-candidates.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run11-findings.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run11-receipts.md"
    ],
    "receiptIds": [
      "1536936223891922995"
    ],
    "readerPaths": [
      "/episodes/key-woohyuk-vehicle-escalation-2021"
    ],
    "wikiReaderCommit": "78f7ab0f3a1552482566ca38d9651fbd31bd1dd2",
    "wikiChangeCommit": "1d4908ce94a1ee1639b5cc865ded52766675442b",
    "wikiBuildRun": 46813756154,
    "wikiBuildJob": 143230155940,
    "wikiPagesRun": 46813756138,
    "wikiPagesBuildJob": 143230156156,
    "wikiPagesDeployJob": 143230369838,
    "wikiPagesReportJob": 143230478573,
    "wikiPagesArtifactId": 15570989248,
    "wikiPagesBuildVersion": "78f7ab0f3a1552482566ca38d9651fbd31bd1dd2",
    "wikiPreviewStatus": "success",
    "verifiedAt": "2026-12-02T05:00:03Z",
    "notes": "WIKI Episode logline repair, not a new Episode. MAIN src/content/people/wolfphenix.md already carries the full person-first 17-minute screenshot hunt. The active WIKI Cast narrative /characters/wolfphenix and dossier snapshot already carry the scene; no duplicate Cast prose was added. The existing key-woohyuk-vehicle-escalation-2021 Episode now includes the August 11 2026 retrieval sequence. Source receipt 1536936223891922995 is the Wall parent message; the screenshot's internal lines have no separate Discord message IDs. No image description, original capture credit, or new 2021 day/channel claim. Final reader commit 78f7ab0f3a1552482566ca38d9651fbd31bd1dd2; Astro build 46813756154/job 143230155940 passed (npm run build includes audit:site and audit:built); GitHub Pages run 46813756138, build job 143230156156, deploy job 143230369838, report job 143230478573 all passed; artifact 15570989248 inspected and contains the updated Episode page."
  },
  {
    "id": "photo-gabu-nightlife-scheduler-retiming-run420",
    "finding": "Gabu retimed the NIGHTLIFE closure/results event from October 18 to October 11, then posted and pinned the full submission/judging/winners schedule; Anayss repeated the dates publicly on October 10.",
    "source": "archive-miner/birthdays-pr-vc-deep-2026-08-24-2325 · archive-intake/birthdays-pr-vc-concurrent-mining-2026-08-19/ · checkpoint-2026-09-22-1101-nightlife-scheduler-correction-saturation.md + finding-2026-09-22-1101-nightlife-scheduler-correction.md + receipt-2026-09-22-1101-nightlife-scheduler-correction.md",
    "sourceFiles": [
      "archive-intake/birthdays-pr-vc-concurrent-mining-2026-08-19/checkpoint-2026-09-22-1101-nightlife-scheduler-correction-saturation.md",
      "archive-intake/birthdays-pr-vc-concurrent-mining-2026-08-19/finding-2026-09-22-1101-nightlife-scheduler-correction.md",
      "archive-intake/birthdays-pr-vc-concurrent-mining-2026-08-19/receipt-2026-09-22-1101-nightlife-scheduler-correction.md"
    ],
    "receiptIds": [
      "892841001322958898",
      "892841001784340630",
      "892842875480576001",
      "892849509380538428",
      "892849598220099645",
      "892849706047250492",
      "892849723952738314",
      "896928538203136000"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-12-02",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/gabu/",
      "/episodes/gabu-photoshoot-saber-runbook-2021/"
    ],
    "files": [
      "src/data/character-biographies-narrative.ts",
      "src/data/integrator-episodes.ts",
      "src/data/dossier-snapshots/gabu.md"
    ],
    "mainReaderPaths": [
      "src/content/people/gabu.md"
    ],
    "mainReaderStatus": "reader_change_live_verified",
    "mainReaderCommit": "526021ba00e451b08af9631b079662bd72f89a49",
    "mainLiveCommit": "46c0c41c2f84eec3eb235004ad00ecfe83196994",
    "mainProductionRun": 46816701123,
    "mainProductionJob": 143240005988,
    "mainLiveMarkerVerified": true,
    "wikiReaderPaths": [
      "src/data/character-biographies-narrative.ts",
      "src/data/integrator-episodes.ts",
      "src/data/dossier-snapshots/gabu.md"
    ],
    "wikiReaderCommit": "a3020c0b8a26e48934d71ccbc33d2047a33ac643",
    "wikiCurrentLiveCommit": "43c39c900f5750ddbb1118ef0ce7a404821190e4",
    "wikiBuildRun": 46816715255,
    "wikiBuildJob": 143240054269,
    "wikiPagesRun": 46816715251,
    "wikiPagesDeployJob": 143240217831,
    "wikiPagesReportJob": 143240338308,
    "wikiPagesBuildVersion": "43c39c900f5750ddbb1118ef0ce7a404821190e4",
    "wikiPagesArtifactId": 15573397908,
    "wikiPagesArtifactDigest": "sha256:adb5bc3ab2ed1ea9796b7467e3982b88d2de2c5b844d5f0749e8d8f69e0f1a4f",
    "wikiPagesPreview": false,
    "wikiBuiltPages": 670,
    "wikiBuiltInternalReferences": 27309,
    "wikiBuiltOutputVerified": true,
    "wikiBuiltOutputPaths": [
      "characters/gabu/index.html",
      "episodes/gabu-photoshoot-saber-runbook-2021/index.html"
    ],
    "wikiReaderBlobsMatchCurrentLive": true,
    "verifiedAt": "2026-12-02T05:26:00Z",
    "notes": "Cast narrative and existing runbook Episode use the source differently; no duplicate Episode or mirrored MAIN prose. The control export preserves the event target as #deleted-channel, so the first October 18 setting is not presented as a member-facing wrong deadline and no direct Saber execution/failure is claimed. The current WIKI live descendant includes a separate Anayss integration; the Gabu Cast, Episode, and dossier blobs were re-read and remain unchanged. Pages preview=false and pages_build_version matches the current live commit."
  },
  {
    "id": "main-hq-anayss-family-map-caption-run420",
    "family": "MAIN_HQ",
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "status": "integrated_verified",
    "integrated_date": "2026-12-02",
    "clearance": "PUBLIC",
    "source_candidate_file": "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1545.md#Anayss `reuniting families since 2020`",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/checkpoint.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1545.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-25-1545.md"
    ],
    "source_receipt_ids": [
      "972870642527518720"
    ],
    "main_reader_status": "live_verified",
    "main_reader_paths": [
      "src/content/people/anayss.md"
    ],
    "main_reader_commit": "46c0c41c2f84eec3eb235004ad00ecfe83196994",
    "wiki_reader_paths_changed": [
      "src/data/dossier-snapshots/anayss.md",
      "src/data/character-biographies-narrative.ts",
      "src/data/integrator-episodes.ts"
    ],
    "wiki_reader_commit": "43c39c900f5750ddbb1118ef0ce7a404821190e4",
    "wiki_build_run": 46816715255,
    "wiki_build_job": 143240054269,
    "wiki_build_status": "success",
    "wiki_pages_run": 46816715251,
    "wiki_pages_build_job": 143240054607,
    "wiki_pages_deploy_job": 143240217831,
    "wiki_pages_report_job": 143240338308,
    "wiki_pages_build_version": "43c39c900f5750ddbb1118ef0ce7a404821190e4",
    "wiki_pages_preview": false,
    "wiki_artifact_id": 15573397908,
    "wiki_artifact_digest": "sha256:adb5bc3ab2ed1ea9796b7467e3982b88d2de2c5b844d5f0749e8d8f69e0f1a4f",
    "wiki_built_output_verified": true,
    "wiki_built_output_paths": [
      "characters/anayss/index.html",
      "episodes/tumbleweed-family-tree-returns-2026/index.html"
    ],
    "wiki_built_output_contains": [
      "OWO UL reuniting families since 2020",
      "Anayss was still carrying the family-map joke onto the Wall",
      "Anayss posts two Wall images"
    ],
    "publicRoutes": [
      "/characters/anayss/",
      "/episodes/tumbleweed-family-tree-returns-2026/"
    ],
    "verified_at": "2026-12-02T05:30:37.331Z",
    "notes": "The same source is used differently: MAIN integrates the caption into Anayss's person-first bio; WIKI updates the structured Cast dossier, Anayss Cast narrative, and existing Tumbleweed Episode/cast. Only caption text is public; no image description or subject attribution.",
    "files": [
      "src/data/dossier-snapshots/anayss.md",
      "src/data/character-biographies-narrative.ts",
      "src/data/integrator-episodes.ts"
    ]
  },
  {
    "id": "main-hq-anayss-family-map-images-run420",
    "family": "MAIN_HQ",
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "status": "source_blocked_uninspected",
    "clearance": "BASEMENT",
    "source_candidate_file": "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1545.md#Anayss `reuniting families since 2020`",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1545.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-25-1545.md"
    ],
    "source_receipt_ids": [
      "972870642527518720"
    ],
    "media_attachment_ids": [
      "972870641277599764",
      "972870642028408882"
    ],
    "main_reader_status": "caption_integrated_media_blocked",
    "main_reader_paths": [
      "src/content/people/anayss.md"
    ],
    "wiki_reader_status": "caption_integrated_media_blocked",
    "wiki_reader_paths": [
      "src/data/dossier-snapshots/anayss.md",
      "src/data/character-biographies-narrative.ts",
      "src/data/integrator-episodes.ts"
    ],
    "publicRoutes": [],
    "reason_blocked": "Exact image binaries remain uninspected; do not publish visual descriptions, subject identity, maker/capturer credit, or literal relationship claims.",
    "files": []
  },
  {
    "id": "main-hq-anayss-front-door-continuity-run422",
    "family": "MAIN_HQ",
    "status": "integrated_verified",
    "integrated_date": "2026-12-02",
    "clearance": "PUBLIC",
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "source_candidate_file": "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-2110.md#Anayss keeps the front door human across years",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/checkpoint.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-2110.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-26-2110.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/receipt-delta-2026-08-26-2110.md"
    ],
    "source_receipt_ids": [
      "973762584316612678",
      "973762712649756703",
      "973763035086864384",
      "979705845598261309",
      "1238458505384427581",
      "1214766421045936148",
      "1232514423550115891"
    ],
    "finding": "Anayss's front-door work combines warm recognition, safety/policy translation, and urgent game dispatches. The 2022 Zayvior return, 2024 Platelet/minor and sensitive-topic rules, and Dragonbreath calls are one continuing way of getting people where they need to go.",
    "files": [
      "src/data/character-biographies-narrative.ts"
    ],
    "reader_paths": [
      "src/data/character-biographies-narrative.ts"
    ],
    "reader_commit": "a91848e1233250ce9d9a336115d09d4ef31f387b",
    "wiki_build_run": 46824129466,
    "wiki_build_job": 143264860794,
    "wiki_build_status": "success",
    "wiki_pages_run": 46824129472,
    "wiki_pages_deploy_job": 143265072122,
    "wiki_pages_report_job": 143265202462,
    "wiki_pages_build_version": "a91848e1233250ce9d9a336115d09d4ef31f387b",
    "wiki_pages_preview": false,
    "wiki_pages_artifact_id": 15576991432,
    "wiki_built_pages": 670,
    "wiki_built_output_verified": true,
    "wiki_built_output_paths": [
      "characters/anayss/index.html"
    ],
    "wiki_built_output_contains": [
      "light-pink names are Platelets/minors",
      "sensitive topics stay out of the server",
      "CLAIM DRAGONBREATH GUYS",
      "DB NOW GUYS LETS GO!!!!!!"
    ],
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/characters/anayss/",
    "main_reader_status": "existing_reader_coverage",
    "main_reader_paths_checked": [
      "src/content/people/anayss.md"
    ],
    "main_live_commit": "e23142c99db0455125872c7f344272f8529da1dc",
    "main_production_run": 46820944705,
    "main_production_job": 143254215161,
    "main_live_verification": "success_exact_live_marker",
    "main_live_url": "https://underlords.pages.dev/people/anayss/",
    "verified_at": "2026-12-02T06:23:15Z",
    "note": "MAIN already carries the front-door story in Anayss's person-first biography, so no duplicate MAIN prose was added. WIKI's structured dossier already held the claim, but the visible Cast narrative was missing the safety/policy handoff and the later Dragonbreath dispatch. Those details are folded into existing person-shaped sections, not appended as an event report. No new Episode, no duplicate dossier, no media inspection, and no appointment chronology inferred."
  },
  {
    "id": "backroom-pass03-ricochet-couch-care-cast-episode-run423",
    "family": "BACKROOM",
    "finding": "Ricochet's Fight Club couch callback now lives in his person-first Cast story, with Mugen's quieting response and his ramen-butt self-roast. The existing Fight Club lifecycle Episode now includes Mugen in its cast. Ricochet remains separate from Rich / DragonRich; the erroneous `Rich` alias was removed.",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-03.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-03.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-03.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/rabbit-holes.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/manifest.md"
    ],
    "receipt_ids": [
      "696926320357277777",
      "696926349499039764",
      "697342774764372028",
      "699798390858448969",
      "707408767339331645",
      "756650337028276244",
      "756650372411687056",
      "756650632152088629",
      "1059017270162108416"
    ],
    "files": [
      "src/data/character-biographies-ricochet.ts",
      "src/data/dossier-snapshots/ricochet.md",
      "src/data/integrator-episodes.ts",
      "src/data/cast-run1581-rich.ts",
      "src/data/cast-run1594-core-ricochet.ts",
      "src/data/cast.ts",
      "src/data/character-biographies-rich.ts",
      "src/data/character-page-data.ts"
    ],
    "publicRoutes": [
      "/characters/ricochet/",
      "/characters/mugen/",
      "/characters/rich/",
      "/episodes/fight-club-to-ricochet-couch-2020-2022/"
    ],
    "main_reader_paths_checked": [
      "src/content/people/ricochet.md"
    ],
    "main_reader_paths_changed": [],
    "main_reader_status": "already_reader_covered",
    "source_candidate_disposition": "reader_gap_found_WIKI_Cast_relationship_story_and_episode_cast",
    "status": "integrated_verified",
    "clearance": "PUBLIC",
    "remainingBackroomFileHandoffs": 3,
    "distinctAcceptedABRemainderStatus": "unknown_not_certified_not_zero",
    "notes": "MAIN already has the couch callback and Mugen's response in src/content/people/ricochet.md; its current blob matches live commit 40c47aee58fc06b5eea59cdbcc99413d628132fc. WIKI now folds the care beat into Ricochet's person-first Cast narrative, records it in the structured dossier, and adds Mugen to the existing Fight Club Episode cast. The Rich / DragonRich biography no longer claims Fight Club as Rich's couch; the stale Run1581 Rich=Ricochet bridge and displayed Rich alias are corrected under the user-confirmed identity split. The final artifact was inspected for Ricochet, Rich, Mugen, and the Fight Club Episode. The exact media from the separate Stalker submission remains with the Photo Submissions owner and is not used here. No technical room-rename date or channel-ID continuity is asserted.",
    "wiki_reader_paths_changed": [
      "src/data/character-biographies-ricochet.ts",
      "src/data/dossier-snapshots/ricochet.md",
      "src/data/integrator-episodes.ts",
      "src/data/cast-run1594-core-ricochet.ts",
      "src/data/character-page-data.ts",
      "src/data/cast-run1581-rich.ts",
      "src/data/cast.ts",
      "src/data/character-biographies-rich.ts"
    ],
    "source": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-03.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-03.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-03.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/rabbit-holes.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/manifest.md"
    ],
    "receipts": [
      "696926320357277777",
      "696926349499039764",
      "697342774764372028",
      "699798390858448969",
      "707408767339331645",
      "756650337028276244",
      "756650372411687056",
      "756650632152088629",
      "1059017270162108416"
    ],
    "mainReaderPaths": [
      "src/content/people/ricochet.md"
    ],
    "mainReaderStatus": "already_reader_covered_verified",
    "mainReaderCommit": "40c47aee58fc06b5eea59cdbcc99413d628132fc",
    "mainProductionRun": 46825318493,
    "mainProductionJob": 143268825076,
    "mainLiveVerification": "success_exact_master_build_deploy_live_marker; current Ricochet page blob matches the live commit",
    "wikiReaderCommit": "2b7420d49884e2f50834956188be119826a40422",
    "wikiBuildRun": 46827197194,
    "wikiBuildJob": 143275060612,
    "wikiPagesRun": 46827197131,
    "wikiPagesBuildJob": 143275060561,
    "wikiPagesDeployJob": 143275349017,
    "wikiPagesReportJob": 143275473629,
    "wikiPagesBuildVersion": "2b7420d49884e2f50834956188be119826a40422",
    "wikiPagesArtifactId": 15577879834,
    "wikiPagesArtifactSha256": "sha256:1246cd935a3f15ec13d13dc7fa1df174ec7806ced4d681b0673b8837d1cd376e",
    "wikiPagesPreview": false,
    "wikiPagesUrl": "https://bossmugen.github.io/underlords-wiki/",
    "wikiBuiltOutputVerified": true,
    "wikiBuiltPages": 670,
    "wikiInternalReferences": 27297,
    "wikiVerifiedRoutes": [
      "/characters/ricochet/",
      "/characters/rich/",
      "/characters/mugen/",
      "/episodes/fight-club-to-ricochet-couch-2020-2022/"
    ],
    "wikiBuiltOutputContains": [
      "Ricochet Cast narrative contains the Fight Club couch / Mugen quieting / ramen-butt scene",
      "Ricochet dossier includes the 2022-12-31 → 2023-01-01 couch-care claim",
      "Mugen appears in the Fight Club Episode cast and receives the episode link",
      "Rich biography no longer attributes Fight Club couch to Rich",
      "Ricochet no longer lists Rich / DragonRich as an alias"
    ],
    "verifiedAt": "2026-12-02T06:47:00Z"
  },
  {
    "id": "backroom-pass35-tae-roach-casualty-text-run430",
    "family": "BACKROOM",
    "status": "integrated_verified",
    "finding": "Anthos's July 30 line `tae got sacrificed by roaches` is now folded into Tae's active Cast story and the structured Roach / Roachy / Roachable running-gag chronology. MAIN already carried the person-first scene; WIKI uses the source differently in its Cast and Gag owners. No new Episode.",
    "source": "archive-miner/backroom-deals-2026-08-24 · site-candidates-pass-35.md#Tae roach casualty — text-only portion",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_candidate_file": "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-35.md#Tae roach casualty",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-35.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-35.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-35.md"
    ],
    "source_receipt_ids": [
      "870839877246275625"
    ],
    "blocked_attachment_ids": [
      "870839877002993684"
    ],
    "integratedDate": "2026-12-02",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/tae/",
      "/gags/"
    ],
    "files": [
      "src/data/character-biographies-run410.ts",
      "src/data/integrator-gags.ts"
    ],
    "mainReaderPaths": [
      "src/content/people/tae.md"
    ],
    "mainReaderStatus": "already_reader_covered_live",
    "mainReaderCommit": "ed16f283aa7d9cd5b6aed0b88aa4b7eb15147a0b",
    "mainReaderBlob": "3d7080bde074d9b31b3a522230af143bec067467",
    "mainLiveVerification": "success_exact_live_marker_and_reader_blob_match",
    "mainProductionRun": 46854751475,
    "mainProductionJob": 143368297295,
    "mainProductionUrl": "https://0d0b660c.underlords.pages.dev",
    "wikiReaderPathsChanged": [
      "src/data/character-biographies-run410.ts",
      "src/data/integrator-gags.ts"
    ],
    "wikiReaderCommit": "c6a0b558226a9a42e3c817b394a1793eed019efb",
    "wikiBuildRun": 46854720039,
    "wikiBuildJob": 143368189356,
    "wikiBuildStatus": "success",
    "wikiPagesRun": 46854719971,
    "wikiPagesBuildJob": 143368189984,
    "wikiPagesDeployJob": 143368521661,
    "wikiPagesReportJob": 143368680112,
    "wikiPagesBuildVersion": "c6a0b558226a9a42e3c817b394a1793eed019efb",
    "wikiPagesArtifactId": 15591125215,
    "wikiPagesArtifactDigest": "sha256:d35db86a957200814196bf4049dfc13747371beecb3bcf89d8069b3b1571800f",
    "wikiPagesPreview": false,
    "wikiBuiltOutputVerified": true,
    "wikiBuiltOutputRoutes": [
      "characters/tae/index.html",
      "gags/index.html"
    ],
    "wikiBuiltOutputPages": 670,
    "wikiBuiltOutputInternalReferences": 27297,
    "wikiCurrentProductionCommit": "07f30f4998b5dbcdd378324141a3a3065e3a410a",
    "wikiCurrentProductionBuildRun": 46855049717,
    "wikiCurrentProductionBuildJob": 143369331770,
    "wikiCurrentProductionPagesRun": 46855049602,
    "wikiCurrentProductionDeployJob": 143369660576,
    "wikiCurrentProductionReportJob": 143369796903,
    "wikiCurrentProductionArtifactId": 15590737863,
    "wikiCurrentProductionArtifactDigest": "sha256:c0cabce55e6c9b96af479b95f93ce9a8f5b7945f609cea3ed7ea5971c26f4961",
    "wikiCurrentProductionPreview": false,
    "wikiCurrentProductionBuiltOutputVerified": true,
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/",
    "notes": "Text-only publication split from the media hold. The MAIN Tae biography already carried the scene and its blob matches the live MAIN commit ed16f283aa7d9cd5b6aed0b88aa4b7eb15147a0b. WIKI Cast narrative and Roach Gag use the same source differently; no duplicate Episode or image description. The attached binary remains source-blocked. The later WIKI production descendant 07f30f4998b5dbcdd378324141a3a3065e3a410a was also built/deployed with preview=false; its artifact was extracted and both rendered routes were inspected.",
    "verifiedAt": "2026-12-02T09:51:14Z"
  },
  {
    "id": "photo-mecy-display-name-only-entry-run431",
    "finding": "Mërcy has one Family-round Photo Submissions entry on 2021-11-08 under the displayed name. The Cast dossier and Gabu runbook preserve the public participation without adding an identity join.",
    "source": "archive-miner-photo-submissions-2021; people-index.md#Mërcy; receipt 907472763281887304",
    "source_receipt_ids": [
      "907472763281887304"
    ],
    "status": "integrated_verified",
    "integratedDate": "2026-12-02",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/mercy-display-name-2021",
      "/episodes/gabu-photoshoot-saber-runbook-2021"
    ],
    "files": [
      "src/data/cast-run1610-photo-submissions.ts",
      "src/data/dossier-snapshots/mercy-display-name-2021.md",
      "src/data/integrator-episodes.ts"
    ],
    "mainReaderPaths": [
      "src/lib/photo-submissions-overrides.ts"
    ],
    "mainCurrentLiveCommit": "7c7328ff22d3395bcc48bc396a052b2f96d4ba39",
    "mainWorkflowRun": 46856282526,
    "mainWorkflowJob": 143373570225,
    "mainLiveVerification": "success_exact_live_marker",
    "wikiCurrentCommit": "d062fc86b3dd949bd5244b9cad0e3327e0a5f23d",
    "wikiBuildRun": 46855743935,
    "wikiBuildJob": 143371706731,
    "wikiPagesRun": 46855743941,
    "wikiPagesDeployJob": 143371987233,
    "wikiPagesReportJob": 143372131911,
    "wikiPagesDeploymentStatus": "success",
    "wikiPagesStatusContext": "wiki-preview",
    "wikiPagesTargetUrl": "https://bossmugen.github.io/underlords-wiki/",
    "wikiPagesArtifactId": 15589784061,
    "wikiPagesArtifactSha256": "sha256:1e5f5220616d9add462bff02ad07af22f1ac21e349f1f83699529cf1c6552380",
    "wikiBuiltOutputVerified": true,
    "wikiBuiltOutputPaths": [
      "characters/mercy-display-name-2021/index.html",
      "episodes/gabu-photoshoot-saber-runbook-2021/index.html"
    ],
    "verifiedAt": "2026-12-02T10:12:22.480Z",
    "canonLocks": [
      "Mërcy is a displayed-name-only record; no stable Discord account ID is normalized and no similar-name identity merge is made.",
      "POSTED BY only; no image maker, capturer, or featured-person credit is assigned.",
      "The attachment's visual contents are not described."
    ],
    "note": "Run431 subclaim-level reconciliation only; no WIKI reader edit. The current main-branch Pages artifact contains the Mërcy Cast route and Gabu runbook Episode. This row covers the displayed-name participation fact only; the separate identity/context dependency remains open. The Photo aggregate remains pending_publication and is not exhausted."
  },
  {
    "id": "backroom-pass15-gabu-family-live-object-cast-run432",
    "family": "BACKROOM",
    "status": "integrated_verified",
    "finding": "Gabu's November 2021 FAMILY deadline extension is now folded into her active person-first Cast story: she edited the existing Saber close object `g5oay` from November 15 to November 19 while Anthos's public schedule caught up. The existing Gabu Photoshoot/Saber Episode remains the structured scene; no duplicate Episode or unsupported second public extension.",
    "source": "archive-miner/backroom-deals-2026-08-24 · archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-15.md; checkpoint-pass-15.md; findings-pass-15.md; receipts-pass-15.md",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_candidate_file": "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-15.md",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-15.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-15.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-15.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-15.md"
    ],
    "source_receipt_ids": [
      "907316247161614426",
      "904886792212328449",
      "904886793063792710",
      "909510461127557131",
      "909636737997881395",
      "909636738912235530",
      "910920971366588527",
      "911022800175767633",
      "911022801119490089"
    ],
    "blocked_attachment_ids": [],
    "integratedDate": "2026-12-02",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/gabu/",
      "/episodes/gabu-photoshoot-saber-runbook-2021/"
    ],
    "files": [
      "src/data/character-biographies-narrative.ts"
    ],
    "mainReaderPaths": [
      "src/content/people/gabu.md"
    ],
    "mainReaderStatus": "already_reader_covered_live",
    "mainReaderCommit": "afecc6c050b05b4798990a86681108733560342d",
    "mainReaderBlob": "5059619d9f70de802506367e99cac2dda4428a52",
    "mainLiveVerification": "success_exact_live_marker_and_reader_blob_match",
    "mainProductionRun": 46858788009,
    "mainProductionJob": 143382228074,
    "wikiReaderPathsChanged": [
      "src/data/character-biographies-narrative.ts"
    ],
    "wikiReaderCommit": "0618b7110ce1f849c5199f564555589a9ed4be10",
    "wikiBuildRun": 46862808815,
    "wikiBuildJob": 143396233436,
    "wikiBuildStatus": "success",
    "wikiPagesRun": 46862808875,
    "wikiPagesBuildJob": 143396234289,
    "wikiPagesDeployJob": 143396584570,
    "wikiPagesReportJob": 143396732697,
    "wikiPagesBuildVersion": "0618b7110ce1f849c5199f564555589a9ed4be10",
    "wikiPagesArtifactId": 15594082249,
    "wikiPagesArtifactDigest": "sha256:fc85967040f8f6e423615c7180f31e5fc0dcb2c6630e2bcfe8ec3ffca14d3acb",
    "wikiPagesPreview": false,
    "wikiBuiltOutputVerified": true,
    "wikiBuiltOutputRoutes": [
      "characters/gabu/index.html",
      "episodes/gabu-photoshoot-saber-runbook-2021/index.html"
    ],
    "wikiBuiltOutputPages": 670,
    "wikiBuiltOutputInternalReferences": 27298,
    "wikiCurrentProductionCommit": "0618b7110ce1f849c5199f564555589a9ed4be10",
    "wikiCurrentProductionBuildRun": 46862808815,
    "wikiCurrentProductionBuildJob": 143396233436,
    "wikiCurrentProductionPagesRun": 46862808875,
    "wikiCurrentProductionDeployJob": 143396584570,
    "wikiCurrentProductionReportJob": 143396732697,
    "wikiCurrentProductionArtifactId": 15594082249,
    "wikiCurrentProductionArtifactDigest": "sha256:fc85967040f8f6e423615c7180f31e5fc0dcb2c6630e2bcfe8ec3ffca14d3acb",
    "wikiCurrentProductionPreview": false,
    "wikiCurrentProductionBuiltOutputVerified": true,
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/",
    "notes": "MAIN already carried the person-first FAMILY live-edit passage and its current Gabu page blob matches the verified MAIN production commit. The WIKI Cast route lacked this specific stable-object edit even though the structured Gabu runbook Episode and dossier already carried the process. Added one paragraph to the existing 2021 calendar-maintenance section in the active Gabu Cast narrative; no new Episode, no duplicated dossier prose, and no media description. The later Nov.18 Saber value is printed in CST while public copy is SVT, so it is not promoted into a second public deadline extension. The Dec.6 anniversary / Dec.21 possible-endpoint chronology remains with the existing Episode. This is one candidate-level Cast repair, not BACKROOM family exhaustion. The 11/20 CST edit and extension motive remain unclaimed.",
    "verifiedAt": "2026-12-02T10:37:00Z"
  },
  {
    "id": "backroom-pass54-amexistir-public-lobby-cast-narrative-run440",
    "family": "BACKROOM",
    "status": "integrated_verified",
    "finding": "Amexistir's public Lobby thread now has a dedicated person-first Cast narrative. MAIN already had the person-first public Lobby biography and WIKI already had the structured dossier/Episode; the missing layer was the visible Cast story, which had been falling back to a generic auto-generated narrative. The new WIKI narrative folds Ren's Spanish onboarding, the later Club Dragon check-in, Anayss's recognition of a return, and the tiny bilingual 'Hola, ty' into one person-shaped read. No new Episode.",
    "source": "archive-miner/backroom-deals-2026-08-24 · site-candidates-pass-54.md#Amexistir public Lobby subclaim",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_candidate_file": "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-54.md#S/A Amexistir profile — public Lobby subclaim only",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-54.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-54.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-54.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-54.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/people-index-pass-54.md"
    ],
    "source_receipt_ids": [
      "1045051570989039698",
      "1045052906908430438",
      "1116785599299465336",
      "1116785908373540915",
      "1175210259049086986",
      "1175234531297595553"
    ],
    "blocked_attachment_ids": [],
    "integratedDate": "2026-12-02",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/amexistir/"
    ],
    "files": [
      "src/data/character-biographies-amexistir.ts",
      "src/data/character-biographies-all.ts"
    ],
    "mainReaderPaths": [
      "src/content/people/amexistir.md"
    ],
    "mainReaderStatus": "already_reader_covered_live",
    "mainReaderCommit": "9ab98d6dadb210518a10ba55e4316c815a23eed3",
    "mainReaderBlob": "92a9bb5dc8b18e42296e05838b1012076b36a3e0",
    "mainLiveVerification": "success_exact_live_marker",
    "mainProductionRun": 46865944020,
    "mainProductionJob": 143407225367,
    "wikiReaderPathsChanged": [
      "src/data/character-biographies-amexistir.ts",
      "src/data/character-biographies-all.ts"
    ],
    "wikiReaderCommit": "8aeb0a07c0886be1c508eaf7b8fe786652c00708",
    "wikiBuildRun": 46882680810,
    "wikiBuildJob": 143465576209,
    "wikiBuildStatus": "success",
    "wikiPagesDeploymentStatus": "success",
    "wikiPagesStatusContext": "wiki-preview",
    "wikiPagesTargetUrl": "https://bossmugen.github.io/underlords-wiki/",
    "wikiBuiltOutputVerified": true,
    "wikiBuiltOutputRoutes": [
      "characters/amexistir/index.html"
    ],
    "wikiBuiltOutputPages": 670,
    "wikiBuiltOutputInternalReferences": 27297,
    "wikiCurrentProductionCommit": "94ed7e090c7e06766c11223840918acd2d7e451a",
    "wikiCurrentProductionBuildRun": 46882924908,
    "wikiCurrentProductionBuildJob": 143466441576,
    "wikiCurrentProductionPagesStatus": "success",
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/",
    "verifiedAt": "2026-12-02T12:36:12Z",
    "source_candidate_disposition": "public Lobby subclaim integrated_verified; officer-room / leadership-rebuild continuation withheld as OFFICERS_ONLY",
    "notes": "The new narrative uses only public Lobby material. The separate DR GAME HQ / Officers Only officer-room and JAG governance material from Pass53–54 was not used or published. The WIKI dossier's identity guard remains: Anayss's use of 'Ame' is a scene-local address, not an alias or identity bridge to the separate Game Officer Ame. Existing WIKI Episode amexistir-spanish-lobby-return-2022-2023 remains the structured scene owner; no duplicate Episode was added. The Pages workflow's wiki-preview status is success on the current main head; the Pages workflow run ID is not exposed by the available status payload."
  },
  {
    "status": "integrated_verified",
    "clearance": "PUBLIC",
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "main_reader_status": "already_reader_covered_no_change",
    "main_live_commit": "21e3bae257de5601c053b447c305fedd7a231fd2",
    "main_production_run": 46900966565,
    "main_production_job": 143530102794,
    "main_live_verification": "success_exact_live_marker",
    "main_live_url": "https://ccc6ca8a.underlords.pages.dev",
    "wiki_reader_commit": "93cbd7d12d3f43ce496ecc04af1355d9155ce205",
    "wiki_build_run": 46899928173,
    "wiki_build_job": 143526403006,
    "wiki_pages_run": 46899928200,
    "wiki_pages_build_job": 143526401835,
    "wiki_pages_deploy_job": 143526785306,
    "wiki_pages_report_job": 143527021800,
    "wiki_pages_build_version": "93cbd7d12d3f43ce496ecc04af1355d9155ce205",
    "wiki_pages_preview": false,
    "wiki_pages_artifact_id": 15615791359,
    "wiki_pages_artifact_sha256": "sha256:af1998b2e8abc7d0a38d91e9c0c20b22a14f361a38530ef260df1122030f0682",
    "wiki_built_html_count": 670,
    "wiki_built_internal_references": 27297,
    "wiki_built_output_verified": true,
    "wiki_current_live_commit": "e07a265d86165ba5a8a29c6d79403a8e0135c592",
    "wiki_current_build_run": 46900820463,
    "wiki_current_build_job": 143529569781,
    "wiki_current_pages_run": 46900821097,
    "wiki_current_pages_build_job": 143529571806,
    "wiki_current_pages_deploy_job": 143529928027,
    "wiki_current_pages_report_job": 143530128024,
    "wiki_current_pages_build_version": "e07a265d86165ba5a8a29c6d79403a8e0135c592",
    "wiki_current_pages_preview": false,
    "wiki_current_pages_artifact_id": 15612788716,
    "wiki_current_pages_artifact_sha256": "sha256:07dd0aaaa7e5aaa951bf9342267282473bd3747352f38525760b0b63bb6477f4",
    "wiki_current_built_html_count": 670,
    "wiki_current_built_internal_references": 27297,
    "wiki_current_built_output_verified": true,
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/",
    "wiki_live_verification": "success_exact_pages_build_version_and_artifact_contents",
    "integrated_at": "2026-12-02T14:23:00Z",
    "family_remains_open": true,
    "remaining_file_handoffs": "14/47",
    "accepted_ab_remainder": "unknown_not_certified_not_zero",
    "id": "main-hq-gabu-stripclub-self-reversal-cast-fold-run444",
    "classification": "person_first_bio_scene_fold_into_existing_cast_narrative",
    "finding": "Gabu's September 6, 2021 self-reversing Stripclub joke is folded into the WIKI Cast story. Rich's reply remains a true reply; Gabu's later dance emote stays chronological, and no physical conduct is inferred.",
    "source": "archive-miner/main-hq-hourly · archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-1445.md#Gabu person page + existing Stripclub Culture owner; hourly-findings-2026-08-26-1445.md; receipt-delta-2026-08-26-1445.md",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/checkpoint.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-1445.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-26-1445.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/receipt-delta-2026-08-26-1445.md"
    ],
    "source_receipt_ids": [
      "884570250576789564",
      "884572371103653939",
      "884573446904889354"
    ],
    "source_channel": "Wall",
    "main_reader_paths": [
      "src/content/people/gabu.md"
    ],
    "wiki_reader_paths": [
      "src/data/character-biographies-narrative.ts"
    ],
    "changed_files": [
      "src/data/character-biographies-narrative.ts"
    ],
    "public_routes": [
      "/characters/gabu/"
    ],
    "wiki_built_output_paths": [
      "characters/gabu/index.html"
    ],
    "wiki_built_output_contains": [
      "naked anymoreeee",
      "nipples cold lol so imma strip",
      "Go for this is strip club",
      ":bunpoledance:"
    ],
    "note": "MAIN biography already had the text-only exchange and WIKI dossier already had the structured claim. Cast now shows Gabu's self-reversal, Rich's venue ruling and her later emote. No actual nudity or VC performance is inferred. Gilli's earlier attachment 884557954601349120 remains uninspected and unrelated.",
    "files": [
      "src/data/character-biographies-narrative.ts"
    ]
  },
  {
    "status": "integrated_verified",
    "clearance": "PUBLIC",
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "main_reader_status": "already_reader_covered_no_change",
    "main_live_commit": "21e3bae257de5601c053b447c305fedd7a231fd2",
    "main_production_run": 46900966565,
    "main_production_job": 143530102794,
    "main_live_verification": "success_exact_live_marker",
    "main_live_url": "https://ccc6ca8a.underlords.pages.dev",
    "wiki_reader_commit": "93cbd7d12d3f43ce496ecc04af1355d9155ce205",
    "wiki_build_run": 46899928173,
    "wiki_build_job": 143526403006,
    "wiki_pages_run": 46899928200,
    "wiki_pages_build_job": 143526401835,
    "wiki_pages_deploy_job": 143526785306,
    "wiki_pages_report_job": 143527021800,
    "wiki_pages_build_version": "93cbd7d12d3f43ce496ecc04af1355d9155ce205",
    "wiki_pages_preview": false,
    "wiki_pages_artifact_id": 15615791359,
    "wiki_pages_artifact_sha256": "sha256:af1998b2e8abc7d0a38d91e9c0c20b22a14f361a38530ef260df1122030f0682",
    "wiki_built_html_count": 670,
    "wiki_built_internal_references": 27297,
    "wiki_built_output_verified": true,
    "wiki_current_live_commit": "e07a265d86165ba5a8a29c6d79403a8e0135c592",
    "wiki_current_build_run": 46900820463,
    "wiki_current_build_job": 143529569781,
    "wiki_current_pages_run": 46900821097,
    "wiki_current_pages_build_job": 143529571806,
    "wiki_current_pages_deploy_job": 143529928027,
    "wiki_current_pages_report_job": 143530128024,
    "wiki_current_pages_build_version": "e07a265d86165ba5a8a29c6d79403a8e0135c592",
    "wiki_current_pages_preview": false,
    "wiki_current_pages_artifact_id": 15612788716,
    "wiki_current_pages_artifact_sha256": "sha256:07dd0aaaa7e5aaa951bf9342267282473bd3747352f38525760b0b63bb6477f4",
    "wiki_current_built_html_count": 670,
    "wiki_current_built_internal_references": 27297,
    "wiki_current_built_output_verified": true,
    "wiki_live_url": "https://bossmugen.github.io/underlords-wiki/",
    "wiki_live_verification": "success_exact_pages_build_version_and_artifact_contents",
    "integrated_at": "2026-12-02T14:23:00Z",
    "family_remains_open": true,
    "remaining_file_handoffs": "14/47",
    "accepted_ab_remainder": "unknown_not_certified_not_zero",
    "id": "main-hq-noether-fourth-front-door-reset-cast-fold-run444",
    "classification": "wiki_cast_narrative_completeness_repair_to_already_accepted_candidate",
    "finding": "Noether's April 22, 2023 fourth visible Lobby Bouncer intake is folded into the existing WIKI Cast return/recognition story. MAIN and the WIKI dossier already carried the event; no separate Episode is added.",
    "source": "archive-miner/main-hq-hourly · archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-1145.md#Noether — movement / repeated front-door reset; hourly-findings-2026-08-26-1145.md; receipt-delta-2026-08-26-1145.md",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/checkpoint.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-26-1145.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-26-1145.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/receipt-delta-2026-08-26-1145.md"
    ],
    "source_receipt_ids": [
      "1099379551714426890"
    ],
    "source_channel": "Lobby",
    "main_reader_paths": [
      "src/content/people/noether.md"
    ],
    "wiki_reader_paths": [
      "src/data/character-biographies-noether.ts"
    ],
    "changed_files": [
      "src/data/character-biographies-noether.ts"
    ],
    "public_routes": [
      "/characters/noether/"
    ],
    "wiki_built_output_paths": [
      "characters/noether/index.html"
    ],
    "wiki_built_output_contains": [
      "October 2021–April 2023",
      "April 22, 2023",
      "fourth visible time",
      "The paperwork keeps introducing somebody the room already recognizes"
    ],
    "note": "MAIN biography and WIKI dossier already carried the April 2023 event. Cast now folds it into the existing front-door/return pattern. The reason for reprocessing and Noether's first doorway remain unresolved; the historical age field was not republished.",
    "files": [
      "src/data/character-biographies-noether.ts"
    ]
  },
  {
    "id": "main-hq-ren-officer-country-kaede-cast-fold-run445",
    "family": "MAIN_HQ",
    "status": "integrated_verified",
    "classification": "wiki_cast_narrative_completeness_repair_to_already_accepted_candidate",
    "finding": "Ren's Officer Country joke and Kaede return greeting are folded into her existing WIKI Cast biography, deepening the Wall-keeper and welcoming-returners read. MAIN already had both in the person-first Ren page; the WIKI dossier already held the structured claims.",
    "source": "archive-miner/main-hq-hourly · archive-intake/main-hq-2022-2026-tail-20260819/site-candidates.md#Main HQ + Wall — Officer Country; #Kaede + Ren — kaede linda return",
    "sourceBranch": "archive-miner/main-hq-hourly",
    "sourceHead": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "sourceCandidateFile": "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates.md#Main HQ + Wall — Officer Country; #Kaede + Ren — kaede linda return",
    "sourceFiles": [
      "archive-intake/main-hq-2022-2026-tail-20260819/checkpoint.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates.md"
    ],
    "sourceReceiptIds": [
      "957947080104611840",
      "957947523253800970",
      "957969068550397992",
      "1005263354853589032",
      "1041439204720255017",
      "1041439492512415764",
      "1065813484853530644",
      "1065821635485118594"
    ],
    "blockedAttachmentIds": [
      "1005263519157059614",
      "1041439204514725968"
    ],
    "sourceChannel": "Wall; Lobby",
    "mainReaderPaths": [
      "src/content/people/ren.md"
    ],
    "mainReaderStatus": "already_reader_covered_in_current_master",
    "mainCurrentCommit": "15f67fe0a2425652eb6a13f177ff849855949cfb",
    "wikiReaderPathsChanged": [
      "src/data/character-biographies-ren.ts"
    ],
    "wikiReaderCommit": "719fde6b0ccbc4cb41ca4dde425f684d5d489ff9",
    "wikiBuildRun": 46905149953,
    "wikiBuildJob": 143545191552,
    "wikiBuildStatus": "success",
    "wikiPagesRun": 46905150043,
    "wikiPagesBuildJob": 143545191552,
    "wikiPagesDeployJob": 143545557255,
    "wikiPagesReportJob": 143545830494,
    "wikiPagesBuildVersion": "719fde6b0ccbc4cb41ca4dde425f684d5d489ff9",
    "wikiPagesPreview": false,
    "wikiPagesArtifactId": 15617632162,
    "wikiPagesArtifactSha256": "sha256:caa720f54d4d56e289727a7a9db97ac86f6f24c49e980b5ae601664986bc7f51",
    "wikiBuiltOutputVerified": true,
    "wikiBuiltOutputPaths": [
      "characters/ren/index.html"
    ],
    "wikiBuiltOutputContains": [
      "kaede linda eres tuuuu?",
      "bienvenida de regreso kaede linda",
      "Officer Country",
      "very professional workplace"
    ],
    "wikiBuiltOutputHtmlSha256": "8d8289e94eaba6f4863b79176c5cb560d1e2a2efbbca2702ed45360cbaca7474",
    "wikiBuiltOutputPages": 669,
    "wikiLiveUrl": "https://bossmugen.github.io/underlords-wiki/",
    "wikiLiveVerification": "success_exact_pages_build_version_and_built_artifact_content",
    "verifiedAt": "2026-12-02T14:40:32Z",
    "notes": "No new Episode or duplicate dossier. The visible Cast layer was the gap. Only public Wall captions and Ren's own reply are used; the private-room attachments remain uninspected and are not published. Kaede's return is affectionate recognition only; no romance or rank inference.",
    "files": [
      "src/data/character-biographies-ren.ts"
    ],
    "publicRoutes": [
      "/characters/ren/"
    ]
  },
  {
    "id": "backroom-pass59-kahoot-series-episode-verification-run448",
    "family": "BACKROOM",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "status": "integrated_verified",
    "integratedDate": "2026-12-02",
    "clearance": "PUBLIC",
    "finding": "The June–August 2021 Kahoot program and spelling-code fiasco already have a searchable WIKI Episode. The August spelling quiz is a separate program from the February Speeling Bee; the WIKI Episode preserves that distinction. No WIKI reader change was needed in Run448.",
    "source": "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-59.md#Kahoot program and spelling-Kahoot code incident",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-59.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-59.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-59.md"
    ],
    "source_receipt_ids": [
      "850534904475418655",
      "850918812748218368",
      "850923612981559318",
      "851168710680379422",
      "864921845160214528",
      "864984936268169246",
      "865266452171718726",
      "865313236172537866",
      "873628678809088010",
      "873686056938123284",
      "873686072561926144",
      "873686142720024686",
      "874033999436189746",
      "874034086434463774"
    ],
    "files": [
      "src/data/integrator-episodes.ts"
    ],
    "publicRoutes": [
      "/episodes/ul-kahoot-2021-three-rounds"
    ],
    "main_reader_path": "src/pages/lore/spelling-crimes.astro",
    "main_reader_commit": "6c7a9a9b5f7681c65e57ed5fbf93b88760dff3c2",
    "main_live_verification": "success_exact_live_marker",
    "main_production_commit": "6c7a9a9b5f7681c65e57ed5fbf93b88760dff3c2",
    "main_workflow_run": 46918676296,
    "main_workflow_job": 143593701459,
    "main_deployment_url": "https://29f3673f.underlords.pages.dev",
    "wiki_reader_status": "existing_episode_present_no_reader_change",
    "wiki_pages_build_version": "091e5b1d44f595e4c2ed6c665c104ef788735ba2",
    "wiki_build_run": 46915072647,
    "wiki_build_job": 143580697723,
    "wiki_pages_run": 46915072651,
    "wiki_pages_deploy_job": 143581051689,
    "wiki_pages_report_job": 143581328335,
    "wiki_pages_artifact_id": 15624713270,
    "wiki_pages_artifact_sha256": "sha256:7f41caf63726cdc86e45f3a06c5ca1fdafc4b7ed07b6bc7402a486dd5bcbb60d",
    "wiki_pages_preview": false,
    "wiki_built_output_verified": true,
    "wiki_built_output_path": "episodes/ul-kahoot-2021-three-rounds/index.html",
    "wiki_built_output_sha256": "38cdac0fce8b0c79881c1ea06cccd125607651cead2456328495abad0fffa296",
    "verifiedAt": "2026-12-02T15:48:00Z",
    "note": "No WIKI reader change; the existing Episode is verified in the current Pages artifact. The MAIN spelling-crimes page now links to this Episode and explicitly distinguishes the August spelling quiz from February's Speeling Bee. No duplicate episode or unsupported winner ordering/result was added."
  },
  {
    "id": "main-hq-mia-mimi-cast-identity-correction-run449",
    "source_branch": "archive-miner/main-hq-hourly",
    "source_candidate": "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1852-addendum.md",
    "finding_ids": [
      "1094649591879712910",
      "1094815586002939954"
    ],
    "reader_paths": [
      "src/data/character-biographies-mia.ts",
      "src/data/character-biographies-000-run336-mia.ts"
    ],
    "wiki_paths": [
      "/characters/mia/"
    ],
    "status": "integrated_verified",
    "commit": "6ffa9dbbc62d7216b6471aaf5a170986f1015922",
    "build_run_id": 46920428476,
    "deploy_run_id": 46920428484,
    "verified_at": "2026-12-02T15:38:49Z",
    "notes": "Mia (stable account 439628808545632256) is distinct from Mimi / Opalite Honey / ༯ (stable account 783389804079349800). The Apr 7 twin exchange is between Mimi and Momo. Run450 found a residual Apr 9 parent-uploader error: Momo's `you are both Mimi & Momo` reply is attached to a Wall post posted by Mia, not Mimi. The pair named in the reply remains Mimi/Momo; the image is uninspected. Run450 corrects the Main Momo page and the WIKI Momo Cast/dossier plus the legacy WIKI rich-bio fallback.",
    "files": [
      "src/data/character-biographies-mia.ts",
      "src/data/character-biographies-000-run336-mia.ts"
    ]
  },
  {
    "id": "main-hq-mia-momo-apr9-parent-attribution-correction-run450",
    "family": "MAIN_HQ",
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "source_candidate_file": "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1852-addendum.md",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1345.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/receipt-delta-2026-08-25-1345.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1852-addendum.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/receipt-delta-2026-08-25-1852-addendum.md"
    ],
    "source_receipt_ids": [
      "1094032209037500456",
      "1094032963731193886",
      "1094033033599918110",
      "1094033353327521854",
      "1094649591879712910",
      "1094815586002939954",
      "1094820953277612114"
    ],
    "attachment_ids": [
      "1094649591409954886"
    ],
    "finding": "The April 7 twin exchange is between Mimi and Momo. The April 9 follow-up is Momo's reply to a Wall post by Mia, with the line `you are both Mimi & Momo`; Mia is the parent-post uploader, not one of the pair named in the joke.",
    "reader_paths": [
      "src/data/character-bios.ts",
      "src/data/character-biographies-momo.ts",
      "src/data/dossier-snapshots/momo.md",
      "src/data/integrator-cast-run807-late-wall-momo-mimi.ts"
    ],
    "public_routes": [
      "/characters/momo/"
    ],
    "status": "integrated_verified",
    "publicationState": "integrated_verified",
    "clearance": "PUBLIC",
    "files": [
      "src/data/character-bios.ts",
      "src/data/character-biographies-momo.ts",
      "src/data/dossier-snapshots/momo.md",
      "src/data/integrator-cast-run807-late-wall-momo-mimi.ts"
    ],
    "notes": "The original 13:45 handoff misattributed the April 7 posts to Mia; user-confirmed stable-account canon assigns that exchange to Mimi and Momo. The 18:52 addendum and receipt delta resolve the April 9 parent as Mia's post 1094649591879712910 (attachment 1094649591409954886); Momo's reply is 1094815586002939954 and Mia's later reaction is 1094820953277612114. IMG_2752.png remains uninspected; no subjects, maker, or capture credit inferred. The legacy WIKI rich-bio fallback had a stale Mia↔Momo `Twinsss` section; that was removed. Run452 verification: MAIN reader blobs for Momo/Mia match the exact Cloudflare production commit `54bcc8595bd66fa90cd13153f7b3f6461e8e405c`; run 46925726381/job 143619862848 succeeded and the live marker matched. WIKI Pages build version `52b3c8459264004041e560f2c79ef0c761a94202` deployed successfully in run 46927521419 (build 143626440468, deploy 143626706142, report 143626948796; preview=false). Downloaded and inspected artifact 15630264387; `characters/momo/index.html` contains the corrected Mia-parent / Mimi-and-Momo pair wording. Artifact SHA-256: 3c4a576a4820bf4c21bb88ef63f76f856a1372163cffa30d2781c87679cb2900. The exact attachment 1094649591409954886 remains uninspected; no image content or maker/capturer/featured-person claim is published.",
    "main_reader_paths": [
      "src/content/people/momo.md",
      "src/content/people/mia.md"
    ],
    "main_reader_commit": "54bcc8595bd66fa90cd13153f7b3f6461e8e405c",
    "main_production_run": 46925726381,
    "main_production_job": 143619862848,
    "main_live_url": "https://7dc8afaf.underlords.pages.dev",
    "main_live_marker_verified": true,
    "main_built_output_verified": true,
    "main_built_output_paths": [
      "people/mia/index.html",
      "people/momo/index.html"
    ],
    "main_reader_blob_shas": {
      "momo": "3caf2fc211e29f85ed5f59f7674bdd659417d7dd",
      "mia": "dcb643c151cddc2d1dea73b153d1ae7bb02b3511"
    },
    "wiki_reader_commit": "52b3c8459264004041e560f2c79ef0c761a94202",
    "wiki_build_run": 46927521417,
    "wiki_pages_run": 46927521419,
    "wiki_pages_build_job": 143626440468,
    "wiki_pages_deploy_job": 143626706142,
    "wiki_pages_report_job": 143626948796,
    "wiki_pages_build_version": "52b3c8459264004041e560f2c79ef0c761a94202",
    "wiki_pages_artifact_id": 15630264387,
    "wiki_pages_artifact_sha256": "3c4a576a4820bf4c21bb88ef63f76f856a1372163cffa30d2781c87679cb2900",
    "wiki_pages_preview": false,
    "wiki_built_output_verified": true,
    "wiki_built_output_paths": [
      "characters/momo/index.html"
    ],
    "wiki_built_output_contains": [
      "Momo true-replies to a Wall post by Mia (1094649591879712910)",
      "you are both Mimi & Momo",
      "Mia later replies with :Fat_Wheeze: (1094820953277612114)"
    ],
    "verified_at": "2026-12-02T16:39:21Z"
  },
  {
    "id": "backroom-pass05-gilli-rashta-cast-completeness-run451",
    "status": "integrated_verified",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_candidate_file": "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-05.md#1. Gilli / Lore — HYDRATE OR GILLI WILL ESCALATE",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-05.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-05.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-05.md"
    ],
    "receipt_ids": [
      "837792995280945212",
      "839178611654393857",
      "839317723020656690",
      "842451326394564688",
      "844262466363981874",
      "845482022372769813",
      "856639026085494854",
      "858522557874831400",
      "859187267020390451",
      "859190571481300992",
      "859191285823176777",
      "863132466789220363",
      "863888744805040138",
      "872556887948808202",
      "886692241685487627"
    ],
    "main_reader_path": "src/content/people/gilli.md",
    "main_reader_status": "already_live_no_change",
    "main_live_commit": "54bcc8595bd66fa90cd13153f7b3f6461e8e405c",
    "main_production_run": 46925726381,
    "main_production_job": 143619862848,
    "main_live_marker_verified": true,
    "wiki_reader_paths": [
      "src/data/character-biographies-gilli.ts",
      "src/data/dossier-snapshots/gilli.md"
    ],
    "wiki_reader_commit": "9eb6aed6d0f0aa8d161ac0a2b7eadfa32fbd4653",
    "wiki_build_run": 46926761498,
    "wiki_build_job": 143623699761,
    "wiki_pages_run": 46926761518,
    "wiki_pages_deploy_job": 143624071836,
    "wiki_pages_report_job": 143624320976,
    "wiki_pages_build_version": "9eb6aed6d0f0aa8d161ac0a2b7eadfa32fbd4653",
    "wiki_artifact_id": 15630374241,
    "wiki_artifact_sha256": "sha256:f48fd73179e4ef7d243217ce1029c1ccded357bffd2827bf01fceaf18453bca3",
    "wiki_pages_preview": false,
    "wiki_built_output_verified": true,
    "wiki_built_output_path": "characters/gilli/index.html",
    "wiki_built_output_contains": [
      "In that sequence, the one penalty that drew an immediate objection was Rashta.",
      "Anthos answered `that is crossing a line`.",
      "YOU THOUGHT IT WAS GILLI BUT ITS ME ANSUN!!!",
      "In June–July 2021, Gilli made Rashta the punishment for not drinking water"
    ],
    "wiki_production_url": "https://bossmugen.github.io/underlords-wiki/characters/gilli/",
    "consumed_sha_advanced": false,
    "files": [
      "src/data/character-biographies-gilli.ts",
      "src/data/dossier-snapshots/gilli.md"
    ],
    "notes": "MAIN already carries the full person-first protection-racket / Rashta scene; its Gilli source blob matches the exact production commit and the later verified MAIN production head. WIKI's existing Episode rashta-hydration-escalation-2021 already preserves the incident chronology. This repair fills the missing Cast-level person read (Anthos's line and Ansun's guest-host callback) and adds a structured Gilli dossier claim. No duplicate Episode or Running Gag, no Rashta source/franchise identification, no romance inference, and no literal-threat reading. The other Pass05 text candidates—Gabu's pinned Photoshoot Event commands and Gilli/Anthos Mafia submission QC—are already represented on both surfaces and were not duplicated.",
    "latest_live_reverification": {
      "checked_at": "2026-12-02T17:45:17Z",
      "pages_build_version": "58a05835d16d0def42e6b9429b995de6140fb368",
      "build_run": 46934135246,
      "build_job": 143650994232,
      "pages_run": 46934135304,
      "pages_deploy_job": 143651117592,
      "pages_report_job": 143651166407,
      "artifact_id": 15636353445,
      "artifact_sha256": "sha256:129114ffe5778c96311581d530cc3e59610bda22b79cc3cc3e1a2418f322962a",
      "preview": false,
      "built_output_inspected": true,
      "route": "/characters/gilli/",
      "built_output_path": "characters/gilli/index.html",
      "checks": [
        "Anthos says `that is crossing a line` after Gilli's Rashta punishment",
        "Gilli continues the joke through `Rashta is your best friend` and `RASHTA WILL BE IN YOUR DREAMS!!`",
        "Ansun's `YOU THOUGHT IT WAS GILLI BUT ITS ME ANSUN!!!` callback is present"
      ],
      "main_reader_blob_sha": "a656887e9bab4cea229d8444dcb04e0a9fe037ff",
      "main_reader_blob_matches_live_commit": true,
      "main_live_commit": "54bcc8595bd66fa90cd13153f7b3f6461e8e405c"
    },
    "reverifiedAt": "2026-12-02T17:45:17Z"
  },
  {
    "id": "backroom-pass02-spank-mugs-booty-defend-boss",
    "family": "BACKROOM",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_candidate_file": "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates.md#Pass 2 — Spank Mugs Booty",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-02.md"
    ],
    "source_receipt_ids": [
      "757993679255240704",
      "757993679792111766",
      "772903199639601152",
      "837109365457682432",
      "952194192162033685",
      "1064690346036035695",
      "1355719467455479971"
    ],
    "finding": "Snow created the weekly Saturday `Spank Mugs Booty` event in Saber as event m1k2w9; Life/Sye and Gabu later edited that same event object, and the title was still being announced in March 2025.",
    "reader_paths": [
      "src/data/integrator-episodes.ts#spank-mugs-booty-defend-boss-2020"
    ],
    "public_routes": [
      "/characters/snow/",
      "/episodes/spank-mugs-booty-defend-boss-2020/"
    ],
    "status": "integrated_verified",
    "publicationState": "integrated_verified",
    "clearance": "PUBLIC",
    "files": [
      "src/data/integrator-episodes.ts"
    ],
    "main_reader_paths": [
      "src/content/people/snow.md"
    ],
    "main_reader_status": "integrated_verified_person_first_maintenance_fold",
    "main_reader_commit": "e4fdcff39a1f1497fedefdff0d78496c0c8afa0e",
    "main_live_commit": "e4fdcff39a1f1497fedefdff0d78496c0c8afa0e",
    "main_workflow_run": 46935705767,
    "main_workflow_job": 143656690739,
    "main_live_verification": "success_exact_live_marker",
    "main_live_url": "https://e146230b.underlords.pages.dev",
    "main_built_pages": 307,
    "main_internal_hrefs": 10563,
    "main_public_person_bodies": 133,
    "wiki_reader_paths": [
      "src/data/integrator-episodes.ts#spank-mugs-booty-defend-boss-2020"
    ],
    "wiki_reader_status": "existing_episode_verified_no_change",
    "wiki_current_main_commit": "12aba902956af5927362d18396672cf128a42858",
    "wiki_build_run": 46937625010,
    "wiki_build_job": 143663264428,
    "wiki_pages_run": 46937625220,
    "wiki_pages_deploy_job": 143663739850,
    "wiki_pages_report_job": 143664250999,
    "wiki_pages_build_version": "12aba902956af5927362d18396672cf128a42858",
    "wiki_pages_artifact_id": 15637615927,
    "wiki_pages_artifact_sha256": "sha256:9c8bbedbfe634d40549b0cf1c96f973084350446e9f3a4159e78ca14fd94ac8e",
    "wiki_pages_preview": false,
    "wiki_built_output_verified": true,
    "wiki_built_output_paths": [
      "characters/snow/index.html",
      "episodes/spank-mugs-booty-defend-boss-2020/index.html"
    ],
    "wiki_built_output_contains": [
      "Sye and Gabu later handled the same scheduled object",
      "m1k2w9",
      "Snow Scheduled Spank Mugs Booty"
    ],
    "wiki_built_html_count": 670,
    "wiki_built_internal_references": 27297,
    "verified_at": "2026-12-02T18:18:48.274Z",
    "remaining_backroom_file_handoffs": 3,
    "distinct_accepted_ab_remainder_status": "unknown_not_certified_not_zero",
    "consumed_sha_advanced": false,
    "family_remains_open": true,
    "notes": "The WIKI Episode already owns the full dated maintenance sequence and remains the structured reference; the current Snow page includes the Episode summary. MAIN now folds the handoff into Snow's person-first story rather than copying the Episode prose. The 2025 announcement is title-only and is not used as proof of the same event ID. No duplicate Episode, no literalized joke, no continuous-maintenance claim."
  },
  {
    "id": "main-hq-rooks-disney-store-pooh-cast-run459",
    "family": "MAIN_HQ",
    "source_branch": "archive-miner/main-hq-hourly",
    "source_head": "e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c",
    "source_candidate_file": "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1245.md#Rooks Disney Store / Pooh",
    "source_files": [
      "archive-intake/main-hq-2022-2026-tail-20260819/checkpoint.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/site-candidates-2026-08-25-1245.md",
      "archive-intake/main-hq-2022-2026-tail-20260819/hourly-findings-2026-08-25-1245.md"
    ],
    "source_receipt_ids": [
      "756618568518598662",
      "756618592627326997",
      "756618598138642472",
      "756618633412870176"
    ],
    "attachment_ids": [],
    "finding": "On 2020-09-18, Rooks checked in from the Disney Store; Ansun immediately called it `rooks buying pooh`, and Mugs went from `why is there pooh` to `aww` in fifteen seconds. Whether Rooks actually bought anything remains unknown.",
    "reader_paths": [
      "src/data/character-biographies-rooks.ts"
    ],
    "public_routes": [
      "/characters/rooks/"
    ],
    "status": "integrated_verified",
    "publicationState": "integrated_verified",
    "clearance": "PUBLIC",
    "files": [
      "src/data/character-biographies-rooks.ts"
    ],
    "main_reader_paths": [
      "src/content/people/rooks.md"
    ],
    "main_reader_status": "existing_person_first_petty_crimes_story_already_present_no_change",
    "main_reader_commit": "54bcc8595bd66fa90cd13153f7b3f6461e8e405c",
    "main_live_commit": "45b60e8ab64419ee270ed4321c438ef1af2e06da",
    "main_live_url": "https://a39e2841.underlords.pages.dev",
    "main_live_marker_verified": true,
    "wiki_reader_paths": [
      "src/data/character-biographies-rooks.ts"
    ],
    "wiki_reader_commit": "b27f32725817d2ca222606cc203323063e1f0d3f",
    "wiki_build_run": 46951827235,
    "wiki_pages_run": 46951827324,
    "wiki_pages_build_version": "05242136dc0cd5604ead0f221e7dac42fb0dab44",
    "wiki_pages_preview": false,
    "wiki_built_output_verified": true,
    "verified_at": "2026-12-02T19:33:15Z",
    "family_remains_open": true,
    "remaining_file_handoffs": "14/47",
    "accepted_ab_remainder": "unknown_not_certified_not_zero",
    "consumed_sha_advanced": false,
    "notes": "MAIN already has the Rooks Disney Store / Pooh scene in src/content/people/rooks.md; the current blob 42f103ab80f07484a2f42569c4aa1b5f67162808 is unchanged and matches the last verified MAIN production commit 54bcc8595bd66fa90cd13153f7b3f6461e8e405c (Cloudflare run 46925726381/job 143619862848). WIKI dossier already held the structured claim, but the visible Cast narrative did not. The WIKI Cast fold is in src/data/character-biographies-rooks.ts at reader commit b27f32725817d2ca222606cc203323063e1f0d3f. Run462 verified the current main descendant 05242136dc0cd5604ead0f221e7dac42fb0dab44: Astro build 46951827235/job 143714995684 SUCCESS (670 HTML files, 27,297 internal references); GitHub Pages run 46951827324 deploy job 143715351817 and report job 143715603075 SUCCESS, preview=false, exact pages_build_version 05242136dc0cd5604ead0f221e7dac42fb0dab44. Artifact 15641904970 SHA-256 61b5785a9d6d6a81f1a91ca39490d551a86f1d683e43aa65bff34b7d6582870b was extracted; characters/rooks/index.html contains the Disney Store / Pooh paragraph. No new Episode, duplicate dossier claim, purchase claim, or image attribution. This closes the subcandidate only; Main HQ remains 14/47 file-level handoffs and accepted A/B remainder unknown_not_certified_not_zero.",
    "wiki_deployed_commit": "05242136dc0cd5604ead0f221e7dac42fb0dab44",
    "wiki_build_job": 143714995684,
    "wiki_pages_build_job": 143714994518,
    "wiki_pages_deploy_job": 143715351817,
    "wiki_pages_report_job": 143715603075,
    "wiki_pages_artifact_id": 15641904970,
    "wiki_pages_artifact_sha256": "61b5785a9d6d6a81f1a91ca39490d551a86f1d683e43aa65bff34b7d6582870b",
    "wiki_built_output_paths": [
      "characters/rooks/index.html"
    ],
    "wiki_built_output_contains": [
      "Rooks checked in from the Disney Store",
      "Ansun immediately declared `rooks buying pooh`",
      "Mugs went from `why is there pooh` to `aww` in fifteen seconds",
      "Whether she actually bought anything is still a mystery"
    ],
    "main_production_run": 46956729223,
    "main_production_job": 143733000433,
    "main_live_verification": "success_exact_master_build_deploy_live_marker",
    "main_live_verified_at": "2026-12-02T19:52:17Z",
    "main_reader_blob_sha": "42f103ab80f07484a2f42569c4aa1b5f67162808",
    "main_reader_blob_matches_live": true,
    "main_built_pages": 306,
    "main_internal_hrefs": 10563,
    "main_public_bios": 133,
    "main_build_deploy_verified": true
  },
  {
    "id": "backroom-pass61-no-gap-run463",
    "family": "BACKROOM",
    "source_branch": "archive-miner/backroom-deals-2026-08-24",
    "source_head": "9c143a7c146af4fc90de4b258bee1c848a2818a0",
    "source_candidate_file": "archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-61.md",
    "source_files": [
      "archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-61.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/findings-pass-61.md",
      "archive-intake/chat-2026-08-24-backroom-batch-miner/receipts-pass-61.md"
    ],
    "source_receipt_ids": [
      "864701966230880266",
      "834467359061311498",
      "919512145027301406"
    ],
    "finding": "Pass 61 Panda/Eos WALTZ and Candy Lobby-to-WINTER material is already represented by the existing reader owners; no new WIKI Episode or Cast/Dossier change is warranted. Candy→Luna chronology remains unsupported; both images remain uninspected.",
    "reader_paths": [],
    "public_routes": [],
    "status": "reviewed_no_public_change",
    "publicationState": "waiting_publication",
    "clearance": "PUBLIC_TEXT_ONLY",
    "files": [],
    "wiki_reader_paths": [],
    "wiki_reader_status": "existing_reader_coverage_or_no_distinct_wiki_structure",
    "verified_at": "2026-12-02T20:27:00Z",
    "family_remains_open": true,
    "remaining_file_handoffs": "57/60 previously dispositioned; candidate-level remainder unknown",
    "accepted_ab_remainder": "unknown_not_certified_not_zero",
    "consumed_sha_advanced": false,
    "notes": "Run463 checkpoint-first review found no next text-safe A/B gap in Pass61. Existing WIKI treatment is not duplicated; no Episode or Cast prose changed. Exact-media holds remain individually blocked; War Room ZIP backing is unavailable; Officers Only material remains withheld. BACKROOM full one-time baseline remains incomplete and the family is not consumed."
  },
  {
    "id": "main-hq-anayss-cast-directory-route-2026-12-03",
    "finding": "Anayss now appears in the WIKI Cast directory and resolves to her existing person-first biography; MAIN already carried the full biography.",
    "source": "archive-miner/main-hq-hourly · archive-intake/main-hq-2022-2026-tail-20260819/site-candidates.md#Anayss — coffee before language; cross-checked against MAIN src/content/people/anayss.md and existing WIKI src/data/dossier-snapshots/anayss.md + src/data/character-biographies-narrative.ts",
    "status": "integrated_verified",
    "integratedDate": "2026-12-03",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/anayss/"
    ],
    "files": [
      "src/data/wiki.ts",
      "src/data/cast.ts"
    ],
    "receiptIds": [
      "749259018220077087",
      "749259194531577856",
      "749967471657615370",
      "749969036678266901",
      "751050916584489061",
      "751051268377542687",
      "751816722381537321",
      "752847094477226026",
      "752847113045671988",
      "756131460749983859",
      "757929930586587146",
      "757929944067211385",
      "757929954330804244",
      "757929956956307526"
    ],
    "mainReaderPaths": [
      "src/content/people/anayss.md"
    ],
    "mainReaderStatus": "already_reader_covered",
    "wikiReaderPaths": [
      "src/data/wiki.ts",
      "src/data/cast.ts"
    ],
    "wikiReaderCommit": "7d86942e2aac7b3b18bdfb56b9728a55b9f6b90b",
    "wikiBuildRun": 47109143886,
    "wikiBuildJob": 144262867317,
    "wikiPagesRun": 47109143849,
    "wikiPagesBuildJob": 144262867968,
    "wikiPagesDeployJob": 144263275899,
    "wikiPagesReportJob": 144263407522,
    "wikiPagesBuildVersion": "7d86942e2aac7b3b18bdfb56b9728a55b9f6b90b",
    "wikiPagesArtifactId": 15719004338,
    "wikiPagesArtifactDigest": "sha256:b3e47525f1961d8c68ddb24342f636050b0a8553d26a1f62728d723694f1a2c7",
    "wikiPagesPreview": false,
    "wikiBuiltOutputVerified": true,
    "wikiBuiltOutputPath": "characters/anayss/index.html",
    "verifiedAt": "2026-12-03T12:48:30Z",
    "note": "WIKI-only Cast directory/route completeness repair. The full Anayss person-first narrative and dossier snapshot already existed, so no duplicate biography or Episode was created. MAIN already had the person-first profile in src/content/people/anayss.md. Added Anayss to the Cast listing and placed the existing Cast record in Officers and DR Officers groups. User-confirmed Underboss, Battle Leader and Game Officer roles retained; no appointment chronology inferred.",
    "wikiMetadataCommit": "243d132490878d8da6b6b9307878a95228778412",
    "wikiMetadataBuildRun": 47110414772,
    "wikiMetadataBuildJob": 144267384744,
    "wikiMetadataPagesRun": 47110414878,
    "wikiMetadataPagesDeployJob": 144267648894,
    "wikiMetadataPagesReportJob": 144267787566,
    "wikiMetadataPagesBuildVersion": "243d132490878d8da6b6b9307878a95228778412",
    "wikiMetadataPagesArtifactId": 15722226542,
    "wikiMetadataPagesArtifactDigest": "sha256:462522bb1ddd0079603986dac01bec82fac2f5fffb911a6a82fbfc95f4a8c5f6",
    "wikiMetadataPreview": false,
    "wikiMetadataBuiltOutputVerified": true,
    "wikiMetadataVerifiedAt": "2026-12-03T12:55:56Z"
  },
  {
    "id": "aug-reunion-old-man-snow-mesozoic-cast-run494",
    "family": "AUGUST_REUNION",
    "source_branch": "archive-miner/aug-2026-living-ensemble-hourly",
    "source_head": "fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b",
    "source_candidate_file": "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/site-candidates.md#1. OLD MAN SNOW — PUT THE MISSING MIDDLE BACK",
    "source_files": [
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/checkpoint.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/checkpoint-2026-10-30-run28.md",
      "archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/site-candidates.md"
    ],
    "finding": "Snow's 2020–2022 old-man mythology now has its 2026 reunion endpoint: ancient / dinosaur / Mesozoic buddy / Babylon tablet reader.",
    "reader_paths": [
      "src/data/cast-run1636-august-snow.ts",
      "src/data/cast.ts"
    ],
    "public_routes": [
      "/characters/snow/"
    ],
    "status": "integrated_verified",
    "publicationState": "integrated_verified",
    "clearance": "PUBLIC",
    "files": [
      "src/data/cast-run1636-august-snow.ts",
      "src/data/cast.ts"
    ],
    "main_reader_paths": [
      "src/content/people/snow.md"
    ],
    "main_reader_commit": "818a95feb793d48f74e2b6751edaa090e4739f6e",
    "main_workflow_run": 47152770936,
    "main_live_marker_verified": true,
    "wiki_reader_commit": "3a599753d2563edede311b6fe65fe6f71edb456c",
    "wiki_build_run": 47152836033,
    "wiki_build_job": 144418694509,
    "wiki_pages_run": 47152835971,
    "wiki_pages_deploy_job": 144419130030,
    "wiki_pages_report_job": 144419384895,
    "wiki_pages_preview": false,
    "wiki_built_output_verified": false,
    "verified_at": "2026-12-03T16:35:00Z",
    "family_remains_open": true,
    "consumed_sha_advanced": false,
    "notes": "WIKI structured Cast treatment is deliberately not a duplicate of the MAIN biography prose. Astro build and Pages deploy/report succeeded. Artifact extraction / direct HTML inspection was not completed, so no built-output audit is claimed. The August family remains open and its remaining accepted A/B count is unknown/not certified/not zero."
  },
  {
    "id": "photo-submissions-run500-no-gap-audit",
    "family": "PHOTO_SUBMISSIONS",
    "source_branch": "archive-miner-photo-submissions-2021",
    "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
    "source_candidate_file": "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates.md + site-candidates-hourly.md",
    "source_receipt_ids": [
      "795646309440815114",
      "835940038549569627",
      "872535327926009928",
      "835598011547516950",
      "850373606083919892",
      "897041554089332737",
      "907472763281887304"
    ],
    "status": "reviewed_no_public_change",
    "publicationState": "waiting_publication",
    "clearance": "PUBLIC_TEXT_REVIEWED_SOURCE_BLOCKS_RETAINED",
    "main_reader_paths": [
      "src/content/people/noether.md",
      "src/content/people/hamittey.md",
      "src/content/people/han.md",
      "src/content/people/snow.md"
    ],
    "wiki_reader_paths": [
      "src/data/character-biographies-narrative.ts",
      "src/data/dossier-snapshots/noether.md",
      "src/data/dossier-snapshots/hamittey.md",
      "src/data/dossier-snapshots/han.md"
    ],
    "reader_paths_changed": [],
    "reviewed_at": "2026-12-03T23:59:13Z",
    "consumed_sha_advanced": false,
    "notes": "Checkpoint-first direct-branch review. Noether/HamitteY return recognition and food dialect, HamitteY Flowers onboarding, Han's tentative Popstar entry and creative-return sequence, and Snow's Facebook-meme/pokeofficer material already have canonical reader coverage. No duplicate prose. Two aggregate handoffs remain open; accepted A/B remainder unknown_not_certified_not_zero. Keep missing parent replies, winner→poster bridge, uninspected original media, Type-X/Mërcy identity/context, event visibility and unsupported maker/captor/featured credits blocked. This is not family exhaustion.",
    "files": [],
    "buildFailureFollowup": "Run 47232673513 failed the integration-ledger schema audit because this row initially omitted required files; Astro build itself passed. Added files: [] and retriggered validation."
  },
  {
    "id": "main-hq-anayss-map-irony-cast-fold-run11",
    "finding": "Anayss's game-map trouble becomes a useful contrast with her later server-map/front-door competence in the rendered Cast biography",
    "source": "archive-miner/main-hq-hourly · Anayss profile-spine handoff; MAIN src/content/people/anayss.md; WIKI reader diff e224bbb73d40b77399307661243818c6f8317790",
    "status": "integrated_verified",
    "integratedDate": "2026-12-04",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/anayss/"
    ],
    "files": [
      "src/data/character-biographies-run39.ts"
    ],
    "mainReaderPaths": [
      "src/content/people/anayss.md"
    ],
    "mainReaderStatus": "already_reader_covered",
    "mainReaderCommit": "c152c2aa692aef95ec806488998c5492620852b7",
    "wikiReaderCommit": "e224bbb73d40b77399307661243818c6f8317790",
    "wikiBuildRun": 47219016157,
    "wikiBuildConclusion": "success",
    "wikiProductionBuildRun": 47249290260,
    "wikiProductionBuildConclusion": "success",
    "wikiPagesRun": 47249290101,
    "wikiPagesDeployConclusion": "success",
    "wikiPagesPreview": false,
    "wikiPagesBuildVersion": "4c4aef922ade481c2b5011648044afdef16e50dc",
    "wikiPagesArtifactId": 15798885389,
    "wikiPagesArtifactDigest": "sha256:7f9210e35e2f6d4366ed292bbaab9798c49a6b08522c908eb2cfce32b84ef325",
    "wikiBuiltOutputVerified": true,
    "wikiBuiltOutputPath": "characters/anayss/index.html",
    "verifiedAt": "2026-12-04T02:33:00Z",
    "notes": "WIKI reader commit e224bbb added the paragraph to Anayss's existing Cast section: September 2020 game-map lag and getting lost are set against her later practical routing of newcomers through the Discord server map. The MAIN person-first page already contains the fuller contrast; no duplicate MAIN prose or new Episode was needed. Current main Pages deployment was built from descendant commit 4c4aef922ade481c2b5011648044afdef16e50dc (Build 47249290260; Pages deploy 47249290101, preview=false). Extracted artifact 15798885389 and inspected characters/anayss/index.html: the rendered page contains the `I lag when using the map` / `Which is always cuz i get lost a lot` wording and the later front-door/server-map contrast. This is a verification closure of the existing reader repair, not a new A/B finding."
  },
  {
    "id": "photo-submissions-run14-cross-surface-audit-2026-12-04",
    "finding": "Corrected the prior false report of missing Lena/Tamika/Crystalia pages; current MAIN biographies and WIKI Cast/dossier owners already contain the accepted Photo Submissions chronology. HamitteY, LEXI, Laila and Miihi are also covered.",
    "source": "archive-miner-photo-submissions-2021 checkpoint.md; site-candidate-2026-08-26-2210-newcomers-to-photoshoot.md; site-candidate-2026-08-27-0010-hamittey-entry-to-flowers.md; site-candidate-2026-08-27-0010-early-repeat-entry-context.md; people-index-addendum-2026-08-27-0010.md",
    "status": "integrated",
    "integratedDate": "2026-12-04",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/lena",
      "/characters/tamika",
      "/characters/crystalia",
      "/characters/hamittey",
      "/characters/lexi",
      "/characters/laila",
      "/characters/miihi"
    ],
    "files": [
      "src/data/cast-run1614-photo-submissions-early-entrants.ts",
      "src/data/dossier-snapshots/lena.md",
      "src/data/dossier-snapshots/tamika.md",
      "src/data/dossier-snapshots/crystalia.md",
      "src/data/dossier-snapshots/hamittey.md",
      "src/data/dossier-snapshots/lexi.md",
      "src/data/dossier-snapshots/laila.md",
      "src/data/dossier-snapshots/miihi.md"
    ],
    "note": "No new reader content was required: the named accepted candidates are already represented by the listed MAIN/WIKI owners. This ledger row records a completed no-duplicate cross-surface disposition, not a new reader edit or a fresh production deployment. Two aggregate handoffs remain open and the family remains unconsumed."
  },
  {
    "id": "backroom-run527-pass37-pass61-reconciliation",
    "finding": "Pass37 Aeshleen and Snow candidates plus Pass61 Panda/Eos and Candy rechecked against current WIKI dossiers; all already represented, no duplicate reader prose.",
    "source": "archive-miner/backroom-deals-2026-08-24 · site-candidates-pass-37.md; checkpoint-pass-61.md; site-candidates-pass-61.md; findings-pass-61.md",
    "status": "reviewed_no_reader_change",
    "reviewedAt": "2026-12-04T20:28:00Z",
    "clearance": "PUBLIC_TEXT_DUPLICATE_MEDIA_HELD",
    "filesChecked": [
      "src/data/dossier-snapshots/aeshleen.md",
      "src/data/dossier-snapshots/snow.md",
      "src/data/integrator-episodes.ts"
    ],
    "filesChanged": [],
    "notes": "Aeshleen welcome/Wall sprint and nickname explanation already present. Snow raining-nude-bush witness chain already present without identifying Ana or describing the unseen image. Panda/Eos and Candy arcs already present per prior verified integration. War Room 2022–2023 remains source-blocked pending raw transcript re-upload. BACKROOM null-baseline reconciliation remains open; no consumed SHA advanced."
  },
  {
    "id": "backroom-panda-shame-ranking-cast-fold-2026-12-05",
    "finding": "Panda's May 2022 shame-ranking methodology folded into the WIKI Cast biography; existing Shame War Episode remains the structured incident owner",
    "source": "archive-miner/backroom-deals-2026-08-24 · site-candidates-pass-36.md; findings-pass-36.md; receipts-pass-36.md",
    "status": "integrated_verified",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/panda/",
      "/episodes/wall-shame-ranking-war-2022"
    ],
    "files": [
      "src/data/character-biographies-panda.ts"
    ],
    "receiptIds": [
      "973669323992346624",
      "973669463058681896",
      "973670119530188800",
      "973670794263674910",
      "973676124162895912"
    ],
    "mainReaderPaths": [
      "src/content/people/panda.md"
    ],
    "mainReaderStatus": "already_contains_shame-ranking_methodology",
    "wikiReaderCommit": "f2db19438be3bfb8ceab2f6ebfe8a56c691ea5d4",
    "wikiBuildRun": 48293303898,
    "wikiPagesRun": 48293303785,
    "verifiedAt": "2026-12-09T11:38:07Z",
    "notes": "Panda's contribution is the metric dispute: total shame versus speed relative to joining. No official scoring system or winner is claimed. Existing Episode keeps the broader cast and chronology; this is a person-first Cast fold. IMG_8410.png remains uninspected; no visual claim. BACKROOM last_consumed_sha remains null pending full merge-base baseline/candidate inventory. Astro build run 47548175827 succeeded on descendant commit 909869ce60ef9be877afb83a8701ebc696b78e08. Pages preview run 47548175808 is queued; production Pages deployment has not been verified. Exact reader commit f2db19438be3bfb8ceab2f6ebfe8a56c691ea5d4 passed Astro build 47548027608 and GitHub Pages preview build/deploy/report 47548027684 (preview artifact 15943688493). Descendant ledger commit 909869ce60ef9be877afb83a8701ebc696b78e08 passed Astro build 47548175827. A later preview run 47548175808 was cancelled during superseding metadata updates. Production Pages commit was not independently verified; preview deployment is not described as production.\n\n2026-12-09 production verification: current WIKI main descendant c69e5d3e92a942acc98f5e6a33a6afd6fa7117e0 still contains the active Panda Cast paragraph in src/data/character-biographies-panda.ts (blob 2f8943cb67e3961aa6c796b60013f006db644eb0). Exact current-commit Astro build 48293303898 succeeded. GitHub Pages workflow 48293303785 built the preview artifact, deployed it successfully (deploy job 148266344344), and published its success status (report job 148266480687); public Pages deployment is confirmed for this descendant. The earlier preview-only label was stale.",
    "wikiPreviewArtifact": 15943688493,
    "wikiPreviewArtifactSha256": "sha256:036074246c63586874fe3cb58236e363ae7897458ecec5bf773aea8062781208",
    "wikiPagesDeployJob": 148266344344,
    "wikiPagesReportJob": 148266480687,
    "wikiPagesBuildVersion": "c69e5d3e92a942acc98f5e6a33a6afd6fa7117e0"
  },
  {
    "id": "photo-submissions-run11-cross-surface-parity-2026-12-05",
    "finding": "Photo Submissions cumulative candidate parity rechecked; no WIKI reader gap. MAIN Gilli duplicate Beach paragraph removed.",
    "source": "bossmugen/underlords archive-miner-photo-submissions-2021 at d45d441feca0110e9495f49b13df9666982bb45c; checkpoint.md, site-candidates.md, site-candidates-hourly.md, integration-state.md, open-questions.md",
    "status": "no_wiki_reader_change_verified",
    "integratedDate": "2026-12-05",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/characters/gilli/",
      "/characters/ren/",
      "/characters/grimlee/"
    ],
    "filesChecked": [
      "src/data/character-biographies-gilli.ts",
      "src/data/character-biographies-ren.ts",
      "src/data/character-biographies-grimlee.ts"
    ],
    "mainReaderPathsChanged": [
      "src/content/people/gilli.md"
    ],
    "mainReaderCommit": "68e82478dff9335b9909892715ad966a6e0f0133",
    "mainBuildRun": 47563007657,
    "mainBuildStatus": "success",
    "mainProductionDeployment": "success_exact_live_production_marker",
    "wikiReaderPathsChanged": [],
    "wikiHead": "c793207174a40c59a800dec7c530d0912fec2169",
    "wikiBuildRun": 47559898031,
    "wikiBuildStatus": "success",
    "wikiPagesRun": 47559898030,
    "wikiPagesDeployStatus": "success",
    "photoInventory": {
      "namedCandidateFiles": 28,
      "cumulativeHeadings": 34,
      "unrepresentedTextSafeFileLevelAB": 0,
      "aggregateHandoffsOpen": 2,
      "sourceProvenanceBlocked": 3,
      "superseded": 1,
      "acceptedABRemainder": "unknown_not_certified_not_zero"
    },
    "receiptIdsReviewed": [
      "864701966230880266",
      "796493388856688670",
      "810917283755982878",
      "833465934517501963",
      "841462092493881364",
      "861301163228135434",
      "871516826079731712",
      "876519248116219915",
      "871516734203527198",
      "876518547826819121",
      "876863548733681695"
    ],
    "notes": "No new Photo candidate was missing from WIKI: Grimlee's four-round entry is already represented in Cast; Ren's repeated Example Photos/shared setup is already represented in Cast; Gilli's Beach and August preflight sequence is already represented in Cast. WIKI intentionally unchanged to avoid duplicate prose. Holds: winner→poster 795646309440815114; missing parents 835940038549569627 / 872535327926009928; inaccessible originals 835598011547516950 / 850373606083919892; Type-X 897041554089332737; Mërcy 907472763281887304; event-channel visibility; unsupported maker/captor/featured credits. No Photo consumed SHA advanced."
  },
  {
    "id": "backroom-vokunteer-word-callback-2021",
    "finding": "The December 6, 2021 `vokunteer` typo becomes shared vocabulary in one afternoon: Mugen asks, Gilli recognizes it, Anayss volunteers as tribute, and Ren carries it into a December 18 callback. Folded into the existing UL typing-crimes story and WIKI Running Gags index.",
    "source": "archive-miner/backroom-deals-2026-08-24 · archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates.md#Vokunteer; receipts.md",
    "status": "integrated_verified",
    "integratedDate": "2026-12-06",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/gags#vokunteer"
    ],
    "files": [
      "src/data/integrator-gags-backroom-vokunteer.ts"
    ],
    "receiptIds": [
      "917568868753481869",
      "917582223761371217",
      "917582458592055336",
      "917583531457273886",
      "921871845274308709"
    ],
    "mainReaderPaths": [
      "src/pages/lore/spelling-crimes.astro"
    ],
    "mainReaderCommit": "878b19f1c1a323e51ec07bc8c787303d5466c8ab",
    "mainProductionWorkflowRun": 47638930607,
    "mainLiveVerification": "success_exact_master_build_deploy_live_marker",
    "wikiReaderCommit": "a73efa840a0e928fd479c05a978f9bb544225d3f",
    "wikiBuildRun": 47638933512,
    "wikiBuildJob": 146048581829,
    "wikiPagesRun": 47638933475,
    "wikiPagesDeployJob": 146048703959,
    "wikiPagesReportJob": 146048764750,
    "wikiPagesBuildVersion": "a73efa840a0e928fd479c05a978f9bb544225d3f",
    "wikiPagesArtifactId": 15983436083,
    "wikiPagesArtifactSha256": "sha256:e8a9aa17bc855db7c09b525311b461c8e556d8ebd2c2fb71dbec1377480f27a2",
    "wikiPagesPreview": false,
    "wikiBuiltOutputVerified": false,
    "verifiedAt": "2026-12-06T10:34:00Z",
    "notes": "WIKI's structured Running Gags index now has Vokunteer as a compact vocabulary lifecycle; MAIN's spelling-crimes page carries the fuller scene. Build and Pages deploy/report succeeded. Artifact HTML was not independently extracted in this pass."
  },
  {
    "id": "photo-submissions-run29-checkpoint-audit-2026-12-06",
    "finding": "Assigned Photo Submissions quarry remains exhausted at its current archive boundary; no new text-safe candidate surfaced in the current checkpoint/candidate/open-question handoffs. Existing candidate family remains open for aggregate reconciliation and source recovery.",
    "source": "archive-miner-photo-submissions-2021 · archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/{checkpoint.md,site-candidates.md,site-candidates-hourly.md,open-questions.md,integrator-handoff-2026-10-30-exhausted.md}",
    "status": "reviewed_no_change_source_blocked_remainder",
    "integratedDate": "2026-12-06",
    "clearance": "BASEMENT",
    "sourceBranchHead": "d45d441feca0110e9495f49b13df9666982bb45c",
    "consumedSha": "d45d441feca0110e9495f49b13df9666982bb45c",
    "mainReaderPaths": [],
    "wikiReaderPaths": [],
    "candidateInventory": {
      "namedFiles": 28,
      "headings": 34,
      "aggregateHandoffsOpen": 2,
      "sourceOrProvenanceBlocked": 3,
      "superseded": 1,
      "unrepresentedTextSafeAB": 0,
      "acceptedABRemainder": "unknown_not_certified_not_zero"
    },
    "holds": [
      "winner-to-poster bridge 795646309440815114",
      "missing reply parents 835940038549569627 and 872535327926009928",
      "uninspected original media 835598011547516950 and 850373606083919892",
      "Type-X context/media 897041554089332737",
      "Mërcy identity/context/media 907472763281887304",
      "event-channel audience/visibility",
      "unsupported MADE BY / CAPTURED BY / FEATURING credits"
    ],
    "verifiedAt": "2026-12-06T21:58:00Z",
    "notes": "No reader path changed. Do not advance the photo miner consumed SHA or mark the family exhausted. Candidate-level source recovery/aggregate reconciliation remains required."
  },
  {
    "id": "photo-submissions-run30-2026-12-06-checkpoint-reconciliation",
    "family": "PHOTO_SUBMISSIONS",
    "source_branch": "archive-miner-photo-submissions-2021",
    "source_head": "d45d441feca0110e9495f49b13df9666982bb45c",
    "source_candidate_files": [
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/checkpoint.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/site-candidates-hourly.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/open-questions.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/integration-state.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/manifest.md",
      "archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/integrator-handoff-2026-10-30-exhausted.md"
    ],
    "source_receipt_ids": [
      "795646309440815114",
      "835940038549569627",
      "872535327926009928",
      "835598011547516950",
      "850373606083919892",
      "897041554089332737",
      "907472763281887304"
    ],
    "status": "reviewed_no_reader_change_source_blocked_remainder",
    "publicationState": "waiting_aggregate_reconciliation_and_source_recovery",
    "clearance": "PUBLIC_TEXT_REVIEWED_SOURCE_BLOCKS_RETAINED",
    "main_reader_paths_changed": [],
    "wiki_reader_paths_changed": [],
    "candidate_inventory": {
      "namedCandidateFiles": 28,
      "cumulativeHeadings": 34,
      "readerCovered": 16,
      "workflowVerified": 14,
      "unrepresentedTextSafeAB": 0,
      "aggregateHandoffsOpen": 2,
      "sourceOrProvenanceBlocked": 3,
      "superseded": 1,
      "acceptedABRemainder": "unknown_not_certified_not_zero"
    },
    "holds": [
      "winner-to-poster bridge 795646309440815114",
      "missing reply parents 835940038549569627 and 872535327926009928",
      "uninspected original media 835598011547516950 and 850373606083919892",
      "Type-X context/media 897041554089332737",
      "Mërcy identity/context/media 907472763281887304",
      "event-channel audience/visibility",
      "unsupported MADE BY / CAPTURED BY / FEATURING credits"
    ],
    "consumed_sha_advanced": false,
    "reviewed_at": "2026-12-06T22:56:00Z",
    "notes": "Checkpoint-first direct-branch reconciliation. Current file-level text-safe A/B candidates are already represented in the prior MAIN/WIKI candidate parity audit; no WIKI prose was duplicated. The Photo Submissions family remains open: two aggregate handoffs still need subclaim-level reconciliation and the listed source/provenance dependencies remain. Do not mark consumed/exhausted. No WIKI reader path changed."
  },
  {
    "id": "backroom-run31-pass57-61-candidate-parity-2026-12-06",
    "finding": "Checkpoint-first targeted review of BACKROOM Pass57–61; current reader owners already cover the text-safe named candidates, so no duplicate reader prose was added.",
    "source": "archive-miner/backroom-deals-2026-08-24 · checkpoint.md; checkpoint-pass-61.md; site-candidates-pass-57.md through site-candidates-pass-61.md; findings-pass-58.md; receipts-pass-58.md; findings-pass-61.md; receipts-pass-61.md; rabbit-holes.md",
    "status": "reviewed_no_reader_change_baseline_open",
    "integratedDate": "2026-12-06",
    "clearance": "PUBLIC_TEXT_REVIEWED_MEDIA_AND_PRIVACY_HOLDS_RETAINED",
    "publicRoutes": [
      "/characters/yoza",
      "/characters/akariel",
      "/characters/nelphie",
      "/characters/ephxs",
      "/characters/reiinnaa",
      "/characters/bobareii",
      "/characters/panda",
      "/characters/candy"
    ],
    "filesChecked": [
      "src/content/people/akariel.md",
      "src/content/people/nelphie.md",
      "src/content/people/reiinnaa.md",
      "src/content/people/bobareii.md",
      "src/data/dossier-snapshots/ephxs.md",
      "src/data/dossier-snapshots/reiinnaa.md",
      "src/data/dossier-snapshots/bobareii.md",
      "src/data/dossier-snapshots/nelphie.md",
      "src/data/dossier-snapshots/akariel.md"
    ],
    "filesChanged": [],
    "receiptIdsReviewed": [
      "799125329297145866",
      "799125366220390411",
      "865313236172537866",
      "872571287581622332",
      "871220461395124304",
      "879237597300408341",
      "928732197270220860",
      "887271925544546344",
      "891842910838988800",
      "895299124923080754",
      "898155892124581929",
      "864701966230880266",
      "919512145027301406"
    ],
    "consumedShaAdvanced": false,
    "notes": "Pass57–61 text-safe candidate owners checked against both actual reader surfaces. Nelphie/Kahoot, Ephxs/Reiinnaa/BobaReii, Panda/Eos, Candy, and Akariel are already represented; no missing text-safe candidate certified. Akariel≠Zyrcant hard identity split preserved. Exact media remains uninspected; War Room 2022–23 raw backing remains unavailable; Officers Only Pass53/55/56 remain withheld. BACKROOM is still 57/60 file-level handoffs dispositioned, with accepted A/B remainder unknown_not_certified_not_zero. Targeted review only; null consumed SHA retained pending complete merge-base baseline."
  },
  {
    "id": "backroom-run41-pass61-and-snow-jag-parity-2026-12-07",
    "finding": "Pass61 Panda/Eos WALTZ and Candy Lobby-to-WINTER are already represented in the current Cast narratives; Snow's active Cast narrative already carries the person-first JAG rulebook scene. No new reader gap or duplicate prose.",
    "source": "bossmugen/underlords@archive-miner/backroom-deals-2026-08-24 · archive-intake/chat-2026-08-24-backroom-batch-miner/",
    "status": "reviewed_no_public_change",
    "integratedDate": "2026-12-07",
    "clearance": "PUBLIC_TEXT_REVIEWED_SOURCE_BLOCKS_RETAINED",
    "publicRoutes": [
      "/characters/snow/",
      "/characters/panda/",
      "/characters/candy/"
    ],
    "files": [],
    "receiptIds": [
      "864701966230880266",
      "834467359061311498",
      "834467816999616563",
      "834467865012076604",
      "919512145027301406",
      "741429418500685874",
      "741444022408708219",
      "741453146529857618",
      "741476655830401114",
      "741653180705669126"
    ],
    "mainReaderPaths": [
      "src/content/people/snow.md",
      "src/content/people/panda.md",
      "src/content/people/candy.md"
    ],
    "mainReaderStatus": "already_reader_covered",
    "mainLiveCommit": "f20ea196d97bbf075f6693ce656f5bb88799caa9",
    "mainProductionRun": 47751713143,
    "wikiReaderPaths": [
      "src/data/character-biographies-run75-000-run354-snow.ts",
      "src/data/character-biographies-panda.ts",
      "src/data/character-biographies-candy.ts"
    ],
    "wikiReaderStatus": "already_reader_covered",
    "wikiReaderCommit": "467c17f45c5c66bd7898ce1b3e343f090491bea9",
    "wikiBuildRun": 47756947216,
    "wikiPagesRun": 47756947180,
    "wikiPagesArtifactId": 16032296659,
    "wikiPagesArtifactDigest": "sha256:1cad4b4648dee058ad789e767ef8893531eaacb301c1b6e01862f0a375c117a4",
    "wikiPagesPreview": true,
    "wikiBuiltOutputVerified": true,
    "verifiedAt": "2026-12-07T05:32:31Z",
    "notes": "No reader files changed. The active Snow narrative already has a person-first JAG treatment with the tea-time, public-record, child-endangerment and Charge 24 beats; the rendered page contains those details and no archive-report phrasing. The similarly named legacy character-biographies-snow.ts was confirmed not to drive the current rendered route and restored to its original blob; active reader owner is character-biographies-run75-000-run354-snow.ts. Pass61 Panda/Eos and Candy are already covered on both surfaces. WIKI build and GitHub Pages preview deployment succeeded; no separate preview=false production workflow is present in the current workflow set. BACKROOM remains open and unconsumed."
  },
  {
    "id": "backroom-roach-taxonomy-wiki-2026-12-09",
    "finding": "Roach / roachy / roachable vocabulary mutation documented as a WIKI Running Gag; MAIN Gilli biography already carries the person-first synthesis",
    "source": "archive-miner/backroom-deals-2026-08-24 · archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates.md#Roach / Roachy / Roachable; findings.md Pass 1",
    "status": "pending_verification",
    "integratedDate": "2026-12-09",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/gags#roach-taxonomy-2021"
    ],
    "files": [
      "src/data/integrator-gags-backroom-roach.ts"
    ],
    "sourceReceiptIds": [
      "799355381540192266",
      "874104057244033024",
      "874106117586812938",
      "874839397281968138",
      "874839536767750224",
      "874839632334954547",
      "890757214166483025"
    ],
    "mainReaderStatus": "already_integrated",
    "mainReaderPaths": [
      "src/content/people/gilli.md"
    ],
    "mainReaderCommit": "96b2aa07503a5155d38a60a0ab41d1de82ebb846",
    "wikiReaderCommit": "3c395fbe8f20eb2f171d9c569db9577377cb6014",
    "wikiBuildRun": 48338429498,
    "wikiBuildJob": 148425822654,
    "wikiPreviewRun": 48338429676,
    "notes": "MAIN Gilli's THE ROACH TAXONOMIST already synthesizes the tactical vocabulary into her person story; WIKI adds a searchable Running Gag entry rather than mirroring the prose. Astro build passed. Preview workflow remains in progress; no production Pages deployment or live route verification claimed. BACKROOM branch consumption remains null because this is a bounded candidate review, not the one-time merge-base baseline."
  },
  {
    "id": "backroom-photoshoot-bot-servants-2026-12-10",
    "finding": "August 2021 Photoshoot late-submission → Saber reminder workflow / Gabu operational follow-through",
    "source": "archive-miner/backroom-deals-2026-08-24 · site-candidates.md · receipts 874455187438325770, 876575613429895208, 876575752756293664, 881725614728544276",
    "status": "pending_verification",
    "integratedDate": "2026-12-10",
    "clearance": "PUBLIC",
    "publicRoutes": [
      "/episodes/photoshoot-bot-servants-middle-management",
      "/events/photo-submissions"
    ],
    "files": [
      "src/data/wiki.ts"
    ],
    "note": "Reader commit 17a63f42298cbfc1eb3a72304dec9017c858d117; build run 48706913350 in progress. Do not mark integrated_verified until build and deployment verification."
  }
]



## Run 32 — 2026-12-06T23:59Z — Photo Submissions checkpoint-first reconciliation

- Source branch: `archive-miner-photo-submissions-2021`; recorded source HEAD / consumed SHA: `d45d441feca0110e9495f49b13df9666982bb45c` (no new intake delta surfaced; consumed SHA not advanced).
- Directly reviewed on the miner branch: `archive-intake/photo-submissions-2021-visual-contest-2026-08-19-1845-pdt/checkpoint.md`, `site-candidates.md`, `site-candidates-hourly.md`, `open-questions.md`, `integration-state.md`, and `integrator-handoff-2026-10-30-exhausted.md`.
- Reconciliation: 28 named candidate files / 34 cumulative headings; prior candidate parity audit covers the file-level text-safe A/B set. No new WIKI reader gap surfaced and no duplicate prose was added. WIKI reader paths changed: none. No build or Pages deployment was triggered because reader content did not change.
- Remaining inventory: 2 aggregate handoffs still require subclaim-level reconciliation; 3 source/provenance-blocked items; 1 superseded heading; accepted A/B remainder remains `unknown_not_certified_not_zero`. Do not mark the Photo Submissions family exhausted or consumed as a family.
- Holds retained: winner→poster bridge `795646309440815114`; missing reply parents `835940038549569627` and `872535327926009928`; uninspected original media `835598011547516950` and `850373606083919892`; Type-X context/media `897041554089332737`; Mërcy identity/context/media `907472763281887304`; event-channel visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits.
- Main site also had no reader change in this pass. Main integration-state census/review record committed as `3c9225752c80174986a6a966288cbdeaa5295363`; this is bookkeeping, not a reader publication.
- Branch census: fresh name enumeration returned 30 matching miner refs (26 slash-style, 4 hyphen-style); exact HEAD values were retained from the prior 22:56Z exact-head census and were not independently re-resolved in this pass.


### Run 32 anti-starvation continuation — BACKROOM

- Branch: `archive-miner/backroom-deals-2026-08-24`; directly read `archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md` (blob `e49a114817606fb14a15742f2e6c233f5490a9c1`).
- This was a checkpoint-only continuation, not a full changed-intake baseline review. The checkpoint directs the next reviewer to enumerate/read the manifest, all findings/receipts pass files, rabbit-holes, and all site-candidate pass files. War Room 2022–2023 raw assigned transcript remains unavailable; do not substitute public announcements.
- `last_consumed_sha` remains null. Branch remains review-overdue/backlog; no WIKI reader change or build/deploy. The full baseline must continue on a later pass.


## Run 34 — BACKROOM cross-surface no-gap audit

- Reviewed `archive-miner/backroom-deals-2026-08-24` at `9c143a7c146af4fc90de4b258bee1c848a2818a0` checkpoint-first, including site-candidate Pass22–34 and Pass48–56. The inspected text-safe items already have WIKI Cast/dossier/Episode owners; MAIN parity also checked. No WIKI reader path changed and no new Episode was added.
- Specifically confirmed Pass30 Suzi and Illien, Pass31 Tumbleweed/Illien/RV-Zoshaa, Pass32 Pride's lost-body scene versus separate Mugen `Corpse.Inc`, Pass33 Crystalia/Noether-HamitteY/Hishiro, and Pass34 Noether/HamitteY/Hishiro are represented. Other spot-checked candidates were already represented or source-held.
- No Astro build or Pages deployment triggered because no WIKI reader files changed. This is not a family-exhaustion result.
- BACKROOM remains review-overdue and unconsumed (`last_consumed_sha: null`); accepted A/B remainder remains unknown/not certified/not zero. Uninspected media, unavailable War Room raw ZIP, and Officers Only material remain blocked/withheld.


## Run 35 — August Reunion + Main HQ parity audit

- Full two-page GitHub branch census: 138 repository branches; 30 miner refs (26 `archive-miner/*`, 4 `archive-miner-*`). All 30 current HEADs match persisted `last_seen_sha`; no missing, newly discovered, or advanced refs. Main-site branch state records the exact census and this review.
- Reviewed directly on miner branches: August Reunion `checkpoint.md`, Run28 overlay and cumulative `site-candidates.md`; Main HQ `checkpoint.md` and all 16 candidate headings; anti-starvation Club-Only 2021 `checkpoint.md` and cumulative `site-candidates.md`.
- No new WIKI reader gap identified. August reunion's Momo/Anansa/Fire Legacy prehistory is already represented in MAIN and WIKI. Main HQ's 15/16 candidate headings have reader owners; Gabu Health Mafia remains blocked pending exact receipt/speaker-chain recovery. No WIKI reader path changed; no build/deploy triggered by this audit.
- Holds: August count discrepancy remains 25/27 in central inventory versus 26/27 in branch note; exact remaining A/B count is not certified. Visual-only website screenshot awaits exact binary inspection; Fire Legacy→UL transition remains source-blocked. Main HQ raw transcript retrieval remains unavailable; no derivative-summary substitution. Club-Only 2021's eleven locked A/B findings and RH-001–010 remain with its separate publication owner behind the retrieval-locality barrier.
- No consumed-SHA movement; all reviewed assigned-family branches were already consumed through their current HEAD. No reader publication was made because all text-safe candidates checked were already covered and remaining candidates have explicit source dependencies.


## Run 36 — 2026-12-07 — BACKROOM Pass57–61 cross-surface no-gap review

- The assigned miner branch `archive-miner/backroom-deals-2026-08-24` remains at HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Root checkpoint was read first, followed by manifest, Pass57–61 site candidates, and Pass61 findings.
- Pass57 Yoza/Qin-Mu is already integrated in MAIN and WIKI Cast/Episode. Pass58 Akariel and Zyrcant remain separate under the hard identity lock; the identity correction is already integrated. Pass59 Kahoot is already a MAIN event plus WIKI Episode, with the August spelling quiz kept distinct from Speeling Bee. Pass60 Moments Side Door and person entries are already represented. Pass61 Panda/Eos WALTZ and Candy's Lobby-to-WINTER arc are already integrated in their person-first owners.
- No WIKI reader path changed; no duplicate Cast paragraph or Episode was added. No Astro build or Pages deployment was triggered because reader source did not change. Existing successful builds/deployments remain recorded in the relevant candidate rows (Pass57 WIKI production build/deploy, Pass59 WIKI production artifact and MAIN live marker, Pass61 Candy WIKI production artifact).
- 0 known unrepresented text-safe candidates remain in the reviewed Pass57–61 slice. Overall accepted A/B remainder remains `unknown_not_certified_not_zero`. Source holds remain: Cen NightLife/SCARY originals, Celeana trigger, Tae casualty screenshot, Pass36 IMG_8410, Pass40 Rich visuals, unavailable `6 war room.zip`, and withheld Officers Only material.
- Club-Only 2021–2026 checkpoint and cumulative site candidates were re-read for anti-starvation; its eleven locked A/B findings and RH-001–010 remain delegated to the separate publication owner. No cross-family publication or consumed-SHA update.
- BACKROOM `last_consumed_sha` remains `null`; the complete null-baseline review is still outstanding. No miner branch was merged.
- Main-site Run36 state/inventory commits: state `74e46853c159e43dc5591d1b29659c61570c6ef4`; inventory commit recorded separately. WIKI ledger row: `backroom-run36-pass57-61-cross-surface-no-gap-2026-12-07`.


### Run36 metadata validation follow-up

- WIKI ledger commit `ac08b73c902a3089429d7f710022180a36a6ddb8`: Astro build `47736979292` completed SUCCESS. Its overlapping preview run `47736979246` was cancelled when the subsequent state commit superseded it.
- WIKI state commit `0b98d50fac896c0ce3587dcff16fd58006001a52`: Astro build `47736989149` SUCCESS; Pages preview `47736989155` SUCCESS, `preview=true`, artifact `16024031674`, SHA-256 `57e3d036e1a0004144502aca94facf1ff4aef1c09b6abc89ae6b9b8fe6f6a849`. This is metadata validation / preview only, not a production reader deployment. Artifact was generated but not extracted for independent HTML inspection.
- No WIKI reader files changed. No new production reader deployment was required or claimed.


## Run 37 — 2026-12-07 — BACKROOM Pass59–61 no-gap review

- Source: `archive-miner/backroom-deals-2026-08-24` at `9c143a7c146af4fc90de4b258bee1c848a2818a0`; root checkpoint read first, then Pass59–61 candidate/findings/receipt handoffs and rabbit holes.
- MAIN and WIKI reader comparison: Nelphie/Kahoot, Moments Submission Side Door (Ephxs/Reiinnaa/BobaReii), Panda/Eos WALTZ, and Candy Lobby→WINTER already have reader owners. No new text-safe item was missing; no WIKI reader path changed and no duplicate Episode was added.
- Current WIKI Pages artifact for `540322c0caea6f529a2855a3b21e4b03d5c2de10` deployed successfully in run `47739629440` after build `47739629466`. Artifact `16025650291` was inspected: 686 HTML pages; `/characters/nelph/`, `/episodes/ul-kahoot-2021-three-rounds/`, `/characters/panda/`, and `/characters/candy/` contain the expected Pass59–61 content.
- MAIN production reader commit `504dc542a9bbcf631ab3843e4fa77c6a0c9656ce` remains exact-live verified by run `47736694002` / job `146358276207`; later MAIN commits are archive-intake state/inventory metadata only.
- BACKROOM remains open/unconsumed: 57/60 file handoffs dispositioned; three exact-media holds remain; Pass36/40/41 visual holds, unavailable `6 war room.zip`, and Officers Only Pass53/55/56 remain blocked/withheld. Accepted A/B remainder remains `unknown_not_certified_not_zero`; no miner branch was merged.
- Anti-starvation: Daycare final checkpoint/handoffs reviewed; its quarry is exhausted at current source boundary. Gilli's probable paid voice-effect tinkering remains with the separate Daycare integrator; no cross-family publication.


## Run 38 — 2026-12-07 — MAIN/WIKI assigned-family parity

- MAIN's Run38 branch census resolved 138 repository branches and all 30 miner refs (26 slash-style, 4 hyphen-style); no new, missing, or advanced miner refs.
- Direct branch review: August Reunion base checkpoint + Run28 overlay + cumulative site candidates; Main HQ checkpoint + all 16 candidate headings; Birthday/PR checkpoint for anti-starvation.
- No WIKI Cast/dossier/Episode gap surfaced. Momo/Fire Legacy, Eos corpse exchange, Snow OLD MAN callbacks, Ren RAJA POLICE, and Gabu NIGHTLIFE scheduler correction already have reader coverage. Main HQ's sole uncovered item is Gabu Health Mafia, held for exact receipt IDs/speaker chain. August visual screenshot and Fire Legacy→UL transition remain source-blocked; aggregate 25/27 vs 26/27 count remains unresolved.
- WIKI reader paths changed: none. No build/deploy triggered. Latest recorded production Pages deployment for the reviewed reader surface remains run 47739629440 (build 47739629466). This is a parity/state review, not a new production publication.
- Consumed SHA changes: none. Birthday/PR remains null-baseline and review-overdue; checkpoint continuation only. No miner branches merged.
- Detailed MAIN run report: `INTEGRATION_FINAL_2026-12-07_RUN38_AUGUST_MAIN_HQ.md`.


## Run 39 — 2026-12-07 — BACKROOM privacy and parity review

- BACKROOM Pass52 Gabu/Ceen text is already present on the canonical MAIN and WIKI person pages; no duplicate prose or Episode was added.
- Pass53 officer-selection material is from `DR GAME HQ (Officers Only)` and remains withheld under the explicit privacy boundary. No reader-facing Chubi/Chuutan or Noether content was published from that source.
- WIKI reader paths changed: none (net). The current Pages preview build `47750223886` and deploy `47750223901` succeeded on `0911a14019a2d4e57446fc9ae3a026932f409037`; artifact `16030051961` was inspected (686 HTML pages). The workflow marked this deployment `preview=true`, so it is not claimed as a production `preview=false` deployment.
- MAIN production exact-live verification succeeded on `2df9ea2aab6e74a44f81e320605b4e04b38595b7` (run `47750213744`, job `146401162656`). No net reader paths changed.
- BACKROOM remains open/unconsumed: 57/60 file handoffs dispositioned, 3 exact-media holds, accepted A/B remainder `unknown_not_certified_not_zero`; no miner branch merged.


## Run 39 correction — temporary source-history exposure and restoration

The Pass53 Officers Only boundary was not followed during an attempted WIKI source edit. The affected source files were restored in the current tree; no history rewrite was performed. The intermediate commits remain in public Git history.

- Temporary source commits included `2e854ef52e4f`, `8d0ff718d038`, `71522d2932fe`, `af3266eaea26`, `a0b2b6dee9fd`, and `25fe228a1061`. The Chubi duplicate and Chibiterasu/Noether edits were restored/deleted in `b601c0e86fad`, `8ece97dbfca9`, `fa23a6ac0a58`, `0911a14019a2`, and `7a9e678b9bd4`.
- Preview run `47750661008` deployed commit `a881b270e47e` (`preview=true`). Artifact `16030092616` was searched across every built file; none of the restricted text or receipt IDs appeared in rendered output. However, `src/data/dossier-snapshots/noether.md` was temporarily present in the public GitHub source tree at that commit.
- Current source restoration commit `7a9e678b9bd4` passed WIKI build `47751108083` and preview deploy `47751108188`. Artifact `16029959219` (686 HTML pages) was inspected: no restricted text/receipt IDs, canonical Chibiterasu route present, no separate Chubi route.
- This current Pages workflow is `preview=true`; no new `preview=false` production deployment was made. The prior production reader tree was unchanged by the final restored tree.
- Reverts do not remove old public commits. No force-push/history rewrite was attempted because project rules prohibit it. Repository-owner action is required if historical commits must be purged. Current WIKI source tree and built preview artifact are clean.


## UL Integrator Run42 — 2026-12-07

- Full MAIN repository branch census: 138 branches; 30 miner branches (26 `archive-miner/*`, 4 `archive-miner-*`). All 30 current HEADs match persisted `last_seen_sha`; no new, advanced, or missing miner refs.
- BACKROOM `archive-miner/backroom-deals-2026-08-24` at `9c143a7c146af4fc90de4b258bee1c848a2818a0`: read definitive miner instructions, root checkpoint, latest `checkpoint-pass-61.md`, manifest, cumulative site candidates, Pass61 findings/receipts/rabbit holes. Panda/Eos WALTZ, Candy Lobby→WINTER and Snow JAG are already represented by existing reader owners. No duplicate Cast paragraph or Episode. Root checkpoint is stale through Pass12; Pass61 overlay is current. Three exact-media holds, War Room raw ZIP unavailable, Officers Only withheld. Full 292-path merge-base reconciliation remains incomplete; no consumed SHA advance.
- Anti-starvation: `archive-miner/all-characters-hr-20260828` at `c3286ce44de49c8bfc9c779da4f09ee353c5d5c3`: checkpoint, Run109 findings, receipts, rabbit holes, site candidates, coverage delta and manifest reviewed. Eos/Ansun stability close; Hami/Jas remain exhausted. No public mutation. Unresolved checkpoint/manifest denominator conflict: 100 canonical non-Mugen HRs in checkpoint vs 90 in manifest.
- No reader-facing files changed on MAIN or WIKI. No build/deploy triggered or claimed. No miner branches merged. No consumed SHA updates.
- Publication debt: BACKROOM remains open; 57/60 file handoffs last recorded, three exact-media holds; accepted A/B remainder remains `unknown_not_certified_not_zero`. No unrepresented Pass61 text-safe candidate was found. Exact source dependencies and incomplete baseline are retained in MAIN `archive-intake/INTEGRATOR_BRANCH_STATE.json` and site-integration ledger.


## UL Integrator Run43 — 2026-12-07

- MAIN full branch census refreshed: 138 repository refs; 30 miner refs (26 `archive-miner/*`, 4 `archive-miner-*`); no new, advanced, or missing refs. Current HEADs match persistent state.
- BACKROOM Pass35 cross-surface check: Ren/Tae bestie/publication-dare scene is already present in MAIN Ren and WIKI Ren/Tae Cast narratives; Tae's roach casualty is already in MAIN Tae and WIKI's existing roach Episode; Celeana reverse-Marie-Kondo is already represented. No duplicate prose or Episode.
- Hami mock-price/cooking-state continuation remains held because the underlying game mechanic is unresolved; Wall joke language is not literal conduct. Exact media remains uninspected.
- Pass57–61 parity is already documented in Run36. BACKROOM root checkpoint is stale through Pass12; Pass61 overlay is current. Full null-baseline/merge-base reconciliation remains incomplete and BACKROOM stays open/unconsumed.
- Anti-starvation Club-Only 2021–2026 checkpoint and cumulative site-candidates reviewed directly. Eleven locked A/B findings and RH-001–010 remain with the separate publication owner; target-room source-locality barrier persists. No cross-family publication.
- No WIKI reader paths changed; no build or Pages deployment triggered. No consumed SHA advanced. MAIN durable inventory records exact candidate receipts and blockers in Run43.


## UL Integrator Run44 — 2026-12-07

UL Integrator Run44 — census + bounded recovery review (2026-12-07). Full namespace census refreshed: 138 repository branches, 30 miner branches (26 slash, 4 hyphen); no new, advanced, or missing refs; all 30 current HEADs match last_seen_sha. BACKROOM Pass61 checkpoint/findings/receipts/site candidates reviewed directly on miner branch; Panda/Eos WALTZ and Candy Lobby→WINTER verified already present in MAIN and WIKI; no duplicate reader prose. Backroom remains review_overdue/unconsumed because null-baseline merge-base span is 396 commits and full intake reconciliation is incomplete; three exact-media holds, unavailable War Room raw ZIP, and Officers Only withheld remain. Club-Only 2021–2026 checkpoint re-read; eleven A/B locks/RH-001–010 unchanged, no delta, consumed SHA already current. Anti-starvation All Characters checkpoint re-read: Run109 100/100 exhausted-at-current-boundary; no reopen or reader mutation. No MAIN/WIKI reader paths changed; no builds/deployments triggered or claimed. No consumed SHA advanced. Publication inventory remains unknown_not_certified_not_zero; no claim of backlog completion.


## UL Integrator Run45 — 2026-12-07 — BACKROOM Vokunteer person-lore integration

- Full MAIN branch census: 138 repository refs; 30 miner refs (26 slash-style, 4 hyphen-style). Exact HEAD SHA refreshed for all 30; no newly discovered, advanced, or missing refs. All tracked `last_seen_sha` values refreshed; no `last_consumed_sha` movement.
- BACKROOM source: `archive-miner/backroom-deals-2026-08-24` at `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Read root checkpoint, Pass13–16 overlays, cumulative `site-candidates.md`, `receipts.md`, and Pass61 overlay/candidate/findings/receipts directly from the miner branch.
- New missing text-safe candidate: `site-candidates.md#Vokunteer` / `receipts.md#Vokunteer`; receipts `917568868753481869`, `917582223761371217`, `917582458592055336`, `917583531457273886`, `921871845274308709`. Added the December 2021 Mugen→Gilli→Anayss→Ren word lifecycle to the existing Anayss Petty Crimes dossier, rather than creating a new event-shaped bio section.
- WIKI reader path changed: `src/data/character-bios-officers-anayss-deep.ts` (structured dossier Petty Crimes + claim). Commit `1cdb406b0506c8f99c4d28fb261061852fb07b56`. Workflow `47790740693` (Deploy Underlords Wiki Preview) was `in_progress` at last check; production deployment is not claimed.
- MAIN reader path changed: `src/content/people/anayss.md` (Petty Crimes + source-backed claim). Commit `a22b472ed7dc876b7644b330000527f5837722f0`. Workflow `47790735588` (UL Production Build + Deploy) was `in_progress` at last check; live production commit is not yet verified.
- Deduped: Sewer Ten and Phantom tutoring already live in Mugen's MAIN bio/WIKI Phantom Episode; Battle Dress Code and Roach vocabulary already live in Anayss's MAIN bio. No duplicate copy added.
- Anti-starvation: All Characters HR Run109 checkpoint re-read directly; 100/100 exhausted at current boundary, Eos/Ansun stability close. No public mutation; unresolved 100-vs-90 manifest discrepancy retained.
- BACKROOM remains `review_overdue` and unconsumed (`last_consumed_sha: null`): full null-baseline 396-commit reconciliation remains incomplete. War Room ZIP unavailable, three exact-media holds remain, and Officers Only Pass53/55/56 remain withheld. Accepted A/B remainder is `unknown_not_certified_not_zero`; no family-exhaustion claim.
- Publication candidate status is pending verification until the corresponding build/deploy workflows and live output are checked. No miner branch was merged.


## UL Integrator Run 46 — 2026-12-07

- Full MAIN branch census refreshed: 138 repository refs; 30 miner refs (26 `archive-miner/*`, 4 `archive-miner-*`). No newly discovered, advanced, or missing miner refs; all 30 exact HEADs match persisted `last_seen_sha`.
- Assigned PHOTO_SUBMISSIONS branch `archive-miner-photo-submissions-2021` at `d45d441feca0110e9495f49b13df9666982bb45c`: checkpoint, cumulative `site-candidates.md`, `site-candidates-hourly.md`, `open-questions.md`, `integration-state.md`, both current integration ledgers, and reader owners reviewed. The 28 named candidate files / 34 cumulative headings remain dispositioned: 0 unrepresented text-safe file-level A/B, 2 aggregate handoffs open, 3 source/provenance-blocked, 1 superseded; accepted A/B remainder remains `unknown_not_certified_not_zero`. HamitteY/Wichita, LEXI, Laila and Miihi remain represented in MAIN person pages and WIKI Cast/dossiers. No duplicate prose, no reader paths changed, no consumed-SHA advance. Family remains open, not exhausted.
- Exact source holds: winner→poster `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; uninspected originals `835598011547516950` / `850373606083919892`; Type-X `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel visibility and unsupported MADE BY / CAPTURED BY / FEATURING credits.
- Anti-starvation branch `archive-miner/all-characters-hr-20260828` at `c3286ce44de49c8bfc9c779da4f09ee353c5d5c3`: checkpoint-first Run109 review confirms 100/100 non-Mugen quarries exhausted at current source boundary; Eos/Ansun stable closes and HamitteY/Jas no-reopen. Preserve unresolved 100-vs-90 checkpoint/manifest discrepancy. Full null-baseline/merge-base reconciliation remains incomplete; `last_consumed_sha` stays null and branch remains review-overdue.
- MAIN and WIKI reader paths changed: none. No build or production deployment was triggered or claimed. No miner branches merged. MAIN branch-state commit records the review; consumed SHAs unchanged.


## UL Integrator Run 47 — 2026-12-07

- Fresh MAIN miner branch-name enumeration returned 30 refs (26 slash-style, 4 hyphen-style), with no newly discovered or missing branch names. The last exact 30/30 SHA census remains 2026-12-07T11:00Z; the current branch-search response exposes names but not branch HEAD SHAs, so no guessed `last_seen_sha` values were written.
- Assigned PHOTO_SUBMISSIONS direct-branch review re-read checkpoint, cumulative candidates, hourly candidates, open questions, integration state, and exhausted handoff. The Han first-try/return arc (receipts 878749916485283891 / 910066620104310825 / 917785205962600458), DarkAsrai→Aizzy ferris-wheel caption (877411249099538502; stable mention 536863103342608385), and Grimlee four-round run (864030989507624960 / 872752786582937600 / 878410496716443678 / 917748209730875403) are already represented in MAIN person pages and WIKI Cast/dossier/Episode owners. No duplicate WIKI prose or reader path changed.
- Photo inventory remains 28 named candidate files / 34 headings: 0 unrepresented text-safe file-level A/B; 2 aggregate handoffs open; 3 source/provenance-blocked; 1 superseded; accepted A/B remainder `unknown_not_certified_not_zero`. Family remains open, not exhausted. Holds: winner→poster 795646309440815114; reply parents 835940038549569627 / 872535327926009928; uninspected originals 835598011547516950 / 850373606083919892; Type-X 897041554089332737; Mërcy 907472763281887304; event-channel visibility and unsupported maker/captor/featured credits.
- Anti-starvation: All Characters Run109 checkpoint read directly; 100/100 canonical non-Mugen quarries exhausted at current source boundary, Eos/Ansun stable close, HamitteY/Jas no-reopen. Preserve 100-vs-90 manifest/checkpoint discrepancy. Null-baseline merge-base review remains incomplete; last_consumed_sha remains null and branch remains review-overdue.
- MAIN reader files changed in Run47: none. Prior Anayss Vokunteer correction is now valid and exact-live verified by production run 47802476241 on commit ccd65dbee699457492a9e03b896d9428edab887c; later MAIN head ebecbbe2b4ab2a8a57ee5c086151f8a3785aa173 contains only integration-state JSON changes after that reader commit.
- WIKI reader files changed in Run47: none. Existing Anayss Vokunteer dossier was built successfully in run 47805812749 and deployed to preview in run 47805812764; preview=true, not production. Latest WIKI head 017b29367820db36442b323589ba3de1b005f2f4 contains integration-state-only changes after the reader commit.
- No Photo consumed-SHA movement; the exact current miner HEAD could not be independently re-resolved from the branch-name search response. No miner branch was merged.


### Run 47 workflow result addendum

The Run47 ledger commit `37ae875dcfea01def77e373479522f19fa662063` completed Build Underlords Wiki run `47827556778` SUCCESS and Deploy Underlords Wiki Preview run `47827556838` SUCCESS (build, deploy, and report jobs all successful; `preview=true`). This validates the integration-ledger change only; no WIKI reader source changed and no production deployment is claimed.


## UL Integrator Run 50 — 2026-12-07 — PHOTO_SUBMISSIONS parity + Birthday/PR anti-starvation

- MAIN full branch census refreshed immediately before state write: 138 repository branches; 30 miner refs (26 `archive-miner/*`, 4 `archive-miner-*`). No new, advanced, or missing refs; all 30 exact HEADs match persistent `last_seen_sha`. MAIN branch-state commit: `91896df986f4272517be4febc8a95041854a6c73`.
- Assigned Photo branch `archive-miner-photo-submissions-2021` at `d45d441feca0110e9495f49b13df9666982bb45c`: read checkpoint first, then cumulative candidates, hourly candidates, manifest, and integration state directly on the miner branch. Candidate `site-candidate-2026-08-26-2110-photoshoot-event-commands.md` (receipts `904887320279396372`, `915994853228281897`, `915994854578864148`, `915994951878340658`, `915994952721395753`, `923268688151445544`) is already represented in MAIN `src/content/people/gabu.md` and WIKI `src/data/dossier-snapshots/gabu.md`. Ren shared Example Photos, Sye's hundred-try/example sequence, and Ansun's COLORS/NIGHTLIFE reference posts are also already represented in MAIN/WIKI person pages. No duplicate copy or Episode added.
- Photo inventory remains 28 named candidate files / 34 cumulative headings: 0 unrepresented text-safe file-level A/B; 2 aggregate handoffs open; 3 source/provenance-blocked; 1 superseded; accepted A/B remainder `unknown_not_certified_not_zero`. Holds remain: winner→poster `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; uninspected originals `835598011547516950` / `850373606083919892`; Type-X `897041554089332737`; Mërcy identity/context `907472763281887304`; deleted/unknown event-channel mapping and unsupported MADE BY / CAPTURED BY / FEATURING credits. Photo remains open, not exhausted.
- Anti-starvation Birthday/PR branch `archive-miner/birthdays-pr-vc-deep-2026-08-24-2325` at `e626131d172a6beaa297e68416403ae56abd20d8`: checkpoint-first continuation. NIGHTLIFE `2b0ljz` Oct18→Oct11 scheduler retiming, pinned operating schedule, and Anayss Oct10 reminder remain one A/B scene already represented in MAIN/WIKI Gabu. Scheduler execution parity remains source-blocked: target appears as `#deleted-channel`, and raw Saber execution/audit history is unavailable. Null-baseline full reconciliation remains incomplete; `last_consumed_sha` stays null and branch stays `review_overdue`.
- MAIN reader paths changed: none. WIKI reader paths changed: none. No builds or deployments were triggered by this no-reader-change pass; no new production deployment is claimed. Latest current WIKI commit workflow results available for `8244bac86a8cd5b062b69454264d8100d570f4fc`: Build Underlords Wiki run `47838119546` SUCCESS; Deploy Underlords Wiki Preview run `47838119562` SUCCESS (preview workflow; not a new production verification).
- Consumed SHA updates: none. Photo HEAD remains equal to consumed SHA; Birthday/PR remains null-baseline / review-overdue. No miner branches merged.


## UL Integrator Run 51 — 2026-12-07 — BACKROOM Ephxs/Gilli person beat

- MAIN census used the persisted exact 30/30 miner-head inventory: 26 slash-style and 4 hyphen-style refs; no new or missing miner names. Current branch-name search returned all 30 MAIN miner names. No miner branches merged.
- Assigned BACKROOM direct-branch review: `archive-miner/backroom-deals-2026-08-24` at `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Read Pass60 checkpoint/candidates/findings/receipts and Pass61 checkpoint. The Moments Submission Side Door mechanism is already represented in this WIKI Gilli dossier; its three named recipients are outside-club participants, but image-transfer method and media credits remain unresolved.
- MAIN reader edit: `src/content/people/gilli.md` now folds Ephxs's July 31 arrival — `Who has my ghoulie?👀`, Gilli's `Oh we do LMAOO`, then Ephxs's `Ethereal` self-ID — into Gilli's existing Photoshoot / outside-club visitor narrative, connecting it to her August 22 labeled Moments post. MAIN commit `9af8ceb9b9a873292eb1561b93a57a15e855788f`. This is person-first relationship texture; no romance/family classification and no image authorship inference.
- WIKI reader path changed: none; the structured Gilli dossier already contains the same receipt chain as a distinct claim. No duplicate Episode or mirrored prose added. Last known WIKI Run50 preview build/deploy succeeded, but no new WIKI build was needed for this no-reader-change pass.
- MAIN production build/live deployment for the new reader commit was not yet visible when checked; workflow-run lookup returned no run. Do not mark the candidate fully deployed until a successful production build and exact live commit are verified.
- Anti-starvation: `archive-miner/club-only-2021-2026-hourly` checkpoint read directly; eleven locked A/B findings and RH-001–010 unchanged, no new delta claimed, raw target retrieval remains locality-blocked. No consumed SHA advanced.
- BACKROOM remains overdue/unconsumed (`last_consumed_sha: null`); 396-commit null-baseline reconciliation remains incomplete. War Room 2022–2023 raw ZIP unavailable, three exact-media holds remain, and Officers Only Pass53/55/56 remain withheld. Accepted A/B remainder is not certified exhausted.


## UL Integrator Run52 — 2026-12-07 — PHOTO_SUBMISSIONS no-gap + All Characters anti-starvation

- MAIN full branch census: 138 repository refs; 30 miner refs (26 slash-style, 4 hyphen-style). Exact current HEADs refreshed for all 30; no newly discovered, advanced, or missing miner refs. MAIN branch-state commit: 4faba09416d1d4a2a17fc1471718caa712a75bad.
- Assigned PHOTO_SUBMISSIONS branch `archive-miner-photo-submissions-2021` at `d45d441feca0110e9495f49b13df9666982bb45c`: checkpoint, 2026-08-27 handoff/candidate files, cumulative candidate headings, integration state, and current MAIN/WIKI reader owners checked directly on the branch. The HamitteY entry-to-Flowers candidate (`site-candidate-2026-08-27-0010-hamittey-entry-to-flowers.md`; receipts 800632681950871552 / 800632847504769055 / 819966871330750494) is already represented in MAIN `src/content/people/hamittey.md` and WIKI `src/data/character-biographies-hamittey.ts`. The early-repeat entry-context candidate (`site-candidate-2026-08-27-0010-early-repeat-entry-context.md`; LEXI 798420339910377504, Laila 800197418440327239, Miihi 769955396320231434 plus the three-round submission receipts) is already represented in MAIN `lexi.md`, `laila.md`, `miihi.md` and WIKI LEXI/Laila/Miihi biography modules. No duplicate prose or reader paths changed.
- Photo inventory remains 28/28 named files and 34/34 headings dispositioned: 0 unrepresented text-safe file-level A/B; 2 aggregate handoffs open; 3 source/provenance-blocked; 1 superseded. Six remaining dispositions across those categories; accepted A/B remainder remains `unknown_not_certified_not_zero`, so the family is not exhausted. Exact holds: winner→poster 795646309440815114; missing reply parents 835940038549569627 / 872535327926009928; inaccessible originals 835598011547516950 / 850373606083919892; Type-X 897041554089332737; Mërcy 907472763281887304; event-channel visibility and unsupported maker/captor/featured credits. No safe unrepresented text candidate exists at this branch frontier; media recovery/inspection, missing-parent recovery, event visibility mapping, or stronger result/identity source is required.
- Anti-starvation branch `archive-miner/all-characters-hr-20260828` at `c3286ce44de49c8bfc9c779da4f09ee353c5d5c3`: checkpoint-first Run109 packet reviewed. Eos and Ansun close exhausted; HamitteY and Jas do not reopen. No public mutation. Preserve unresolved checkpoint 100/100 versus manifest 90 denominator discrepancy. Null-baseline merge-base recovery remains incomplete (prior compare capped at 1,209 commits / 300 files); consumed SHA remains null and branch remains `review_overdue`.
- Club-Only 2021–2026 checkpoint re-read as recovery continuation at HEAD/consumed SHA `e45fb11c9239e236231bb65645dfd0285bc0078b`; eleven A/B locks and RH-001–010 unchanged, locality barrier persists, no cross-family publication.
- MAIN reader paths changed: none. WIKI reader paths changed: none. No builds triggered by this run. Prior MAIN Gilli reader commit `9af8ceb9b9a873292eb1561b93a57a15e855788f` passed production build/deploy run [47879194198](https://github.com/bossmugen/underlords/actions/runs/47879194198), including exact-master verification. Current WIKI main commit `3fb7a51913bc909f1414a0ad30d631468b1116ae` passed build run [47879415589](https://github.com/bossmugen/underlords-wiki/actions/runs/47879415589); preview deploy run 47879415267 succeeded (preview only, not production).
- Consumed SHA updates: none. Photo remains current at HEAD=consumed SHA; All Characters remains null-baseline/review-overdue; Club-Only remains current at HEAD=consumed SHA. No miner branches merged.


## UL Integrator Run 54 — 2026-12-07 — BACKROOM Pass59–61 + Daycare anti-starvation

- MAIN full branch census: 138 repository refs; 30 miner refs (26 `archive-miner/*`, 4 `archive-miner-*`). Exact HEADs refreshed for all 30; 0 new, 0 advanced, 0 missing.
- BACKROOM direct-branch review at `9c143a7c146af4fc90de4b258bee1c848a2818a0`: read checkpoint first, then Pass61 checkpoint/candidates and Pass60/59 candidate handoffs. Pass60 Moments Side Door is already in MAIN `src/content/records-2021.json` and WIKI `src/data/integrator-episodes.ts` as `moments-submission-side-door-2021`. Pass59 Kahoot/Nelphie and Pass61 Panda/Eos/Candy already have reader owners. No duplicate prose or Episode.
- MAIN and WIKI reader paths changed: none. No reader build/deploy was triggered by this review. Current WIKI main commit `4dab66dcc8c2ad47e0379ffb2ad4c08093f7d7b5` passed Astro build `47891807945` and preview Pages run `47891808007`; preview=true, not production. MAIN current master `629de118e3f9281f2d96def6dda5d476c031a11d` has no surfaced push workflow for this metadata-only state.
- Anti-starvation: Daycare branch `8817bf01eb43a2d0553bae20bf8339b76cc2cd5c` checkpoint reviewed. Quarry exhausted at current boundary; Gilli probable voice-effect/tool-tinkering candidate remains delegated to Daycare owner.
- BACKROOM remains open and unconsumed: `last_consumed_sha=null`; last recorded file handoffs 57/60 dispositioned; accepted A/B remainder unknown/not certified/not zero. Full null-baseline reconciliation incomplete; raw War Room ZIP unavailable; exact-media holds and Officers Only Pass53/55/56 remain blocked/withheld.
- Conflicts preserved: Pass61 checkpoint is latest overlay; root checkpoint stale through Pass12; Candy→Luna chronology unresolved. No media attribution inferred.
- Consumed SHA updates: none. No miner branches merged.


## UL Integrator Run 11 — 2026-12-07 — Photo Submissions cross-surface review

- MAIN full miner census: 138 repository branches; 30 miner refs (26 slash-style, 4 hyphen-style), all exact current heads refreshed and persisted on MAIN. No new/advanced/missing refs.
- Assigned Photo Submissions intake was read directly on `archive-miner-photo-submissions-2021` at `d45d441feca0110e9495f49b13df9666982bb45c`. 28 named candidate files / 34 headings reconciled; no unrepresented file-level text-safe A/B. Two aggregate handoffs remain open; three source/provenance-blocked headings; one superseded; accepted A/B remainder remains unknown_not_certified_not_zero.
- MAIN alone received a new contest-origin synthesis in `src/content/records-2021.json`, joining the Dec.10 2020 contest proposal, Dec.30 rules-channel direction, and Jan.6 judges/details/prizes explanation (receipts `786703100148056065`, `793921733169905694`, `796494831949185034`). MAIN commit `15e664bdd35b93a358669aee69f869622e11ed98` passed production build/deploy run `47907118274`; built 309 pages, verified 10,651 internal hrefs across 310 generated HTML pages, and Cloudflare confirmed the exact live production marker for commit `15e664b` at `https://65dcdab1.underlords.pages.dev`.
- WIKI comparison: existing structured Episode `sewer-ten-photoshoot-morning-2021` covers the January poster-production meeting; this new MAIN context section is a different editorial use, not duplicated WIKI prose. No WIKI reader file changed and no WIKI build/deploy was needed for reader content.
- Exact remaining source holds: winner→poster `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; uninspected originals `835598011547516950` / `850373606083919892`; Type-X `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel visibility and unsupported maker/captor/featured credits. No consumed SHA advanced; Photo remains open, not exhausted. No miner branch merged.


### Run 11 verification addendum — 2026-12-07

- MAIN Photo-Submissions reader commit `15e664bdd35b93a358669aee69f869622e11ed98` is now verified live: production workflow `47907118274` succeeded, 309 pages built, content checks passed, 10,651 internal hrefs across 310 generated HTML pages, and Cloudflare confirmed the exact live production marker for commit `15e664b` at `https://65dcdab1.underlords.pages.dev`.
- WIKI reader paths remained unchanged. This WIKI ledger commit `fab0fe2d9c34a27dd980ab2c29b5844e0a9111b4` passed Build Underlords Wiki run `47907616300`; Deploy Underlords Wiki Preview run `47907616160` was still in progress at last check and is preview-only. No WIKI production deployment is claimed or needed for this no-reader-change pass.
- Photo candidate integrated on MAIN only; WIKI retains its distinct structured January poster-production Episode. Photo family remains open with 2 aggregate handoffs, 3 source/provenance-blocked headings, 1 superseded, and accepted A/B remainder unknown_not_certified_not_zero. No Photo consumed-SHA movement.


### Run 11 final WIKI workflow result — 2026-12-07

- WIKI Build Underlords Wiki run `47907616300` completed SUCCESS. Deploy Underlords Wiki Preview run `47907616160` completed SUCCESS (preview only). No WIKI reader content changed, and no production deployment is claimed.


## Integrator run — 2026-12-07 — public club-closing handoff Episode

- Added `only-the-in-game-club-is-shutting-down-2025` to `src/data/integrator-episodes.ts` in commit `c7d1adbef5a00f996e0632faed206d3bdab7bfed`.
- Source: BACKROOM `site-candidates-pass-56.md`, `findings-pass-56.md`, `receipts-pass-56.md`; public Club-Only receipts `1389671013374820455`, `1390122898029613148`, `1390132618357215262`, `1390547681876148227`. Only the public July 1 announcement and July 2–3 public aftermath are used. The private June 29–30 DR GAME HQ deliberation, August 4 implementation details, and Yassr officer-room onboarding remain withheld because they originate in officers-only material.
- MAIN comparison: `src/content/records-2025-2026.json` already covers the in-game-club/Discord distinction and public aftermath; no duplicate MAIN prose.
- WIKI Build run `47911887132` SUCCESS. Pages run `47911886927` SUCCESS (build, deploy, report jobs all SUCCESS); status context `wiki-preview` says deployed. Artifact `16099269137` exists (SHA-256 `0a19dd2d5996740a41d4cca19bea2212dcc5d196fb28081af25b8d61144fdc63`). The runtime cannot inspect the artifact ZIP or fetch the live Pages route, so exact built-output content and production marker remain unverified. Keep this candidate `pending_verification` until artifact/live-route inspection is possible.
- No WIKI production deployment is claimed. No WIKI consumed-SHA change; no miner branch merge.


## UL Integrator Run 11 — 2026-12-07 — Photo Submissions candidate audit + All Characters anti-starvation

- MAIN full branch census: 138 repository refs; 30 miner refs (26 `archive-miner/*`, 4 `archive-miner-*`). All 30 exact HEADs refreshed; 0 newly discovered, 0 advanced, 0 missing. MAIN branch-state commit: 9ffa383c361ad55547284f093de660b849be8b35.
- Assigned Photo branch `archive-miner-photo-submissions-2021` at `d45d441feca0110e9495f49b13df9666982bb45c`: read controlling checkpoint and compared the 2026-08-26/27 person chronology candidates against current MAIN and WIKI canonical owners. `site-candidate-2026-08-26-2210-newcomers-to-photoshoot.md` is already represented across MAIN Lena/Tamika/Crystalia and WIKI Lena/Tamika/Crystalia; `site-candidate-2026-08-26-2310-quiet-profile-spines.md` is represented in Acoryuie, Lilly, and Ten; the 2026-08-27 HamitteY and early-repeat candidates are already represented in their respective reader dossiers. No duplicate copy or report-shaped append was warranted.
- Photo inventory remains 28 named files / 34 cumulative headings: 0 unrepresented file-level text-safe A/B; 2 aggregate handoffs open; 3 source/provenance-blocked headings; 1 superseded; accepted A/B remainder `unknown_not_certified_not_zero`. Exact holds remain winner→poster receipt `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; uninspected originals `835598011547516950` / `850373606083919892`; Type-X `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel visibility and unsupported maker/captor/featured credits. No safe unrepresented text candidate exists at this branch frontier. No consumed SHA advance; Photo remains open, not exhausted.
- Anti-starvation: directly re-read `archive-intake/all-characters-hr-comprehensive-20260828/checkpoint.md` on `archive-miner/all-characters-hr-20260828` at `c3286ce44de49c8bfc9c779da4f09ee353c5d5c3`. It declares 100/100 canonical non-Mugen character quarries exhausted at the current archive boundary; Eos/Ansun stable and HamitteY/Jas corroboration-only. Null-baseline full handoff reconciliation remains incomplete; branch remains `review_overdue`, `last_consumed_sha=null`.
- MAIN reader paths changed: none. WIKI reader paths changed: none. No reader build/deploy triggered; no new live deployment claimed. Previously verified MAIN contest-origin publication remains commit `15e664bdd35b93a358669aee69f869622e11ed98`, production workflow `47907118274`; WIKI's latest content build remains `47907616300` (preview workflow `47907616160`, not production). No Photo WIKI publication was needed because its existing structured dossiers already cover these candidates.
- Consumed SHA updates: none. No miner branches merged. Pending/overdue null-baseline branches remain, including `archive-miner/all-characters-hr-20260828`, `archive-miner/backroom-deals-2026-08-24`, `archive-miner/birthdays-pr-vc-deep-2026-08-24-2325`, `archive-miner/daycare-2020-2026-hourly`, `archive-miner/louvre-ai-art-athenaeum-other-games-hourly`, and `archive-miner/whiskey-longitudinal-hourly`.


## Verification Addendum — backroom-club-closure-built-output-verified-2026-12-07

- Source: `archive-miner/backroom-deals-2026-08-24` · `archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint-pass-56.md`; public receipts `1389671013374820455`, `1390122898029613148`, `1390132618357215262`, `1390547681876148227`.
- WIKI reader commit: `c7d1adbef5a00f996e0632faed206d3bdab7bfed`; Build run `47911887132` SUCCESS; Pages preview run `47911886927` SUCCESS.
- Downloaded artifact `16099269137` (SHA-256 `0a19dd2d5996740a41d4cca19bea2212dcc5d196fb28081af25b8d61144fdc63`), inspected its nested `artifact.tar`, and verified generated HTML at `episodes/only-the-in-game-club-is-shutting-down-2025/index.html`. The public July 1 club/Discord distinction and July 2–3 Dean/Ren/Gabu aftermath are present.
- **Status remains `pending_verification`**: the Pages workflow is a preview deployment, and live production route/commit marker could not be verified. No production deployment is claimed. Private officers-only deliberations remain withheld.


## Integrator Run 11 — 2026-12-07 — August Reunion + Main HQ parity

- Rechecked WIKI `main` and the Tae Cast narrative in `src/data/character-biographies-tae.ts`. Tae's Aug. 11 2026 Wall/search-crash scene is already present under the structured Running Gags / Wall section; no WIKI reader edit or duplicate Episode was needed.
- MAIN added the missing person-first Petty Crimes callback to `src/content/people/tae.md` (source candidate: August Reunion `site-candidates.md`, heading 6; receipt `1536935166122008636`). MAIN workflow `47924096669` was still in progress at last check, so this is not yet marked deployed/verified.
- Main HQ Gabu Health Mafia remains blocked pending exact receipt IDs and full speaker chain; Mugen/Sye Plutonian remains pending its exact carrier receipt. Raw Main HQ transcript/ZIP is unavailable in this runtime. No unsupported attribution or chronology added.
- No WIKI reader paths changed. Existing WIKI build/live artifact remains the last verified version; no claim of a new WIKI deployment.


### Run 11 verification update — 2026-12-07 21:36 UTC

- MAIN's Tae Petty Crimes repair is deployed and live: commit `881c331981aa47bfd2933b5c7a263f1801b2a124`; production run `47924096669` / job `146994662501` SUCCESS; exact live marker matched; deployed URL `https://1996100c.underlords.pages.dev`.
- WIKI remains no-reader-change for this candidate because the Tae Cast narrative already contains the August 2026 search-crash scene. No new Pages deployment or WIKI reader commit is claimed.


## UL Integrator Run 14 — 2026-12-07 — Photo Submissions + Backroom Pass61

- Full MAIN branch census: 138 repository refs; 30 miner refs (26 slash-style, 4 hyphen-style). Exact current HEADs refreshed for all 30; 0 newly discovered, 0 advanced, 0 missing.
- Assigned Photo Submissions branch `archive-miner-photo-submissions-2021` at `d45d441feca0110e9495f49b13df9666982bb45c`: checkpoint, integration state, exhausted-quarry handoff, cumulative candidate handoffs, and latest named candidate files reviewed directly on the miner branch.
- MAIN current person pages `src/content/people/hamittey.md`, `lexi.md`, `laila.md`, and `miihi.md` already contain the entry/Photoshoot chronology. WIKI Cast/dossier owners already contain the same facts. No WIKI reader path changed; no duplicate Cast prose or Episode.
- Photo inventory remains 28/28 named candidate files classified, 34/34 headings dispositioned, 0 unrepresented text-safe file-level A/B, 2 aggregate handoffs open, 3 source/provenance-blocked, 1 superseded, accepted A/B remainder `unknown_not_certified_not_zero`. Exact blockers remain winner→poster `795646309440815114`, missing parents `835940038549569627` / `872535327926009928`, inaccessible originals `835598011547516950` / `850373606083919892`, Type-X `897041554089332737`, Mërcy `907472763281887304`, event-channel visibility and unsupported media credits. Keep pending_publication; do not mark the family exhausted or advance its consumed SHA.
- Anti-starvation: Backroom Pass61 checkpoint and candidate file reviewed at `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Panda/Eos WALTZ and Candy Lobby-to-WINTER already have reader owners. Full null-baseline reconciliation remains incomplete; `last_consumed_sha` remains null and the branch remains overdue.
- Reader paths changed: none on MAIN or WIKI. WIKI Build Underlords Wiki run `47941120425` succeeded on metadata commit `5fa6bac6828193c61f98bc0f439d0f8d8d11ab8a`; no Pages deployment was triggered because no reader files changed. MAIN production run `47941112651` was in progress at the time of this entry; exact live deployment remains pending verification.
- No consumed SHA updates; no miner branches merged. Full report: `integration-reports/2026-12-07T2304Z-run14-photo-submissions-no-safe-gap.md`.


## Integrator Run 12 — 2026-12-08 — WIKI ledger validation repair

- Repaired the Run45 row in `ops/site-integration-ledger.json` by adding the required `files: []` field. Its source handoff paths remain in `source_candidate_files`; they are not WIKI-local files.
- Repair commit: `84cd6488c3935116b08489a45566ac2d5d31db4e`.
- Prior Build run `47944787601` / job `147067343173`: npm install succeeded and Astro build succeeded; `scripts/audit-site-graph.mjs` then failed because the Run45 row lacked `id/status/files` schema. The three orphan-page messages were warnings, not the failure.
- No WIKI reader content changed. The repair commit currently has no Actions run or status checks; verification remains pending. No WIKI production deployment is claimed.

- Verification update: WIKI Build Underlords Wiki run `47950012112` completed SUCCESS on repair commit `84cd6488c3935116b08489a45566ac2d5d31db4e`; npm install, Astro build, site graph audit, and built-output audit all passed. The parallel Preview run `47950011781` built the preview successfully but its artifact upload/deploy was cancelled during concurrent run handling. Since no reader routes/content changed, no production deployment was required or claimed. Live production route was not independently reachable from this runtime.


## UL Integrator Run 13 — 2026-12-08 — Photo Submissions / Ansun STALKER parity

- Rechecked the structured WIKI owner for Photo Submissions candidate receipt `857726839391518722`: Episode `wolfphenix-ansun-uwu-stalker-entry-2021` already exists in `src/data/integrator-episodes.ts`. It records WolfPhenix's June 24, 2021 caption `Ansun uwu`, the two-avatar image, and seven `fatlaugh` reactions without assigning avatar identity.
- MAIN repaired the missing person-first treatment by folding the caption scene into `src/content/people/ansun.md` (MAIN commit `9be45686d19c4d7fee402cf9a3a3f7babdf5c85a`; production run `47958851848` pending at the time of this entry). WIKI prose was intentionally not mirrored; the Episode remains the structured event reference.
- WIKI reader paths changed: none. No WIKI build/deploy triggered or claimed. Current WIKI reader commit remains `main` HEAD as fetched for this review; no WIKI consumed-SHA change.
- Photo family remains open: 2 aggregate handoffs, 3 source/provenance-blocked headings, 1 superseded; accepted A/B remainder remains `unknown_not_certified_not_zero`. No candidate-family closure or miner consumed-SHA advance.


### Run 13 verification update — 2026-12-08

- MAIN commit `9be45686d19c4d7fee402cf9a3a3f7babdf5c85a` passed production workflow `47958851848`: 309 pages built, 10,651 internal hrefs across 310 generated HTML pages, story-first/canon checks passed, Cloudflare production deployment `https://ef0740bb.underlords.pages.dev` completed, and the live production marker matched exact commit `9be4568`.
- The MAIN Ansun biography now folds in the WolfPhenix STALKER caption scene. WIKI already had the structured Episode `wolfphenix-ansun-uwu-stalker-entry-2021`; no WIKI reader files changed, so no WIKI reader build or production deployment was required or claimed.


### Run 13 WIKI metadata workflow update — 2026-12-08

- The ledger-only WIKI commit `b4b55d0bd76af5d69dd05b653aacdcb33f388c69` triggered Build Underlords Wiki run `47959223715`: SUCCESS. Astro built 688 pages; the built-site audit passed with 28,071 internal references. The audit reported 3 warnings, not a build failure.
- Preview run `47959223637` built and uploaded its Pages artifact successfully; the separate deploy job was queued at the time of this update. This is preview only, not a production deployment. No WIKI reader files changed.


## UL Integrator Run 14 — 2026-12-08 — Photo Submissions no-gap audit

- Directly re-read the assigned Photo miner checkpoint, exhaustion handoff, integration state, manifest, cumulative candidates, and the named HamitteY / early-repeat candidates at branch HEAD `d45d441feca0110e9495f49b13df9666982bb45c`. Branch HEAD equals `last_consumed_sha`; no miner delta.
- MAIN Gilli biography already contains the June 1 BEACH Example Photos setup and August shared Gilli/Ren preflight; WIKI Gilli narrative and Episode `beach-example-photos-five-minute-launch-2021` already carry the six-minute launch and Anayss return. MAIN Ansun biography contains the WolfPhenix STALKER caption (receipt `857726839391518722`), and WIKI Episode `wolfphenix-ansun-uwu-stalker-entry-2021` already structures the scene. No duplicate reader prose or unsupported media credits were added.
- No reader files changed on either surface. The prior MAIN Ansun repair is verified by production workflow `47958851848` (SUCCESS; exact live marker was confirmed in the prior verification entry). No WIKI reader build/deploy was required for this no-change pass.
- Inventory remains 28 named candidate files / 34 headings; 0 unrepresented file-level text-safe A/B; 2 aggregate handoffs open; 3 source/provenance-blocked; 1 superseded; accepted A/B remainder `unknown_not_certified_not_zero`. Do not mark the family exhausted or advance the miner consumed SHA.
- Exact source dependencies remain: winner→poster bridge `795646309440815114`; missing reply parents `835940038549576627` / `872535327926009928`; uninspected originals `835598011547516950` / `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel audience/visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits.
- Anti-starvation: bounded checkpoint-first review also sampled `archive-miner/backroom-deals-2026-08-24` (Pass 1–12 checkpoint, manifest, findings, receipts, rabbit-holes, candidates). It remains a separate publication family; null-baseline merge-base reconciliation is incomplete and no consumed SHA was advanced.


## 2026-12-08 — Photo Submissions hydration-role cross-surface disposition

- Source: `archive-miner-photo-submissions-2021` · `site-candidate-2026-08-25-0745-hydration-role-metadata.md` · role ID `830076779921145921`.
- The WIKI's existing `src/data/dossier-snapshots/gabu.md` already records the shared `Drink Water/ Eat Food Reminder` role as a separate exported Discord role from Gabu's `Drink water reminder` nickname, with no creation/assignment chronology or duty claim. No WIKI reader edit or duplicate Cast paragraph was warranted.
- MAIN filled the remaining person-story gap in `src/content/people/gabu.md`; final MAIN commit `c57076c8f0312859b094e79b4c57e43149cfbae4` passed production workflow `47999243213`, built 309 pages / 10,652 internal hrefs across 310 generated HTML pages, and deployed to `https://b020d59f.underlords.pages.dev` with exact live marker matched.
- WIKI reader paths unchanged; this was an existing-content parity confirmation, not a new WIKI publication. No WIKI build/deploy is claimed for this pass.


### WIKI verification update — 2026-12-08

- The WIKI metadata/state commit `c24578e08c8ad77c3accfa2b26061d115a6e8760` passed Build Underlords Wiki run `47999509977` (SUCCESS). Deploy Underlords Wiki Preview run `47999509974` also completed SUCCESS, including preview build, upload, deployment, and report jobs. This is preview-only; no WIKI production deployment is claimed.
- No WIKI reader files changed for this candidate. The existing Gabu dossier already contains the structured hydration-role fact; the ledger update records parity only.


## Integrator run — 2026-12-08 09:03 UTC — Photo Submissions cross-surface no-gap

- MAIN full miner census refreshed: 30 matching branches (26 `archive-miner/*`, 4 `archive-miner-*`), 138 repository refs; all 30 tracked branch refs compare identical to persisted `last_seen_sha`; 0 new, 0 advanced, 0 missing.
- Assigned Photo branch `archive-miner-photo-submissions-2021` at `d45d441feca0110e9495f49b13df9666982bb45c`: re-read controlling checkpoint, integration-state, the 2026-08-27 00:10 entry/status candidates, and hydration-role candidate directly on the miner branch. MAIN HamitteY, LEXI, Laila, Miihi and Ren pages already contain the accepted person-first material; WIKI Cast/dossier owners and Ren's structured narrative already contain the same material in wiki-specific form. No duplicate WIKI prose or Episode was warranted.
- Candidate files checked: `site-candidate-2026-08-27-0010-hamittey-entry-to-flowers.md`, `site-candidate-2026-08-27-0010-early-repeat-entry-context.md`, and `site-candidate-2026-08-25-0745-hydration-role-metadata.md`. The Ren seven-date Example Photos pattern is already present in the MAIN Ren bio and WIKI Ren dossier/Cast narrative. No reader paths changed on either surface.
- Photo inventory remains 28 named files / 34 cumulative headings; 0 unrepresented file-level text-safe A/B; 2 aggregate handoffs open; 3 source/provenance-blocked headings; 1 superseded; accepted A/B remainder `unknown_not_certified_not_zero`. Exact holds: winner→poster bridge `795646309440815114`; missing reply parents `835940038549576627` / `872535327926009928`; uninspected originals `835598011547516950` / `850373606083919892`; Type-X `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel visibility and unsupported MADE BY / CAPTURED BY / FEATURING credits. Do not mark the family exhausted or advance its consumed SHA.
- Anti-starvation: BACKROOM checkpoint read directly at `archive-miner/backroom-deals-2026-08-24` HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`. This was checkpoint-only; full null-baseline/merge-base reconciliation remains incomplete, so it stays `review_overdue` with `last_consumed_sha=null`. Its publication family remains with its assigned integrator.
- WIKI reader paths changed: none. No new reader build or production Pages deployment was triggered. Current main commit `118205a9a308dfd60b937d5d83751a85fc11aa6f` has Build run `48015326467` SUCCESS and Preview run `48015326465` SUCCESS; preview is not production deployment. No new WIKI production deployment is claimed.
- No consumed-SHA updates; no miner branches merged. MAIN reader deployment was not re-triggered because no `src/content` / public reader paths changed; this run did not independently verify a new live production marker.


## Integrator run — 2026-12-08 — BACKROOM privacy boundary correction

- BACKROOM source reviewed directly on `bossmugen/underlords@archive-miner/backroom-deals-2026-08-24`: `checkpoint.md`, Pass56 checkpoint/findings/site-candidates, and Pass61 checkpoint/findings/receipts/site-candidates. Pass61 Panda/Eos WALTZ and Candy Lobby→WINTER already have WIKI reader owners; no duplicate Cast narrative or Episode was needed.
- Pass56 Yassr Club Clash coverage receipt `1306293049982455870` comes from DR GAME HQ (Officers Only). The MAIN biography had previously surfaced it; it was removed from `src/content/people/yassr.md` in MAIN commit `227b7ba9f3ef8fa34f46b9510871b189d9f57ec5`, then exact-master production workflow `48030566060` / job `147354195529` passed and confirmed live commit `227b7ba` at `https://001e130f.underlords.pages.dev`.
- No matching public Yassr Cast/dossier owner was found on WIKI, so no WIKI reader path changed. This is an intentional MAIN-only privacy redaction, not a mirrored publication.
- BACKROOM remains open and unconsumed: 3 exact-media file handoffs remain; accepted A/B remainder is `unknown_not_certified_not_zero`; War Room 2022–2023 raw ZIP backing remains unavailable. No miner branch was merged and no consumed SHA advanced.
- Anti-starvation checkpoint skim: `archive-miner/club-only-2021-2026-hourly` at `e45fb11c9239e236231bb65645dfd0285bc0078b`; 11 A/B findings and RH-001–010 remain with its separate publication owner.


## 2026-12-08 — August Reunion / MariaMoon WIKI Cast parity repair

- Source reviewed: MAIN miner branch `archive-miner/aug-2026-living-ensemble-hourly`, intake `archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/`; root checkpoint plus Run 28 overlay and cumulative `site-candidates.md`. The MariaMoon<3 candidate is already fully represented in MAIN `src/content/people/mariamoon.md`; this pass did not duplicate or rewrite that biography.
- WIKI gap: `src/data/cast-run1617-august-reunion-people.ts` did not include stable account `610294957378371608` / historical handle `_seishi_` / self-supplied IGN `MariaMoon<3`. Added a structured Archive Cast entry with Anthos relationship, 2021 Lobby entry, 2026 reunion return, and explicit identity/age boundaries. No exact historical minor age published; no merge with Moon.
- WIKI reader commit: `4492438d16722cd2997dc8483b8ae43ab4ad6d0a`; changed path: `src/data/cast-run1617-august-reunion-people.ts`. The file is imported by `src/data/cast.ts` through existing `applyRun1617AugustReunionPeople` wiring.
- Verification: GitHub Actions lookup for push runs on this commit returned no workflow runs at the time of recording. Build / built-output / Pages production verification remains **pending**; do not mark integrated_verified or claim deployment until the current build and live production version are confirmed.
- MAIN reader parity: existing `src/content/people/mariamoon.md` already contains the person-first 2021/2026 arc and the privacy-safe `underlords? right?` callback. No MAIN reader change or new production build required for this item.
- August Reunion intake remains open. This is one Cast parity repair, not a branch-wide consumption or exhaustion claim.


### MariaMoon WIKI verification update — 2026-12-08

- Build Underlords Wiki run `48042224731` / build job `147394202406` completed **SUCCESS** on reader commit `4492438d16722cd2997dc8483b8ae43ab4ad6d0a`; npm install and Astro build both passed.
- Preview workflow `48042224659` was **CANCELLED** during npm install; its preview build and deploy steps were skipped. This is not a reader-build failure, but it leaves Pages output/live production verification outstanding.
- Keep the MariaMoon Cast candidate **pending_verification** for live publication. No WIKI production deployment or live marker match is claimed. No miner consumed SHA advances.


## Integrator Run 11 — 2026-12-08 — Photo Submissions parity / full census

- MAIN full miner census refreshed from GitHub matching refs: 30 miner branches (26 slash-style, 4 hyphen-style), all exact HEADs match persisted `last_seen_sha`; 0 new, 0 advanced, 0 missing. Census/notes commit: `880a819be6cdee098d4709955e234b4b5a38d278` (MAIN master, archive-intake ledger only).
- Assigned Photo Submissions branch `archive-miner-photo-submissions-2021` at `d45d441feca0110e9495f49b13df9666982bb45c`: re-read canonical checkpoint, integration-state and cumulative site-candidates directly on the miner branch. The Sye Jan. 6 hundred-tries → Jan. 31 Example Photos progression is already folded into MAIN `src/content/people/sye.md` and WIKI `src/data/character-biographies-sye.ts`; no duplicate reader prose or Episode is warranted. Candidate is covered on both surfaces, with MAIN person-story and WIKI dossier treatment kept distinct.
- No WIKI reader paths changed. WIKI Sye dossier and Cast narrative already contain the Photoshoot progression. No WIKI build or production deployment is claimed for this no-reader-change pass.
- Photo inventory remains open: 28 named candidate files / 34 cumulative headings; 0 unrepresented file-level text-safe A/B in the latest exhaustive inventory; 2 aggregate handoffs open; 3 source/provenance-blocked headings; 1 superseded; accepted A/B remainder remains `unknown_not_certified_not_zero`. Do not mark the family exhausted. Outstanding source dependencies remain winner→poster bridge `795646309440815114`, missing reply parents `835940038549569627` / `872535327926009928`, uninspected originals `835598011547516950` / `850373606083919892`, Type-X context `897041554089332737`, Mërcy identity/context `907472763281887304`, event-channel visibility and unsupported MADE BY / CAPTURED BY / FEATURING credits.
- Anti-starvation checkpoint skim: `archive-miner/backroom-deals-2026-08-24` at `9c143a7c146af4fc90de4b258bee1c848a2818a0`; checkpoint says War Room 2022–23 remains a major coverage gap and Photoshoot broad sampling is incomplete. This is not a full null-baseline review; branch remains `review_overdue`, `last_consumed_sha=null`.
- No WIKI reader commit, build, or deployment. No miner consumed SHA advanced. No miner branches merged.


## MariaMoon August Reunion Cast — production verification close (2026-12-08)

- The WIKI Cast entry in `src/data/cast-run1617-august-reunion-people.ts` includes stable account `610294957378371608`, historical username `_seishi_`, self-supplied IGN `MariaMoon<3`, the 2021 Lobby welcome, and 2026 reunion return. `src/data/cast.ts` imports and applies the Run 1617 additions; the entry remains distinct from Moon and omits the historical minor age.
- Reader commit `4492438d16722cd2997dc8483b8ae43ab4ad6d0a` passed Astro build run `48042224731`. The first preview run for that commit was cancelled, so it was not treated as deployed.
- Current WIKI main advanced to `20a08a014c5e149fc6a3146fdd9aad2915548d11`; the MariaMoon entry was re-read on that current branch. Current-head build run `48045918880` and GitHub Pages deploy run `48045918772` both completed SUCCESS. The latter uses `actions/deploy-pages@v4` and publishes `https://bossmugen.github.io/underlords-wiki/`; this verifies the MariaMoon Cast entry is included in the current deployed descendant, not merely accepted by GitHub.
- Status: `integrated_verified`. No duplicate MAIN biography was added; MAIN `src/content/people/mariamoon.md` already carries the 2021/2026 person-first arc. No miner consumed SHA changed.


## BACKROOM Corpse.Inc — production verification close (2026-12-08)

- Closed the pending verification item `backroom-corpse-inc-2026-12-04`. Its WIKI reader commit `d940c207a108b0cfbf18cf4e506619f36c45972d` is an ancestor of current production Pages version `20a08a014c5e149fc6a3146fdd9aad2915548d11` (236 commits ahead, no divergence).
- Build Underlords Wiki run `48045918880` succeeded. `npm run audit:site`, Astro build, and `npm run audit:built` passed; built-site audit reports 688 HTML files and 28,071 internal references. Generated output includes `episodes/corpse-inc-mugs-lost-body-2021/index.html`.
- GitHub Pages deployment run `48045918772` succeeded. Deploy log explicitly reports `preview: false`, `pages_build_version: 20a08a014c5e149fc6a3146fdd9aad2915548d11`, artifact `16158934873`, and production URL `https://bossmugen.github.io/underlords-wiki/`.
- This closes verification debt only; no WIKI reader files changed in this pass. BACKROOM remains open and unconsumed.


## BACKROOM Pass12 cross-surface review — 2026-12-08

- Reconciled `site-candidates-pass-12.md`, `findings-pass-12.md`, and `receipts-pass-12.md` against current MAIN and WIKI reader owners. Ren/RV Example Photos and Anthos examples-to-submissions staging/STALKER opening pack are already represented in the Ren Cast/dossier and structured Photoshoot episodes; Anayss battle dress-code is already present in MAIN biography and WIKI structured treatment.
- No reader files changed; no duplicate prose. Anthos is credited only as poster/pack poster, not maker/captor. Source holds remain: three exact-media handoffs, unavailable War Room 2022–2023 ZIP, and withheld Officers Only material. BACKROOM remains open and unconsumed.

## UL Integrator Run 11 — 2026-12-08 — Snow / August Reunion middle-mutation repair

- Reconciled the assigned August Reunion checkpoint, Run 28 overlay, cumulative site-candidates, Run 28 candidate/receipt handoff, and Main HQ checkpoint/cumulative candidates directly on their miner branches. Main HQ remains quarry-exhausted at its current archive boundary; its one identified residual, Gabu Health Mafia, remains receipt/speaker-chain blocked by inaccessible raw HQ source. No repeated dry search.
- Next missing named-person texture: Snow's OLD MAN SNOW mutation chain had the 2020 fake birthday and 2026 Mesozoic/Babylon endpoint but omitted the middle: Rooks' MySpace Grandpa (2020-10-15), Cookie's 'he is old man' (2020-10-29), Rich's 2022 misplacing-things and forgotten-IGN callbacks. Folded into MAIN `src/content/people/snow.md` and WIKI `src/data/character-biographies-snow.ts`; no duplicate Episode and no new Culture essay.
- MAIN reader commit: `a5f1ad9b7d21c7522fe156ee9208d5ba72152132`. WIKI reader commit: `0c9ba951332a3a28b6ca60e5b0febbd6fd9fce5e`. Exact push workflows observed in progress at run `48071829661` (MAIN production build/deploy) and WIKI build `48071835985` plus preview `48071835936`. No build conclusion, artifact inspection, Pages production deploy, or MAIN live-marker confirmation yet; both candidates remain pending verification.
- Branch census: 30 miner branches, 26 slash-style / 4 hyphen-style; first matching-ref page returned 30 and continuation returned zero; 138 total repository branches in the prior complete REST census. No new or advanced refs reported in persisted census. All 30 tracked entries remain present. No miner branch merged.
- Assigned miner heads remain as recorded: August `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`; Main HQ `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`. Both last_consumed_sha values remain equal to those heads; no cursor movement is made on this publication pass. No raw archives re-mined.
- Main HQ text-safe handoff inventory remains 15/16 with Gabu Health Mafia receipt/speaker chain blocked; source ZIP/transcript unavailable. August Reunion remains open; aggregate handoff discrepancy 25/27 central vs 26/27 branch note remains unresolved; exact media/identity holds remain. Momo Anansa/Fire Legacy and previously integrated corrections were not duplicated.


### Snow biography verification update — 2026-12-08

- MAIN Snow reader commit `a5f1ad9b7d21c7522fe156ee9208d5ba72152132` passed exact-master production workflow `48071829661` (job `147496386308`): checkout, dependency install, verification/build/deploy, and live-commit confirmation steps all completed successfully. The Snow person-first biography, including the OLD MAN SNOW middle-mutation chain and VC/freezie scene, is live on MAIN.
- WIKI Snow reader commit `0c9ba951332a3a28b6ca60e5b0febbd6fd9fce5e` passed Astro build workflow `48071835985` (job `147496406307`) and preview deployment workflow `48071835936` (build/upload/deploy/report jobs all SUCCESS). The available deployment is the preview workflow, not a verified production Pages deployment. Keep WIKI Snow publication status `pending_production_verification`; do not claim production live parity yet.
- No additional reader files changed in this verification pass. No miner consumed SHA advanced. August Reunion / Main HQ remain open; the Snow candidate is verified on MAIN and build/preview-verified on WIKI, not a closure of either intake family.


### Snow Cast production verification correction — 2026-12-08

- The earlier Run 11 note described workflow `48071835936` as preview-only. That label was incorrect: the repository's `.github/workflows/pages.yml` workflow uses `actions/deploy-pages@v4` against the production GitHub Pages environment at `https://bossmugen.github.io/underlords-wiki/`.
- Workflow `48071835936` completed successfully; its build, Pages artifact upload, and deploy jobs all succeeded for reader commit `0c9ba951332a3a28b6ca60e5b0febbd6fd9fce5e`.
- Current WIKI main `d55b553366b680037fe7d370e8f1c5414fa5ce24` is five commits ahead of that reader commit with no divergence. Its own Pages workflow `48094011194` also completed successfully, including production `Deploy to GitHub Pages`. The Snow biography commit is therefore included in the deployed descendant.
- Snow's WIKI candidate is now `integrated_verified`; this closes verification debt only. August Reunion and Main HQ remain open, and no miner consumed SHA is advanced by this correction.


## BACKROOM Pass61 parity + full miner census — 2026-12-08 16:35Z

- MAIN's full repository branch census exhausted both REST pages: 138 repository branches, 30 miner refs (26 slash-style, 4 hyphen-style). All 30 exact current heads matched the persisted `last_seen_sha`; no branch was newly discovered or advanced.
- BACKROOM branch `archive-miner/backroom-deals-2026-08-24` remains at `9c143a7c146af4fc90de4b258bee1c848a2818a0`, with `last_consumed_sha=null`. Read its checkpoint, definitive miner instructions, Pass61 checkpoint, site candidates, findings, receipts, rabbit holes and manifest directly on the miner branch.
- Panda/Eos WALTZ receipt `864701966230880266` and Candy's Lobby-to-WINTER chronology (receipts `834467359061311498`, `834467816999616563`, `834467865012076604`, `919512145027301406`) are already represented in current MAIN and WIKI Cast/dossier readers. Their media remain uninspected; no creator/captor/featured-person credit or Candy→Luna chronology was inferred. No duplicate WIKI prose or Episode added.
- No WIKI reader path changed. Current main `ba35c24cd0363b0105db22eca54aeec92d310916` passed Build `48095728528` and Pages workflow `48095728677`; build, deploy and report jobs succeeded. This was existing current-main validation, not a BACKROOM reader deployment.
- MAIN current master `0b09f117a51b285a9f6970faa04afcd906d218a3` remains metadata-only 10 commits ahead of successful production reader commit `e8dd088ee7fee7914b5975e02d51305c42cc23dd`; production run `48071991442` succeeded. No public source path changed, so no new production deploy was needed.
- Anti-starvation: Club-Only 2021–2026 checkpoint reviewed at its already-consumed HEAD `e45fb11c9239e236231bb65645dfd0285bc0078b`; its 11 locked A/B findings and RH-001–010 remain unchanged. Daycare checkpoint and final 2026-09-22 handoffs reviewed at `8817bf01eb43a2d0553bae20bf8339b76cc2cd5c`; Daycare is explicitly exhausted at the current boundary. Its Gilli voice-effect Petty Crimes candidate belongs to the separate Daycare owner and was not imported here.
- No new finding integrated; no consumed SHA advanced. BACKROOM remains open and review-overdue: 57/60 file-level handoffs previously dispositioned, three exact-media holds, unavailable `6 war room.zip` backing bytes, Pass53/55/56 Officers Only material withheld, and accepted A/B remainder unknown/not certified/not zero. Exact holds and receipts are in MAIN report `archive-intake/integration-reports/2026-12-08T1635Z-run11-backroom-no-safe-text-plus-census.md`.
- This is intentionally a no-reader-change reconciliation: all latest text-safe BACKROOM candidates were already present; remaining candidates require approved accessible media/raw source or are withheld. Do not mark the BACKROOM family consumed or exhausted.


## UL Integrator Run 11 — 2026-12-08 — August Reunion Wall throwback cross-surface disposition

- MAIN added Woohyuk's 2021-03-13 `are we doing throwback shames` to Key's existing biography, before Key's 2022 Wall self-audit. Reader commit: `c4349720f140b400c5de87c5a4617899aa03cdb1`; path `src/content/people/key.md`.
- This is intentionally MAIN-only: the phrase adds lived chronology to Key's person-first biography. A single retrospective prompt does not warrant a separate WIKI Episode; no duplicate WIKI prose was added.
- MAIN commit-specific workflow lookup and combined status returned no runs/checks at inspection time. Build and live Cloudflare deployment remain pending verification; do not mark this candidate integrated_verified.
- WIKI reader paths, main commit, build, and production Pages deployment were unchanged by this candidate. No miner consumed SHA advanced.


### MAIN verification close — Key / early Wall throwback phrase (2026-12-08)

- MAIN exact-master push workflow `48109029557` completed SUCCESS for `c4349720f140b400c5de87c5a4617899aa03cdb1`; job `147628626129` reports **Verify, build, deploy, and confirm live commit** SUCCESS. The Key biography addition is live on MAIN.
- No WIKI reader change was warranted: this single 2021 prompt enriches the MAIN biography's Wall chronology but does not create a standalone WIKI Episode. WIKI main remains unchanged for this candidate; no WIKI build/deployment is claimed.
- August Reunion and Main HQ remain open; no miner consumed SHA advanced.


## UL Integrator Run 11 — 2026-12-08 17:36Z — August Reunion / Main HQ publication-debt reconciliation

- Full MAIN miner-branch name census: **30** (26 `archive-miner/*`, 4 `archive-miner-*`); continuation exhausted with zero additional refs. Existing 30 state entries retained. Branch-search endpoint did not expose tip SHAs in this run, so `last_seen_sha`/`last_consumed_sha` were not altered or falsely refreshed.
- Assigned August Reunion checkpoint + Run 28 overlay, cumulative site candidates, Run 16 Eos candidate, and Run 28 Momo handoff were read directly from `archive-miner/aug-2026-living-ensemble-hourly`. Eos's 2021 dead-corpse → Mugs's `pretty corpses` → Eos's `ded corpse` exchange and the later server-reanimation callback are already synthesized in MAIN `src/content/people/eos.md` (`DEAD, DED, STILL HERE`). Momo Anansa/Fire Legacy is already represented; prior MariaMoon Cast parity and Snow/Key repairs remain verified. No duplicate prose.
- Assigned Main HQ checkpoint and cumulative site-candidates were read directly from `archive-miner/main-hq-hourly`. Rechecked candidate ownership against MAIN: Snow (`pokeofficer`, parent-Facebook meme taste, Wall loophole) in `src/content/people/snow.md`; Noether return/hamcito in `noether.md`; Anayss coffee in `anayss.md`; Kaede return in `kaede.md`; Rummy BLING exam in `rummy.md`; Ren police dossiers/Officer Country in `ren.md`; Yelik front-door chronology in `yelik.md`. These are already covered and were not duplicated.
- **Remaining Main HQ candidate:** Gabu Health Mafia / Hamgabu-Hambu nickname sequence remains `receipt-pending`; exact message IDs/speaker chain and raw HQ ZIP/transcript are inaccessible. Mugen↔Sye Plutonian exact message ID also remains unrecovered. Media-only holds remain uninspected. Main HQ has no text-safe candidate left in the current handoff inventory; no dry search repeated.
- WIKI was checked as the complementary surface. Snow production parity is already verified. MariaMoon Cast parity is already verified. Eos's single corpse exchange does not warrant a standalone WIKI Episode; no distinct structured Cast mutation is justified by this scene alone. No WIKI reader change.
- No reader files changed; no MAIN/WIKI build or deployment triggered. No miner consumed SHA advanced. No miner branch merged. Publication family remains open; this is a documented no-safe-new-reader-delta result, not an exhaustion or family-closure claim.


## UL Integrator Run 11 — 2026-12-08 20:03Z — Photo Submissions no-gap review / full census

- MAIN exact branch census refreshed from REST branch pages: 138 repository branches, 30 miner refs (26 `archive-miner/*`, 4 `archive-miner-*`). All 30 current branch-tip SHAs match persisted `last_seen_sha`; no newly discovered or advanced miner refs. Census persisted in MAIN `archive-intake/INTEGRATOR_BRANCH_STATE.json` commit `d70ef8a6ee40e439bf4135703ae15929fcc50a54`.
- Assigned Photo Submissions branch `archive-miner-photo-submissions-2021` remains at `d45d441feca0110e9495f49b13df9666982bb45c`. Read checkpoint first, then both cumulative candidate handoffs and the 2026-08-26/27 and 2026-10-30 integrator handoffs directly on the miner branch. Reconciled against current MAIN/WIKI readers and both integration ledgers.
- Photo inventory remains 28 named candidate files / 34 cumulative headings: 16 reader-covered, 14 workflow-verified, 3 source/provenance-blocked, 1 superseded; 0 unrepresented text-safe file-level A/B. Two aggregate handoffs remain open and accepted A/B remainder remains `unknown_not_certified_not_zero`. No safe reader edit remains in the reviewed file-level queue. Exact holds: winner→poster `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; inaccessible original media `835598011547516950` / `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel audience/visibility and unsupported MADE BY / CAPTURED BY / FEATURING credits. Do not mark the family exhausted or advance its consumed SHA.
- Anti-starvation: read BACKROOM `archive-intake/chat-2026-08-24-backroom-batch-miner/checkpoint.md` directly on `archive-miner/backroom-deals-2026-08-24`. It confirms 2022–2023 War Room raw transcript remains inaccessible and Photoshoot broad sampling remains partial. This is checkpoint review only, not null-baseline completion; branch stays `review_overdue` / `last_consumed_sha=null`.
- No WIKI reader paths changed; no duplicate prose. Current WIKI main was `76a7e6b8f00a76db0462cc670ad9f89717c58b79`; commit-specific Build and Preview runs `48120926136` and `48120925864` succeeded, but the Preview run is not a production Pages deployment. No new WIKI production deployment is claimed. MAIN had no workflow runs for the metadata-only census commit; no public source path changed, so no new Cloudflare deployment is claimed.
- No miner branch merged; no miner consumed SHA advanced. Photo family remains open pending aggregate-handoff reconciliation and listed source/provenance dependencies.


## Integrator review — 2026-12-08T22:02:50Z

- MAIN master: 29d7e9e1240f7bb2f49f15be9e427bd5f6dd4e02; WIKI main: f24fc4db76e9d20db8cd6b149fd161d19a335b7a. Full census: 138 repository branches, 30 miner branches (26 slash-style, 4 hyphen-style); both branch-list pages exhausted; no new, missing, or advanced refs.
- Photo Submissions candidate audit: 28 named files / 34 headings; 16 reader-covered, 14 workflow-verified, 3 source/provenance-blocked, 1 superseded; zero unrepresented text-safe file-level A/B; two aggregate handoffs remain open; accepted A/B remainder unknown/not-certified/not-zero.
- Ren's seven-date Example Photos/shared visual-reference beat is already present in MAIN `src/content/people/ren.md` and WIKI `src/data/character-biographies-ren.ts`; no duplicate prose or Episode. Panda/Eos and Candy Pass 61 material is also already covered on both surfaces.
- Exact Photo holds: winner→poster 795646309440815114; missing reply parents 835940038549569627 / 872535327926009928; inaccessible originals 835598011547516950 / 850373606083919892; Type-X 897041554089332737; Mërcy 907472763281887304; event visibility and unsupported creator/capture/featured credits. Do not close the family.
- Anti-starvation: Club-Only checkpoint re-read; 11 locked A/B findings and RH-001–010 unchanged. BACKROOM checkpoint/Pass 61 re-read; null consumed cursor remains null because full baseline is incomplete; War Room 2022–2023 transcript unavailable.
- No WIKI reader files changed. Build 48166297235 and preview 48166297470 succeeded for current main, but no production Pages deployment was verified. No miner consumed SHA advanced.
- Full report and durable inventory: MAIN `archive-intake/integration-reports/2026-12-08T2202Z-run11-photo-submissions-no-gap.md` and `archive-intake/INTEGRATOR_BRANCH_STATE.json`.


## UL Integrator Run 11 — 2026-12-08 22:58Z — Photo Submissions no-safe-reader-delta review

- Complementary WIKI review completed against the assigned Photo Submissions checkpoint and latest named candidate handoffs. HamitteY, LEXI, Laila, Miihi and Ren's Example Photos material are already represented in the WIKI Cast/dossier/narrative owners; no duplicate prose or Episode was warranted.
- No WIKI reader paths changed. This run intentionally made no reader commit because the assigned file-level queue has zero unrepresented text-safe A/B candidates; the remaining two aggregate handoffs and source/provenance holds are not publishable without the listed missing source dependencies.
- Exact unresolved source items remain winner→poster bridge `795646309440815114`; reply parents `835940038549569627` / `872535327926009928`; original media `835598011547516950` / `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel visibility and unsupported MADE BY / CAPTURED BY / FEATURING credits.
- MAIN census found 30 tracked miner branches (26 slash-style, 4 hyphen-style). No exact tip SHA comparison was available from the branch-name endpoint; no miner cursor advanced. Club-Only 2021–2026 received a checkpoint/candidate anti-starvation review; BACKROOM remains `review_overdue` with null consumed SHA pending full baseline reconciliation.
- No WIKI build or production Pages deployment is claimed for this metadata-only update. No miner branches were merged.


## UL Integrator Run 11 — 2026-12-09 03:00Z — Photo Submissions no-safe-reader-delta review

- Full MAIN branch census: 100 repository branches; 30 miner refs (26 slash-style, 4 hyphen-style). Exact current heads refreshed; no new, missing, or advanced miner refs.
- Assigned Photo Submissions branch `archive-miner-photo-submissions-2021` remains at `d45d441feca0110e9495f49b13df9666982bb45c`. Checkpoint-first review and cross-surface candidate parity: 28 named candidate files / 34 headings; 16 reader-covered, 14 workflow-verified, 3 source/provenance-blocked, 1 superseded. No unrepresented text-safe file-level A/B item was found; two aggregate handoffs remain open and accepted A/B remainder is unknown_not_certified_not_zero.
- No WIKI reader edit was safe: remaining Photo items require winner→poster bridge `795646309440815114`, missing reply parents `835940038549569627` / `872535327926009928`, accessible original media `835598011547516950` / `850373606083919892`, Type-X context `897041554089332737`, Mërcy identity/context `907472763281887304`, event-channel audience/visibility, or valid MADE BY / CAPTURED BY / FEATURING attribution. Do not infer these.
- Anti-starvation Club-Only 2021–2026 checkpoint re-read; 11 locked A/B findings and RH-001–010 unchanged. BACKROOM remains null-baseline / review_overdue; War Room 2022–2023 transcript unavailable. No raw archives re-mined and no miner cursor advanced.
- No reader paths changed; no build or production deployment is claimed. This pass intentionally did not touch another publication family's pending item because ownership is assigned elsewhere. Photo family remains open, not exhausted.


## UL Integrator Run 12 — 2026-12-09 03:38Z — August Reunion + Main HQ no-gap review

- Full MAIN branch census: 100 repository branches; 30 miner refs (26 slash-style, 4 hyphen-style). All 30 exact heads matched the persistent `last_seen_sha`; no new, missing, or advanced miner refs.
- Assigned August branch `archive-miner/aug-2026-living-ensemble-hourly` remains at `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`, consumed through the same SHA. Run 28 Momo Anansa / Fire Legacy prehistory is already present in MAIN `src/content/people/momo.md` and WIKI `src/data/character-biographies-momo.ts`; no duplicate. August remains 25/27 central handoffs vs 26/27 in the branch checkpoint; preserve the discrepancy. Two visual-only holds and Tumbleweed binary/revision lineage remain source-blocked; accepted A/B remainder unknown_not_certified_not_zero.
- Assigned Main HQ branch `archive-miner/main-hq-hourly` remains at `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`, consumed through the same SHA. Yelik Lobby recognition / later Sniper-pool story already exists in MAIN `src/content/people/yelik.md`. Main HQ remains 14/47 file-level handoffs; Gabu Health Mafia exact speaker-chain receipts and raw HQ ZIP/transcript are unavailable. The miner checkpoint marks the quarry exhausted at the current archive boundary; do not restart without an explicit reopen trigger.
- Anti-starvation: `archive-miner/all-characters-hr-20260828` checkpoint reviewed. Run 109 reports 100/100 exhausted while manifest denominator 90 conflicts. This was checkpoint-only; null baseline remains incomplete, `last_consumed_sha` remains null, and the branch remains review_overdue.
- No WIKI reader paths changed and no WIKI content build/Pages deployment is claimed. No new safe text-only reader gap was found. No miner branch merged and no consumed SHA advanced.
- Detailed report: MAIN `archive-intake/integration-reports/2026-12-09T0338Z-run12-august-reunion-main-hq-no-gap.md`.


## UL Integrator Run 11 — 2026-12-09 04:57Z — Photo Submissions assigned-family no-gap review

- Full MAIN branch census: 138 repository branches across two pages; 30 miner refs (26 slash-style, 4 hyphen-style). All 30 exact heads matched stored `last_seen_sha`; no new, advanced, or missing miner refs.
- Assigned branch `archive-miner-photo-submissions-2021` remains at `d45d441feca0110e9495f49b13df9666982bb45c`. Re-read checkpoint and candidate handoffs; cross-checked current MAIN and WIKI reader owners. HamitteY, LEXI, Laila, Miihi, and Nhou's Lonely self-💩 scene are already represented. 28/28 named candidate files and 34/34 cumulative headings remain dispositioned; 0 unrepresented text-safe file-level A/B.
- Photo remains open: 2 aggregate handoffs, 3 source/provenance-blocked headings, 1 superseded; accepted A/B remainder remains `unknown_not_certified_not_zero`. Exact dependencies remain winner→poster `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; inaccessible originals `835598011547516950` / `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel visibility and unsupported media credits.
- Anti-starvation: Club-Only 2021–2026 checkpoint re-read at `e45fb11c9239e236231bb65645dfd0285bc0078b`; eleven locked A/B findings and RH-001–010 unchanged. All Characters HR checkpoint re-read at `c3286ce44de49c8bfc9c779da4f09ee353c5d5c3`; Run 109 says 100/100 non-Mugen quarries exhausted at current archive boundary. Both were checkpoint-only; no null-baseline cursor advanced.
- No WIKI reader paths changed and no build/Pages deployment is claimed. No duplicate prose, no new Episode, no miner merge, no consumed-SHA advance. The exact no-publication reason is that every named text-safe candidate already has a canonical reader owner; further progress needs aggregate subclaim reconciliation and/or approved accessible source recovery.
- Detailed report: MAIN `archive-intake/integration-reports/2026-12-09T0457Z-run11-photo-submissions.md`.


## UL Integrator Run 11 — 2026-12-09 05:29Z — BACKROOM Pass 60 Cast completion

- Full MAIN census revalidated from both repository branch-list pages: 138 total branches, 30 miner refs (26 slash-style, 4 hyphen-style); exact miner heads match the persisted census snapshot at 04:57Z. No new/missing/advanced miner refs. Seven branches remain `review_overdue`: All Characters HR, BACKROOM, Birthdays/PR/VC, Club-Only 2021–2026, Daycare, Louvre/Athenaeum/Other Games, and Whiskey Longitudinal. Eleven branches are delegated to other publication owners.
- Assigned BACKROOM branch `archive-miner/backroom-deals-2026-08-24` HEAD remains `9c143a7c146af4fc90de4b258bee1c848a2818a0`; last_consumed_sha remains null. Root `checkpoint.md`, Pass 61 checkpoint/findings/receipts/site-candidates/rabbit-holes, Pass 60 site-candidates, and manifest were read directly from the miner branch. Pass 61 Panda/Eos and Candy remain already represented; no duplicate text. Root checkpoint records Photoshoot broad sampling partial and War Room 2022–2023 source gap.
- **Reader repair:** Pass 60 `Moments Submission Side Door` (Ephxs / Reiinnaa / BobaReii) was already told on MAIN in `src/content/people/gilli.md`, with person pages for all three. WIKI dossier claims already covered Ephxs but its Gilli Cast narrative omitted the outside-club visitor pattern and Reiinnaa/BobaReii context. Added one synthesized paragraph to `src/data/character-biographies-gilli.ts` and one structured claim to `src/data/dossier-snapshots/gilli.md`. Source candidates: `site-candidates-pass-60.md#Moments Submission Side Door`, `#Ephxs`, `#Reiinnaa’s account corpse`; receipts `879237597300408341`, `887271925544546344`, `895299124923080754`, with Lobby bridges `871220461395124304`, `887091618992242740`, `898155892124581929`.
- Attribution/privacy boundary retained: these posts identify the account carrying the named entry, not image maker/captor/featured subject or transfer method. No DM/proxy pipeline inferred; all three images remain uninspected.
- MAIN reader paths unchanged; MAIN master head at census review was `e6e1fc89b82dcd3ce897c2824990eaff4d5f2dda`. WIKI reader commits: `b5b815f5ca87819d5c34723833c7a84547b66cee` (Cast narrative) and `40489f39ba7920368a9f94f9b31a93441ce45ff1` (structured dossier). WIKI main was reread immediately before this ledger write at `40489f39ba7920368a9f94f9b31a93441ce45ff1`.
- WIKI Astro build run `48236589808`, job `148073078942`: SUCCESS. Preview deployment run `48236589756` is still queued/in progress at report time; no production Pages deployment is claimed. Candidate remains pending_verification until preview artifact/route is inspected. The two sequential content commits caused the first preview run `48236583836` to be cancelled; the second commit's build is the successful current build.
- Club-Only 2021–2026 anti-starvation checkpoint reread at `e45fb11c9239e236231bb65645dfd0285bc0078b`; eleven locked A/B findings and RH-001–010 unchanged. This was checkpoint-only, not full baseline reconciliation; consumed SHA unchanged.
- BACKROOM disposition remains 57/60 file-level handoffs dispositioned, three exact-media holds (Cen NightLife/SCARY, Celeana trigger, Tae roach casualty), separate Pass36 IMG_8410 hold, unavailable `6 war room.zip`, and Officers Only Pass53/55/56 withheld. Accepted A/B remainder remains unknown/not certified/not zero. No miner branch merged; no consumed SHA advanced.


## Automation turn 11 — 2026-12-09 05:37 UTC — August Reunion / Main HQ Snow publication verification

- Full MAIN branch census: 138 repository branches; 30 miner refs (26 slash-style, 4 hyphen-style); exact tips refreshed, 0 new, 0 missing, 0 advanced. Census persisted to MAIN `archive-intake/INTEGRATOR_BRANCH_STATE.json`.
- Assigned August source: `archive-miner/aug-2026-living-ensemble-hourly` at `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`; root checkpoint, Run28 overlay and cumulative candidates checked directly on branch. Assigned Main HQ: `archive-miner/main-hq-hourly` at `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`; checkpoint and cumulative candidate handoff checked directly.
- Publication-debt closeout: Snow's old-man mutation middle (fake 50th → MySpace Grandpa → 2022 forgetfulness → 2026 Mesozoic/Babylon) is now verified on both surfaces. MAIN `src/content/people/snow.md`, commit `a5f1ad9b7d21c7522fe156ee9208d5ba72152132`, production workflow `48071829661` job `147628626129` SUCCESS. WIKI `src/data/character-biographies-snow.ts`, current descendant `a6ef85eb036e96a8b54f7101177dabfe6c70d8e3`, build `48236725899` SUCCESS, Pages deployment `48236725857` SUCCESS, artifact `16252955839`. The MAIN ledger and WIKI ledger now close the prior pending-verification entries.
- MAIN narrative folds the mutation into Snow's person-first biography; WIKI extends the structured Cast narrative. No separate Episode and no duplicate prose.
- Main HQ next named Gabu Health Mafia remains source-blocked: no exact message IDs/full speaker chain, raw HQ ZIP/transcript inaccessible. August visual/lineage holds remain item-specific; no unsupported creator/capturer/featured credits.
- Handoff discrepancies preserved: August 25/27 central vs 26/27 branch-note; Main HQ 14/47 vs 15/47. These are not accepted A/B totals. Family-wide accepted A/B remainder remains unknown/not certified/not zero.
- Anti-starvation: Club-Only 2021–2026 checkpoint re-read at consumed HEAD; BACKROOM checkpoint re-read at HEAD, but its null-baseline review remains incomplete and status remains review_overdue. No raw archives re-mined.
- No miner branch merged; no consumed SHA advanced.


## Integrator cross-surface note — 2026-12-09 06:29Z

- MAIN production repair: accepted Anayss Vokunteer copy was already present on both surfaces; MAIN build had been blocked by invalid Anayss frontmatter tags. MAIN `src/content/people/anayss.md` was repaired and commit `a2a626f59354e66e6f53229aa7e92cae9c3e930f` passed production run `48243973901`, including exact live-commit marker verification.
- WIKI reader files were not changed in this pass. The Vokunteer structured dossier remains in `src/data/character-bios-officers-anayss-deep.ts`; prior WIKI workflow `47790740693` succeeded.
- BACKROOM direct-branch review: Pass60 Gilli visitor pattern is already represented by the current WIKI Gilli Cast/dossier changes; Pass61 Panda/Eos and Candy text-safe material already has current reader owners. No duplicate prose, no unsupported romance or image-provenance claims.
- BACKROOM remains open/review-overdue; `last_consumed_sha` remains null pending full merge-base intake reconciliation. Exact media, inaccessible 2022–2023 War Room ZIP, and withheld Officers Only material remain blocked.
- Anti-starvation Club-Only 2021–2026 checkpoint re-read; no new delta or consumed-SHA advance.
- MAIN branch census: 138 repository branches, 30 miner refs (26 slash-style, 4 hyphen-style); all exact heads matched persistent state. No new, missing, or advanced miner refs.


## Automation turn 11 — 2026-12-09 08:02Z — Photo Submissions no-gap / anti-starvation review

- MAIN full census refreshed from both branch pages: 138 repository branches, 30 miner refs (26 slash-style, 4 hyphen-style); 30 exact heads refreshed, 0 new/missing/advanced. MAIN branch state/report records the full snapshot.
- Assigned Photo Submissions branch `archive-miner-photo-submissions-2021` at `d45d441feca0110e9495f49b13df9666982bb45c`: checkpoint and latest handoffs/candidates reviewed directly. 28 named files / 34 cumulative headings remain dispositioned; 0 unrepresented file-level text-safe A/B; 2 aggregate handoffs open; 3 source/provenance-blocked headings; 1 superseded. HamitteY, LEXI, Laila and Miihi entry chronology already appears on MAIN/WIKI; no duplicate prose. Exact holds remain winner→poster 795646309440815114; reply parents 835940038549569627 / 872535327926009928; inaccessible originals 835598011547516950 / 850373606083919892; Type-X 897041554089332737; Mërcy 907472763281887304; event visibility and unsupported media credits. Accepted A/B remainder remains unknown_not_certified_not_zero. No reader paths or consumed SHAs changed.
- Anti-starvation: BACKROOM Pass61 and Club-Only 2021–2026 checkpoint were reviewed directly on their miner branches. Panda/Eos and Candy text-safe material is already represented on both public surfaces. BACKROOM's null-baseline remains incomplete and overdue; War Room 2022–2023 raw ZIP is source-blocked. Club-Only's eleven locked A/B findings and RH-001–010 remain unchanged.
- MAIN reader paths unchanged; latest production reader commit `a2a626f59354e66e6f53229aa7e92cae9c3e930f` passed run `48243973901`; no new production build/deploy triggered. WIKI reader paths unchanged; Build `48244220915` and Preview `48244220929` succeeded (preview only); no production deploy triggered.
- No miner branch merged; no consumed SHA advanced. Full report: `underlords/archive-intake/integration-reports/2026-12-09T0802Z-run11-photo-submissions-no-gap.md`.


## Automation turn 11 — 2026-12-09 09:02Z — Photo Submissions + All Characters anti-starvation review

- MAIN branch census: 138 repository branches; 30 miner refs (26 slash-style, 4 hyphen-style); all 30 exact heads matched the persisted census snapshot; no new, missing, or advanced refs.
- Assigned Photo Submissions branch `archive-miner-photo-submissions-2021` at `d45d441feca0110e9495f49b13df9666982bb45c`: checkpoint, exhaustion handoff, 2026-08-27 handoff, cumulative candidate files, hourly candidate file, and open questions re-read directly. The 28 named candidate files / 34 cumulative headings remain dispositioned; 0 unrepresented file-level text-safe A/B; 2 aggregate handoffs open; 3 source/provenance-blocked headings; 1 superseded; accepted A/B remainder unknown_not_certified_not_zero. Latest HamitteY, LEXI, Laila, Miihi material already appears in MAIN biographies and WIKI Cast/dossiers; no duplicate prose. Exact remaining dependencies: January winner→poster bridge `795646309440815114`; missing reply parents `835940038549569627` and `872535327926009928`; inaccessible original media `835598011547516950` and `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel visibility; unsupported MADE BY/CAPTURED BY/FEATURING credits. No reader-safe publication was justified; family is not exhausted.
- Anti-starvation: directly read `archive-miner/all-characters-hr-20260828` checkpoint. Run109 says 100/100 canonical non-Mugen quarries exhausted at current archive boundary; no public bio mutation warranted. This is checkpoint-only triage, not full baseline review; `last_consumed_sha` remains null and branch stays overdue.
- MAIN reader paths unchanged; WIKI reader paths unchanged. No new build/deploy was triggered. Latest WIKI main head before this ledger write: `f5fd22a72186ce318de370e7dd753836d1c5b795`; latest available WIKI Build/Preview for commit `f5fd22a72186ce318de370e7dd753836d1c5b795` succeeded (preview only; no production deploy claim). MAIN latest prior production workflow was not returned by commit-scoped run lookup; no new production deployment claim.
- No miner branch merged; no consumed SHA advanced. MAIN branch-state ledger updated in commit `44c7869b42c5caa89821f71f3808fc0bae8a944f`.


## Integrator cross-surface note — 2026-12-09 10:30Z — BACKROOM Pass 29 / Panda witness repair

- WIKI reader repair: added Panda's immediate `jesus fucking christ` reaction to the Sep. 20, 2021 Wall screenshot filing in `src/data/character-biographies-panda.ts`, commit `0fa7f4dd0c6414d2227eb575ab00e4a97402ce45`. Existing Petty Crimes paragraph extended; screenshot contents remain undescribed.
- MAIN companion repair: `src/content/people/panda.md`, commit `ad49100f0f6ec32de34bc70c3e88eef78d2edda1`.
- Direct BACKROOM Pass 26–29 review: Yoza/Akariel, Ghoulie/Baby Lyssa, Panda's panda-dream, Illien's secret-cat and UL-greetings material, Anthos/Sota Bee Movie callback, and Tofu's recidivist response are already represented; no duplicate prose. Panda's witness timing was the next text-safe gap.
- MAIN and WIKI files were re-fetched after commit and contain the new text. Commit-scoped workflow lookup immediately after push returned no runs; builds/deployments are pending, not claimed successful.
- Full census: 138 total branches; 30 miner names (26 slash-style, 4 hyphen-style). Exact tips not returned by branch-search; existing SHA cursors unchanged.
- Anti-starvation Club-Only 2021–2026 checkpoint reread: eleven locked A/B and RH-001–010 unchanged; no raw archive re-mining or cursor advance.
- BACKROOM remains null-consumed / review_overdue; full intake-only merge-base delta reconciliation remains open. No miner branches merged and no consumed SHA advanced.


### Verification update — 2026-12-09 10:43Z

- MAIN Panda biography commit `ad49100f0f6ec32de34bc70c3e88eef78d2edda1` passed production workflow `48281968165`; exact-master job completed successfully, including the live-commit confirmation step.
- WIKI Panda narrative commit `0fa7f4dd0c6414d2227eb575ab00e4a97402ce45` passed Astro build workflow `48281974499` (Build Underlords Wiki).
- WIKI state/report follow-up commit triggered current main build `48282088843`; Astro build step completed successfully. Preview deployment `48282088916` was still running at the last check. No WIKI Pages preview or production deployment is claimed.


### Final WIKI preview disposition — 2026-12-09

- Preview workflow `48282088916`: build, `Build GitHub Pages preview`, Configure Pages, and Upload Pages artifact all succeeded; the separate deploy job concluded `cancelled`. Therefore the preview artifact was built, but no preview URL deployment is claimed. The WIKI main Astro build `48282088843` completed successfully. Production Pages deployment was not triggered/verified.


## Integrator assigned-family parity — 2026-12-09 11:36Z

- Full MAIN branch census: 138 repository branches; 30 miner refs (26 slash-style, 4 hyphen-style); all 30 exact tip SHAs refreshed; 0 new, missing, or advanced refs.
- August reunion branch `archive-miner/aug-2026-living-ensemble-hourly` at `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`: read root checkpoint and Run28 findings/receipts/report/site-candidates. Momo's Dec. 9, 2020 Anansa / Fire Legacy prehistory is already in MAIN `src/content/people/momo.md` and WIKI `src/data/dossier-snapshots/momo.md`; do not duplicate. Reunion aggregate 25/27 vs 26/27 handoff discrepancy remains unresolved; exact visual binary/source identity holds remain open.
- Main HQ branch `archive-miner/main-hq-hourly` at `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`: read checkpoint and cumulative `site-candidates.md`. 15/16 headings already have canonical reader owners. Daya's Mugen operating-cycle caricature is already in MAIN Mugen biography and WIKI Mugen Cast narrative. Remaining Gabu Health Mafia candidate is withheld pending exact message IDs/speaker chain; raw HQ ZIP/transcript is not mounted. No derivative summary substituted.
- Anti-starvation: Club-Only 2021–2026 checkpoint/candidates rechecked; eleven locked A/B findings and RH-001–010 remain delegated; retrieval-locality barrier persists. Backroom checkpoint reviewed as one additional pending/null-baseline branch; separate integrator owns its publication family; cursor remains null.
- No MAIN/WIKI reader paths changed; no new reader build or deploy triggered by this parity review. Existing latest MAIN Panda production run `48281968165` succeeded; latest WIKI main build `48282266793` succeeded. WIKI preview deployment was cancelled; no preview or production deploy is claimed from that run.
- No miner branch merged. No consumed SHA advanced: assigned August/Main HQ branches are already at recorded consumed HEAD; Club-Only review remains incomplete; Backroom null-baseline remains overdue.


## Integrator run — 2026-12-09 12:00Z — BACKROOM Pass 21/22 parity + publication verification

- MAIN miner census refreshed from both branch-list pages: 138 repository branches, 30 miner branches (26 slash-style, 4 hyphen-style); every current tip SHA persisted on MAIN master. No newly discovered or missing miner refs; no branch tip advanced versus the prior exact census.
- BACKROOM branch `archive-miner/backroom-deals-2026-08-24` remains at `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Read root `checkpoint.md` first, then Pass 21 and Pass 22 findings/receipts/site-candidates, Pass 52/53 site-candidates, and Pass 61 site-candidates directly from the miner branch. Snow's anti-Wall self-filing, Fountain-of-Youth mythology, and regular-archivist bait are already in MAIN Snow and active WIKI Snow Cast narrative. Celeana's recurring Photoshoot/STALKER participation is already in MAIN Celeana, WIKI Celeana dossier, and canonical Cele Cast. Pass 61 Panda/Eos and Candy are already covered. No duplicate reader prose and no new text-safe gap in this reviewed slice.
- Publication-debt verification repair: BACKROOM Pass 36 Panda shame-ranking methodology remains in MAIN `src/content/people/panda.md` and WIKI `src/data/character-biographies-panda.ts`; its WIKI ledger row is now `integrated_verified`. Exact current-descendant WIKI build `48293303898` succeeded and GitHub Pages deploy `48293303785` succeeded (deploy job `148266344344`, report job `148266480687`); deployed descendant was `c69e5d3e92a942acc98f5e6a33a6afd6fa7117e0`. The metadata follow-up commit `7f91783c0d7978be07aa10c54d03eb250898f112` also passed its Astro build; a superseding Pages run is queued and does not invalidate the prior successful deployment.
- MAIN reader paths unchanged; latest MAIN reader production commit `ad49100f0f6ec32de34bc70c3e88eef78d2edda1` remains verified by production run `48281968165`. MAIN branch-state-only commit: `82f55083eefe76a4a6d10bc498389aa848e06724`.
- WIKI reader paths unchanged; no new reader text was necessary. WIKI ledger commit: `7f91783c0d7978be07aa10c54d03eb250898f112`. Exact build succeeded; Pages deploy for the metadata-only descendant is queued, while the reader-bearing ancestor's production Pages deployment is confirmed.
- BACKROOM `last_consumed_sha` remains null; this was a bounded checkpoint/candidate review, not completion of the one-time merge-base baseline. File-level 57/60 disposition count is not an exhaustion count; accepted A/B remainder remains unknown/not certified/not zero. Exact-media holds remain Cen NightLife/SCARY, Celeana trigger image, Tae roach screenshot, Pass 36 IMG_8410; raw `6 war room.zip` remains unavailable; Pass 53/55/56 Officers Only material remains withheld. Do not merge miner branches or advance consumption cursor.
- Anti-starvation Club-Only 2021–2026 checkpoint re-read at HEAD/last-seen/last-consumed `e45fb11c9239e236231bb65645dfd0285bc0078b`; eleven locked A/B findings and RH-001–010 unchanged, target-file retrieval-locality barrier persists. No raw archive re-mining or cursor movement.


- Anti-starvation additional pending branch: directly read `archive-intake/all-characters-hr-comprehensive-20260828/checkpoint.md` on `archive-miner/all-characters-hr-20260828` at HEAD `c3286ce44de49c8bfc9c779da4f09ee353c5d5c3`. Run109 qualifies all 100 canonical non-Mugen quarries as exhausted at the current archive boundary; Eos/Ansun stability reads and Hami/Jas checks did not reveal a new person mechanism. No public bio mutation warranted. This was checkpoint-only triage; `last_consumed_sha` remains null and branch remains review_overdue pending full baseline reconciliation.


## 2026-12-09 — August Reunion / Main HQ parity review

- Reviewed assigned August branch `archive-miner/aug-2026-living-ensemble-hourly` at `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`: root checkpoint, Run 28 overlay/candidate/report, and cumulative site candidates. Momo's Anansa / Fire Legacy prehistory is already in the structured Momo dossier; Snow, Key, MariaMoon and other previously integrated candidates were not duplicated.
- Reviewed assigned Main HQ branch `archive-miner/main-hq-hourly` at `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`: 15/16 candidate headings already have reader owners. The sole named text candidate still blocked is Gabu Health Mafia; exact message IDs/full speaker chain are unavailable and the raw HQ ZIP/transcript is not mounted.
- No WIKI reader files changed and no new build/deployment was triggered. Existing structured Cast/dossier material was retained; no duplicate Episode was warranted.
- August Reunion remains open: aggregate 25/27 vs 26/27 discrepancy and item-specific media/provenance holds remain unresolved. No media credits inferred.
- MAIN durable run report: `archive-intake/integration-reports/2026-12-09T1236Z-run11-august-main-hq-parity.md` (commit `f4f660c02fa3fb184c36b5b640dd703c31ba652a`).
- No miner branch merged; no consumed SHA advanced.


## 2026-12-09 12:55Z — Photo Submissions parity check

- MAIN full branch census refreshed: 138 repository branches; 30 miner refs (26 slash-style, 4 hyphen-style); no new, missing, or advanced refs.
- Directly reviewed Photo Submissions checkpoint and the latest HamitteY / early-repeat candidate files on `archive-miner-photo-submissions-2021`. MAIN HamitteY, LEXI, Laila, and Miihi person pages already contain the safe entry/recurrence material; WIKI HamitteY dossier contains the exact self-ID and Flowers chronology. No duplicate WIKI prose or reader edit warranted.
- Photo family remains open, not exhausted: 28 named files / 34 cumulative headings; 3 source/provenance-blocked, 1 superseded, 2 aggregate handoffs open; accepted A/B remainder unknown_not_certified_not_zero. Outstanding source/parent/media/credit holds are recorded in MAIN report `archive-intake/integration-reports/2026-12-09T1255Z-photo-submissions-parity.md`.
- No WIKI reader files changed and no new build/deployment triggered. No miner branch merged; no consumed SHA advanced.


## 2026-12-09 — BACKROOM Pass 30 / Vokunteer parity

- Added the structured running-gag entry `vokunteer-2021` to `src/data/integrator-gags-backroom-roach.ts` (reader commit `aa4056de3f0d5065ed722d483d410fff533f4760`). It records the Dec. 6, 2021 origin → Gilli/Anayss/Ren uptake → Ren's Dec. 18 callback, with receipts `917568868753481869`, `917582223761371217`, `917582458592055336`, `917583531457273886`, and `921871845274308709`.
- MAIN comparison: `src/content/people/mugen.md` already contains the same chain in Petty Crimes and a separate archive-confirmed claim. No MAIN edit; the wiki entry is a structured searchable running gag, not duplicated biography prose.
- BACKROOM checkpoint and cumulative site-candidates reviewed directly on `archive-miner/backroom-deals-2026-08-24`. Next reviewed candidate was Vokunteer; Roach is already represented in MAIN and WIKI. Sewer Ten Morning, Stalker Photoshoot, Snow's JAG Chargebook, Battle Dress Code, and Spank Mugs Booty remain separate candidates requiring individual cross-surface novelty checks. Checkpoint corrections take precedence over stale candidate notes: Spank Mugs Booty is resolved as Defend Boss (Saber object `m1k2w9`), not left unmapped.
- WIKI reader file re-fetched after write and contains the new entry. Commit-scoped workflow lookup immediately after push returned no runs and no status checks; build/deployment are pending and not claimed successful.
- MAIN branch census search returned 30 matching miner names (26 `archive-miner/*`, 4 `archive-miner-*`), matching the persisted 30-name census. This pass did not retrieve fresh exact commit tips for all 30 refs; no last_seen_sha values were changed or falsely refreshed.
- BACKROOM remains unconsumed/null-baseline and review_overdue. This is a single-candidate publication repair, not a full merge-base baseline review or family exhaustion. No miner branch merged; no consumed SHA advanced.


## 2026-12-09 — Anayss dossier parity repair (verification pending)

- Folded the March–April 2024 Dragonbreath mobilization (`CLAIM DRAGONBREATH GUYS`; `DB NOW GUYS LETS GO!!!!!!`) into the existing Anayss character overview in `src/data/character-bios-officers-anayss-deep.ts`. This extends the existing “turning uncertainty into a next move” read; it is not a new chronology/event-ledger paragraph.
- Source handoff: `archive-intake/main-hq-2022-2026-tail-20260819/checkpoint.md`; message IDs `1214766421045936148` and `1232514423550115891`. MAIN already contains the same beat in `src/content/people/anayss.md`; WIKI's structured dossier was the missing surface.
- Reader commit: `da56ab5b356f476769461c9d74090e4e695a7eb7`. Post-write fetch confirms the new text.
- Astro build `48364004555` and Pages preview workflow `48364004546` were still running at the last check. Build/deployment are pending; no production Pages deployment is claimed.
- Assigned August/Main HQ comparison remains: 1 Main HQ text candidate blocked (Gabu Health Mafia exact receipt IDs/speaker chain; raw HQ ZIP/transcript inaccessible); August has no currently identified unrepresented text-safe candidate, but remains open on aggregate and media/provenance holds. No consumed SHA advanced.

- Verification update: WIKI Astro build `48364004555` completed successfully. Preview build/artifact upload in `48364004546` succeeded, but its Pages deploy job `148518322741` was cancelled; no preview URL or production Pages deployment is claimed. The reader repair remains build-verified, deployment-pending.


## 2026-12-09 — August Reunion / Main HQ no-gap audit

- Source branches checked directly: `archive-miner/aug-2026-living-ensemble-hourly` at `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`; `archive-miner/main-hq-hourly` at `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`.
- Cross-checked current WIKI Cast dossiers and structured episode owners against the corresponding MAIN person pages. Snow's Facebook-meme roast, pokeofficer proposal, Wall self-filing loophole and VC/monch sequence; Ren's RAJA POLICE DEPARTMENT dossiers; and Noether's return/Hamcito story are already represented. No reader copy added to avoid duplication.
- Additional anti-starvation reviews: `archive-miner/club-only-2021-2026-hourly` checkpoint (11 locked A/B findings and RH-001–010 remain delegated); `archive-miner/all-characters-hr-20260828` checkpoint (100/100 HR files exhausted at current archive boundary).
- No WIKI reader paths changed; no build or production deployment triggered. MAIN reader paths likewise unchanged. MAIN branch census/report commit: `664264a2413f421f454cd8f4030e57941d0b3e5d`.
- Open dependencies: Gabu Health Mafia lacks exact message IDs/speaker chain; Mugen/Sye Plutonian lacks exact message ID. August Reunion central inventory remains 25/27 while branch checkpoint says 26/27; preserve discrepancy. Accepted A/B remainder for both assigned families remains unknown, not zero. No miner consumed SHA advanced.


## 2026-12-09 — August Reunion / Main HQ parity review

The assigned August and Main HQ source checkpoints and cumulative candidate handoffs were read directly from their miner branches. Existing text-safe candidate coverage was cross-checked against MAIN person pages and WIKI Cast/dossier owners; no unrepresented safe reader item was identified in the reviewed base handoffs. Gabu Health Mafia remains blocked on exact May 2024 HQ message IDs and full speaker chain; Mugen/Sye Plutonian remains blocked on its exact carrier receipt. Raw HQ ZIP/transcript is inaccessible. August's 25/27 vs 26/27 discrepancy and Main HQ's 14/47 vs 15/47 handoff discrepancy remain unresolved; neither is an accepted A/B candidate total. No reader files changed, no build/deployment was triggered, and no miner consumed SHA advanced. The family remains open; accepted A/B remainder is unknown/not certified/not zero.


## 2026-12-09 15:25 PST — BACKROOM STALKER mechanics / Anthos reader-completeness repair

- Direct miner handoff review: `archive-miner/backroom-deals-2026-08-24`, manifest through Pass 61; read checkpoint, manifest, root findings/site-candidates/rabbit-holes, and Pass61 findings/site-candidates. Panda/Eos and Candy are already represented on both surfaces.
- MAIN biography repair: `src/content/people/anthos.md`, commit `76ee43c612e7001bb5ec12867ec58211a3410617`. Added the STALKER mechanic (secretly photograph a judge), officers' AFK-as-bait discussion, and Mugen's auto-follow/pickup corpse-prop joke to Anthos's existing narrative/claim.
- WIKI repair: `src/data/character-biographies-anthos.ts`, commit `300f360d35c33add312910e534a01a9f540944f9`; `src/data/dossier-snapshots/anthos.md`, commit `6b51a6270871867d904260012c61c16d96e2eb77`. Structured reference remains distinct from MAIN biography prose.
- MAIN production workflow `48430404786` was in progress; WIKI build `48430419832` was in progress; WIKI preview `48430419994` pending. No successful deployment claimed at report time.
- Anti-starvation: Club-Only 2021–2026 checkpoint read directly on its miner branch; eleven locked A/B findings/RH-001–010 and retrieval-locality barrier remain with separate publication owner. No raw archive re-mining.
- Full branch-name census: 138 repository branches / 30 miner branches (26 slash, 4 hyphen); no new names/missing refs. Exact tip SHAs not refreshed in this pass; preserve prior exact census snapshot rather than inventing new tips.
- BACKROOM remains null-consumed/review_overdue; baseline incomplete; 6 war room.zip backing unavailable; Officers Only Pass53/55/56 withheld; media holds remain. No miner merged; no consumed SHA advanced.


## 2026-12-09 16:27 PST — BACKROOM / Club-Only continuation and Anthos verification

- Repeated the full branch-name census: 30 miner refs (26 slash-style, 4 hyphen-style); slash pagination exhausted and no new branch names. Exact tip SHAs were not refreshed in this continuation; previous exact census snapshot retained.
- BACKROOM Pass61 findings/site-candidates and root checkpoint read directly on miner branch. Panda/Eos WALTZ and Candy are already integrated; Anthos STALKER mechanics repair is already present. No duplicate WIKI Cast prose added. BACKROOM remains null-consumed/review_overdue pending full merge-base intake reconciliation.
- Anti-starvation Club-Only 2021–2026 checkpoint and cumulative site-candidates reread; eleven locked A/B findings/RH-001–010 remain delegated and target-room locality barrier persists. No raw archive re-mining or cursor advance.
- MAIN Anthos reader commit `76ee43c612e7001bb5ec12867ec58211a3410617` passed exact-master production workflow `48430404786`, including live-commit confirmation.
- WIKI Anthos reader commit `6b51a6270871867d904260012c61c16d96e2eb77` passed Astro build `48430419832`. Preview run `48430419994` was cancelled at deploy; cancelled deploy job was rerun as `148788437023` and remained in progress at report time. No preview/production deployment claim yet.
- No reader paths changed in this continuation; no miner branch merged; no consumed SHA advanced.

## 2026-12-09 19:28 PST — BACKROOM parity / anti-starvation continuation

- Full miner branch-name census remains 30 refs (26 slash-style, 4 hyphen-style); no new branch names were returned. Exact tip SHAs were not refreshed; no cursor changes were inferred from branch names alone.
- BACKROOM root checkpoint, root site-candidates, and root findings were read directly from `archive-miner/backroom-deals-2026-08-24`. The latest text-safe named candidates checked here are already represented on MAIN/WIKI: Panda/Eos WALTZ, Candy WINTER, Anthos STALKER mechanics, Anayss Battle Dress Code, and Vokunteer. No duplicate prose or reader edit.
- Anti-starvation: Club-Only 2021–2026 checkpoint and cumulative site-candidates read directly from `archive-miner/club-only-2021-2026-hourly`. Eleven locked A/B findings and RH-001–010 remain delegated; target-room retrieval locality remains the blocker. No raw archive re-mining.
- Publication debt: no safe unrepresented reader item was identified in this reviewed BACKROOM slice. Remaining dependencies are the full null-baseline intake-only merge-base reconciliation, per-candidate waiting/integrated/blocked inventory, inaccessible `6 war room.zip` backing bytes for War Room 2022–2023, exact-media holds, and withheld Officers Only material. Accepted A/B remainder remains unknown/not certified/not zero; 57/60 is not an exhaustion count.
- MAIN integration report: `archive-intake/integration-reports/2026-12-09T1928Z-run11-backroom-status.md`, commit `b27b0e293647e0da315e1c76ad65b24826bbbe54`.
- No MAIN or WIKI reader files changed; no reader build/deployment is claimed. BACKROOM remains `last_consumed_sha: null`, `review_overdue`; no miner branch merged and no consumed SHA advanced.


## 2026-12-10 04:28Z — BACKROOM Sewer Ten cross-surface repair

- Read the BACKROOM root checkpoint and cumulative site-candidates directly on `archive-miner/backroom-deals-2026-08-24`. Candidate `The Sewer Ten Morning`; receipts `799298612009369620`, `799298708260519976`, `799299656525938708`, `799299686207848509`, `799299808409288745`, `799302512766746625`, `799305288981151744`, `799305510452461588`, `799305737062187029`, `799306348461293589`, `799306447850045502`, `799306744500584518`.
- MAIN already carries the full scene in `src/content/people/mugen.md`; no duplicate. WIKI had no Sewer Ten / Alabamour text in the current Mugen narrative or dossier. Folded the scene into existing section `The Boss is probably asleep right now` in `src/data/character-biographies-mugen.ts`, commit `2360725d64ce403469601299d1c29ae6cb83f309`; post-write fetch verified exact phrase.
- Build `48472284151` and preview deployment `48472284190` were in progress at report time. Preview is not production; no production deployment claimed.
- Full miner branch-name census: 30 refs (26 slash, 4 hyphen), no new names; exact heads not refreshed across all refs. BACKROOM remains null-baseline / review_overdue; no consumed SHA advanced. Club-Only 2021–2026 checkpoint rechecked for anti-starvation; eleven locked A/B findings and RH-001–010 remain with separate integrator; retrieval-locality barrier persists.
- Accepted A/B remainder remains unknown/not certified/not zero. Media/source holds and withheld Officers Only material remain blocked. No miner branch merged.


## Verification follow-up — 2026-12-10 04:30Z

- WIKI reader commit `2360725d64ce403469601299d1c29ae6cb83f309` passed Astro build `48472284151` (success). Preview workflow `48472284190` was queued behind subsequent branch activity; no preview completion or production deployment is claimed.
- WIKI ledger-only descendant `5021ced3bc28715c7fb008349d7ae83a2c8bffd9` build `48472353504` is still in progress and preview `48472353521` is pending. These runs include integration-ledger text only, not a change to the reader paragraph.
- MAIN latest production workflow remains successful at reader commit `76ee43c612e7001bb5ec12867ec58211a3410617` (run `48430404786`); this run made no MAIN reader edit and did not trigger a new production deployment.


## 2026-12-10 05:04Z — Photo Submissions assigned-family no-gap review

- Reviewed the current `archive-miner-photo-submissions-2021` checkpoint and candidate handoffs directly at HEAD `d45d441feca0110e9495f49b13df9666982bb45c`; no miner delta.
- Cross-surface check: HamitteY's Flowers entry chronology (Lobby `800632681950871552`, Mugen welcome `800632847504769055`, Flowers `819966871330750494`) is already in MAIN `src/content/people/hamittey.md` and WIKI HamitteY narrative/Cast. The early-repeat cohort is already represented: LEXI `798420339910377504`; Laila `800197411184050256` / `800197418440327239`; Miihi `769955396320231434` / `769955774154801173` / `769955847752777728`. No duplicate reader prose or new Episode was warranted.
- Inventory remains 28 named candidate files / 34 cumulative headings: 0 unrepresented text-safe file-level A/B; 2 aggregate handoffs open; 3 source/provenance-blocked; 1 superseded. Accepted A/B remainder remains unknown/not certified/not zero. Do not mark the Photo family exhausted; retain review-overdue/waiting state.
- Source blockers remain: winner-to-poster bridge `795646309440815114`; missing reply parents `835940038549569627` and `872535327926009928`; inaccessible original media `835598011547516950` / `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel visibility and unsupported MADE BY / CAPTURED BY / FEATURING credits.
- No WIKI reader path changed. Current WIKI `main` commit `0c5a0d1d4165f1caad699b3074db6f28af144a82` passed Astro build run `48472411697` and preview deployment run `48472411669`; both succeeded. This report-only update is not a reader publication and does not claim a new production deploy.


## 2026-12-10 21:27Z — BACKROOM Sewer Ten verification follow-up

- Rechecked the WIKI Mugen narrative source at current `main` and confirmed the existing section `The Boss is probably asleep right now` contains the Sewer Ten / DumberLords / Alabamour / 7:58 winner-announcement fold. No duplicate prose or new Episode was added.
- Source remains `archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates.md`, candidate `The Sewer Ten Morning`; receipts `799298612009369620`, `799298708260519976`, `799299656525938708`, `799299686207848509`, `799299808409288745`, `799302512766746625`, `799305288981151744`, `799305510452461588`, `799305737062187029`, `799306348461293589`, `799306447850045502`, `799306744500584518`.
- WIKI reader commit `2360725d64ce403469601299d1c29ae6cb83f309` passed Astro build `48472284151`. Its descendant ledger commit `0c5a0d1d4165f1caad699b3074db6f28af144a82` passed build `48472411697` and preview deployment `48472411669`; all three preview workflow jobs (build/deploy/report) succeeded. This is a preview deployment, **not production verification**. Live WIKI route could not be fetched by the available web verifier; keep production status unverified.
- MAIN Mugen reader already contains the scene; no MAIN reader change. Latest confirmed MAIN production reader commit remains `76ee43c612e7001bb5ec12867ec58211a3410617`, run `48430404786` SUCCESS; this run made no MAIN reader edit.
- BACKROOM remains `last_consumed_sha: null`, `review_overdue`. Full one-time intake-only baseline reconciliation is not complete. Compare from `master` to miner reports 396 commits ahead / 11,400 behind, merge-base `e9d739eeca2bff747c95e3caed707aff40dc25fd`; returned changed-file listing is capped, so it is not a complete delta inventory. Do not advance consumption.
- Anti-starvation: re-read the Club-Only 2021–2026 checkpoint directly on its miner branch; eleven A/B locks and RH-001–010 remain delegated to the other integrator, with the target-room retrieval-locality barrier unchanged. Re-read All Characters HR checkpoint: Run109 remains a 100/100 exhaustion claim at its archive boundary; manifest 90/100 discrepancy remains unresolved. No raw archives re-mined and no public changes on these branches.
- Full branch-name census remains 30 miner refs (26 `archive-miner/*`, 4 `archive-miner-*`), no new names. Exact tips were last refreshed in the 2026-12-10 05:04Z census; this run's branch-search endpoint returned names only, so no `last_seen_sha` values or consumed cursors were advanced.
- BACKROOM backlog is not exhausted: three exact-media holds, separate Pass36 `IMG_8410.png` hold, unavailable `6 war room.zip` backing bytes for War Room 2022–2023, and withheld Officers Only Pass53/55/56 material remain blocked/withheld. Accepted A/B remainder remains unknown, not zero.


## UL Integrator Run 11 — 2026-12-09 — August Reunion + Main HQ parity recheck

- Refreshed the full MAIN miner census: 138 repository branches across two pages; 30 matching miner refs (26 slash-style, 4 hyphen-style); all 30 exact heads match the persistent `last_seen_sha` inventory. No new or advanced miner refs. MAIN census/state commit: `13fdecc2deb30617ff4d6fbe3c5193e85aad8d5b`.
- Read the August Reunion branch checkpoint first, then Run28 overlay, cumulative site-candidates and integration-state directly at `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`. Compared all six base candidate families with the MAIN publication ledger and WIKI integration ledger. Existing reader ownership is recorded for Snow middle mutations, MariaMoon, Key/Wall throwback, breaststroke (WIKI Cast fold; MAIN culture material already owned), and Tae search-crash. No duplicate Cast prose or new Episode warranted.
- Read Main HQ checkpoint, cumulative site-candidates and integration-state directly at `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`. Fifteen of sixteen base headings have reader owners; Gabu Health Mafia remains receipt/speaker-chain blocked because exact message IDs and raw HQ ZIP/transcript are unavailable. The 47 file-level handoffs are not treated as 47 independent candidate counts; accepted A/B remainder is not certified as zero.
- No reader-facing files changed on WIKI in this run. No safe unrepresented text candidate was found in the reviewed assigned-family inventory. MAIN Snow/Tae/etc. reader records already exist; WIKI has its distinct Cast/Episode treatments. No miner consumed SHA advanced; no miner branch merged.
- Holds: August aggregate 25/27 vs 26/27 discrepancy and uninspected visual/source-lineage material; Main HQ Gabu exact-receipt/speaker-chain dependency. Both publication families remain open.
- WIKI branch at review: `495396e07abd3e6d2358425dde0d5360cc2854aa`. This report is a parity/no-duplicate record only; it does not claim a new WIKI build or production deployment.


## 2026-12-10 09:27Z — BACKROOM cumulative candidate parity audit (Automation turn 11)

- Re-read latest MAIN master and WIKI main before the audit; current refs at start: MAIN `39b2192083bdb153a9325c0d24d7d2fd13f5f888`, WIKI `ed8310e72568fbfd4de6afc8084a002f2b2681cd`.
- Full miner census: 30 exact refs from `git/matching-refs/heads/archive-miner` (26 slash-style, 4 hyphen-style); all 30 exact SHAs match tracked `last_seen_sha`; no newly discovered, missing, or advanced refs. The two branch-search families were also checked; total repository branch count remains 138.
- Assigned source: `archive-miner/backroom-deals-2026-08-24`, HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`. Read root checkpoint, cumulative `site-candidates.md`, and Pass61 checkpoint/findings/receipts/candidates directly on that branch.
- Reconciled the cumulative text-safe Pass1/2 candidates against current MAIN and WIKI owners: Roach, Sewer Ten Morning, Vokunteer, STALKER mechanic, Phantom tutoring, Snow JAG Chargebook, Anayss Battle Dress Code, Spank Mugs Booty, Photoshoot Bot Servants, Speeling Bee/Alabama chronology corrections, plus Pass61 Panda/Eos WALTZ and Candy WINTER. Every checked candidate is already represented on its appropriate reader surface; no duplicate or new Episode was warranted. This audit is specifically a no-gap finding, not a claim that all BACKROOM passes are exhausted.
- No reader paths changed. Exact-media holds remain (Panda/Eos and Candy images uninspected; STALKER pooled identity/media bridge; Pass36 `IMG_8410.png`), War Room 2022–2023 `6 war room.zip` backing bytes remain inaccessible, and Officers Only Pass53/55/56 remains withheld. Three of 60 file handoffs remain source/media-held; accepted A/B remainder remains unknown/not certified/not zero.
- MAIN/WIKI are complementary: MAIN already carries person-first Mugen/Ansun/Anayss/Snow material and lore pages; WIKI carries its own Cast/Episode treatments, including the Sewer Ten Cast fold and Phantom Cast repair. No identical prose was copied.
- BACKROOM remains `last_consumed_sha: null`, `review_overdue`: complete intake-only merge-base reconciliation is not done. No miner branch merged. No reader build/deployment is claimed because there were no reader edits.
- Anti-starvation checkpoint: Club-Only 2021–2026 remains at HEAD/consumed SHA `e45fb11c9239e236231bb65645dfd0285bc0078b`; eleven locked A/B findings and RH-001–010 remain delegated with target-room retrieval-locality barrier. No raw archive re-mining or cursor change.


## 2026-12-10 01:55 PST — Automation turn 11 Photo Submissions review

- Assigned Photo miner branch `archive-miner-photo-submissions-2021` reviewed directly at `d45d441feca0110e9495f49b13df9666982bb45c`; checkpoint, both cumulative candidate handoffs, manifest, integration-state, open questions, 2026-08-27 handoff, and people addendum read. No miner delta.
- 30 miner branch names enumerated (26 slash-style, 4 hyphen-style); all 30 names have tracked entries. Branch-name search does not return exact tip SHAs, so no `last_seen_sha` values were refreshed in this run.
- Photo inventory remains 28 named files / 34 headings: 16 reader-covered, 14 workflow-verified, 3 source/provenance-blocked, 1 superseded; 0 unrepresented text-safe A/B; 2 aggregate handoffs open; accepted A/B remainder unknown/not certified/not zero. LEXI, Laila, Miihi, and HamitteY treatments were spot-checked against MAIN/WIKI owners; no duplicate prose or new Episode.
- No reader paths changed on WIKI. No WIKI build or production deploy was triggered. This ledger entry is not a reader publication.
- Holds remain: winner/poster bridge `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; inaccessible originals `835598011547016950` / `850373606083919892`; Type-X `897041554089332737`; Mërcy identity/context `907472763281887304`; event visibility and unsupported media credits.
- Anti-starvation: Club-Only 2021–2026 checkpoint and cumulative candidates read directly at HEAD `e45fb11c9239e236231bb65645dfd0285bc0078b`; eleven A/B locks and RH-001–010 remain delegated; no raw re-mining or cursor movement.
- MAIN report: `archive-intake/integration-reports/2026-12-10T0155PST-run11-photo-submissions.md`; MAIN report commit `8426dfd85677d812fcf9e55cec732068c4c8a584`.

- Additional anti-starvation: BACKROOM checkpoint/root candidate handoffs were read directly on `archive-miner/backroom-deals-2026-08-24`. Pass1/2 candidates already have reader owners; War Room 2022–2023 transcript backing bytes remain unavailable and null-baseline intake-only reconciliation is incomplete. BACKROOM stays `review_overdue` / `last_consumed_sha: null`; no cursor advance.
- Updated MAIN run report commit: `4bce6b734c6750f6008e291625f414ef550d991c`; MAIN branch-state follow-up commit: `e197382caa595d11338b501c84c5a12a7b90def7`.


## 2026-12-10 02:27 PST — BACKROOM Pass61 candidate verification

- Full exact-ref census refreshed: 30 miner refs (26 slash-style, 4 hyphen-style); missing tracked refs 0; advanced tips 0.
- BACKROOM reviewed directly at 9c143a7c146af4fc90de4b258bee1c848a2818a0: manifest, root checkpoint, cumulative site-candidates, and Pass61 checkpoint/findings/receipts/people/site-candidates. Noted stale root checkpoint says Pass12 while manifest and numbered overlays extend through Pass61; root checkpoint is not a valid saturation/consumption signal.
- Pass61 Panda/Eos WALTZ (`864701966230880266`) already exists in MAIN `src/content/people/panda.md` and WIKI `src/data/character-biographies-panda.ts`; Candy arrival reassurance and WINTER (`919512145027301406`) already exist in MAIN `src/content/people/candy.md` and WIKI `src/data/character-biographies-candy.ts` plus dossier snapshot. These are integrated-existing, not new publication debt. No duplicate reader copy.
- War Room 2022–2023 remains source-blocked because raw `6 war room.zip` backing bytes are unavailable; re-upload is the reopen trigger. Officers Only material remains withheld. Pass61 attachments remain uninspected; no image interpretation or credits.
- No reader files changed on either surface; therefore no reader build or production deployment is claimed. BACKROOM remains `review_overdue`, `last_consumed_sha: null`; do not advance until full null-baseline intake-only merge-base review and accepted-candidate inventory reconciliation are complete.
- MAIN/WIKI are complementary; existing prose is not mirrored. No miner branch merged.

## 2026-12-10 — August Reunion: Oyasumi / Mugen relationship beat

- Source: `archive-miner/aug-2026-living-ensemble-hourly` → `archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/hourly-2026-08-26-run14-site-candidates.md#Oyasumi`; receipt R14-01, current Wall resurfacing message `1536968281473294357`.
- Integrated into WIKI Cast narrative: `src/data/character-biographies-mugen.ts`. The paragraph records Oyasumi's `Stfu I'm typing` and Mugs's `aww true luv` four visible minutes later as a relationship-specific example of Mugen translating bluntness into affection.
- MAIN comparison: `src/content/people/mugen.md` already contains its own character-story treatment; no MAIN change or duplicate prose.
- WIKI commit: `a2c71e2627db8d77461aa6b95c3b3197e97e58f4`. Astro build run `48526673979` succeeded. GitHub Pages deployment run `48526674135` succeeded; build and deploy jobs `149083116874` / `149083433868` succeeded; deployed commit is the exact WIKI commit above.
- Provenance boundary: Mugen POSTED the 2026 resurfacing. Original screenshot date, original channel and CAPTURED BY remain unresolved. No romance or closeness-ranking claim.
- Reunion inventory remains open; this one integration does not consume the full candidate family.


## 2026-12-10 03:59 PST — Photo Submissions assigned-family parity

- Full MAIN branch census refreshed: 138 refs / 30 miner refs (26 slash, 4 hyphen); all exact tips match tracked entries, no missing/new/advanced refs.
- Photo Submissions checkpoint, hourly checkpoint, cumulative hourly site-candidates, integration-state and 2026-08-27 handoff reviewed directly on the miner branch at d45d441feca0110e9495f49b13df9666982bb45c. Grimlee's four-round WALTZ/DUSK TIL DAWN/POPSTAR/WINTER read is already present as a person-first MAIN biography (`src/content/people/grimlee.md`) and distinct WIKI Cast narrative (`src/data/character-biographies-grimlee.ts`). No duplicate prose.
- Current classified inventory remains 0 unrepresented text-safe file-level A/B; 2 aggregate handoffs open; 3 source/provenance-blocked; 1 superseded; accepted A/B remainder unknown/not certified/not zero. Holds: winner→poster 795646309440815114; reply parents 835940038549569627 / 872535327926009928; inaccessible originals 835598011547516950 / 850373606083919892; Type-X 897041554089332737; Mërcy 907472763281887304; event visibility and unsupported media credits.
- Club-Only 2021–2026 checkpoint rechecked for anti-starvation; eleven A/B findings and RH-001–010 remain delegated, retrieval-locality barrier persists. BACKROOM remains null-baseline/review_overdue; full intake-only reconciliation incomplete.
- No reader paths changed; no reader build/deployment claimed. No miner branch merged; no consumed SHA advanced. Photo family remains open, not exhausted.

## 2026-12-10 04:38 PST — August Reunion + Main HQ assigned-family review

- MAIN full branch census: 138 refs / 30 miner refs (26 slash, 4 hyphen); all tracked heads exact, no newly discovered or advanced branches.
- Directly reviewed August Reunion checkpoint, Run-28 overlay, cumulative site-candidates and Run-28 candidate/receipt handoffs; Main HQ checkpoint, cumulative site-candidate index and 2026-10-30 candidate delta.
- MAIN Snow biography received one person-level PETTY CRIMES callback: Zoshaa's 2020-11-04 'Throwback to snows emo, raining nude bush hours', with Illien/Gilli laughter. Source receipt 773641063256424498 plus replies 773641924220813332 / 773641947466039316. MAIN commit b2bd7c0b70d9e5539ce65114315a2756510aaaf3; production workflow 48547307107 was still running at report time.
- No WIKI reader edit: current Snow Cast narrative already covers the Old Man progression and self-filing loophole; this callback is a small biography-side detail, not a distinct Episode. WIKI build/deploy not run.
- Momo Run-28 prehistory, Yelik, MariaMoon, Key/Woohyuk, Tae search crash, Anayss coffee, Noether/Hami hamcito, Rummy BLING/stink-off, and Kaede return were parity-checked and already represented; no duplicate copy.
- All-Characters HR checkpoint re-read as anti-starvation work: 100/100 non-Mugen HR quarries marked exhausted at current archive boundary. Checkpoint-only review is not full null-baseline reconciliation; consumed SHA remains null and branch remains overdue.
- No miner consumed SHA advanced; August family remains open, not exhausted. MAIN census state refreshed in ff2ff3150c15219865b0929c55a7ba10f6df0be4. No miner branches merged.

- Final MAIN verification: production run 48547307107 succeeded for exact commit b2bd7c0b70d9e5539ce65114315a2756510aaaf3; source/dist checks passed and the live production marker matched. MAIN report: archive-intake/integration-reports/2026-12-10T0438PST-run12-aug-mainhq.md. August Reunion family remains open; no WIKI reader build/deploy was needed.


## 2026-12-10 05:58 PST — Photo Submissions assigned-family no-gap review (Automation turn 11)

- Re-read current MAIN `master` and WIKI `main` before review. Full MAIN branch census: 138 repository branches across two pages; 30 miner refs (26 slash-style, 4 hyphen-style). All 30 exact tips match tracked `last_seen_sha`; no new, missing, or advanced refs.
- Assigned source reviewed directly on `archive-miner-photo-submissions-2021` at HEAD `d45d441feca0110e9495f49b13df9666982bb45c`: checkpoint first, then cumulative candidate handoffs and integration state. HEAD equals last consumed; no miner delta.
- Compared all 28 named candidate files / 34 cumulative headings against MAIN's person/event ownership and WIKI's Cast/dossier/Episode ownership and ledgers. Disposition remains 16 reader-covered, 14 workflow-verified, 3 source/provenance-blocked, 1 superseded; zero actionable text-safe file-level A/B candidates. Two aggregate handoffs remain open; accepted A/B remainder remains unknown/not certified/not zero.
- Exact holds: winner→poster bridge `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; uninspected originals `835598011547516950` / `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits.
- No reader paths changed on either surface. No safe publication was available: the next text-safe material is already represented, while the remaining items require source objects, media inspection, or provenance/visibility resolution. Do not invent credits or close the aggregate handoffs. Photo consumed SHA remains unchanged.
- Anti-starvation: Club-Only 2021–2026 checkpoint re-read directly on its miner branch; eleven locked A/B findings and RH-001–010 remain delegated with the documented target-room retrieval-locality barrier. No raw archive re-mining or cursor change.


## 2026-12-10 06:27 PST — BACKROOM Pass61 parity + Club-Only anti-starvation

- MAIN branch census names re-enumerated: 138 total refs / 30 miner refs (26 slash-style, 4 hyphen-style); no new/missing branch names. Exact tip list retained from the prior 05:58 exact-head census; this pass did not independently refresh all 30 exact commit SHAs.
- BACKROOM branch `archive-miner/backroom-deals-2026-08-24` reviewed directly at known HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0`: checkpoint first, then manifest, Pass61 site-candidates/findings/receipts/rabbit-holes and definitive miner instructions. Panda/Eos WALTZ receipt `864701966230880266` and Candy Lobby→WINTER receipt `919512145027301406` are already represented on MAIN and WIKI. No duplicate reader prose.
- Remaining known blockers: three exact-media holds (Cen NightLife/SCARY; Celeana trigger; Tae roach screenshot), separate Pass36 `IMG_8410.png`, unavailable raw `6 war room.zip` backing (re-upload required), and Officers Only Pass53/55/56 withheld. No safe missing text candidate certified in this slice. Candidate inventory remains open; accepted A/B remainder is not certified/unknown.
- BACKROOM `last_consumed_sha` remains null; full null-baseline intake-only merge-base reconciliation is incomplete. No reader paths changed, so no reader build/deploy is claimed.
- Anti-starvation: Club-Only 2021–2026 checkpoint re-read directly; eleven locked A/B findings and RH-001–010 unchanged; target-room retrieval-locality barrier persists. Separate publication owner retains this family; no cursor movement.
- MAIN branch-state metadata commit: `7aa96b45f78b84c3bafaa49e7b86b7c177c6bc0f`. WIKI reader unchanged; this entry records parity/review only.


## 2026-12-10 — August Reunion + Main HQ cross-surface parity (Automation turn 11)

- MAIN Snow self-shaming / Wall self-filing behavior was missing from the current MAIN person page and has been folded into `src/content/people/snow.md` as one continuous behavior pattern. Source: Main HQ `site-candidates.md#Snow — the self-shaming loophole`; receipts `771866252250578945`, `814343511250829352`, `890297461095141456`, `890297467734724608`, `890297649884966923`.
- WIKI `src/data/character-biographies-snow.ts` already contains this same arc in its Cast narrative; no WIKI reader edit was warranted and no prose was mirrored.
- MAIN reader commit: `4383c60b5050e64f86eb573c9a1399fcc3f75fb0`. No commit-associated workflow run was returned and the Cloudflare live page could not be fetched by the available verifier. MAIN publication remains pending_verification; no deployment claim.
- August base and Run-28 candidate checks found no new duplicate-worthy reader gap in the checked items. Main HQ Anayss coffee and Rummy BL/stink-off treatments are already on MAIN; Gabu Health Mafia remains receipt/speaker-chain blocked and Mugen/Sye Plutonian remains exact-message-ID blocked.
- No WIKI reader files changed; no WIKI build/deployment was triggered. Both assigned families remain open; no miner consumed SHA advanced. Full report is in MAIN at `archive-intake/integration-reports/2026-12-10T0638PST-run11-aug-mainhq.md`.


## 2026-12-10 06:59 PST — Photo Submissions assigned-family no-gap review (Automation turn 11)

- MAIN branch census completed across both branch-list pages: 138 total refs, 30 miner refs (26 slash-style / 4 hyphen-style). All 30 exact tips compared with and refreshed in MAIN `archive-intake/INTEGRATOR_BRANCH_STATE.json`; no new/missing/advanced refs. Census commit: `7da8ee9e431b8977f301bd96da40be9a90ee3404`.
- Assigned Photo miner `archive-miner-photo-submissions-2021` reviewed directly at HEAD/last_consumed `d45d441feca0110e9495f49b13df9666982bb45c`, checkpoint first, then cumulative candidates and integration-state. Quarry remains exhausted at current archive boundary. The classified 28 named files / 34 headings remain: 16 reader-covered, 14 workflow-verified, 3 source/provenance-blocked, 1 superseded; zero actionable text-safe file-level A/B; two aggregate handoffs remain open; accepted A/B remainder unknown/not certified/not zero.
- Source holds unchanged: winner→poster `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; uninspected originals `835598011547516950` / `850373606083919892`; Type-X context `897041554089332737`; Mërcy identity/context `907472763281887304`; event-channel audience/visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits. No safe reader publication was available; no reader path changed and no Photo consumed SHA advanced. Family remains open/review_overdue, not exhausted.
- MAIN's previously pending Snow biography publication commit `4383c60b5050e64f86eb573c9a1399fcc3f75fb0` now has successful exact-commit Cloudflare workflow `48570521454` (job conclusion: success). This resolves the workflow verification state; no independent live-page fetch was available, so no separate live HTML inspection is claimed.
- No WIKI reader path changed; no WIKI build/deploy was triggered. No miner branch merged.


## 2026-12-10 — August Reunion + Main HQ cross-surface disposition

- MAIN received a narrowly scoped person-first Snow biography addition in `src/content/people/snow.md` (commit `6bb023c022e4e798c6af55d35d061e274114b4bb`): Ansun's August 2020 Facebook-meme-aesthetic roast and Snow's `FINE`, folded into the existing Old Man Snow arc. Receipts: `748575587022536726`, `748575666202476615`, `748575770275741727`.
- WIKI intentionally unchanged: existing Snow Cast dossier owns the broader age/Wall arc; this brief prehistory is best retained in MAIN's biography and does not justify a new Episode. No WIKI build/deploy claimed.
- MAIN commit workflow lookup returned no run and live page verification was inaccessible; MAIN candidate remains pending_verification. No deployment claim. No miner consumed SHA advanced; both assigned families remain open.


## 2026-12-10 10:31 PST — BACKROOM Pass 58/60/61 parity check

- Compared the assigned BACKROOM slice against WIKI's structured Cast/Episode surface. No new WIKI reader change was justified: Panda/Eos WALTZ and Candy WINTER treatments are already present; Ephxs, Reiinnaa, and BobaReii remain MAIN person-page owners; Pass 58's Akariel↔Zyrcant join is blocked by hard user-confirmed identity canon and must not be imported into WIKI.
- Source holds remain: Photoshoot media uninspected; War Room 2022–2023 raw `6 war room.zip` backing unavailable; Officers Only material withheld. No provenance fields inferred.
- WIKI `main` reader paths unchanged; no WIKI build or production deployment triggered. MAIN's audit report: `archive-intake/integration-reports/2026-12-10T1031PST-run11-backroom-parity.md`.
- No BACKROOM consumed-SHA advance: full null-baseline intake-only merge-base reconciliation remains incomplete. No miner branch merged.


## 2026-12-10 12:34 PST — BACKROOM parity + MAIN verification repair

- MAIN's Pass56 Yassr / Club Clash person-biography candidate (receipt `1306293049982455870`, reader `src/content/people/yassr.md`, final commit `651b206d152945c7a5bf8aa6deb06a8b9386d7ee`) is now verified: Cloudflare workflow [47987436528](https://github.com/bossmugen/underlords/actions/runs/47987436528) and its exact-live-commit confirmation step succeeded. This closes the earlier pending_verification item.
- Yassr is intentionally MAIN-only: a small operational handoff in a person biography, not a standalone structured WIKI Episode. No WIKI reader path changed or build/deploy triggered.
- BACKROOM Pass61 comparison found Panda/Eos WALTZ receipt `864701966230880266` and Candy Lobby/WINTER receipt `919512145027301406` already represented in their distinct MAIN biographies and WIKI Cast narratives. No duplicate copy.
- No BACKROOM reader change in this pass. Null-baseline intake-only merge-base reconciliation remains incomplete; BACKROOM is still review_overdue and last_consumed_sha remains null. War Room raw ZIP and uninspected media remain source-held; Officers Only material remains withheld.
- MAIN report: `archive-intake/integration-reports/2026-12-10T1234PST-run11-backroom-verification.md`. No miner branch merged and no consumed SHA advanced.


## 2026-12-10 13:37 PST — August Reunion + Main HQ parity

- MAIN's Eos biography now names the August 2026 reunion callback to the 2021 corpse-language scene: WolfPhenix's `de corpses are aliiive` and Rummy's `Reanimate the whole server fr`. MAIN commit `6ca7123400479af3736ddc2766caf36bbbb28482`; its exact push workflow had not appeared at first lookup, so publication remains pending verification.
- WIKI intentionally unchanged: this is a small person-biography connective beat, not a new Episode. No duplicate Cast prose, build, or deployment.
- The existing WIKI Momo biography already contains Anansa / Fire Legacy prehistory; no duplicate. Snow's self-shaming and Fountain-of-Youth material are also already present in the WIKI Snow Cast narrative.
- MAIN report: `archive-intake/integration-reports/2026-12-10T1337PST-run11-aug-mainhq.md`. No miner branch merged; no miner consumed SHA advanced.

- Verification follow-up: MAIN workflow [48653765217](https://github.com/bossmugen/underlords/actions/runs/48653765217) succeeded for exact commit `6ca7123400479af3736ddc2766caf36bbbb28482`; the workflow's combined build/deploy/live-commit confirmation step and final job both concluded success. MAIN candidate is now `integrated_verified`. WIKI remains intentionally unchanged; no WIKI reader build/deploy.


## 2026-12-10 14:31 PST — BACKROOM parity + MAIN verification follow-up

- Fresh branch-name census found 30 miner refs (26 slash-style / 4 hyphen-style), all already represented in MAIN branch state. Exact tip SHAs were not refreshed in this pass; prior 12:34 PST exact-head snapshot retained.
- BACKROOM Pass 61 Panda/Eos WALTZ and Candy WINTER candidates are already covered on both surfaces. Pass 60 Ephxs, Reiinnaa and BobaReii cards are present on MAIN. Mugen Phantom/Sewer Ten/Vokunteer and Snow JAG person-story material are also already present on MAIN; no duplicate copy.
- Two previously pending MAIN Snow biography deployments now verified: commits `4383c60b5050e64f86eb573c9a1399fcc3f75fb0` / workflow `48570521454`, and `6bb023c022e4e798c6af55d35d061e274114b4bb` / workflow `48583258545`. Both exact-master deploy/live-commit confirmation steps succeeded.
- No WIKI reader change or build/deploy. No BACKROOM consumed-SHA advance: null-baseline intake-only merge-base reconciliation remains incomplete; family remains open, not exhausted. War Room raw ZIP, uninspected Photoshoot media and Officers Only withheld material remain blocked.


## 2026-12-10 14:31 PST — Club-Only anti-starvation continuation

- Re-read the Club-Only 2021–2026 controlling checkpoint directly on its miner branch. Eleven A/B findings and RH-001–010 remain locked; later target-room retrieval locality still blocks fresh verification. No raw archive re-mining, no reader edit, no cursor movement. This family remains delegated to its separate publication owner.


## 2026-12-10 17:38 PST — August Reunion + Main HQ parity review

- MAIN full census: 138 branches / 30 miner refs (26 slash, 4 hyphen); all exact tips refreshed, 0 new/missing/advanced. MAIN state commits: census `6cfc1de6bc42558654f31a5f0fcb46b2a7e6767c`, review notes `fa9b5353d154422f810304bcb6a60c289196587f`.
- August Run28 and Main HQ cumulative handoffs were compared against current MAIN person/story owners and WIKI Cast/dossier/Episode owners. Named text-safe candidates checked were already represented; no duplicate WIKI prose or Episode was warranted. Gabu Health Mafia speaker chain and Mugen/Sye Plutonian exact receipt remain held; raw HQ ZIP unavailable; officers-only material withheld.
- Anti-starvation Club-Only checkpoint unchanged; Backroom Pass61 Panda/Eos and Candy candidates already represented, media uninspected, null-baseline review still open.
- WIKI `main` current head `4bc4506582fcb2e4ff7eb7ac7cac3ea1cc7260ae`; Build `48685912333` and Pages preview `48685912352` succeeded for exact head. No production Pages deployment is claimed. No WIKI reader files changed or new build triggered by this parity pass.
- No miner consumed SHA advanced; no miner branch merged. Assigned publication family remains open; no safe missing text candidate was certified in the reviewed slice.


## 2026-12-10 18:01 PST — Photo Submissions no-gap review + verification follow-up

- Completed the branch-name census across both slash-style pages and the hyphen-style query: 26 slash-style + 4 hyphen-style = 30 miner refs; second slash page exhausted, no new/missing names. Exact tip SHAs were not refreshed in this pass; the prior exact-head snapshot remains 17:38 PST. No claim of fresh SHA comparison.
- Re-read Photo Submissions `checkpoint.md` and `site-candidates.md` directly on `archive-miner-photo-submissions-2021` at HEAD `d45d441feca0110e9495f49b13df9666982bb45c`. Checkpoint explicitly says quarry exhausted at current archive boundary. Compared the current text-safe candidates to canonical MAIN/WIKI owners: no new A/B reader edit is justified. No duplicate prose.
- Current holds remain: winner→poster `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; inaccessible originals `835598011547516950` / `850373606083919892`; Type-X `897041554089332737`; Mërcy `907472763281887304`; event visibility and unsupported MADE BY / CAPTURED BY / FEATURING credits. Two aggregate handoffs remain open; 3 source/provenance-blocked, 1 superseded; accepted A/B remainder unknown/not certified/not zero. Family remains open, not exhausted.
- Anti-starvation: directly re-read Club-Only 2021–2026 controlling checkpoint at file blob `20fa13993ab326831d3131dc2049263a3b90692c`; eleven A/B findings and RH-001–010 remain locked, and the target-room retrieval-locality barrier remains. This is checkpoint continuation, not full accumulated-handoff reconciliation. BACKROOM Pass61 review is carried forward from 17:38 PST, not repeated at 18:01; its null-baseline reconciliation remains incomplete and `last_consumed_sha` stays null.
- Verification follow-up: WIKI commit `4bc4506582fcb2e4ff7eb7ac7cac3ea1cc7260ae` Build run `48685912333` and Preview run `48685912352` both completed successfully. MAIN Snow/Eos commits `4383c60b5050e64f86eb573c9a1399fcc3f75fb0`, `6bb023c022e4e798c6af55d35d061e274114b4bb`, and `6ca7123400479af3736ddc2766caf36bbbb28482` have successful production workflow runs `48570521454`, `48583258545`, and `48653765217`. These are verification follow-ups for existing reader commits, not new reader publication.
- No reader paths changed in this pass; no miner consumed SHA advanced; no miner branch merged. MAIN branch-state metadata and this WIKI ledger are bookkeeping only. No new WIKI production deployment is claimed from the preview run.


## 2026-12-10 18:36 PST — August Reunion + Main HQ assigned-family repair

- MAIN branch-name census exhausted: 138 repository refs / 30 miner refs (26 slash-style, 4 hyphen-style), no new/missing names. Exact tip refresh was not independently repeated; the 17:38 PST exact-head snapshot remains the reference.
- Directly reviewed August Reunion checkpoint + cumulative site candidates on `archive-miner/aug-2026-living-ensemble-hourly` and Main HQ checkpoint + cumulative candidates on `archive-miner/main-hq-hourly`. Both known HEADs still equal recorded consumed SHAs; no cursor movement.
- MAIN `src/content/people/snow.md` now folds the November 2020 Anayss/Snow naked-bush retelling into Snow's existing Old Man / Petty Crimes character arc. Receipts: Gilli `773639722797891624`, neffiegames `773639756390203404`, Zoshaa `773641063256424498`. MAIN commit `5b388346c689c619bddca0e8539011e86c6f1b88`; Cloudflare workflow [48699555129](https://github.com/bossmugen/underlords/actions/runs/48699555129) was still in progress at report time; publication remains pending verification.
- WIKI Snow dossier already contains the same scene in its own Cast narrative; no WIKI reader edit or duplicate prose was warranted.
- Main HQ remains open with 14/47 file-level handoffs; Gabu Health Mafia exact speaker/message chain and Mugen/Sye Plutonian exact message ID remain blocked. August aggregate inventory remains open at 27 file-level handoffs; central 25/27 vs branch 26/27 discrepancy and accepted A/B remainder unknown/not certified/not zero.
- Anti-starvation: All-Characters HR branch checkpoint read directly; 100/100 non-Mugen quarries exhausted at current archive boundary. This is checkpoint-only, not null-baseline reconciliation; branch remains review_overdue and no consumed SHA advanced.
- No miner branch merged. No WIKI build/deployment triggered.


- Verification follow-up: MAIN Snow biography commit `5b388346c689c619bddca0e8539011e86c6f1b88` completed Cloudflare production workflow [48699555129](https://github.com/bossmugen/underlords/actions/runs/48699555129) successfully. The exact live production marker matched. Built output verified 310 HTML pages / 10,652 internal hrefs, Club-Only systematic checks, archive images and historical-reader checks. The Snow naked-bush scene is now integrated and live on MAIN; WIKI remains unchanged because its Cast narrative already contains the scene.


## 2026-12-10 18:55 PST — Photo Submissions publication-debt continuation

- Recounted the complete miner branch-name census: 30 refs (26 slash-style, 4 hyphen-style), no newly discovered or missing names. The branch-name search did not expose commit SHAs, so this pass does not claim an exact 30-branch tip refresh; previous exact-tip snapshot remains 17:38 PST.
- Re-read the Photo Submissions checkpoint, both cumulative candidate handoffs, the 00:10 HamitteY and early-repeat candidate files, exhaustion handoff, and integration-state directly on archive-miner-photo-submissions-2021. All 28 named candidate files / 34 headings retain prior dispositions; no unrepresented text-safe A/B candidate was found. HamitteY, LEXI, Laila, and Miihi are already in MAIN and WIKI Cast/dossier owners. Lilly/Ten quiet-profile narrative already exists in src/data/character-biographies-photo-submissions-quiet-profiles.ts.
- Two aggregate handoffs remain open; three source/provenance-blocked items and one superseded item remain. Accepted A/B remainder is unknown, not zero. Holds: winner→poster 795646309440815114; missing reply parents 835940038549569627 / 872535327926009928; inaccessible originals 835598011547516950 / 850373606083919892; Type-X 897041554089332737; Mërcy 907472763281887304; event visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits.
- Anti-starvation: Club-Only 2021–2026 checkpoint, site-candidates and rabbit-holes re-read; eleven A/B locks and RH-001–010 unchanged, target-room retrieval-locality barrier persists. BACKROOM checkpoint re-read; raw 2022–2023 War Room ZIP unavailable, media uninspected, Officers Only withheld, null-baseline reconciliation incomplete.
- No WIKI reader path changed. The metadata-only ledger update triggered Build 48702750282 and Preview 48702750266; both were still in progress at the final check. No production deployment is claimed.
- No Photo or anti-starvation consumed SHA advanced. No miner branch merged. The family remains waiting, not exhausted.


## 2026-12-10 19:32 PST — August Reunion + Main HQ parity

- MAIN full census refreshed: 138 repository branches / 30 miner refs (26 slash, 4 hyphen), all exact heads match tracked `last_seen_sha`; 0 new/missing/advanced. No miner consumed SHA advanced.
- Reviewed assigned August and Main HQ checkpoints/cumulative candidates directly on their miner branches. Eos corpse genealogy, Anayss coffee routine, Kaede/Ren return, Rummy BLING exam and Momo Anansa/Fire Legacy are already represented in WIKI Cast/narrative owners; no duplicate copy or new Episode warranted.
- Main HQ Gabu Health Mafia remains blocked on missing exact message IDs/full speaker chain and inaccessible raw HQ ZIP/transcript; Mugen/Sye Plutonian exact carrier receipt remains absent. No public reader change. No WIKI build/Pages deployment triggered or claimed.
- Anti-starvation Club-Only 2021–2026 checkpoint re-read; target-room retrieval-locality barrier persists. No consumed SHA advanced; no miner branch merged. Assigned family remains open and accepted A/B remainder remains unknown/not certified/not zero.


## 2026-12-10 20:00 PST — Photo Submissions cross-surface parity + Club-Only anti-starvation

- Census: 138 repository branches; 30 miner refs (26 slash, 4 hyphen). All 30 exact tips match tracked `last_seen_sha`; no new, missing, or advanced refs.
- Photo branch `archive-miner-photo-submissions-2021` at `d45d441feca0110e9495f49b13df9666982bb45c`: checkpoint, cumulative site-candidates, and hourly site-candidates reviewed directly. Ren's recurring Example Photos maintenance is already synthesized on MAIN `src/content/people/ren.md`; WIKI `src/data/dossier-snapshots/ren.md` already records the Gilli/Ren repeat handoff. No duplicate reader copy. The classified inventory remains 28 named files / 34 headings; 0 unrepresented text-safe file-level A/B certified; 2 aggregate handoffs open; 3 source/provenance-blocked; 1 superseded; accepted A/B remainder unknown/not certified zero.
- Holds: winner→poster `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; inaccessible originals `835598011547516950` / `850373606083919892`; Type-X `897041554089332737`; Mërcy `907472763281887304`; event visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits. No inferred identity or media credits.
- Anti-starvation: Club-Only 2021–2026 checkpoint re-read at `e45fb11c9239e236231bb65645dfd0285bc0078b`; eleven A/B locks and RH-001–010 unchanged; target-room locality barrier persists.
- No reader paths changed, no build/deployment triggered, no miner merged, and no consumed SHA advanced. Photo family remains open, not exhausted. MAIN report: `archive-intake/integration-reports/2026-12-10T2000PST-run11-photo-submissions.md`.


## 2026-12-10 21:01 PST — Photo Submissions exact-candidate reconciliation

- Full MAIN branch census: 138 repository refs / 30 miner refs (26 slash-style, 4 hyphen-style); exact heads refreshed 30/30; no new, missing, or advanced miner tips.
- Photo Submissions branch `archive-miner-photo-submissions-2021` at `d45d441feca0110e9495f49b13df9666982bb45c`: checkpoint, cumulative site candidates, hourly candidates, and the two 2026-08-27 00:10 candidate files were checked directly. HamitteY, LEXI, Laila and Miihi entry/status chronology already appears in the corresponding MAIN person files and WIKI dossier snapshots. No duplicate reader copy.
- Club-Only 2021–2026 checkpoint re-read at `e45fb11c9239e236231bb65645dfd0285bc0078b`; eleven A/B locks and RH-001–010 remain; target-room retrieval-locality barrier persists. No raw archive re-mining.
- Backroom checkpoint and Pass 61 candidates checked. Panda/Eos WALTZ and Candy WINTER remain with their separate publication owner; no overlap with this assigned Photo family. Prior bot-servants publication remains recorded in the 19:32 report.
- Photo inventory remains 28/28 named candidate files and 34/34 headings dispositioned; two aggregate handoffs open, three source/provenance-blocked, one superseded; accepted A/B remainder unknown/not certified/not zero. Holds include winner→poster 795646309440815114, missing reply parents 835940038549569627 / 872535327926009928, inaccessible original media 835598011547516950 / 850373606083919892, Type-X 897041554089332737, Mërcy 907472763281887304, event visibility, and unsupported media credits.
- No reader files changed on either surface; no builds or deployments triggered; no production claim. No miner branch merged and no consumed SHA advanced. MAIN state/report commit is pending final verification; see `archive-intake/integration-reports/2026-12-10T2101PST-run11-photo-submissions.md`.


## 2026-12-10 22:02 PST — Photo Submissions publication-debt parity review

- Full MAIN branch census: 138 repository refs / 30 miner refs (26 slash-style, 4 hyphen-style); all exact miner heads refreshed; no new, missing, or advanced tips. Census persisted on MAIN.
- Photo branch `archive-miner-photo-submissions-2021` at `d45d441feca0110e9495f49b13df9666982bb45c`: checkpoint, cumulative candidate handoffs, both 2026-08-26/27 integrator handoffs, 2026-10-30 exhaustion handoff, integration-state and open questions reviewed directly. HEAD equals consumed SHA.
- Reconfirmed existing reader owners: Dec. 10, 2020 contest-planning chronology in MAIN Mugen; Jan. 4/6/9 contest-launch genealogy in MAIN Anthos and WIKI Anthos dossier; Han's tentative entry / probable retirement / Winter return in both; Grimlee's four-round repeat participation in both. Ren/Anthos recurring visual-maintenance and deadline scenes remain represented. No duplicate reader prose.
- Inventory remains 28 named candidate files / 34 cumulative headings previously dispositioned; 0 unrepresented text-safe file-level A/B certified; 2 aggregate handoffs remain open; 3 source/provenance-blocked; 1 superseded; accepted A/B remainder unknown / not certified / not zero. Mining exhaustion does not equal publication completion.
- Exact holds: winner→poster `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; inaccessible originals `835598011547516950` / `850373606083919892`; Type-X `897041554089332737`; Mërcy `907472763281887304`; event-channel audience/visibility; unsupported MADE BY / CAPTURED BY / FEATURING credits.
- Anti-starvation: All-Characters HR branch `archive-miner/all-characters-hr-20260828` at `c3286ce44de49c8bfc9c779da4f09ee353c5d5c3`; checkpoint, Run-109 findings and rabbit holes read. The checkpoint reports 100/100 canonical non-Mugen quarries exhausted at the current archive boundary. This remains a partial null-baseline continuation; consumed SHA stays null and status remains overdue.
- No WIKI reader paths changed. Latest WIKI main build `48717720540` and preview `48717720385` both succeeded for current main commit `09fb5cef2c0f1aff36b05b381bec489873e9a867`; this run did not create a new reader-content deployment. MAIN report: `archive-intake/integration-reports/2026-12-10T2202PST-run11-photo-submissions.md`.
- Photo remains waiting/open; do not advance its consumed SHA or close the family.


## 2026-12-10 22:34 PST — August Reunion + Main HQ assigned-family parity review

- MAIN full branch census refreshed: 138 repository refs; 30 miner refs (26 slash-style, 4 hyphen-style); exact tips refreshed 30/30; no new, missing, or advanced refs. Persistent census/report: `bossmugen/underlords` `archive-intake/integration-reports/2026-12-10T2234PST-run11-august-mainhq-assigned.md`.
- Direct branch review: August Reunion `archive-miner/aug-2026-living-ensemble-hourly` at `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b` (checkpoint, Run 28 overlay, cumulative site candidates, Run 28 candidate); Main HQ `archive-miner/main-hq-hourly` at `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c` (checkpoint, site candidates, quarry closure); anti-starvation Club-Only 2021–2026 checkpoint at `e45fb11c9239e236231bb65645dfd0285bc0078b`.
- Existing WIKI dossier/episode owners remain the right surface for structured cast and episode references. No unrepresented text-safe A/B candidate survived cross-surface comparison; no duplicate prose or new Episode was added. MAIN and WIKI reader paths unchanged.
- Main HQ remains 15/16 base candidates represented; Gabu Health Mafia is blocked on exact message IDs/full speaker chain and inaccessible raw HQ ZIP/transcript. August remains open at 27 file-level handoffs with 25/27 vs 26/27 inventory discrepancy; accepted A/B remainder unknown/not certified/not zero; aggregate/media/provenance holds remain.
- Latest WIKI current-main commit before this ledger note was `edb9037f568f9e560ff1c6c4062ca822840f3b26`; build run `48725528571` and preview run `48725528634` succeeded. These do not constitute a new production reader deployment. This pass made no reader change, triggered no reader build, and makes no production-deployment claim.
- No miner branch merged; no consumed SHA advanced. Club-Only remains review-overdue pending complete null-baseline intake reconciliation.

## 2026-12-10 23:39 PST — August Reunion + Main HQ bounded publication-debt review

- Full MAIN census: 138 refs / 30 miner refs (26 slash, 4 hyphen); exact HEADs refreshed 30/30; 0 new, missing, or advanced.
- Direct miner review: August Run28 checkpoint/overlay/findings/receipts/site candidates; Main HQ checkpoint/findings/site candidates; Club-Only 2021–2026 checkpoint and All-Characters HR Run109 checkpoint for anti-starvation.
- MAIN/WIKI candidate parity: Momo Anansa/Fire Legacy, Snow progression and naked-bush scene, Key/Woohyuk, Tae search crash, Eos corpse/reanimation, Anayss coffee, Kaede/Ren return, Rummy BLING, Noether returns/hamcito, Daya/Mugen, Oyasumi/Nelph/Yelik, Officer Country/RAJA Police already have canonical reader owners. No duplicate prose.
- No reader paths changed on either surface; no reader build or deployment triggered. This is a bounded no-gap review, not family exhaustion.
- Main HQ Gabu Health Mafia remains blocked on exact message IDs/full speaker chain and inaccessible raw HQ ZIP/transcript; Mugen/Sye Plutonian exact carrier receipt/attribution is absent. August exact media binaries remain inaccessible/uninspected; 25/27 vs 26/27 handoff discrepancy preserved, accepted A/B remainder unknown/not certified/not zero.
- No miner consumed SHA advanced. Club-Only remains review_overdue; All-Characters HR remains null-baseline/review_overdue after checkpoint-only Run109 exhaustion confirmation. No miner branch merged.


## 2026-12-11 00:38 PST — August Reunion + Main HQ assigned-family reader repair

- Added the Main HQ `Officer Country` running gag to the WIKI Ren dossier under `RUNNING GAGS`, using its structured/searchable role there rather than copying the MAIN biography prose. Source: `archive-intake/main-hq-2022-2026-tail-20260819/site-candidates.md`; receipts `957947080104611840`, `957947523253800970`, `957969068550397992`, `1005263354853589032`, `1041439204514725968`, `1041439492512415764`. Reader path: `src/data/dossier-snapshots/ren.md`. Commit: `c15ea2b84403341b47ba7b9a028e9f3867a55c3c`.
- Build workflow `48746734448` succeeded. GitHub Pages preview workflow `48746734517` built and deployed successfully. This is a preview deployment, not a claim of production Pages deployment.
- MAIN already contains the fuller Officer Country character treatment; no duplicate MAIN prose was added. August Reunion and Main HQ remain open: Gabu Health Mafia needs exact message IDs/full speaker chain and readable raw HQ transcript; August retains the 27-file inventory and 25/27 vs 26/27 discrepancy, with accepted A/B remainder unknown/not certified/not zero.
- No miner branch was merged and no consumed SHA advanced. The 30-name miner census was refreshed by both prefix searches; exact HEAD SHA refresh was not performed in this pass.


## Photo Submissions reconciliation — 2026-12-11

- Source branch: `archive-miner-photo-submissions-2021` at `d45d441feca0110e9495f49b13df9666982bb45c` (equal to recorded consumed SHA).
- Re-read `checkpoint.md`, `site-candidates.md`, `site-candidates-hourly.md`, and `integration-state.md` directly on the miner branch.
- Cross-checked the latest HamitteY, LEXI, Laila, and Miihi candidates against existing WIKI dossier/narrative owners; no duplicate copy added. Grimlee's four-round/caption-free arc already exists in `src/data/character-biographies-grimlee.ts`; DarkAsrai's Aizzy ferris-wheel scene is already represented on MAIN.
- Inventory remains 28 candidate files / 34 headings; 16 reader-covered, 14 workflow-verified, 3 source/provenance-blocked, 1 superseded, 2 aggregate handoffs open. Accepted A/B remainder remains unknown, not zero.
- No new WIKI reader change, build, or deployment in this pass. Do not mark the Photo Submissions family exhausted.
- Outstanding holds remain: winner→poster `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; inaccessible media `835598011547516950` / `850373606083919892`; Type-X `897041554089332737`; Mërcy `907472763281887304`; event visibility and maker/capturer/featured attribution.


### Verification follow-up — 2026-12-11

- WIKI build workflow run `48750713904` / #6466 succeeded.
- WIKI Pages preview workflow run `48750714111` / #6459 succeeded, including build, preview deploy, and report jobs. This was a preview deployment, not a claim of production Pages deployment.
- No WIKI reader content changed in this pass; the successful build validates the integration-ledger update only.


## 2026-12-11 01:28 PST — BACKROOM publication-debt / anti-starvation review

- Full branch-name census: 30 miner refs (26 slash-style, 4 hyphen-style), no new names. The persisted exact-head refresh remains the prior 01:00 PST 30/30 census; this run did not independently refresh exact commit SHAs.
- BACKROOM `archive-miner/backroom-deals-2026-08-24`: read root checkpoint first, then Pass 12 findings/receipts/site-candidates and Pass 55–61 candidate overlays directly on the miner branch. Pass 12 Ren/Anthos visual-reference work is already on MAIN Ren/Anthos and WIKI Ren/Anthos. Shimoko, Yoza/Qin-Mu, Akariel/Zyrcant, Nelph/Nelphie, Ephxs/Reiinnaa, Panda/Eos, and Candy already have reader owners. No duplicate prose.
- Pass 55 JAG privacy/consent text and Pass 56 Yassr/decommissioning material are Officers Only sources and remain withheld. Uninspected media, missing Moments process receipt, and unavailable War Room 2022–2023 raw transcript remain blocked.
- Anti-starvation: Club-Only 2021–2026 checkpoint read directly; eleven A/B locks and RH-001–010 unchanged; target-room retrieval-locality barrier remains. Checkpoint-only, not full handoff consumption.
- No MAIN/WIKI reader paths changed; no builds/deployments triggered; no miner merged; no consumed SHA advanced. BACKROOM null baseline remains null and `review_overdue`; accepted A/B remainder remains unknown/not certified/not zero.
- Exact MAIN report: `archive-intake/integration-reports/2026-12-11T0128PST-run11-backroom-publication-debt.md`.


## 2026-12-11 01:36 PST — assigned-family parity review

- Full census: **138 repository branches / 30 miner branches** (26 slash-style, 4 hyphen-style); exact current tips match all 30 tracked `last_seen_sha` values. No new or advanced miner refs.
- Direct intake review: August Reunion `checkpoint.md`, Run 28 overlay, and `hourly-2026-10-30-run28-site-candidates.md`; Main HQ `checkpoint.md` and cumulative `site-candidates.md` on their miner branches.
- August: Momo's Anansa / Fire Legacy prehistory is already represented in MAIN `src/content/people/momo.md`; no duplicate. Previously sampled Snow, MariaMoon, Key/Woohyuk, Wall genealogy, breaststroke, Tae and Oyasumi scenes already have reader owners. Aggregate remains **25/27 central vs 26/27 branch-note**, accepted A/B remainder unknown / not certified / not zero.
- Main HQ: **15/16 base headings represented**. Gabu Health Mafia remains held for exact message IDs and full speaker chain; raw HQ ZIP/transcript is unavailable. Plutonian, Anayss coffee, Noether/hamcito, Daya/Mugen, Oyasumi/Ansun and selected other scenes already have reader owners.
- No new finding integrated; duplicates suppressed; no unresolved identity or privacy boundary relaxed. No reader files changed and no consumed SHA advanced.
- MAIN current head at review: `5b4bf8c040d4e3476384d8c8da29d0d0cc68d61c`; no new Cloudflare run associated with this no-reader-change pass. WIKI current head: `651495210c5c140e9e0bedd46023a75425e2a0a6`; build run **48755288987** and preview run **48755288965** succeeded, but preview is not production deployment.
- Remaining assigned-family debt is not zero: August aggregate count discrepancy and uncounted accepted A/B remainder; Main HQ Gabu exact-speaker-chain blocker and incomplete 47-file handoff inventory. Continue next candidate review; do not mark either branch consumed or exhausted.


## 2026-12-11 02:25 PST — BACKROOM Pass13–21 parity + anti-starvation review

- Full branch-name census: 30 miner refs (26 slash-style, 4 hyphen-style); continuation exhausted, no new names or missing tracked entries. The current branch-search endpoint did not expose commit SHAs, so the prior exact-head values were preserved rather than guessed.
- BACKROOM branch `archive-miner/backroom-deals-2026-08-24`: checkpoint read first; site-candidates Pass13–21 and Pass21 receipts reviewed directly on the miner branch. Current MAIN/WIKI readers already cover POPSTAR deadline revision, FAMILY deadline revision, Valantina's uncertain POPSTAR submission and return, Ren's gentle Dora correction, Tofu's watermelon verdict, Snow's anti-Wall self-filing, and Sota's Fame self-coronation. No duplicate WIKI prose or new Episode warranted.
- No reader paths changed. BACKROOM remains open at 57/60 file handoffs dispositioned, three exact-media holds, and accepted A/B remainder unknown/not certified/not zero. Moments submission mechanism still lacks an explicit process receipt; visual assets remain uninspected; Officers Only material remains withheld; 2022–2023 War Room raw ZIP bytes remain unavailable. `last_consumed_sha` remains null because the full null-baseline reconciliation is incomplete.
- Anti-starvation: All-Characters HR Run109 checkpoint re-read; 100/100 exhausted at current source boundary, but manifest says 90. Preserve unresolved denominator conflict and null consumed SHA. Club-Only 2021–2026 checkpoint re-read; eleven A/B locks and RH-001–010 unchanged; later target-room retrieval-locality barrier persists; no cursor change.
- No WIKI reader change, build, or production deployment triggered. No miner branch merged.


## 2026-12-11 02:38 PST — August Reunion + Main HQ candidate-level parity

- Full exact-head census: **30 miner branches** (26 slash-style, 4 hyphen-style); all refs enumerated with exact tip SHAs, no missing tracked refs. MAIN branch state refreshed.
- August branch `archive-miner/aug-2026-living-ensemble-hourly` at `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`: root checkpoint, Run28 overlay, Run27/28 site-candidate files, people overlay, and integration state read directly. Persephone, SaraBunny, Seth, and Momo already have the corresponding chronology in MAIN bios; WIKI has structured dossiers and Cast narrative. No duplicate prose or missing text-safe item in these selected handoffs. Preserve 25/27 central vs 26/27 branch-note discrepancy; accepted A/B remainder remains uncertified, not zero.
- Main HQ branch `archive-miner/main-hq-hourly` at `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`: checkpoint, cumulative site-candidates, and integration state read directly. 15/16 base headings have reader owners; Gabu Health Mafia remains blocked pending exact message IDs/full speaker chain and raw HQ ZIP/transcript access. The 47-file handoff inventory remains incomplete: MAIN 14/47 vs WIKI 15/47.
- Anti-starvation: Club-Only 2021–2026 checkpoint re-read at `e45fb11c9239e236231bb65645dfd0285bc0078b`; eleven A/B locks and RH-001–010 unchanged; target-room retrieval-locality barrier persists. Checkpoint-only; no raw archive re-mining.
- No safe reader edit this pass: selected accepted text candidates already exist on their canonical surfaces; remaining candidates have explicit source/privacy dependencies. This is not an exhaustion claim.
- MAIN/WIKI reader paths changed: none. Builds/deployments: none triggered. No miner branches merged. Consumed SHAs unchanged; both assigned families remain open.


## 2026-12-11 03:05 PST — Photo Submissions parity + All Characters anti-starvation

- Main branch state census refreshed: 30 miner refs, 26 slash-style and 4 hyphen-style; exact SHA values match all tracked `last_seen_sha` entries; no new, missing, or advanced refs.
- Photo Submissions checkpoint-first no-gap review: NightLife hot-patch sequence is already present in MAIN Mugen biography/photo override and WIKI Mugen Cast/dossier; Momo's Anansa/Fire Legacy prehistory is already present in MAIN and WIKI. Han, Grimlee and DarkAsrai/Aizzy remain reader-covered. No duplicate text; 28 named candidate files / 34 headings remain dispositioned, 2 aggregate handoffs open, accepted A/B remainder unknown/not certified/not zero. Exact source holds remain winner→poster 795646309440815114; missing parents 835940038549569627 / 872535327926009928; original media 835598011547516950 / 850373606083919892; Type-X 897041554089332737; Mërcy 907472763281887304; event visibility and unsupported creator/capture/featured credits.
- Anti-starvation: Club-Only checkpoint re-read; target-room retrieval-locality barrier unchanged. All-Characters HR checkpoint, Run109 candidate and manifest reviewed from null baseline; Eos/Ansun stability and HamitteY/Jas corroboration produce no reader change. Full 292-path intake baseline reconciliation remains incomplete; consumed SHA remains null.
- No MAIN/WIKI reader paths changed, no consumed SHA advanced, no miner merged. MAIN reader build/deploy not triggered. WIKI Build 48765814673 and preview 48765814931 succeeded on preceding metadata commit; preview is not production deployment. Photo family remains open.


## 2026-12-11 03:26 PST — BACKROOM candidate repair: Snow's persistent Saturday event

- BACKROOM source: `archive-miner/backroom-deals-2026-08-24`, intake `archive-intake/chat-2026-08-24-backroom-batch-miner/`; checkpoint reviewed first, then the cumulative `site-candidates.md` Pass 2 candidate **“Spank Mugs Booty” — the joke with a permanent calendar entry**. Receipts: `757993679255240704`, `757993679792111766`, `772903199639601152`, `837109365457682432`, `952194192162033685`, `1064690346036035695`, `1355719467455479971`.
- MAIN already owns the person-first relationship read in `src/content/people/mugen.md`: Snow's technical competence and joking familiarity with Mugen, including the Saber event's inherited state. No MAIN prose duplicated.
- WIKI was missing the structured running-gag treatment. Added **“The Saturday event that outlived the joke”** under `RUNNING GAGS` in `src/data/dossier-snapshots/mugen.md`. It records Snow creating recurring Saturday event ID `m1k2w9`, later Sye/Gabu maintenance, and 2025 staff-facing announcements. Explicitly does not claim uninterrupted weekly execution or identify the underlying game activity.
- WIKI reader commit: `401dfeaec7173beb06d0aa4afe1b80d478c97de8`; file reread confirms the new subsection is present. Workflow lookup immediately after the push returned no runs yet; build/Pages deployment and production verification are **pending**, so candidate status is pending_verification, not integrated_verified.
- No new Episode was needed: the wiki surface is a searchable Running Gags entry, while MAIN retains the richer Mugen/Snow relationship treatment. No miner branch merged; BACKROOM `last_consumed_sha` remains null because the one-time baseline is still incomplete.


### Source correction — Defend Boss mapping resolved

- Re-read BACKROOM root checkpoint's Pass 7 locks and `receipts-pass-07.md`. The provisional wording in the 03:26 note above was too cautious: `Spank Mugs Booty` maps to **Defend Boss**, resolved by contemporaneous Saber/Sota announcements on October 17 and October 24, 2020. The October 24 pair is 0.705 seconds apart. Snow repeatedly adjusted the schedule while retaining the title.
- WIKI dossier now states the mapping and distinguishes the separate September 18 *Keep Talking and Nobody Explodes* bomb-duty joke from Dragon Raja Defend Boss. Correct source receipts: `767200325483626496`, `767201648535142410`, `767202945371734056`, `767204478512136213`, `769739581917495306`, `769739584874479616`; later callback `850915698108661780` / `850918812748218368`.
- The prior 03:26 subsection's one malformed inherited-state receipt was corrected to `952194192162033685` in reader commit `a959fa026757a2769c6b13e4261f889d9babfbc7`.


## 2026-12-11 03:57 PST — Photo Submissions no-gap parity review

- Full miner census refreshed from the first 100 repository branch refs: all 30 matching miner branches present (26 slash-style, 4 hyphen-style), all 30 exact tip SHAs matched persistent `last_seen_sha`; no missing/new/mismatched refs. Six null-baseline branches remain overdue; no consumed cursor was advanced.
- Assigned Photo Submissions branch `archive-miner-photo-submissions-2021` rechecked checkpoint-first at HEAD/consumed SHA `d45d441feca0110e9495f49b13df9666982bb45c`. Lilly, Ten, Crystalia, HamitteY and the Han/DarkAsrai/NightLife/Grimlee scenes already have reader owners on MAIN and WIKI. No new reader gap; no duplicate prose.
- Candidate inventory remains 28 named files / 34 headings; 16 reader-covered, 14 workflow-verified, 3 source/provenance-blocked, 1 superseded; two aggregate handoffs open; accepted A/B remainder unknown/not certified/not zero.
- Remaining source dependencies: winner→poster `795646309440815114`; missing parents `835940038549569627` / `872535327926009928`; uninspected media `835598011547516950` / `850373606083919892`; Type-X `897041554089332737`; Mërcy `907472763281887304`; event visibility and unsupported media credits.
- Anti-starvation: Club-Only checkpoint re-read; BACKROOM checkpoint re-read as an additional pending branch, but its null baseline remains incomplete. Six overdue null-baseline branches remain named in MAIN state.
- MAIN reader paths changed: none; no new Cloudflare reader build. Latest recorded production marker remains successful for `f0fccd4e081d4730a5f3fd434beb11d8d9612695` / run `48773347767`. WIKI reader paths changed: none; Astro build `48773416952` and preview `48773416466` succeeded for the immediately preceding metadata commit, but this is not a production deployment.
- Detailed report: `archive-intake/integration-reports/2026-12-11T0357PST-run11-photo-parity-no-gap.md`.


## 2026-12-11 04:36 PST — August Reunion + Main HQ assigned-family parity

- Read Run 28 August checkpoint/site-candidate and Main HQ checkpoint/cumulative candidates directly from their miner branches; no miner branch was merged.
- Momo's 2020 Anansa / Fire Legacy prehistory is already present in MAIN `src/content/people/momo.md` and WIKI `src/data/dossier-snapshots/momo.md`; no duplicate text.
- Main HQ remains 15/16 base candidates represented. Gabu Health Mafia is the next text-safe candidate but remains receipt-pending: exact message IDs/full speaker chain and accessible raw HQ transcript are missing. Mugen/Sye Plutonian carrier also lacks its exact message ID.
- Club-Only 2021–2026 and BACKROOM checkpoints were re-read for anti-starvation; neither was treated as fully consumed. Six null-baseline branches remain overdue in MAIN state.
- No WIKI reader file changed, no build/deploy triggered, and no production deployment claim made. MAIN likewise had no reader change. Full report: `archive-intake/integration-reports/2026-12-11T0436PST-run11-august-main-hq-review.md` in MAIN.
- The 30-branch exact-head census matched all persisted `last_seen_sha` values; no new or advanced refs. No consumed SHA advanced.

## 2026-12-11 05:01 PST — Photo Submissions candidate-level parity + anti-starvation

- Directly re-read Photo Submissions checkpoint, cumulative and hourly candidates, integration state, 2026-08-27 handoff, and the two 00:10 candidate files on archive-miner-photo-submissions-2021.
- HamitteY entry→Flowers is present in MAIN src/content/people/hamittey.md and WIKI src/data/dossier-snapshots/hamittey.md. LEXI, Laila and Miihi entry/status chronology is present in both MAIN person biographies and WIKI Cast dossiers. Status and POSTED BY / MADE BY / CAPTURED BY / FEATURING boundaries remain intact. No duplicate copy or redundant Episode added.
- Candidate files reviewed: site-candidate-2026-08-27-0010-hamittey-entry-to-flowers.md and site-candidate-2026-08-27-0010-early-repeat-entry-context.md. Four person outcomes are reader-covered; this does not exhaust the 28-file / 34-heading inventory. Accepted A/B remainder remains unknown/not certified/not zero; two aggregate handoffs remain open.
- Re-read Club-Only 2021–2026 checkpoint and BACKROOM checkpoint for anti-starvation. Club-Only RH-001–010 and 11 A/B locks remain; target-room retrieval locality is still the blocker. BACKROOM confirms 2022–2023 War Room raw transcript gap and targeted Photoshoot sampling still partial.
- No reader paths changed; no build/deploy triggered; no miner branch merged; no consumed SHA advanced. Exact outstanding Photo Submissions dependencies: winner→poster 795646309440815114; missing parents 835940038549569627 / 872535327926009928; uninspected media 835598011547516950 / 850373606083919892; Type-X 897041554089332737; Mërcy 907472763281887304; event visibility and media-credit attribution.
- Fresh prefix searches enumerate 30 miner refs (26 slash-style, 4 hyphen-style). Search results expose names only; exact SHA comparison remains the 04:36 PST census, 30/30 matches. Six null-baseline branches remain overdue. No production deployment claim.

## 2026-12-11 05:27 PST — BACKROOM Pass15 anniversary / conditional endpoint

- MAIN `src/content/people/mugen.md` now includes the missing Dec. 6 WINTER first-anniversary / “another year” opening and Dec. 21 Mugen conditional last-shoot statement (receipts `917558535850692649` / `922775957285257247`).
- WIKI `src/data/dossier-snapshots/mugen.md` adds the same source chronology in structured dossier form; not copied as MAIN prose.
- WIKI commit `43d8459edf026ab0367039d8fb9887de54202717`; Astro build `48792982561` succeeded. Preview deploy run `48792982373` was still in progress at this ledger update; keep candidate pending_verification until it finishes.
- MAIN commit `119c29c6c5aa7c8677e27abe0419200e021a1599`; exact-master production workflow `48792883192` succeeded.
- The wording remains conditional: revival by popular demand was explicitly left open. No internal decision date/reason or permanent ending is inferred.
- BACKROOM `last_consumed_sha` remains null; this single publication does not complete the null-baseline reconciliation. No miner branch merged and no consumed SHA advanced.


## 2026-12-11 05:37 PST — August Reunion + Main HQ parity review

- Source branches were read directly, not merged: August `archive-miner/aug-2026-living-ensemble-hourly` @ `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`; Main HQ `archive-miner/main-hq-hourly` @ `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`.
- August base candidates checked against structured Cast/episode owners: Snow, MariaMoon/_seishi_, Key/Woohyuk, Wall throwback genealogy, Ren breaststroke, Tae search crash. Momo's Anansa/Fire Legacy prehistory is present in `src/data/dossier-snapshots/momo.md`. No duplicate dossier or episode.
- Main HQ base candidates: 15/16 have canonical MAIN/WIKI owners; Gabu Health Mafia remains receipt/source-blocked on exact message IDs, full speaker chain, and unavailable raw HQ transcript. Mugen/Sye Plutonian exact ID remains a separate attribution hold. Officers-only material and uninspected media remain withheld.
- No WIKI reader paths changed and no build/deploy triggered for this pass. Latest WIKI Actions run `48793858876` succeeded for a separate Mugen dossier metadata publication; it is not a build of new August/Main HQ content. No new production deployment claimed for this family.
- Full miner census: 30 refs, 30/30 exact tips refreshed and matched persisted `last_seen_sha`; 0 new/advanced. MAIN branch-state census/report updated in commit `a307554cc0aabe51b07758710049b3302d20ecd1`; MAIN publication inventory appended in commit `cf16eeb81a6ad53c9a67b504a7b4566c95634f70`.
- No miner `last_consumed_sha` advanced. August aggregate remains 25/27 vs 26/27 handoff discrepancy with accepted A/B remainder unknown/not certified/not zero. Main HQ 47-file family remains incomplete; the next safe text candidate is blocked as above.


## 2026-12-11 05:27 PST — BACKROOM Pass15 verified on both public surfaces

- Source candidate: `archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-15.md` / `findings-pass-15.md` / `receipts-pass-15.md`; receipts `917558535850692649` (Gabu's Dec. 6 WINTER first-anniversary / another-year opening) and `922775957285257247` (Mugen's Dec. 21 conditional last-shoot statement).
- MAIN visible biography: `src/content/people/mugen.md` reader commit `c896134f9cf13cf334017f1356e6f94c6a59641b`; exact-master production run `48794445211` / job `150015769692` succeeded. The run built 309 pages, verified 133 public person bodies and 10,654 internal hrefs, and confirmed the exact live production marker. MAIN ledger commit `777e0f3684b2a9fb9b5f714427f4debb99fbae4d` records the final reader commit.
- WIKI structured dossier: `src/data/dossier-snapshots/mugen.md` reader commit `43d8459edf026ab0367039d8fb9887de54202717`; Astro build `48792982561` succeeded. WIKI ledger commit `08a83e601780f75c76184cd830c229912ef094af` was deployed by Pages run `48793858876`, build job `150013708972`, deploy job `150014062056`, report job `150014300504`. Deploy log confirms `preview=false`, Pages build version exactly `08a83e601780f75c76184cd830c229912ef094af`, and live URL `https://bossmugen.github.io/underlords-wiki/`.
- Downloaded and inspected Pages artifact `16526637442` (`sha256:5e3da625f43e8660f0f071c68051cdb308c9bd06e03351b55b4333a71f29ad67`); `characters/mugen/index.html` contains the December 6 anniversary → December 21 conditional endpoint passage.
- This is a candidate-level integration, not family exhaustion. BACKROOM remains open, 57/60 file handoffs dispositioned, 3 exact-media holds, accepted A/B remainder unknown/not certified/not zero, and `last_consumed_sha` null pending full null-baseline reconciliation. No miner branch merged.


## 2026-12-11 05:37 PST — Club-Only active recovery checkpoint

- Continued the assigned Club-Only recovery without taking publication ownership from its separate integrator. Read checkpoint first, then site candidates, findings, rabbit holes, receipt index, and open questions directly on `archive-miner/club-only-2021-2026-hourly` @ `e45fb11c9239e236231bb65645dfd0285bc0078b`.
- Eleven A/B findings and RH-001–010 remain the current frontier. SC-001 Fish Revolution/Fishjail is a distinct Snow/Ren/Acoryuie episode but is delegated to the Club-Only publication owner. The receipt index requires exact ID reacquisition for several longitudinal scenes. No raw archive re-mining and no WIKI reader change.
- MAIN persisted the recovery continuation in branch-state commit `bf759924fc732936d10a5395e726b52d942c6ad9` and run report commit `f6cbeb57ad95d54cc2069de7541ec2a92351f55f`. No consumed SHA advanced.


## 2026-12-11 05:55 PST — Photo Submissions parity / BACKROOM anti-starvation

- Assigned miner candidates reviewed directly: Nhou self-💩 (`site-candidate-2026-08-26-2210-nhou-self-poop-reaction.md`, receipt `812921630560092200`) and Dean/Support Tech (`site-candidate-2026-08-26-2310-dean-support-tech-bridge.md`, receipts `826306036632649749`, `826306043750907914`, `826306057352642591`, `828856418080653342`, `835356396219269200`, `849485682870583316`). Both are already represented in MAIN person-first biographies and WIKI dossiers; no duplicate reader prose.
- Photo inventory remains 28 named files / 34 headings dispositioned; 0 unrepresented text-safe file-level A/B; 2 aggregate handoffs open; 3 source/provenance-blocked; 1 superseded; accepted A/B remainder unknown_not_certified_not_zero. Holds: winner→poster `795646309440815114`; missing reply parents `835940038549569627` / `872535327926009928`; inaccessible originals `835598011547516950` / `850373606083919892`; Type-X `897041554089332737`; Mërcy `907472763281887304`; event visibility and unsupported media credits.
- Fresh branch-name census: 30 refs (26 slash, 4 hyphen), no new names. Exact tips remain last refreshed 05:37 PST (30/30 match); current invocation did not independently refresh SHAs. Six null-baseline branches remain overdue.
- BACKROOM checkpoint re-read: 2022–2023 War Room raw transcript unavailable; targeted Photoshoot sampling incomplete. No raw archive re-mining or cursor advance.
- No MAIN/WIKI reader paths changed; no new reader builds or deployments triggered. No miner branch merged; no consumed SHA advanced. Photo family remains open, not exhausted.
- Detailed report: `archive-intake/integration-reports/2026-12-11T0555PST-run11-photo-submissions-parity.md`.


## 2026-12-11 06:29 PST — BACKROOM Pass20 Snow Wall cross-surface repair

- Source: `archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-20.md`, `findings-pass-20.md`, `receipts-pass-20.md`; receipts `814343511250829352`, `814343593782542376`, `885359004728049695`, `885359019974340638`, `885359256193364009`, `885359302043103232`.
- MAIN `src/content/people/snow.md` already carries the Wall screenshot-only instruction, move to Whiskey, and later self-archiving behavior; no duplicate MAIN edit.
- WIKI `src/data/dossier-snapshots/snow.md` expanded the existing Wall-defense claim and added a distinct Cast narrative section. Reader commit `153b8ec6272929c4b61d5f40e974e82664e2bceb`.
- WIKI Astro build `48804013456` succeeded; preview Pages build `48804013544` succeeded. Production Pages deployment/live marker is not yet verified; candidate remains pending verification.
- Additional anti-starvation branch: `archive-miner-photo-submissions-2021`, root `checkpoint.md` read. Existing inventory remains 28 named files / 34 headings, with 3 media/provenance holds, 2 aggregate handoffs, and unresolved accepted A/B remainder.
- Full miner branch-name census: 30 refs (26 `archive-miner/`, 4 `archive-miner-`); all names already represented in MAIN branch state. Exact SHAs were not independently refreshed in this invocation; retained last verified tips without guessing. BACKROOM recorded HEAD remains `9c143a7c146af4fc90de4b258bee1c848a2818a0`.
- BACKROOM remains `review_overdue`, `last_consumed_sha: null`; this is candidate-level partial reconciliation, not completion of the null-baseline review. 57/60 file-level handoffs dispositioned; three exact-media holds remain; Pass36 `IMG_8410.png`, unavailable `6 war room.zip` bytes, and Officers Only Pass53/55/56 remain held/withheld. Accepted A/B remainder unknown, not certified zero.


## 2026-12-11 06:35 PST — Main HQ Snow pokeofficer parity repair

- Assigned Main HQ handoff reviewed directly on `archive-miner/main-hq-hourly` @ `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`; cumulative candidate file `archive-intake/main-hq-2022-2026-tail-20260819/site-candidates.md`, heading **“Snow / Officer ensemble — pokeofficer”**. Receipts: `928733566488174643`, `928733629021032589`, `928739116928098304`.
- MAIN already contains this candidate in `src/content/people/snow.md` under Petty Crimes; no duplicate MAIN edit.
- WIKI was missing the structured dossier treatment. Added **“THE OFFICERS WERE ABOUT TO BECOME COLLECTIBLE”** to `src/data/dossier-snapshots/snow.md`, explicitly preserving this as a proposal and not claiming a completed card set or prize system.
- WIKI reader commit: `172a26c8261869d6e16becbcf652c8060daf79ae`. Exact file reread confirms the new section. Astro build run `48804423759` succeeded. Preview deployment run `48804423863` was still in progress at last check; this is not production deployment. Candidate remains `pending_verification` until production build/deploy is verified.
- No WIKI prose copied from MAIN; MAIN retains the person-level Petty Crimes anecdote, WIKI supplies the structured dossier note. No miner branch merged; no consumed SHA advanced.


- Final preview verification: run `48804423863` completed successfully (build, Pages deploy, and report jobs all green); artifact `16533815830` was produced for head `172a26c8261869d6e16becbcf652c8060daf79ae`. This is a successful preview deployment only. No production Pages run for the reader commit was returned; keep the candidate `pending_verification` for production.


## 2026-12-11 07:00 PST — Photo Submissions Laila dossier date correction

- Assigned branch checkpoint re-read first on `archive-miner-photo-submissions-2021`; canonical checkpoint says the quarry is exhausted at its current archive boundary. The newest 00:10 candidates were reconciled against MAIN and WIKI: HamitteY, LEXI, Laila, and Miihi outcomes are already represented; no additional person/scene copy was missing.
- Candidate file `site-candidate-2026-08-27-0010-early-repeat-entry-context.md` and companion `site-candidate-2026-08-27-0010-hamittey-entry-to-flowers.md`; key receipts include Laila Lobby `800197411184050256` / `800197418440327239`, LOVE/Lonely/Flowers `805686930972737556` / `812055517882613810` / `818481503155650623`, and Miihi Lobby `769955396320231434` / `769955774154801173` / `769955847752777728` with LOVE/Lonely/Flowers `805842449753833482` / `812025598058561578` / `819449931655807026`.
- A small factual metadata defect was corrected in WIKI `src/data/dossier-snapshots/laila.md`: date range `2021-02–03` now reads `2021-02 – 2021-03`, matching the visible prose and source chronology. MAIN `src/content/people/laila.md` already has the person-first account and was left unchanged. No new scene, role, identity, or media attribution was added.
- WIKI reader commit: `ce6a7c22170f68b650fb38858b46c971ed849871`; exact file reread confirms the corrected date field. No GitHub Actions run was returned for this push at the time of ledger update; build/deploy remains pending verification. Do not call this integrated_verified or production-published yet.
- Photo Submissions remains open: previous inventory 28 named candidate files / 34 headings, 2 aggregate handoffs open, 3 source/provenance-blocked headings, 1 superseded; accepted A/B remainder unknown/not certified/not zero. No miner consumed SHA advanced. Outstanding dependencies remain winner→poster `795646309440815114`, missing parents `835940038549569627` / `872535327926009928`, uninspected originals `835598011547516950` / `850373606083919892`, Type-X `897041554089332737`, Mërcy `907472763281887304`, event visibility, and unsupported media credits.


### Laila date metadata — verification update

- Reader commit `ce6a7c22170f68b650fb38858b46c971ed849871` passed WIKI Build Underlords Wiki run `48808936220` (success) and Deploy Underlords Wiki Preview run `48808936306` (success). Combined checks `wiki-build` and `wiki-preview` are green.
- Preview Pages deployment is not production (`preview=true` workflow); no production Pages run or live-production marker was returned. Keep this small metadata correction pending production verification, not `integrated_verified`.


## 2026-12-11 07:37 PST — BACKROOM Dora visitor-to-Photoshoot parity check

- Source: `archive-miner/backroom-deals-2026-08-24` · `archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-18.md` and companion findings/receipts. Receipts: `857726839391518722`, `864076757408808980`, `872535327926009928`, `879227238904647712`.
- WIKI already has the structured Episodes `dora-waltz-two-partners-2021` and `dora-sentence-edit-repair-2021`; Ren's dossier also preserves the exact rule correction. No WIKI reader change was warranted. MAIN was missing the joined visitor-to-contest narrative and now has it in `src/content/records-events.json`.
- This is a no-change WIKI disposition, not a duplicate Episode or a claim that Dora joined UL. The WIKI and MAIN use the same source differently.

## 2026-12-11 07:37 PST — Snow Wall-to-Whiskey dossier follow-up status

- The WIKI reader change in `src/data/dossier-snapshots/snow.md` is present on `main` (reader commit `153b8ec6272929c4b61d5f40e974e82664e2bceb`); Build Underlords Wiki run `48804013456` and Preview run `48804013544` succeeded.
- A subsequent state commit's Build run `48804645723` succeeded, but its Preview run `48804645713` was cancelled. No production Pages deploy run or exact live-production marker for the Snow reader commit was returned in this check. Keep this reader item pending production verification; do not claim it is live.

- Final metadata-only preview verification: WIKI state commit `767f2b0b26f637bd9cb98b54d5c4163ffd87eea5` passed Build run `48815515219` and preview deployment run `48815515197` (build/deploy/report completed successfully). This verifies the state document update only; it is not a production Pages deployment for the Snow reader change.


## 2026-12-11 07:38 PST — August Reunion corpse-language parity

- MAIN added a short 2021-to-reunion callback ghost to `src/content/records-events.json` / `august-reunion-2026`, source candidate `hourly-2026-08-26-run16-site-candidates.md`, receipts `838649091336437800`, `838651365168775169`, `838658011504836621`, `838658352267264100`.
- WIKI `src/data/dossier-snapshots/eos.md` already contains the May 2, 2021 dead-corpse / pretty-corpses / ded-corpse scene with the three primary message IDs. It remains a Cast-level personal scene; no duplicate Episode or copied MAIN reunion prose was added.
- WIKI reader paths unchanged; no new WIKI build or production deployment triggered. MAIN reader commit `1a763e447be3353d7b6c1178fef7072062934482` is pending exact-master production verification at the time of this ledger entry.
- Assigned August + Main HQ family remains open; no miner branch consumed SHA advanced.

## 2026-12-11 08:29 PST — BACKROOM watermelon-mustard tribunal parity

- Source: `archive-miner/backroom-deals-2026-08-24` · `archive-intake/chat-2026-08-24-backroom-batch-miner/site-candidates-pass-21.md`, `findings-pass-21.md`, `receipts-pass-21.md`. Receipts: `860633616211116072`, `860633671379320862`, `860706792131264534`, `860707527230357514`, `860707042544320523`, `860707118825603082`, `860707128837537853`, `860707618045296688`, `860725911074111508`, `860725938974228522`, `860726027821908061`.
- WIKI already owns the structured Episode `watermelon-mustard-tribunal-2021` in `src/data/integrator-episodes.ts`; no WIKI reader edit was needed. MAIN lacked the event-history entry and added it to `src/content/records-events.json` in commit `9e87d39eeabb2bdc2e43c250b9029b7368fb2fa6`.
- The episode preserves distinct opinions from Tofu, Baby Lyssa, Mob, RV and Woohyuk. Anthos's `he ATE watermelon x mustard` referent remains unresolved; no member is claimed to have eaten the combination.
- This is WIKI-existing / MAIN-new parity, not duplicate WIKI copy. MAIN production workflow `48825354019` succeeded; exact live production marker matched commit `9e87d39`. No WIKI build or deployment was triggered by this no-reader-change review.


## 2026-12-11 09:31 PST — BACKROOM Zoshaa / Snow visual-evidence callback

- Source: `archive-miner/backroom-deals-2026-08-24`, `site-candidates-pass-21.md` Candidate 4 and `receipts-pass-21.md`; receipts `953797557476294776` and `953797706525057074`.
- MAIN adds the brief person-first callback in `src/content/people/snow.md`; WIKI adds structured Episode `nintendoshitcube-demands-answers-from-snow-2022` in `src/data/integrator-episodes.ts`. Public cast name is canonical **Zoshaa** per `CANON_LOCKS.md`.
- The interaction is a recurring visual-evidence summons: Zoshaa posts `IMG_2377.jpg` with `WHAT DOES IT MEAN`, then tags Snow `I NEED ANSWERS` 35 seconds later. The image is uninspected; no description or answer is inferred.
- Pass21 Snow self-shame and Fountain-of-Youth candidates are already present on both surfaces and were not duplicated.
- MAIN reader commit `1109ba0c75efb01b383e96604231d66cd56b9e60`; production workflow `48837369700` remained in progress at ledger write. WIKI reader commit `05a1b28c2f04adc131f69e9be9b3ecfc4f9a147f`; build `48837375285` succeeded for the prior reader commit `9b91068d21546474a488b46e65bc431e7db32ab5`, not the corrected current commit; preview run `48837375373` remained in progress. Keep candidate pending verification.
- Additional anti-starvation review: All Characters HR checkpoint Run109 re-read; 100/100 exhaustion close, no reader mutation; preserve 100-vs-90 manifest discrepancy. Null-baseline recovery remains incomplete.
- BACKROOM remains 57/60 file handoffs dispositioned, 3 exact-media holds, accepted A/B remainder unknown/not certified/not zero; `last_consumed_sha` remains null.


## 2026-12-11 09:36 PST — August Reunion + Main HQ parity / anti-starvation review

- Read August root checkpoint, Run 28 overlay, and cumulative site-candidates directly on `archive-miner/aug-2026-living-ensemble-hourly` @ `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`; read Main HQ checkpoint and cumulative site-candidates directly on `archive-miner/main-hq-hourly` @ `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`.
- All six August base candidates (Snow, MariaMoon/_seishi_, Key/Woohyuk, Throwback Shames, Ren breaststroke, Tae search crash) and Run 28 Momo prehistory already have MAIN/WIKI reader owners. No duplicate WIKI dossier or Episode was added.
- Main HQ remains 15/16 base candidate headings represented; Gabu Health Mafia is blocked on exact IDs/speaker chain and inaccessible raw HQ transcript; Mugen/Sye Plutonian exact receipt remains held. Officers-only material and uninspected media remain withheld.
- Anti-starvation: Club-Only 2021–2026 checkpoint reviewed first (11 locked A/B findings, RH-001–010 delegated; target-room retrieval-locality barrier unchanged); Photo Submissions checkpoint reviewed first (quarry exhausted at current boundary; existing missing-parent/media/result-source triggers remain with its owner).
- Full miner-name census: 30 refs (26 slash / 4 hyphen), all 30 represented. Latest exact SHA census is 09:31 PST (30/30 matched); this invocation's prefix search returned names only, so no SHAs were guessed. No miner consumed SHA advanced.
- No WIKI reader paths changed. The WIKI Snow Wall-to-Whiskey dossier item remains pending production verification: commit `153b8ec6272929c4b61d5f40e974e82664e2bceb` has successful build/preview only; no production Pages marker was found. Current WIKI workflows are preview, not production.
- August remains 25/27 central handoffs vs 26/27 branch note; Main HQ 14/47 remaining. Accepted A/B remainder unknown/not certified/not zero. Report: `https://github.com/bossmugen/underlords/blob/master/archive-intake/integration-reports/2026-12-11T0936PST-run11-august-main-hq-parity.md`.

## 2026-12-11 10:29 PST — BACKROOM Pass21 visual hold correction

- Reconciled directly against archive-miner/backroom-deals-2026-08-24 at 9c143a7c146af4fc90de4b258bee1c848a2818a0; root checkpoint and Pass21 candidate/findings/receipts handoffs reviewed.
- Pass21 Candidate 4 (Zoshaa/NintendoShitcube posts IMG_2377.jpg, then tags Snow) is explicitly HOLD FOR VISUAL INSPECTION; suggested copy is conditional on image review. The image remains uninspected. Removed Episode nintendoshitcube-demands-answers-from-snow-2022 from src/data/integrator-episodes.ts in reader commit 16acf8c50573237d5fdbeaedae7e55efea26a1f0. MAIN Snow callback removed in commit f1dbe7c56bc2bf87af4ecf982a6b8ecc0b18326e. Candidate is source-blocked, not published; no image content inferred.
- Pass21 candidates 1–3 already have reader owners; candidates 5–7 remain held. BACKROOM remains open: 57/60 handoffs dispositioned, 3 exact-media holds, inaccessible War Room ZIP, Officers Only material withheld, accepted A/B remainder unknown/not certified/not zero, and last_consumed_sha=null.
- Anti-starvation: Daycare root checkpoint and manifest reviewed directly at 8817bf01eb43a2d0553bae20bf8339b76cc2cd5c; quarry exhausted, Gilli voice-effect candidate remains delegated to its owner. Checkpoint-only review; no cursor advance.
- Full census: 138 repository branches across two pages; 30 miner branches (26 slash, 4 hyphen), all exact SHAs matched MAIN branch-state last_seen_sha. No new/advanced miner branch. WIKI build and preview checks were still running at the time of this entry; no production Pages run for the corrected reader commit was exposed.


---

## Integration review — 2026-12-11 10:35 PST

## Census
- MAIN repository branches: 138 across two pages (100 + 38).
- Miner branches: 30 total (26 `archive-miner/*`, 4 `archive-miner-*`); all 30 exact tip SHAs matched persisted `last_seen_sha`.
- Newly discovered / advanced / missing tracked refs: none.
- Updated `archive-intake/INTEGRATOR_BRANCH_STATE.json` at commit `b0096f4faba5af1061f0c8ac2d36c8d3257d505f`. No `last_consumed_sha` moved because selected heads already equal their consumed SHAs.

## Assigned August reunion + Main HQ
- August branch `archive-miner/aug-2026-living-ensemble-hourly` at `fcc27ac7a4457fc5c93c575bd2813b8e19abfa3b`: read root checkpoint, Run 28 overlay, findings and site candidates directly from the miner branch. Momo's 2020 Anansa / Fire Legacy prehistory is already reader-covered in MAIN `src/content/people/momo.md` and WIKI `src/data/character-biographies-momo.ts`; no duplicate paragraph. Aggregate handoff count remains inconsistent (25/27 central vs 26/27 branch note); distinct accepted A/B remainder is unknown, not certified zero.
- Main HQ branch `archive-miner/main-hq-hourly` at `e172df0641d6fa9c9d47a2bec6ff40c1aee0fb3c`: read checkpoint and cumulative site candidates. 15/16 base headings have MAIN/WIKI reader owners. Gabu Health Mafia remains blocked on exact message IDs and full speaker chain, with raw HQ ZIP/transcript inaccessible. Mugen/Sye Plutonian exact message ID remains a separate attribution hold. 14/47 file-level handoffs remain incompletely dispositioned; accepted A/B remainder is not certified.
- No safe new reader gap was established in this slice. Text-safe Momo is already integrated; source-blocked items remain individually withheld. No media, private/officers-only material, or uncertain attribution was published.

## Anti-starvation
- Club-Only 2021–2026 checkpoint re-read at `e45fb11c9239e236231bb65645dfd0285bc0078b`: eleven promoted A/B findings and RH-001–010 remain locked; target-room raw-chunk retrieval locality is still the blocker. Checkpoint-only, not full accumulated handoff reconciliation; recovery remains open/overdue.
- Daycare checkpoint re-read at `8817bf01eb43a2d0553bae20bf8339b76cc2cd5c`: quarry exhausted at current archive boundary; no new delta. Gilli older-account/voice-effect material remains with its assigned publication owner.

## Surface status
- MAIN reader paths changed: none. No content build/deployment was triggered by this review. Latest observed MAIN production workflow before this review: run 48847909130 succeeded for commit `f1dbe7c56bc2bf87af4ecf982a6b8ecc0b18326e`; not a deployment for this review.
- WIKI reader paths changed: none. Latest observed WIKI build and preview succeeded at run 48848270370 / 48848270273 for main `ab5037f67ea87c710768c090e8864575359b1b07`; this is preview, not production deployment.
- No branch consumed SHA advanced. This is a parity/backlog review, not publication completion.

## Remaining publication debt
- August reunion: 25/27 vs 26/27 aggregate handoff discrepancy; distinct accepted A/B remainder unknown/not certified/not zero.
- Main HQ: 14/47 file-level handoffs remain incompletely dispositioned; Gabu Health Mafia exact receipt/speaker chain unavailable; Plutonian exact message ID unresolved; source-only visuals remain uninspected; officers-only operational material remains withheld.
- No candidate was marked integrated by this review. Do not treat the assigned family as exhausted.


## 2026-12-11T10:57:54-08:00 — automation-turn-11-photo-submissions-2026-12-11T1057PST

- Full MAIN miner census: 30 branches (26 slash-style, 4 hyphen-style); all 30 live refs compare identical to recorded `last_seen_sha`; no new, advanced, missing, or mismatched refs.
- Photo Submissions checkpoint and both cumulative candidate handoffs were re-read directly. Current MAIN and WIKI reader sources for HamitteY, LEXI, Laila, and Miihi already contain the latest person chronology; no duplicate Cast prose or Episode was added.
- Inventory remains 28/28 named files / 34/34 headings dispositioned; 16 reader-covered, 14 workflow-verified, 3 source/provenance-blocked, 1 superseded; 0 unrepresented text-safe file-level A/B; 2 aggregate handoffs open; accepted A/B remainder unknown/not certified/not zero.
- Exact unresolved Photo dependencies: winner→poster `795646309440815114`; missing parents `835940038549569627` / `872535327926009928`; inaccessible originals `835598011547516950` / `850373606083919892`; Type-X `897041554089332737`; Mërcy `907472763281887304`; event visibility; unsupported maker/captor/featured credits. Keep pending_publication; do not advance the Photo consumed SHA.
- Anti-starvation: All Characters HR Run109 checkpoint/finding/candidate review remains no-reopen; Club-Only 2021–2026 checkpoint/candidate continuation retains eleven locked A/B findings and RH-001–010 behind the target-room retrieval-locality barrier. Neither cursor advanced.
- MAIN reader paths changed: none. WIKI reader paths changed: none. No reader build/deploy triggered by this review.


### Verification follow-up — 2026-12-11T10:57:54-08:00

- The WIKI metadata/state/ledger push triggered Build Underlords Wiki run **48854064621**, which completed successfully.
- Deploy Underlords Wiki Preview run **48854064682** was queued at last check. It is a preview workflow, not production Pages deployment.
- No WIKI reader source changed. No production Pages deployment is claimed for this run.
- MAIN had no GitHub Actions run associated with its archive-intake/ledger-only commits; no public reader source changed and no Cloudflare production deployment was triggered.


---

## 2026-12-11 11:31 PST — BACKROOM Pass 22 reconciliation

- Read BACKROOM root checkpoint first, then Pass 22 site-candidates/findings/receipts directly on `archive-miner/backroom-deals-2026-08-24` at HEAD `9c143a7c146af4fc90de4b258bee1c848a2818a0` (compare status identical).
- Celeana STALKER caption and seven-date Photoshoot participation are already integrated in WIKI `src/data/dossier-snapshots/celeana.md`; MAIN `src/content/people/cele.md` also contains the caption and recurring participation. No duplicate text or formal role inferred.
- Snow's Oct. 16, 2020 archivist-bait scene is already present in WIKI `src/data/dossier-snapshots/snow.md` and MAIN `src/content/people/snow.md`. `Kuki` remains unresolved; no identity merge.
- Grasshopper Fight remains HOLD: only the known Nov. 4 callback was recovered; no screenshot/origin/direct referent. Do not attribute the fight to Ansun.
- Anti-starvation: Club-Only 2021–2026 checkpoint, cumulative site-candidates, open-questions, and findings re-read at HEAD `e45fb11c9239e236231bb65645dfd0285bc0078b` (compare status identical). Eleven A/B locks and RH-001–010 remain; target-room raw-chunk retrieval locality is still the blocker. Bounded handoff review only.
- No WIKI reader path changed. Current main descendant Build run `48854314279` and Preview run `48854314341` succeeded. Preview is not production Pages deployment. Pass 21 visual-hold withdrawal commit `16acf8c50573237d5fdbeaedae7e55efea26a1f0` had Build `48847914275` and Preview `48847914292` success; no production Pages run surfaced.
- BACKROOM remains 57/60 file-level handoffs dispositioned; 3 exact-media holds; War Room 2022–2023 raw transcript inaccessible; Officers Only Pass53/55/56 withheld; accepted A/B remainder unknown/not certified/not zero. `last_consumed_sha` remains null because the full merge-base/null-baseline review is incomplete. No miner branch merged or cursor advanced.
- MAIN report: `archive-intake/integration-reports/2026-12-11T1131PST-backroom-pass22-reconciliation.md`. No reader changes on either surface.



## 2026-12-11 12:30 PST — August Reunion corpse-language Episode

- Source: `archive-miner/aug-2026-living-ensemble-hourly`, intake `archive-intake/aug-2026-living-ensemble-reunion-2026-08-19-2303-pdt/`, Run 16 candidate `hourly-2026-08-26-run16-site-candidates.md`; receipts `838649091336437800`, `838651365168775169`, `838658011504836621` plus the 2026 reunion reanimation endpoint.
- WIKI added structured Episode `eos-dead-corpse-pretty-corpses-reanimation-2021-2026` to `src/data/integrator-episodes.ts`, commit `bcbd6c90c8e2763b351ac89eeefeb3cd07ba73fa`.
- Build Underlords Wiki run `48869783090` passed (Astro build success). Deploy Underlords Wiki Preview run `48869783099` was cancelled. This repository's current verification path is preview, not production Pages; no production deployment/live-production marker is claimed. Keep the item pending production verification.
- MAIN already carries the 2021 Eos corpse scene in `src/content/people/eos.md`; no duplicate bio paragraph or second motif exposition was added. The MAIN surface remains unchanged this pass.
- The episode preserves the 2021 thread as an earlier echo, not proof of continuous 2021–2026 usage or a 2021 origin. No pronoun inference or uninspected image description was added.
- August family remains open: aggregate handoff count is inconsistent (25/27 vs 26/27), and distinct accepted A/B remainder is not certified zero. No miner consumed SHA advanced.


## 2026-12-11 12:28 PST — BACKROOM Pass 40 Rich dead-account text-safe repair

- Source: `archive-miner/backroom-deals-2026-08-24`, `site-candidates-pass-40.md#Rich — presumed dead account incident`; findings `findings-pass-40.md`; receipts `1089078883174862900` (Xuseio post) and `1089207785553661986` (Mugen reply). Mugen says she only does this to dead accounts and thought Rich was not coming back. The exact action is not identified. Three screenshots remain uninspected; do not claim inventory clearing or describe them.
- WIKI source paths changed: `src/data/dossier-snapshots/rich.md` and `src/data/character-biographies-rich.ts`. Dossier commit `83aaf8a32bbe7f4f408d49ed60974bbfb7775b18`; final biography commit `47cb3ec4e5b0f76a446dfada5e303c0194b83289`.
- Build + Pages preview run `48869806077` succeeded. Artifact `16566227685`, digest `sha256:cef20eae9c843beeca80f98bb6d7d0d92e7170bcd4bfe4c07678353e01627835`; inspected `characters/rich/index.html` and confirmed the added Cast paragraph. This workflow is preview, not production Pages. Keep the WIKI candidate `reader_source_present_pending_production_verification`; no production marker is claimed.
- MAIN counterpart: `src/content/people/rich.md`, commit `c20d9cffdcb9d830674253cb5308a989ceba5e07`, exact production verification succeeded in run `48869790619`; this is the richer person-first scene, not copied WIKI prose.
- Dedupe: Pass 23 Korea/Woohyuk, Pass 24 ShiyaX/DarkAsrai/Aizzy, Pass 36 Shame Ranking/Panda/Ansun/Milo and Pass 61 Panda/Eos/Candy already have reader owners; no duplicate prose added.
- BACKROOM remains open/unconsumed (`last_consumed_sha=null`); full null-baseline reconciliation incomplete. Distinct accepted A/B remainder unknown/not certified/not zero. No miner branch merged or consumed SHA advanced.


## 2026-12-11 13:00 PST — Photo Submissions parity and branch census

- Full MAIN repository branch census: 138 branches; 30 miner branches (26 slash-style, 4 hyphen-style). Every miner tip SHA matches the persistent census; no new or advanced miner refs.
- Assigned Photo Submissions branch `archive-miner-photo-submissions-2021` reviewed at HEAD/consumed SHA `d45d441feca0110e9495f49b13df9666982bb45c`: checkpoint, cumulative site candidates, the 2026-08-27 early-repeat and HamitteY candidates, and current MAIN person pages/ledgers checked. HamitteY, LEXI, Laila, Miihi, Gilli, Anthos, Sye, Cookie, Han, and DarkAsrai material in this slice already has reader owners. No duplicate reader prose or unsupported media credit added.
- Photo family remains open: 28 named files classified; 34 cumulative headings dispositioned (16 reader-covered, 14 workflow-verified, 3 source/provenance-blocked, 1 superseded); two aggregate handoffs remain open; accepted A/B remainder unknown/not certified/not zero. Missing reply parents `835940038549569627` and `872535327926009928`, winner-to-poster bridge `795646309440815114`, inaccessible media `835598011547516950` / `850373606083919892`, Type-X context `897041554089332737`, Mërcy context `907472763281887304`, event visibility and media-credit holds remain unresolved.
- Anti-starvation: Club-Only 2021–2026 checkpoint re-read at its consumed HEAD; 11 locked A/B findings and retrieval blockers unchanged. BACKROOM root checkpoint triaged; stale through Pass 12, with newer pass handoffs remaining delegated to its other integrator. Neither cursor advanced.
- No reader files changed on either surface; no MAIN production build or WIKI production Pages deployment was triggered by this metadata-only review. Current independent production workflows remain: MAIN run `48869790619` success; WIKI build `48870498367` success and preview `48870498278` success. These are not new deployments for this review.
- No miner branch merged; no consumption SHA advanced. Photo Submissions remains `review_overdue`, not exhausted.
