export type Character = {
  id: string;
  name: string;
  aliases?: string[];
  billing: "main" | "recurring" | "legacy" | "guest";
  role: string;
  era: string;
  logline: string;
  tags?: string[];
  relationships?: Array<{ name: string; note: string; href?: string }>;
  quotes?: string[];
};

export type Season = {
  year: string;
  title: string;
  subtitle: string;
  summary: string;
};

export type Episode = {
  id: string;
  title: string;
  season: string;
  date: string;
  kind: string;
  logline: string;
  cast: string[];
};

export const characters: Character[] = [
  { id:"mugen", name:"Mugen", aliases:["Mugs","bossmugen"], billing:"main", role:"Founder · Boss", era:"2020–present", logline:"Starts Underlords, names half the furniture, keeps the receipts, and somehow becomes both narrator and recurring suspect.", tags:["Founder","Boss","Real Leather Papa"], relationships:[{name:"Dean",note:"online son; relationship predates Dragon Raja / UL",href:"/characters/dean"},{name:"GenGrey",note:"older friendship predating UL",href:"/characters/gengrey"},{name:"Han",note:"Biodata / media work",href:"/characters/han"}], quotes:["Family reunion","UL website but only for us lol"] },
  { id:"snow", name:"Snow", aliases:["Snowfyre"], billing:"main", role:"Pit Boss · Judgemen · Game Officer", era:"2020–present", logline:"Senior adviser, governance specialist, recurring legal department, and permanent target of the old-man allegations.", tags:["Officer","Judgemen","Snow is old"] },
  { id:"gabu", name:"Gabu", billing:"main", role:"Underboss · Game Officer", era:"2020–present", logline:"Systems brain, hydration department, and the person most likely to make care sound like routine maintenance.", tags:["Underboss","Drink Water Reminder","Hydration Department"], relationships:[{name:"Anthos",note:"Encouraged Gabu when English felt like a barrier; Gabu later includes Anthos in her Alabama/Tumbleweed reply with Ansun.",href:"/characters/anthos"},{name:"Ansun",note:"Named alongside Anthos in Gabu’s `uwu dw look at me anthos and ansun` reply to the Alabama/Tumbleweed joke.",href:"/characters/ansun"}], quotes:["uwu dw look at me anthos and ansun"] },
  { id:"ren", name:"Ren", aliases:["RV","RΣN"], billing:"main", role:"Caporegime", era:"2020–present", logline:"Retrieval engine, relationship index, and one of the people most likely to remember exactly which old thing everyone is talking about.", tags:["Officer","Archive memory"], quotes:["This is where shame worthfull moments of People’s history"] },
  { id:"wolfphenix", name:"WolfPhenix", aliases:["Wolf Phenix","Wolfie"], billing:"main", role:"Founder · Caporegime · News Editor", era:"2020–present", logline:"Founding-circle witness, screenshot archaeologist, and the person who can casually produce a six-year-old receipt mid-conversation.", tags:["Founder","Officer","News Editor"] },
  { id:"sye", name:"Sye", aliases:["Life","Syenitha","Sadako"], billing:"main", role:"Caporegime · Game Officer", era:"2020–present", logline:"Officer, late-era continuity voice, and one of the clearest bridges between the Dragon Raja club ending and the people not ending with it.", tags:["Officer","Game Officer"] },
  { id:"gilli", name:"Gilli", billing:"main", role:"Consigliere", era:"2020–present", logline:"Senior adviser with a habit of accumulating people, bits, responsibilities, and increasingly specific emotional-support objects.", tags:["Officer","Collection behavior"] },
  { id:"oyasumi", name:"Oyasumi", billing:"main", role:"Consigliere", era:"2020–present", logline:"Front-door continuity, screenshot-court dialect, and the kind of person who can walk back into a room years later without the room forgetting the rhythm.", tags:["Officer","Consigliere"] },
  { id:"rummy", name:"Rummy", aliases:["phenomenal_lamb_14960","Anna"], billing:"main", role:"Sniper · Party Director Apprentice · Game Officer · Platelet", era:"2020–present", logline:"Handoff character: recruiter, apprentice, gardener, recurring maintenance worker, and reunion-era keeper of the giant family tree.", tags:["Sniper","Platelet","Parterre Gardener"] , quotes:["Ah yes the *trees*","U can’t even see the name LMFAAOAO"]},
  { id:"han", name:"Han", aliases:["Nai","nai6965","."], billing:"main", role:"UL Media Director · filmmaker", era:"2021–present", logline:"The camera department. Designs Biodata, organizes voice/media work, and quits the game without quitting the club media job.", tags:["Media Director","Filmmaker","Never an Officer"] },
  { id:"mia", name:"Mia", aliases:["Maho","Miaka"], billing:"main", role:"Pit Boss · UL Interrogator · Game Officer · Platelet", era:"2021–present", logline:"Short replies, fast reactions, and an alarming ability to turn somebody else's blank-canvas idea into communal doodles, themed sequels, and eventually a banana poster.", tags:["Officer","Interrogator","Platelet"] },
  { id:"nobu", name:"Nobu", aliases:["Xuseio"], billing:"main", role:"UL Party Director", era:"2020–present", logline:"Event/programming brain whose return in 2026 gets treated like a restaurant reopening and then immediately becomes part of the family reunion.", tags:["Party Director","Events"] },
  { id:"ansun", name:"Ansun", aliases:["Souta","Sou","颯太"], billing:"main", role:"Caporegime", era:"2020–present", logline:"The hallway guide who could turn one QOTD prompt into a cast list for the whole room.", tags:["Officer","Caporegime","QOTD","Question-writing"] },
  { id:"daya", name:"Daya", aliases:["Dayadream"], billing:"main", role:"Pit Boss · Recruiter", era:"2020–present", logline:"Warm, quick front-door guide who puts real life ahead of game dailies, moves newcomers through the house without leaving them stranded, and keeps asking who bears the consequences when a choice lands.", tags:["Officer","Recruiter","QOTD","Human-first planning","Petty Crimes"], relationships:[{name:"Gabu",note:"low-friction manga-site exchange: Daya asks where Gabu reads, Gabu answers, and both admit the free-source motive without turning it into a fandom ranking",href:"/characters/gabu"}], quotes:["i usually do \"(NAME) manga free\" on google, but i gotta be more careful of viruses LOL"] },
  { id:"anthos", name:"Anthos", billing:"main", role:"Pit Boss", era:"2020–present", logline:"Officer and family-map co-conspirator; one of the people who treats the Tumbleweed as editable social infrastructure instead of a sane diagram.", tags:["Officer","Tumbleweed"] },

  { id:"ritha", name:"Ritha", billing:"legacy", role:"Founder · retired Officer", era:"2020–", logline:"Founding-circle member who came with Mugen from Altissa and remains part of the permanent origin cast." },
  { id:"suzimasu", name:"Suzi", aliases:["Suzimasu","Mob","BAPE","Sushi","mob_bape","Mob | BAPE"], billing:"legacy", role:"Founder · retired Officer · Consigliere", era:"2020–", logline:"Founder and retired Consigliere whose scary first impression did not survive ordinary exposure: brisket, forgotten bathroom drinks, alien conversations, voluntary Wall self-incrimination, and a habit of reassuring Ren without leaving the joke.", tags:["Founder","Retired Officer","Consigliere","Streetwear","BAPE","Wall","Smoked meat","Petty Crimes"], relationships:[{name:"Ren",note:"Ren once `sensed danger`, later greeted the returning Mob with `Welcome home~`, and on the Wall gets `Aww it’s okay` / `I still wuv you` when her self-roast turns tender. The intimidating first impression and the easy reassurance belong to the same long-running peer rhythm.",href:"/characters/ren"},{name:"Mugen",note:"Mugen can greet a resurfacing Suzi by name and later summon Mob with `Bbq bb`; the shorthand works because smoked meat is already ordinary Suzi territory.",href:"/characters/mugen"},{name:"Tofu",note:"Suzi will apparently try mustard on watermelon and still refuse to dignify Tofu calling watermelon itself gross. Experimental fruit decisions do not cancel fruit loyalty.",href:"/characters/tofu"}], quotes:["Trying to win the wall of shame awards","Aww it’s okay @RΣN","I still wuv you","SMOKED MEAT ANYKIND GIBBBB","I can explainnnnnnn"] },
  { id:"hyaluna", name:"HyaLuna", billing:"legacy", role:"Founder · retired Underboss", era:"2020–", logline:"Original Luna, founding-circle member, and historical Underboss. Distinct from later Candy/Luna." },
  { id:"yumi", name:"Yumi", aliases:["Yummibears"], billing:"legacy", role:"retired Officer", era:"2020–", logline:"Early full Officer and one of the recognizable faces of the 2020 command cast." },
  { id:"illien", name:"Illien", aliases:["Euros"], billing:"legacy", role:"retired Officer", era:"2020–", logline:"Early Officer. Euros is an alias, not a separate character." },
  { id:"key", name:"Key", aliases:["Captain Chihuahua"], billing:"legacy", role:"retired Officer", era:"pre-UL–", logline:"Older-network friend of Mugen, early Officer, and one of the people whose relationship history extends left of the show's official premiere." },
  { id:"kiro", name:"Kiro", aliases:["Gum","HicUUOOOOGH"], billing:"legacy", role:"retired Officer", era:"2020–", logline:"Full Officer, not a Sniper; one of the returning names in the 2026 continuity era." },
  { id:"nelph", name:"Nelph", billing:"legacy", role:"retired Officer", era:"2020–", logline:"Directly checks into the UL Discord on December 16, 2020 as `Nelphie, Underlords, S-9, 18`; later becomes a full Officer, and the reunion return makes different generations walking into the same episode visible." },

  { id:"dean", name:"Dean", aliases:["Beansprout","Deansprout"], billing:"recurring", role:"Platelet", era:"pre-UL–", logline:"Mugen's online son. Calls her mum. His relationship to her predates Dragon Raja and gives the cast a real prequel timeline." },
  { id:"moon", name:"Moon", billing:"recurring", role:"UL Night Shift Barista", era:"2020–", logline:"Late-room character, nursing-student era witness, and recurring night-shift energy." },
  { id:"hishiro", name:"Hishiro", billing:"recurring", role:"Staff", era:"2020–", logline:"Long-memory cast member whose 2026 return repeatedly lands as pure 'oh god I remember this' energy." },
  { id:"gengrey", name:"GenGrey", billing:"recurring", role:"Staff", era:"pre-UL–", logline:"Older friend of Mugen and Key, later social bridge to New, with roots that predate the UL server story." },
  { id:"new", name:"New", aliases:["Newmal","_newplayer"], billing:"recurring", role:"UL member", era:"pre-UL–", logline:"One of Mugen's older pre-Raja friends. A later scene remembers Mugen recruiting New through GenGrey in another setting, but that route is a later handoff — not New's first meeting with Mugen." },
  { id:"cele", name:"Cele", aliases:["Celeana","Celery"], billing:"recurring", role:"Platelet", era:"2020–", logline:"Platelet with recurring domestic/cleanup energy and enough archive presence to become part of the house furniture." },
  { id:"momo", name:"Momo", billing:"recurring", role:"Staff", era:"2021–", logline:"Couch-era recurring cast; sleep, reactions, and domestic UL make more sense once Momo is in frame." },
  { id:"nhou", name:"Nhou", billing:"recurring", role:"Staff", era:"2020–", logline:"Staff and real-life connection point in Mugen's orbit, recurring across ordinary-life UL scenes." },
  { id:"cookie", name:"Cookie", aliases:["Kuki","Cookies and Juicebox"], billing:"recurring", role:"Staff", era:"2020–", logline:"Recurring friend/cast member whose humor frequently arrives as 'I saw this and thought of you' ammunition." },
  { id:"scar", name:"Scar", billing:"recurring", role:"Platelet", era:"2021–", logline:"Permanent Platelet who learns the Wall's courtroom grammar quickly: float a theory, let the room prosecute it, then make `exposed` do the work of a full sentence.", tags:["Platelet","Wall","Social theory","Exposure"], relationships:[{name:"Gilli",note:"Scar opens a communal joke about Gilli; Gilli denies it and Scar answers `Why not you?`.",href:"/characters/gilli"},{name:"Ansun",note:"Ansun backs Scar's theory with `youre right`.",href:"/characters/ansun"},{name:"Cookie",note:"Cookie's `LIES` gets Scar's `want me to exposed?`.",href:"/characters/cookie"},{name:"Tofu",note:"Scar's `IT’S TRUE` replies appear in the same October Wall cluster; the underlying parent is not reconstructed."}], quotes:["Also Gilli must have some harem here","Why not you?","I knew it all time","want me to exposed?"] },
  { id:"zepp", name:"Zepp", billing:"recurring", role:"Staff", era:"pre-UL–", logline:"Pre-Raja friend of Mugen and one of the older-network characters who makes UL's social prehistory visible." },
  { id:"ryo", name:"Ryo", billing:"recurring", role:"Platelet", era:"2020–", logline:"Platelet brought in through Moon's friendship network." },
  { id:"zoshaa", name:"Zoshaa", aliases:["NintendoShitcube"], billing:"recurring", role:"Platelet", era:"2020–", logline:"Canadian Platelet and recurring archive character with a name history too good to lose." },
  { id:"candy", name:"Candy", aliases:["~Candy~","— Luna"], billing:"recurring", role:"Platelet", era:"2021–", logline:"Candy's Wall dialect runs on Wad00, BOP emotes, a possum scream, and one Moo that gets half the room answering.", tags:["Platelet","Lobby","Wall","Photoshoot","Petty Crimes"], quotes:["Maybe I'm too younger","Wad00","Moo"] },
  { id:"woohyuk", name:"Woohyuk", billing:"recurring", role:"VIP", era:"2020–", logline:"Visitor/family-adjacent recurring cast member with a long trail through memes, family-map material, and the wider social house." },
  { id:"booba", name:"Booba", aliases:["MsThiccy","boobaboo"], billing:"recurring", role:"UL member", era:"2022–", logline:"Checks into the Lobby as MsThiccy / Underlords, then shows up on the Wall a month later with another exhibit and seven Fat_Wheeze reactions. The image itself stays undescribed until somebody actually inspects it." },
  { id:"bubbles-senpai", name:"BubblesSenpai", billing:"guest", role:"Member", era:"2022", logline:"A Lobby intake that turns into a spelling obstacle course: `drunko boobles`, `Bubblesenpai`, and the one fact remembered without hesitation—the club was Underlords.", tags:["Archive cast","Lobby","2022","Petty Crimes"], relationships:[{name:"Mugen",note:"opens the intake with the required fields"},{name:"Ansun",note:"translates IGN and carries the form through to the server tour"}], quotes:["Is me drunko boobles i means bubble","thee clubs names is underlords","doegor how does one say that twice"] },
  { id:"zyrcant", name:"Zyrcant", billing:"guest", role:"VIP · former Amaurot deputy", era:"2020–", logline:"Former Amaurot deputy and UL VIP; formidable at first glance, warmer once familiar, and more protective than people expect." },
  { id:"akariel", name:"Akariel", aliases:["Akariel™","akariel_star"], billing:"guest", role:"Wall regular · Photoshoot participant", era:"2021", logline:"Asked for a place on the Wall before anyone had prepared a charge, then kept feeding it jokes, exhibits, and theatrical exits." },
  { id:"rich", name:"Rich", aliases:["DragonRich"], billing:"guest", role:"VIP · Amaurot leader", era:"2020–", logline:"External-club leader and long-running guest presence; the old Fight Club VC eventually becomes his couch, then a late-era domestic room." },
  { id:"eos", name:"Eos", billing:"legacy", role:"Archive-era Daycare / Wall cast", era:"2021–2023+", logline:"Low-word, high-consequence regular: affection, embarrassment, counter-prosecution, and spare receipts all arrive in compact sentences, to the point that other people start summoning Eos when a Panda needs to be punished.", tags:["Archive cast","Daycare","Wall","2021","Petty Crimes"], relationships:[{name:"Marian Kage",note:"Their visible closeness can hold affection, mutual embarrassment, retaliation, and joking `divorced` consequences without the relationship leaving the bit."}], quotes:["this is war","Debating on sending more","yep.... @Marian Kage cmere"] }
];

