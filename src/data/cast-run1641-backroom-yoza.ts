import type { Character } from "./wiki";
import type { CastGroup } from "./cast-through-run1514";

type ArchiveCharacter = Character & { stableDiscordIds?: string[]; claims?: string[]; antiFanon?: string[] };

export function applyRun1641BackroomYoza(characters: Character[], groups: CastGroup[]): void {
  const addition: ArchiveCharacter = {
    id: "yoza", name: "Yoza", aliases: ["Qin-Mu", "YozoraYagami", "yoza6592"],
    billing: "guest", role: "Photo Submissions entrant", era: "2021",
    logline: "Got the Lobby welcome as Qin-Mu, then posted a STALKER entry twenty-one minutes later. Twelve days after that, Yoza returned for WALTZ and named Akariel as the partner.",
    tags: ["Lobby", "Photo Submissions", "STALKER", "WALTZ", "Archive / Extended Cast"],
    stableDiscordIds: ["489482344869396490"],
    relationships: [
      { name: "Mugen", href: "/characters/mugen", note: "Mugen welcomes Yoza as Yo, checks the age threshold, assigns an unnamed Discord role, and points them toward the server tour. The event entry follows before the tour could possibly become a prerequisite." },
      { name: "Akariel", href: "/characters/akariel", note: "Yoza’s July 7 WALTZ caption names Yoza and Akariel. It is a chosen creative pairing for that round, not a relationship-status label." },
    ],
    quotes: ["Over 18 or nah?", "Yoza and @Akariel™"],
    claims: [
      "Stable Discord account 489482344869396490 entered the June 25, 2021 Lobby exchange as Qin-Mu / YozoraYagami; Mugen called them Yo, welcomed them, assigned an unnamed server role, and pointed them to the Discord tour (858213570532737044; 858214084313612319).",
      "The same account posted a STALKER Photoshoot submission 21 minutes and 14 seconds after the June 25 welcome-bot message (858218763420827658).",
      "On July 7, 2021, the account posted a WALTZ entry captioned Yoza and @Akariel (862475078327336980; 862475248473210940).",
    ],
    antiFanon: [
      "The Lobby role is an unnamed Discord role; do not infer an in-game UL membership transition or formal office.",
      "The STALKER and WALTZ attachments remain uninspected. POSTED BY Yoza does not establish MADE BY, CAPTURED BY, or FEATURING.",
      "The WALTZ caption records a chosen creative pairing, not romance or a broader relationship label.",
      "Akariel and Zyrcant are separate people.",
    ],
  };

  const existingIndex = characters.findIndex((character) => character.id === addition.id || ((character as ArchiveCharacter).stableDiscordIds ?? []).includes("489482344869396490"));
  if (existingIndex >= 0) {
    const current = characters[existingIndex] as ArchiveCharacter;
    characters[existingIndex] = {
      ...current, ...addition,
      aliases: [...new Set([...(current.aliases ?? []), ...(addition.aliases ?? [])])],
      tags: [...new Set([...(current.tags ?? []), ...(addition.tags ?? [])])],
      stableDiscordIds: [...new Set([...(current.stableDiscordIds ?? []), "489482344869396490"])],
      relationships: [...(current.relationships ?? []).filter((r) => !addition.relationships?.some((n) => n.name === r.name)), ...(addition.relationships ?? [])],
      quotes: [...new Set([...(current.quotes ?? []), ...(addition.quotes ?? [])])],
      claims: [...new Set([...(current.claims ?? []), ...(addition.claims ?? [])])],
      antiFanon: [...new Set([...(current.antiFanon ?? []), ...(addition.antiFanon ?? [])])],
    };
  } else { characters.push(addition); }

  const archiveGroup = groups.find((group) => group.id === "archive-cast");
  if (!archiveGroup) throw new Error("Run 1641 expected the archive-cast group.");
  if (!archiveGroup.characterIds.includes("yoza")) archiveGroup.characterIds.push("yoza");
}