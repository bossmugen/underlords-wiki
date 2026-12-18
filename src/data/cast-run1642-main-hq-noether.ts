import type { Character } from "./wiki";

type ArchiveCharacter = Character & {
  stableDiscordIds?: string[];
  claims?: string[];
  antiFanon?: string[];
  relationships?: Array<{ name: string; note: string; href?: string }>;
  quotes?: string[];
};

export function applyRun1642MainHqNoether(characters: Character[]): void {
  const stableId = "690373720665096193";
  const existing = characters.find(
    (character) =>
      character.id === "noether" ||
      (character as ArchiveCharacter).stableDiscordIds?.includes(stableId),
  );

  const additions: ArchiveCharacter = {
    id: "noether",
    name: "Noether",
    aliases: ["noether88"],
    billing: "recurring",
    role: "Game Officer · Lobby returnee",
    era: "2021–2023",
    logline: "Kept coming back through the Lobby door until Anayss's 'wb ❤️' and Mugs's 'Welcome back noeee' replaced introductions. Elsewhere, Noether and HamitteY built an entire food court out of unsugar, salty ham, missing desserts, and hamcito.",
    tags: ["Lobby", "Wall", "Slice", "Game Officer", "Returns", "HamitteY"],
    stableDiscordIds: [stableId],
    relationships: [
      {
        name: "Anayss",
        note: "Anayss handled Noether's October 2021 Lobby orientation, recognized the December return with 'wb ❤️', and later shared an offline cake visit with Noether.",
        href: "/characters/anayss",
      },
      {
        name: "Mugen",
        note: "By January 2022 Mugs answered Noether's return with 'Welcome back noeee' rather than another introduction.",
        href: "/characters/mugen",
      },
      {
        name: "HamitteY",
        note: "Their recurring Wall dialect turned Hami into unsugar, salty ham, and eventually hamcito; Eos picked up the hamcito wording too.",
        href: "/characters/hamittey",
      },
    ],
    quotes: ["Unsugar hamihami", "Welcome back noeee", "A date with ana"],
    claims: [
      "Stable Discord account 690373720665096193 entered the surviving Lobby intake on 2021-10-28 as Noether / Underlords; Anayss assigned the role and routed her to club rules, Discord Tour, and Biodata.",
      "When the same account was welcomed again on 2021-12-23, Anayss replied 'wb ❤️'; on 2022-01-13 Mugen answered 'Welcome back noeee'.",
      "On 2023-04-22 the Lobby Bouncer sent the same account another automated welcome and requested IGN, club, and age again.",
      "On 2022-02-12 Noether thanked Anayss for bringing her into UL when playing had stopped feeling worthwhile; Noether said meeting everyone made the game enjoyable again. Anayss answered 'TQM amiga' and Noether returned the affection.",
      "Noether and HamitteY developed a recurring Wall food dialect: 'Unsugar hamihami', 'Salty Ham', dessert disputes, and 'hamcito'; Eos reused 'hamcito' in the July 2022 exchange.",
      "On 2022-02-03 Noether answered a dessert complaint by posting 'I made strawberry ice cream, since you didn't share desserts'; on 2022-07-29 Anayss said Noether baked a cake for her before Noether replied 'A date with ana'.",
    ],
    antiFanon: [
      "Lobby bot cards are repeated entry procedure, not proof of first-ever UL membership or the reasons for gaps.",
      "Noether's thanks to Anayss describes game/social belonging, not homelessness or a real-world crisis.",
      "The dessert and hamcito language is reciprocal teasing, not literal violence, romance, or a formal nickname system.",
      "The 2022 ice-cream image was not visually inspected; the claim is limited to Noether's own caption.",
      "The July 2022 'date' wording is playful; it does not establish romance.",
    ],
  };

  if (!existing) {
    characters.push(additions);
    return;
  }

  const target = existing as ArchiveCharacter;
  target.aliases = [...new Set([...(target.aliases ?? []), ...additions.aliases])];
  target.tags = [...new Set([...(target.tags ?? []), ...additions.tags])];
  target.stableDiscordIds = [...new Set([...(target.stableDiscordIds ?? []), stableId])];
  target.relationships = [...(target.relationships ?? [])];
  for (const relationship of additions.relationships ?? []) {
    if (!target.relationships.some((item) => item.name === relationship.name)) {
      target.relationships.push(relationship);
    }
  }
  target.quotes = [...new Set([...(target.quotes ?? []), ...(additions.quotes ?? [])])];
  target.claims = [...new Set([...(target.claims ?? []), ...(additions.claims ?? [])])];
  target.antiFanon = [...new Set([...(target.antiFanon ?? []), ...(additions.antiFanon ?? [])])];
  target.role = target.role || additions.role;
  target.era = target.era || additions.era;
  target.logline = target.logline || additions.logline;
}