export const seasons: Season[] = [
  { year:"2020", title:"Season One — Formation", subtitle:"the guild becomes a house faster than anyone can stop it", summary:"Mugen founds Underlords; the founding circle forms, recruitment accelerates, rooms acquire personalities, JAG appears, fake-family language mutates into the Tumbleweed, and the server starts behaving like it has always existed." },
  { year:"2021", title:"Season Two — Domestication", subtitle:"the cast stops acting like this is only a game", summary:"Biodata, voice challenges, Platelet culture, media work, QOTD precursors, and ordinary-life rituals turn the guild server into a durable social space." },
  { year:"2022", title:"Season Three — Ritualization", subtitle:"somebody has made this recurring programming now", summary:"Roles stabilize, Officer culture deepens, media and meme systems mature, hydration becomes a department, and repeated events become house tradition." },
  { year:"2023", title:"Season Four — Self-Mythologization", subtitle:"the show becomes aware it has lore", summary:"The archive starts looking backward while still producing new material. PR, memes, recurring challenges, and cross-room jokes turn memory into a shared production process." },
  { year:"2024", title:"Season Five — Decoupling", subtitle:"the game is increasingly not the point", summary:"Voice rooms, food, streams, naps, pets, and daily life make the social house legible even when Dragon Raja is no longer the central plot engine." },
  { year:"2025", title:"Season Six — Decommissioning", subtitle:"the guild gets an ending; the cast does not", summary:"The in-game Dragon Raja club is deliberately wound down, old rooms thin at different speeds, and UL remains portable as a social identity across games and off-channel relationships." },
  { year:"2026", title:"Season Seven — Afterlife", subtitle:"family reunion / website arc", summary:"The Wall reopens, old screenshots and Tumbleweed come back out, different generations call it a family reunion, and the cast watches its own archive become a website in real time." }
];

