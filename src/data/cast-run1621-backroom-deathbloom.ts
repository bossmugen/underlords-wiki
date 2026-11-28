import type { Character } from "./wiki";
import type { CastGroup } from "./cast-through-run1514";

type ArchiveCharacter = Character & { claims?: string[]; antiFanon?: string[] };
const unique = <T>(items: T[]): T[] => [...new Set(items)];

function mergeEntry(characters: Character[], addition: ArchiveCharacter): void {
  const index = characters.findIndex((character) => character.id === addition.id);
  if (index < 0) {
    characters.push(addition);
    return;
  }

  const current = characters[index] as ArchiveCharacter;
  const relationships = [...(current.relationships ?? [])];
  for (const incoming of addition.relationships ?? []) {
    const relationIndex = relationships.findIndex(
      (relationship) => relationship.name.toLowerCase() === incoming.name.toLowerCase(),
    );
    if (relationIndex >= 0) relationships[relationIndex] = { ...relationships[relationIndex], ...incoming };
    else relationships.push(incoming);
  }

  characters[index] = {
    ...current,
    ...addition,
    aliases: unique([...(current.aliases ?? []), ...(addition.aliases ?? [])]),
    tags: unique([...(current.tags ?? []), ...(addition.tags ?? [])]),
    relationships,
    quotes: unique([...(current.quotes ?? []), ...(addition.quotes ?? [])]),
    claims: unique([...(current.claims ?? []), ...(addition.claims ?? [])]),
    antiFanon: unique([...(current.antiFanon ?? []), ...(addition.antiFanon ?? [])]),
  };
}

export function applyRun1621BackroomDeathBloom(characters: Character[], groups: CastGroup[]): void {
  const additions: ArchiveCharacter[] = [
    {
      id: "akaneawake",
      name: "AkaneAwake",
      aliases: [],
      billing: "guest",
      role: "DeathBloom visitor / WALTZ participant",
      era: "2021",
      logline: "Came through the Lobby from DeathBloom, then gave the WALTZ prompt a moonlit setting and named Dreamless as the partner.",
      tags: ["DeathBloom", "Lobby", "Photo Submissions", "WALTZ", "Visitor"],
      relationships: [
        {
          name: "Dreamless",
          note: "AkaneAwake's July 20 WALTZ caption names Dreamless as the dance partner and supplies the moonlight setting. The entry gives them a shared creative scene without assigning a wider relationship label.",
          href: "/characters/dreamless",
        },
      ],
      quotes: ["Dancing in the moonlight with @Dreamless (Deathbloom) - @AkaneAwake"],
      claims: [
        "On July 11, 2021, AkaneAwake answered the Lobby intake prompt with 'Akane Deathbloom above 18'; Sota welcomed AkaneAwake and pointed to the server tour, club rules, Whiskey, and Photo Submissions (863842473151037470; 863843031026106429).",
        "On July 20, 2021, AkaneAwake posted the WALTZ entry 'Dancing in the moonlight with @Dreamless (Deathbloom) - @AkaneAwake' (867268997471666236).",
      ],
      antiFanon: [
        "DeathBloom is the club self-reported at the Lobby prompt, not proof of UL in-game membership.",
        "The same-day Lobby visits do not establish that AkaneAwake and Dreamless met through UL or that either recruited the other.",
        "The WALTZ caption does not establish romance, exclusivity, or an offscreen relationship label.",
        "AkaneAwake is POSTED BY for the entry; the image's maker, capturer, and featured avatars remain unassigned.",
      ],
    },
    {
      id: "dreamless",
      name: "Dreamless",
      aliases: ["Dreamless (DeathBloom)"],
      billing: "guest",
      role: "DeathBloom visitor / named WALTZ partner",
      era: "2021",
      logline: "Came through the Lobby as a DeathBloom visitor, got the contest directions from Anayss, and nine days later was named in AkaneAwake's moonlit WALTZ entry.",
      tags: ["DeathBloom", "Lobby", "Photo Submissions", "WALTZ", "Visitor"],
      relationships: [
        {
          name: "AkaneAwake",
          note: "AkaneAwake's July 20 WALTZ caption names Dreamless in a moonlit dance scene. The public entry is the shared moment; no wider relationship label is needed.",
          href: "/characters/akaneawake",
        },
        {
          name: "Anayss",
          note: "Anayss welcomed Dreamless in the July 11 Lobby and pointed them to the server tour, club rules, Whiskey, and Photo Submissions.",
          href: "/characters/anayss",
        },
      ],
      quotes: ["Dreamless (DeathBloom)"],
      claims: [
        "On July 11, 2021, Dreamless answered the Lobby intake prompt 'Dreamless (DeathBloom) above 18'; Anayss welcomed Dreamless and pointed to the server tour, club rules, Whiskey, and Photo Submissions (863839283135250462; 863839471950888980).",
        "On July 20, 2021, AkaneAwake posted a WALTZ entry naming Dreamless in the moonlight-dance caption (867268997471666236).",
      ],
      antiFanon: [
        "DeathBloom is the club self-reported at the Lobby prompt, not proof of UL in-game membership.",
        "The same-day Lobby visits do not establish that AkaneAwake and Dreamless met through UL or that either recruited the other.",
        "The WALTZ caption does not establish romance, exclusivity, or an offscreen relationship label.",
        "AkaneAwake is POSTED BY for the entry; the image's maker, capturer, and featured avatars remain unassigned.",
      ],
    },
  ];

  for (const addition of additions) mergeEntry(characters, addition);

  const archiveGroup = groups.find((group) => group.id === "archive-cast");
  if (!archiveGroup) throw new Error("Run 1621 expected the archive-cast group.");
  for (const id of ["akaneawake", "dreamless"]) {
    if (!archiveGroup.characterIds.includes(id)) archiveGroup.characterIds.push(id);
  }
}
