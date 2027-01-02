import type { Character } from "./wiki";
import type { CastGroup } from "./cast-through-run1514";

type Relationship = NonNullable<Character["relationships"]>[number];
type ArchiveCharacter = Character & {
  stableDiscordIds?: string[];
  claims?: string[];
  antiFanon?: string[];
};

const mariaMoon: ArchiveCharacter = {
  id: "mariamoon",
  name: "MariaMoon<3",
  aliases: ["_seishi_"],
  billing: "legacy",
  role: "Archive-era UL member",
  era: "2021 / 2026 return",
  logline: "MariaMoon<3 arrived in the Lobby half-awake, checked whether Underlords was the right club, and five years later returned to the people before she remembered the game.",
  tags: ["Archive cast", "Lobby", "2021", "2026", "Reunion", "Petty Crimes"],
  stableDiscordIds: ["610294957378371608"],
  relationships: [
    {
      name: "Anthos",
      note: "Anthos greeted her with an excited hello and handled the tour-and-rules handoff; the 2026 return picks up the conversation without turning the welcome into a closeness ranking.",
      href: "/characters/anthos",
    },
  ],
  quotes: [
    "underlords? right? 😅",
    "i’m literally half awake o-o",
  ],
  claims: [
    "Stable Discord account 610294957378371608 self-supplied IGN MariaMoon<3 and Underlords club affiliation during the July 22, 2021 Lobby intake.",
    "The same account returned during the August 2026 reunion and asked which game had brought the group together before recalling Dragon Raja.",
  ],
  antiFanon: [
    "MariaMoon<3 is a handle/IGN, not a confirmed legal name.",
    "Do not merge MariaMoon<3 with Moon.",
    "The 2021 Lobby date is not a proven first in-game admission date.",
    "Do not reproduce the historical minor's exact age.",
  ],
};

function mergeRelationships(
  existing: Character["relationships"],
  additions: Relationship[],
): Relationship[] {
  const merged = new Map<string, Relationship>();
  for (const relationship of existing ?? []) {
    merged.set(relationship.name.toLowerCase(), relationship);
  }
  for (const relationship of additions) {
    merged.set(relationship.name.toLowerCase(), relationship);
  }
  return [...merged.values()];
}

export function applyRun1635MariaMoon(
  characters: Character[],
  groups: CastGroup[],
) {
  const existingIndex = characters.findIndex((character) => character.id === mariaMoon.id);
  if (existingIndex === -1) {
    characters.push(mariaMoon);
  } else {
    const existing = characters[existingIndex];
    characters[existingIndex] = {
      ...existing,
      ...mariaMoon,
      aliases: [...new Set([...(existing.aliases ?? []), ...(mariaMoon.aliases ?? [])])],
      tags: [...new Set([...(existing.tags ?? []), ...(mariaMoon.tags ?? [])])],
      relationships: mergeRelationships(existing.relationships, mariaMoon.relationships ?? []),
      quotes: [...new Set([...(existing.quotes ?? []), ...(mariaMoon.quotes ?? [])])],
    };
  }

  const archiveCast = groups.find((group) => group.id === "archive-cast");
  if (!archiveCast) {
    throw new Error("Run1635 expected the existing archive-cast group.");
  }
  if (!archiveCast.characterIds.includes(mariaMoon.id)) {
    archiveCast.characterIds.push(mariaMoon.id);
  }

  const anthos = characters.find((character) => character.id === "anthos");
  if (anthos) {
    anthos.relationships = mergeRelationships(anthos.relationships, [
      {
        name: "MariaMoon<3",
        note: "Anthos's July 2021 Lobby greeting and tour/rules handoff gave MariaMoon a warm way into the room; the 2026 return picks up the thread without turning it into a closeness ranking.",
        href: "/characters/mariamoon",
      },
    ]);
  }
}