export const episodes: Episode[] = [
  { id:"founding-underlords", title:"The Founding", season:"2020", date:"March 2020", kind:"Origin", logline:"Mugen leaves Altissa to start Underlords; Ritha, WolfPhenix, Suzi, and HyaLuna come with her, forming the five-person founding circle.", cast:["Mugen","Ritha","WolfPhenix","Suzi","HyaLuna"] },
  { id:"discord-house-built", title:"The Discord House Gets Built", season:"2020", date:"April 3–6, 2020", kind:"Server chronology", logline:"UL was already a March 2020 club when its Discord guild object was created on April 3 at 5:40 PM PDT. Announcements followed that evening at 9:54 PM, Lobby object arrived the next morning at 6:14 AM, and Club-Only on April 6 at 8:34 PM. These are object-creation timestamps, not first-message dates; the server was the house built after the club.", cast:[] },
  { id:"jag-24-charges", title:"24 Charges for Getting Yeeted", season:"2020", date:"August 2020", kind:"Governance comedy", logline:"UL creates JAG, writes twenty-four 'Yeeting charges,' and simultaneously insists it is in no way a military organization.", cast:["Mugen","Snow"] },
  { id:"voice-twins", title:"I Found My Doppelganger", season:"2020", date:"September 18, 2020", kind:"Voice Challenge prehistory", logline:"Anthos and Ansun compare voices and immediately agree they sound alike; Ansun calls Anthos his doppelganger, Ren turns it into a same-person bit, and Gabu's twin math ends at `everyone is twin`. This is house joke-language, not literal kinship or one shared identity.", cast:["Anthos","Ansun","Ren","Gabu"] },
  { id:"tumbleweed", title:"Sweet Home Alabama / Tumbleweed", season:"2020", date:"2020 → 2026", kind:"Running object", logline:"Fictive-family language becomes a gigantic editable relationship map; Gabu’s October 26, 2020 `look at me anthos and ansun` reply gives the Alabama joke a live three-person callback; six years later the map returns as reunion archaeology.", cast:["Mugen","Anthos","Rummy","Dean","Gabu","Ansun"] },
  { id:"dean-involuntary-fanfic", title:"Dean's Involuntary Fanfic Department", season:"2021", date:"January 5–February 12, 2021", kind:"Club-Only dream arc", logline:"Dean dreams a whole-club wedding with Mugen in strip-club attire, then returns with a Council battle that mutates into pole-dancing, a beach, a bacon dragon, and Dean plus Anthos singing to baby Underlords. Anthos hears this and immediately tries to turn Dean's sleeping brain into UL fanfic.", cast:["Dean","Mugen","Anthos","Ansun"] },
  { id:"fish-revolution", title:"Fish Revolution / Fishjail", season:"2021", date:"February 17, 2021", kind:"Club-Only incident", logline:"A SunFish outbreak ends with Snow threatening fishjail, Ren founding the fish revolution, Acoryuie calling everyone fish cultists, and Snow returning to his Chinese drama with instructions to leave messages at the fish pond.", cast:["Snow","Ren","Gabu","Zoshaa","Acoryuie"] },
  { id:"biodata", title:"Biodata Opens", season:"2021", date:"September 2021", kind:"Character episode", logline:"The server starts formally cataloguing its own people. Han's media/design work turns identity into something the group can edit, display, and remember.", cast:["Mugen","Han"] },
  { id:"voice-challenge", title:"UL Voice Challenge", season:"2021", date:"2021–2023", kind:"Event arc", logline:"Voice becomes another archive surface: accents, bits, performances, and the weird intimacy of hearing the people behind the text.", cast:["Han"] },
  { id:"officers-challenge", title:"Officers Challenge", season:"2022", date:"2022–2023", kind:"Event arc", logline:"An Officer-branded challenge that remains open to everyone, because UL naming conventions do not guarantee organizational clarity.", cast:["Ren","Sye"] },
  { id:"hydration-department", title:"Drink Water Reminder", season:"2022", date:"2022–present", kind:"Running gag / care ritual", logline:"Gabu's hydration behavior stops being a reminder and starts behaving like a department.", cast:["Gabu"] },
  { id:"fight-club-upholstered", title:"Fight Club Gets Upholstered", season:"2022", date:"December 31, 2022", kind:"Channel genealogy", logline:"Rich remembers all the screaming and yelling from the old Fight Club VC before it was turned into his couch, explicitly bridging the event room to Richard's Corpse On A Cooch. The exact rename date remains unknown.", cast:["Rich"] },
  { id:"april-fools-starts-in-march", title:"April Fools Starts in March", season:"2023", date:"March 28–April 2, 2023", kind:"PR / prank chronology", logline:"Mia starts making a fake `Goodbye Underlords` obituary on March 28; Mugen does not formally declare `April UL Fools Month!` until April 2. The production scene predates the program, and the exact public deployment route of the finished GIF remains unproved.", cast:["Mia","Oyasumi","Mugen"] },
  { id:"doodles-part-2", title:"Doodles Part 2: Bananas", season:"2023", date:"June–August 2023", kind:"PR / communal-art episode", logline:"Ren proposes a blank canvas, Mia turns it into an open doodle relay, Gilli demands themed sequels, and the sequel is bananas; by August Daya is asking for the final copy to use as a Raja poster.", cast:["Ren","Mia","Gilli","Daya"] },
  { id:"domestic-ul", title:"The Living Room Season", season:"2024", date:"2024", kind:"Domestic episode", logline:"Food, streams, naps, pets, and typed residue from voice rooms make it impossible to pretend the group's main function is still a mobile game.", cast:["Sye","Momo"] },
  { id:"raja-ends", title:"The Game Ends. The House Doesn't.", season:"2025", date:"July–August 2025", kind:"Season finale", logline:"The Dragon Raja club is deliberately wound down. UL survives as the people, rooms, habits, and relationships around it.", cast:["Sye","Mugen"] },
  { id:"family-reunion", title:"Family Reunion", season:"2026", date:"August 14–18, 2026", kind:"Reunion special", logline:"Different UL generations return to Whiskey, old screenshots and the Tumbleweed come back out, and the room names itself a family reunion.", cast:["Mugen","Nobu","Sye","WolfPhenix","Rummy","Hishiro"] },
  { id:"website-qa", title:"The Cast QA's Its Own Wiki", season:"2026", date:"August 13–16, 2026", kind:"Meta episode", logline:"Mugen posts the developing Underlords site in Whiskey; the cast reacts, questions identities, and starts correcting its own adaptation while the reunion is still happening.", cast:["Mugen","Nobu","Feli","Oyasumi"] },
  {"id":"nobu-fake-reassurance-nyaa-2024","title":"Nobu Said She Had Marian's Back. Then Came the Nyaa.","season":"2024","date":"January 18–19, 2024","kind":"Wall / light-mode complaint / one-scene exchange","logline":"Marian declares that the only shameful thing is `white` (1197626508567662693). Nobu true-replies with `Don't worry. I got you.`, leaves four blank lines, and finishes with `*Nyaa*~` (1197710609869975632). Marian answers `i regret many things.....` (1197711732253134928), and Nobu wheezes at the result. The reassurance is a setup, not a rescue: one perfectly timed exchange, not a recurring cat persona.","cast":["Nobu","Marian Kage"]}
];

