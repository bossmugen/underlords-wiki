export type NarrativeSection = {
  period?: string;
  title: string;
  paragraphs: string[];
};

export type CharacterNarrative = {
  intro: string[];
  sections: NarrativeSection[];
  closing?: string[];
};

export const narrativeCharacterBios: Record<string, CharacterNarrative> = {
  mugen: {
    intro: [
      "Mugen is the founder and permanent Boss of Underlords. That title is the endpoint of the introduction, not the beginning of the story. Before UL had a Discord, a Wall, a judiciary, a birthday calendar, or a strip-club bouncer, Mugen was already moving through overlapping online circles: an older online-family network from another game, and the Dragon Raja social world on NA/Global Server 10. Underlords grows out of both.",
      "The important thing about her arc is that leadership does not make her more distant as the group grows. The opposite happens. The larger UL becomes, the more the archive catches her doing ordinary house labor: greeting people, assigning access, pointing at rooms, organizing events, crediting other people's work, writing boundaries in casual language, getting roasted, falling asleep, digging up screenshots, and eventually building a website about the whole thing. The Boss role stays constant. What changes is what the role has to hold."
    ],
    sections: [
      {
        period: "Before 2020",
        title: "Before Underlords",
        paragraphs: [
          "Mugen did not enter Dragon Raja as a person with no online history. Roughly a year before the game, she already had an online-family circle that included Dean, Key, Zepp, GenGrey and others. Dean already called her mum. Those relationships matter later because UL inherits them rather than creating them. Some people will know Mugen first as Boss; others already know Mugs before there is a club title to attach to her.",
          "Dragon Raja adds a second network. On Server 10, ScarletMoon, 7 Stars and Amaurot dominate the early competitive landscape. ScarletMoon's leader, Intent, is a professional gamer and beta tester who becomes Mugen's partner. He is intensely competitive but refuses to whale in a game whose rankings increasingly reward RNG and spending. Mugen becomes close enough to the club's internal problems to argue with him about how toxic officers are being handled. Intent's answer is not to take the advice. He challenges her to lead a club herself.",
          "That challenge is the cleanest causal beginning of Underlords. The club is not founded because Mugen wakes up wanting a Discord bureaucracy. It begins because somebody tells her, in effect, that if she thinks leadership can be done differently, she should prove it. By March 2020, after the Altissa chapter that produces the later founding circle, she does."
        ]
      },
      {
        period: "March–December 2020",
        title: "Founding the club, then accidentally building a house",
        paragraphs: [
          "Mugen starts Underlords in March 2020. Ritha, WolfPhenix, Suzimasu and HyaLuna come with her from Altissa, creating the five-person founding circle, but the founding action remains Mugen's. The distinction matters because the rest of the story repeatedly shows her widening responsibility without flattening everybody around her into extensions of the Boss.",
          "The early archive is still recognizably a game-club record: recruitment, roles, server competition, event reminders, permissions. But Mugen's own activity keeps pushing the club toward something more domestic. In the Lobby she can route somebody toward Whiskey in one all-caps sentence; months later the same work is becoming a repeatable welcome process with roles, the server map and social rooms. In Slice, where real-life sharing starts to matter, she draws a blunt line around minors: people can be impulsive, but minors are not part of that impulse. The sentence is casual. The boundary is not.",
          "At the same time, Underlords starts inventing institutions faster than anybody can pretend this is still a normal mobile-game guild. Snow drafts JAG and a twenty-four-charge 'Yeeting' framework while explicitly insisting UL is in no way a military organization. The family Tumbleweed turns social relationships into a map. Anthos can write 'add Dean to Mugs' because the older mother/son relationship already exists and now needs a line on the diagram. Mugen's leadership is becoming less about winning Dragon Raja and more about holding together a space where game logistics, privacy, friendship, jokes and fake government all occupy the same server."
        ]
      },
      {
        period: "2021–2022",
        title: "The club learns how to remember itself",
        paragraphs: [
          "By 2021, UL is no longer only managing people in the present. It starts building systems for remembering them. Photo Submissions runs in recurring rounds. Voice Challenge gives members another way to present themselves. Biodata opens in September after the room starts talking about wanting to know one another better, and the server begins formally cataloguing its own cast. Mugen is often the person with the permission to open the room or make the announcement, but the archive repeatedly preserves other people's contribution: Han's media work, Ren's challenge hosting, WolfPhenix's art, Snow's governance work. Her authority does not have to swallow authorship.",
          "The same period also makes the difference between 'the game' and 'the people' increasingly explicit. Members drift from Dragon Raja at different speeds. Aeshleen says the game is over for her; Mugen answers that she will always be part of the UL family. This is not a legal lifetime-membership rule. It is a recurring way Mugen talks when the original activity stops being enough to explain why everybody is still here.",
          "That house language becomes more meaningful because the front door is also getting more formal. By late 2022, welcome messages include the Discord Tour, Biodata and Whiskey, but also Platelet/minor caution, sensitive-topic boundaries and directions to move conflict into DMs. The club has grown enough to need procedure. Mugen's role becomes partly translation: turn procedure back into something that still sounds like the house. Daya also had a peer's shorthand for Mugen's volume control: `quick outburst, then she goes for a nap` — `SCREAM then *silence* THEN SCREM AGAIN`. She wasn't just calling her loud; she had the silence and the second arrival mapped too. Built-in intermissions, apparently."
        ]
      },
      {
        period: "2023–2025",
        title: "The game becomes optional; the mythology does not",
        paragraphs: [
          "The 2023 anniversary period is where UL becomes openly self-aware about having lore. Mafia rooms, character art, Mugshots, stories and anniversary projects turn the group into its own fictional universe while the real people remain visible underneath. When Mugen announces the Mafia Anime and Bios surprise, she names Snow and Ren as the people behind it. When WolfPhenix drops the huge anniversary artwork in the Louvre, Mugen sends the room to Wolf's post rather than absorbing the object into a generic 'UL made this' voice. This is what mature leadership looks like in her archive: she is still the loudspeaker, but she keeps pointing away from herself when the work belongs elsewhere.",
          "The same year also produces the cleaner statement of what UL has become. Mugen tells the server, 'This is your house' and that the circus tent is always open. Around the same period, the archive preserves 'real leather papa' as a recurring Mugen signature and catches her asking whether everybody in UL is short enough to qualify as Hobbits. These are funny details, but they matter because they show the public Boss identity and the private house register collapsing into one another. There is no ceremonial version of Mugen that replaces Mugs.",
          "By 2024 and 2025, ordinary life increasingly outruns Dragon Raja as the main plot engine. Voice rooms, food, work, pets, naps, recipes and daily conversation keep the community coherent while the originating game loses custody of the social world around it. Mugen's earlier family/house language therefore stops sounding aspirational and starts reading like description. UL survives because it has already learned to exist outside the thing that created it."
        ]
      },
      {
        period: "2026",
        title: "The reunion turns memory into a new project",
        paragraphs: [
          "The 2026 reunion does not begin as a formal anniversary special. People simply start coming back. Old iconography is recognized. WolfPhenix digs up Dragon Raja screenshots. The Wall becomes a recovery surface again. Rummy reposts the Tumbleweed. Different generations of the server recognize one another and describe the room as a family reunion.",
          "Mugen's role in this phase is different from 2020 but connected to it. She is no longer trying to prove she can run a game club after somebody challenged her to do it. She is trying to make six years of accumulated relationships, jokes, roles and evidence legible without flattening them. The website becomes part of the reunion while the reunion is still happening: people react to old material, correct identities, laugh at recovered screenshots and watch themselves become characters in the archive.",
          "That closes the loop without actually ending it. Underlords begins with a challenge about whether Mugen can lead. Six years later the harder problem is not leadership in a mobile game. It is stewardship: how to preserve a community that outlived its original reason for existing without turning it into a museum or a mythology that erases the people."
        ]
      }
    ],
    closing: [
      "Mugen's biography is therefore less a rise through ranks than an expansion of scale. She starts by founding a club. The club becomes a house. The house develops rules, rooms, staff, family language, art, rituals and an evidence problem. Through all of it, the formal title barely changes: Boss. What changes is what everybody means when they say Underlords."
    ]
  },

  gabu: {
    intro: [
      "Gabu is one of Underlords' current Underbosses, but her biography makes more sense if the rank comes later. She is Brazilian, ethnically Japanese, works in coding/technology and does taiko. Inside UL she eventually becomes associated with systems work, hydration reminders, Bulbasaur, practical care and a reputation for remembering the answer when everybody else has apparently decided memory is optional.",
      "The useful arc is not 'shy person becomes competent.' She is already capable. What changes is how comfortably that capability becomes visible inside the group. Her own account of joining emphasizes language anxiety and shyness; later archive scenes show her maintaining event machinery, handling front-door logistics, being used as social shorthand, and eventually occupying one of the two Deputy seats."
    ],
    sections: [
      {
        period: "2020",
        title: "Joining while still unsure of the room",
        paragraphs: [
          "Gabu's earliest character material is valuable because it does not look like the later Underboss file. In September 2020, Anayss describes a DM exchange in which both women are effectively telling each other they do not understand what is going on. Gabu quotes the confession and answers with delighted all-caps agreement. It is mutual confusion rather than incompetence, and it gives the later story somewhere to go.",
          "Gabu later explains the social side herself in QOTD. English felt like a barrier when she joined. Anthos encouraged her. Ansun/Souta was among the first people she talked to while both were newer. Her own joke for the change is that she went from shy toward more 'dumdum.' The wording matters because it frames confidence as permission to become less guarded, not as a total personality replacement.",
          "By October 26, Gabu was comfortable enough to use the room's most cursed shorthand as reassurance. Rooks says `That is alabama`; Gabu quotes him and answers `uwu dw look at me anthos and ansun`. She does not unpack the math. She points at herself, Anthos and Ansun and trusts the room to follow. The `dw` is the funny part: a little `don't worry` delivered as if this relationship math is perfectly ordinary."
        ]
      },
      {
        period: "2021",
        title: "The robot gets a runbook; Gabu still checks the date",
        paragraphs: [
          "The work that made Gabu easy to rely on was mostly unglamorous. Throughout 2021, she kept the Saber calendar alive: changing event dates and titles, checking lists, fixing schedules. Demolition needed a date; Broken Contests needed a title; Photoshoot needed a reminder before somebody remembered to close submissions.",
          "She applied the same no-drama care to people, not just schedules. On January 6, 2021, ToniTan told Staff that school would make her appear less often; Gabu replied, `No worries bb, real life first! Good luck at school!!!`. No attendance bargaining, no guilt trip. She wished ToniTan luck and let the rest of life take its turn.",
          "She also let other people improve the machinery. In August 2021, Sye looked at Gabu's separate open/close events and suggested using one event with an on/off date. Gabu answered, `Ohhh yeahhh, I didn't think about that!! Tysm sye🤩 🤩`. The exchange is almost aggressively normal: Sye saw the cleaner shape, Gabu took it, and nobody had to make a hierarchy out of who had the first idea.",
          "In September, Gabu treated the public close message like something worth testing: she made a throwaway FESTIVAL event, moved it to run immediately, watched Saber print the full banner, then created a separate production event for the scheduled deadline. The dates do not line up: the bot was scheduled for September 20, but Sota is the one closing submissions in the public room on September 24. Nobody explains why, so there is no honest bot-failure story to tell. By SCARY in October, Saber itself was posting the public close. Gabu had made the robot the closer, but she was still checking what it said.",
          "September 29 gave her a more literal date correction. Gabu created the NIGHTLIFE closure/results event `2b0ljz`, moved the same object to October 18, then reopened it twenty-six minutes later and changed the close to October 11. Twenty-six seconds after that she posted and pinned the full schedule: submissions Oct. 4–11, judging Oct. 12–17, winners Oct. 18. Anayss repeated the same dates in her October 10 `LAST HOURS FOR SUBMISSIONS` reminder. Gabu kept the entry deadline, judging window, and results day separate instead of letting one event title do all the work.",
          "FAMILY gave her a sharper version of the same job. On November 14, Anthos was still telling entrants the round closed on the 15th; that evening Gabu moved the existing Saber close object `g5oay` to November 19. By the 18th, Anthos’s public schedule had caught up. Gabu did not replace the event or rebuild the reminder. She moved the date on the thing already doing the work. Same object, four more days, no fuss: setting a calendar once is one thing; looking after it is another.",
          "By December, Gabu had pinned `Photoshoot Event commands`, reusable templates for opening rounds, example pictures, judge deadlines, and closure/results notices. When Saber gave her December 6 opening a December 2 start, she corrected the same event 23.520 seconds later. That same December 6, she opened WINTER by celebrating the Photoshoot’s first successful year and telling participants, `we can’t wait for another year with you all!` Her event work had a public voice as well as a back-end one: she kept the dates straight and greeted the people the rounds were for. The robot got a runbook; Gabu still checked the date.",
          "That competence never made her solemn. In September 2021, Gabu announced `This is why I'm not naked anymoreeee`, then reversed herself in the same breath: `everyone wants my nipples cold lol so imma strip`. Rich replied directly, `Go for this is strip club`; a few minutes later Gabu came back with `:bunpoledance:`. Gabu supplies the U-turn, Rich supplies the venue ruling, and the emote keeps the joke moving. The person keeping the calendar straight is also perfectly happy to let the room's imaginary Stripclub rules do the punchline."
        ]
      },
      {
        period: "2022",
        title: "The quiet member becomes a person other people rely on",
        paragraphs: [
          "By early 2022, Gabu is visible at the front door as well as in the control room. In Lobby she asks newcomers for the exact fields needed for role assignment and closes the exchange warmly. In QOTD, meanwhile, she narrates the earlier shyness from a position of greater comfort. The two threads meet: the person who once worried about language is now one of the people explaining what the next person needs to do.",
          "Her social identity is also becoming more specific. Hydration reminders accumulate until 'Drink water reminder' can live as a display identity. Bulbasaur moves from personal preference to shared shorthand because Gabu and several other members independently keep returning to it. Souta identifies her with Bulbasaur; Gilli simply says 'Gabu is bulbasaur'; Gabu later chooses Pokémon as a world and asks for the biggest one. The joke only works because the room already knows what it means.",
          "This is also where relationships become part of the biography rather than a separate chart. Anthos belongs to the story as the person Gabu remembers encouraging her when English felt like a barrier. Ansun belongs as an early contact. Anayss belongs as the person caught in that early mutual-confusion scene and later becomes the other current Underboss. The current command pairing therefore sits on top of older social history rather than appearing from nowhere on an org chart."
        ]
      },
      {
        period: "2023–2024",
        title: "Competence stops being the whole joke",
        paragraphs: [
          "As UL moves further away from being only a Dragon Raja club, Gabu's file broadens. Her Mafia self-mythology casts her as quiet and protective, including the line that anyone hurting her family risks being eaten alive. The werewolf is fiction; the protective orientation has parallels elsewhere. Woosung describes Gabu as someone who validates feelings, gives advice and makes people comfortable. Hydration has already turned care into a running bit. The archive does not require choosing between technical competence and softness.",
          "In 2024 another small QOTD answer gives the biography a useful outside-UL dimension. When Gilli imagines her working with sea animals, Gabu says she had wanted to go into the 'sea animal area' before becoming a 'tech nerd.' That does not prove a degree or abandoned profession. It does show that the current coding identity was not the only future she once imagined.",
          "The Wall catches her joining a joke about herself without a long explanation. Nobu says **`Nobu and Gabu sound nice together`**; somebody answers **`get a room`**; Gabu replies directly to Nobu: **`I ship`**. She doesn't duck the bit or make Nobu carry it alone. Nobu supplies the pairing; Gabu gives it the last word. The joke stays about the sound of two names, and Gabu is very much in on it."
        ]
      },
      {
        period: "2026",
        title: "The group remembers what it used her for",
        paragraphs: [
          "During the reunion-era favorite-memory discussion, Oyasumi remembers Gabu as the person who knew all the answers. Mugen says the group did the activity for years and still followed Gabu instead of learning the answers themselves. Gabu arrives the next morning and says she had been proud of her memory then.",
          "That memory lands because the earlier archive has already shown the same social function in less quotable forms: maintaining schedules, remembering configurations, understanding the system, asking for the right fields, making routine care repeatable. By 2026 the group has compressed years of that into a character reputation: if Gabu knows, everybody else can stop pretending they were going to memorize it."
        ]
      }
    ],
    closing: [
      "Gabu's current Underboss role is therefore not the biography's plot twist; it is the institutional version of a place she has been growing into for years. The early record preserves uncertainty and language-consciousness. The middle years show repeated technical and social maintenance. The later years show the room turning those habits into affection, jokes and reliance. She does not become a different person. She becomes easier for the archive to see."
    ]
  },

  anayss: {
    intro: [
      "Anayss can lose the Dragon Raja map and still be the person everyone else asks for directions. She keeps the practical part of UL moving—welcomes, reminders, battle windows, safety notes—but never quite sounds like a help desk. A \`Haiii\`, a \`wb ❤️\`, a typo, a little face; the instruction arrives with the person still attached.",
      "She is not the person who always knows where everything is. She is the person who notices what the next person needs and gets them moving. The same woman can turn a five-minute deadline into a chant and a coffee request into four separate messages."
    ],
    sections: [
      {
        title: "THE MAP LOSES; THE ROOM GETS DIRECTIONS",
        paragraphs: [
          "In September 2020, Anayss admitted the Dragon Raja map made her lag because she got lost so often. A few months later she was pointing newcomers toward the UL Discord Tour, then repeating the practical handoff across Lobby: missing intake details, role checks, Rules, Biodata, Whiskey, Club Only. The maps are different; the instinct is the same. She may not know which in-game turn is correct, but she can get somebody else to the right Discord room.",
          "Her welcomes rarely sound like a form letter. \`Haiii\`, \`wb\`, \`You made it!!\`, a heart, a face, then the next step. When the bot treats Noether like a new arrival, Anayss answers \`@Noether wb ❤️\`. The machine has the paperwork; Anayss remembers the person. By May 2024, the directions carry the safety rules too: light-pink names are Platelets/minors, sensitive topics stay out of the server, and problems go to DMs before she points people toward Biodata, the server index and Whiskey. She is not just showing somebody where the rooms are; she is making sure they know how to move through them without leaving anybody unprotected."
        ]
      },
      {
        title: "SHE REMEMBERS PEOPLE, NOT JUST FORMS",
        paragraphs: [
          "Noether's story moves from \`wb ❤️\` at the Lobby door to an offline cake. Anayss posts \`Today I met @Noether! She baked a cake for me ❤️\`; Noether answers \`A date with ana\`. The cheeky reply gets its laugh, but the scene has already moved beyond the server: somebody remembered somebody and brought cake.",
          "The same instinct shows up when Zayvior returns. Anayss gives \`You made it!!\` before she sends the next arrival through the full room map. She adjusts the amount of explanation to the person in front of her; a familiar name does not get treated like a blank form."
        ]
      },
      {
        title: "A DEPUTY WHO WATCHES THE CLOCK",
        paragraphs: [
          "Battle Sim has ten minutes left; Dragon Breath is up; Clash starts in ten. Anayss doesn't just repeat the alert, she adds the useful detail or tells Staff where to go. Star of Cassell becomes a running dispatch: vote, get your diamonds, move. By 2024 she is still doing it at full volume: \`CLAIM DRAGONBREATH GUYS\`, then \`DB NOW GUYS LETS GO!!!!!!\`. Sometimes the dispatch arrives as \`STAR OR CASSELL IS UPPOPOO\`, which is not the spelling of an official notice but does get the room's attention. The typos do not cancel the job; they are part of the delivery."
        ]
      },
      {
        title: "GABU AND THE ART OF BEING EQUALLY LOST",
        paragraphs: [
          "Anayss and Gabu were already managing to be mutually confused in September 2020. Anayss retold a DM exchange where each of them was asking the other what was happening; Mugen nearly choked on gum, and Gabu answered with laughter. Later Gabu can answer Anayss's coffee GIF with \`maam drink water too\`. They can be equally lost in the plot and still look out for each other.",
          "Tumbleweed once filed Anayss under Gabu's \`boyfriend\`, one more attempt to make the family tree do the work of a group chat. By May 2022, Anayss was still carrying the family-map joke onto the Wall, posting two images under \`OWO UL reuniting families since 2020\`."
        ]
      },
      {
        title: "THE WALL HAS AN EXIT HATCH",
        paragraphs: [
          "Anayss knows the Wall's grammar well enough to welcome Erys with \`welcome to wall of shame Emiii hahaha\`. When a reply starts going sour, she can point people to \`#🥃💬｜whiskey-room ^^\` instead of writing a lecture. The redirect is a tiny, useful gesture: the conversation gets another room, and nobody has to make a performance out of the move.",
          "During nickname-change chaos, she reminds people they can change an uncomfortable server nickname back themselves, then drops \`:SipTea:\`. Boundary and exit hatch in one breath. She can keep the room ridiculous without asking anybody to stay in a joke they do not want."
        ]
      },
      {
        title: "Petty Crimes",
        paragraphs: [
          "The coffee campaign: \`Need coffee\`, \`Need cogfee\`, the same Snow White \`all the coffee\` GIF, then the September 22 four-message boot sequence \`i\` → \`nneed\` → \`coffee u.\` → \`u\`. Gabu's \`maam drink water too\` remains the only sensible intervention.",
          "On September 1, 2021, Anayss tagged HamitteY and Nhou with \`we lost a moo!\`. The morning had already developed a cow vocabulary; whether this was a callback or a fresh livestock emergency, Anayss was not going to let it go unreported.",
          "She once admitted she'd watched \`so many otter's vids lol\`. No explanation offered; the otters got their line."
        ]
      },
      {
        title: "THE TITLE DOESN'T FIX THE MAP",
        paragraphs: [
          "Today Anayss holds one of UL's two Underboss / Deputy seats alongside Gabu, with Battle Leader and Game Officer responsibilities. The titles fit the work people actually saw: orientation, reminders, battle timing, and the occasional calm reroute. They do not erase the lost-map jokes, the typos, or the coffee problem. She is useful without being polished, and that is a much better fit than pretending the job came with a built-in GPS."
        ]
      }
    ],
    closing: [
      "Anayss is the person who can point a newcomer to the right room, tell Staff the event window is closing, and then lose a cow in the Wall. She keeps things moving without pretending she has every map memorized."
    ]
  },
  persephone: {
    intro: [
      "Persephone has a very particular order to her courage: the picture goes up, then the apology arrives. The handle has a heart in it; the Photoshoot entries come months apart, and the second one gets a softener after the fact.",
      "When Mugs calls `persephone home` at the 2026 reunion, Persephone answers with hello, breakfast, and then the news that hunger has returned. No speech, no grand re-entry. Straight back to ordinary conversation."
    ],
    sections: [
      {
        title: "SHE POSTS FIRST, THEN APOLOGIZES",
        paragraphs: [
          "Persephone enters FLOWERS and FESTIVAL in separate Photo Submissions rounds. After the FESTIVAL picture is already posted, `my submission ^^ sorry if it’s not perfect lol` arrives seventeen seconds later. The apology does not prevent the contribution; it follows it. That is a more useful detail than turning one caption into a permanent insecurity label."
        ]
      },
      {
        title: "THE CALL HOME WORKS",
        paragraphs: [
          "At the reunion, Mugs' `persephone home` gets an answer. Persephone says hello, confirms breakfast, and then admits hunger has returned. The gap is years long; the exchange takes about one breath to become familiar again."
        ]
      }
    ],
    closing: [
      "A heart in the handle, two submissions months apart, one apology after the upload, and a return that immediately gets to breakfast: Persephone's story is modest, but it has its own shape."
    ]
  },
  sarabunny: {
    intro: [
      "SaraBunny arrives in the Lobby already naming Underlords as her club. After that, she uses the place for small, ordinary questions and practical heads-ups: photo limits, a stretch of lower activity, and the sort of everyday uncertainty people bring to a room they expect to answer.",
      "Five years later, the reunion does not need a formal introduction. Mugs greets her as `BUNNY`; Sara answers the room as `my loves` and says she missed everybody."
    ],
    sections: [
      {
        title: "SHE ASKS THE SMALL QUESTIONS",
        paragraphs: [
          "Sara asks how many photos can go in, gives the room a heads-up before being less active, and later wonders whether saying `brr` when cold is weird. These are tiny exchanges, but they make her feel like a person using UL rather than a profile waiting to be filled in."
        ]
      },
      {
        title: "BUNNY IS ALREADY A RECOGNITION",
        paragraphs: [
          "At the 2026 reunion, Mugs and Rooks greet Sara as `BUNNY`, Gilli answers with `SARAAAAAA`, and Sara calls the room `my loves`. Sara says she missed everybody and had not talked to anyone in almost five years. The welcome and the return happen in the same breath."
        ]
      },
      {
        title: "PETTY CRIMES",
        paragraphs: [
          "The `brr` question belongs here: Sara was genuinely unsure whether saying it when cold was weird, so she asked UL. Tiny question, full room consultation."
        ]
      }
    ],
    closing: [
      "Sara's style is low-ceremony and affectionate: ask the small question, tell people when you'll be quiet, then return with `my loves` before anybody needs to write a reunion speech."
    ]
  },
  seth: {
    intro: [
      "Seth's first line has a memorable username: `代码_错误`. Seth gives it as the IGN, names Underlords as the club, and lets Mugen walk through the Discord setup. At the 2026 reunion, the animal question gets two answers: lynx and Siberian tiger."
    ],
    sections: [
      {
        title: "A VERY SPECIFIC INTRODUCTION",
        paragraphs: [
          "Seth checks in as `代码_错误` / seraph_000 and names Underlords as the club. Mugen handles the server welcome and orientation; there is no entrance speech beyond that."
        ]
      },
      {
        title: "PETTY CRIMES",
        paragraphs: [
          "Asked for an animal, Seth answers `Linx...Siberian tiger...`. Two excellent animals; no follow-up essay required."
        ]
      }
    ],
    closing: [
      "Code-error at the front door, lynx and Siberian tiger at the other end: Seth keeps his answers short and extremely specific."
    ]
  },
  mariamoon: {
    intro: [
      "MariaMoon<3 came through the Lobby in July 2021 with a heart in her IGN and very little awake brain left for the intake form. Anthos greeted her enthusiastically, got the welcome moving, and pointed her toward the tour and rules. Five years later, the same account found its way back into the reunion before it could remember which game had originally put everyone in the same chat."
    ],
    sections: [
      {
        title: "ANTHOS HAD THE DOOR",
        paragraphs: [
          "The Lobby exchange is wonderfully low-ceremony. Anthos answers Maria's arrival with an enthusiastic hello, handles the role handoff, and sends her toward the server tour. Maria supplies the IGN and club, then admits she is literally half awake. Anthos replies purrfect. Nobody makes her perform a grand introduction; the welcome is already doing the work."
        ]
      },
      {
        title: "THE PEOPLE CAME BACK. THE GAME NAME DID NOT.",
        paragraphs: [
          "At the August 2026 reunion, the same stable account returned and asked what game the group had originally played. Dragon Raja eventually came back to mind. The funny part is not simply forgetting a title: she remembered enough of the people to come back first, then had to reconstruct the premise. Even her 2021 introduction had a sleepy little underlords? right? tucked into it. Five years later, the question had expanded from the club name to the game itself."
        ]
      },
      {
        title: "PETTY CRIMES",
        paragraphs: [
          "Half-awake paperwork. The Lobby asked for an introduction; Maria supplied the useful bits and immediately disclosed that consciousness was still buffering.",
          "Forgot the original game, not the route back to the people. Priorities."
        ]
      }
    ],
    closing: [
      "MariaMoon's reunion story is a small one, but the return has a lovely order to it: familiar people first, Dragon Raja second, paperwork whenever the brain comes online."
    ]
  },
};

const requiredNarrativeBios = ["mugen", "gabu", "anayss", "persephone", "sarabunny", "seth"];
for (const id of requiredNarrativeBios) {
  if (!narrativeCharacterBios[id]) {
    throw new Error(`Priority character ${id} lost its chronological narrative biography.`);
  }
}