export const locations = [
  { id:"whiskey-room", name:"Whiskey Room", type:"Main hangout", logline:"The late-era living room and the site of the 2026 reunion." },
  { id:"club-only", name:"Club-Only", type:"Original main room", logline:"The obvious center while Dragon Raja membership still structures daily UL life." },
  { id:"slice-of-life", name:"Slice of Life", type:"Everyday-life room", logline:"Opened so people could know one another outside the game. Pets, work, meals, houses, old photos, and ordinary updates all found a place here. In 2020, IRL-photo pinning had an explicit opt-out: no pin if someone was uncomfortable, no saving without consent, and pins came down when asked." },
  { id:"the-wall", name:"The Wall", type:"Shame/Fame evidence locker", logline:"By August 2020 Ansun was calling it the Wall of Shame while Ren was already arguing Hall of Fame; by March 2021 Ren had fused the problem into `wall of shame-fame`." },
  { id:"lobby", name:"Lobby", type:"Front porch", logline:"Intake, visitors, bots with jobs, and the first impression of UL's house rules." },
  { id:"underlords-stripclub", name:"The Stripclub", type:"House fiction / visitor economy", logline:"The house fiction for members, visitors, the Bouncer and VIP customers. Mugen's October 5, 2021 Wall caption sends Kitsune's deputy through the full routine: strippers greet, wallet appears. A visitor joke, not literal sex work or a real payment." },
  { id:"main-hq", name:"Main HQ", type:"Backstage", logline:"Officer governance and operational memory. Main HQ predates the later DR Game HQ split." },
  { id:"richards-corpse", name:"Richard's Corpse On A Cooch", type:"Voice-room couch", logline:"The old Fight Club VC after it got upholstered: screaming-and-yelling ancestry becomes dinner, naps, streaming, and typed voice residue. Rich directly remembers Fight Club being turned into his couch; the exact rename date stays open." },
  { id:"panic-room", name:"Panic Room / speeling bee", type:"Core game room", logline:"A core UL room whose name tells you enough about the organization's spelling standards." },
  { id:"mugs-casino", name:"Mugs Casino", type:"Core game room", logline:"One of the native room concepts that makes the server feel like a neighborhood instead of a category list." }
];

export const gags = [
  { id:"snow-is-old", name:"Snow Is Old", logline:"The long-running allegation that Snow is ancient. Evidence quality: emotionally conclusive, chronologically rude." },
  { id:"alabama", name:"Alabama / Tumbleweed", logline:"Family math becomes a diagram, then a recurring object; Gabu’s 2020 `look at me anthos and ansun` reply is one of its callbacks, and the map returns as reunion archaeology." },
  { id:"fat-wheeze", name:"FAT_WHEEZE", logline:"Cross-room reaction grammar. Sometimes punctuation is an image." },
  { id:"hydration", name:"Hydration Department", logline:"Gabu tells people to drink water until the behavior becomes infrastructure." },
  { id:"platelets", name:"Platelets", logline:"Under-18 safety role that becomes permanent once assigned. The name comes from Cells at Work! Rich carved Platelets out of the 2021 baby/kid slander; Gilli's countdown later supplied the category's own beverage line: `Warm milk for the Platelets`." },
  { id:"bots-with-jobs", name:"Bots With Jobs", logline:"Welcome bot? No. Underlords Stripclub Bouncer. QOTD bot? Barista. The software has employment." },
  { id:"real-leather-papa", name:"Real Leather Papa", logline:"Mugen house signature / recurring trademark. Origin remains open; recurrence does not require inventing a first use." },
  { id:"spelling-crimes", name:"UL Cannot Spell", logline:"Typos, malformed commands, and room names become part of the native language instead of errors to clean up." },
  { id:"nitro-sniper", name:"Nitro Sniper", logline:"The 2022 moving Nitro cards make everyone type the code manually; by the 2023 anniversary, `sniped`, `snag`, `snatched`, and fake mole/bounty-hunt language have turned a giveaway into a spectator sport. The cards were posted by Gilli; their maker remains unresolved." }
];

export const relationshipGroups = [
  { title:"Founding Circle", people:["Mugen","Ritha","WolfPhenix","Suzi","HyaLuna"], note:"Mugen founded UL; the other four came with her from Altissa." },
  { title:"Pre-UL / older network", people:["Mugen","Dean","Key","Zepp","GenGrey","New"], note:"These relationships begin before Dragon Raja / UL. A later GenGrey-mediated recruitment scene involving New is a separate handoff in another setting, not New's first meeting with Mugen." },
  { title:"Media axis", people:["Mugen","Han"], note:"Biodata, media production, and the duty that becomes Media Director." },
  { title:"Party department", people:["Nobu","Rummy"], note:"Party Director → Party Director Apprentice. Apprentice is not co-equal Director." },
  { title:"Tumbleweed return", people:["Mugen","Rummy","Anthos","Dean"], note:"Family language → map → reunion memory tool." }
];

export const featuredQuotes = [
  { quote:"We are in no way a military organization.", speaker:"UL / JAG", context:"2020 JAG language" },
  { quote:"It funny", speaker:"Mia", context:"Wall admissibility ruling, April 2023" },
  { quote:"Family reunion", speaker:"Mugen", context:"Whiskey, August 14, 2026" },
  { quote:"Ah yes the *trees*", speaker:"Rummy", context:"Tumbleweed returns, August 12, 2026" },
  { quote:"GAHDAMN", speaker:"Mugen", context:"looking at the Tumbleweed again" },
  { quote:"She might had said kids are but not the platelets", speaker:"Rich", context:"Wall, September 8, 2021; Platelet exemption" },
  { quote:"uwu dw look at me anthos and ansun", speaker:"Gabu", context:"Wall, October 26, 2020; Alabama / Tumbleweed callback" },
  { quote:"UL website but only for us lol", speaker:"Mugen", context:"reunion website QA arc" },
  { quote:"Anthos is the Father, The Son, and the HEYYYY MACARENA", speaker:"Ansun", context:"Wall, April 23, 2021; Ren had just called Anthos the solution; Anthos answered with :spoopytim4:" },
  { quote:"the bots did it", speaker:"Mugen", context:"website / archive-making conversation" }
];

export const characterById = new Map(characters.map((character) => [character.id, character]));