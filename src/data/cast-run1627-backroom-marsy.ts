import type { Character } from "./wiki";
import type { CastGroup } from "./cast-through-run1514";

type ArchiveCharacter = Character & {
  stableDiscordIds?: string[];
  claims?: string[];
  antiFanon?: string[];
};

const unique = <T>(values: T[]): T[] => [...new Set(values)];

export function applyRun1627BackroomMarsy(
  characters: Character[],
  groups: CastGroup[],
): void {
  const addition: ArchiveCharacter = {
    id: "marsy",
    name: "Marsy",
    aliases: ["Marsy~", "marsy08_"],
    billing: "guest",
    role: "Lobby visitor",
    era: "2020–2021",
    logline:
      "Gilli gave her the server tour, then pulled her into an old corpse story for entertainment. Two months later, Marsy brought a New Year wish to Photoshoot.",
    tags: [
      "Lobby",
      "Wall",
      "Lost Corpse Amber Alert",
      "Photo Submissions",
      "New Year",
      "Archive / Extended Cast",
    ],
    stableDiscordIds: ["603040518900809782"],
    relationships: [
      {
        name: "Gilli",
        note: "Gilli welcomed Marsy, sent her toward the server tour, then tagged her into the Wall's old lost-corpse story for the audience.",
        href: "/characters/gilli",
      },
      {
        name: "Milo",
        note: "Gilli tagged Milo alongside Marsy; they were handed the same front-row seat for the old story.",
      },
    ],
    quotes: [
      "❥May the New Year Bring New Memories as I blow my worries into the wind. ❥",
    ],
    claims: [
      "On 2020-11-04, account 603040518900809782 (username marsy08_, display Marsy~) received a Lobby welcome and Gilli directed her to the server tour; 18m04.921s later Gilli tagged Marsy and Milo 'for your entertainment' in the Wall's Pride lost-corpse / Amber Alert retrospective (773634878620303370, 773634999114137630, 773639549602889728).",
      "On 2021-01-10, the same account posted the New Year Photoshoot caption '❥May the New Year Bring New Memories as I blow my worries into the wind. ❥' in the public Photo Submissions room; the entry drew ten Milk_Love reactions (797940012574179338; attachment 797940011956699143).",
    ],
    antiFanon: [
      "The Lobby greeting and server-tour routing do not establish in-game Underlords membership or a formal role.",
      "The Wall tag is an audience invitation; do not make Marsy an original participant in the Pride lost-corpse incident or call the sequence a formal initiation.",
      "The Photoshoot image is uninspected. Marsy is POSTED BY; do not assign image maker, capturer, or featured subject.",
      "The caption is text posted by Marsy; do not claim original wording authorship or contest placement.",
    ],
  };

  const existingIndex = characters.findIndex(
    (character) =>
      character.id === addition.id ||
      ((character as ArchiveCharacter).stableDiscordIds ?? []).some((id) =>
        addition.stableDiscordIds?.includes(id),
      ),
  );

  if (existingIndex >= 0) {
    const current = characters[existingIndex] as ArchiveCharacter;
    characters[existingIndex] = {
      ...current,
      ...addition,
      aliases: unique([...(current.aliases ?? []), ...(addition.aliases ?? [])]),
      tags: unique([...(current.tags ?? []), ...(addition.tags ?? [])]),
      stableDiscordIds: unique([
        ...(current.stableDiscordIds ?? []),
        ...(addition.stableDiscordIds ?? []),
      ]),
      relationships: [
        ...(current.relationships ?? []),
        ...addition.relationships.filter(
          (relationship) =>
            !current.relationships?.some(
              (existing) =>
                existing.name === relationship.name &&
                existing.note === relationship.note,
            ),
        ),
      ],
      quotes: unique([...(current.quotes ?? []), ...(addition.quotes ?? [])]),
      claims: unique([...(current.claims ?? []), ...(addition.claims ?? [])]),
      antiFanon: unique([...(current.antiFanon ?? []), ...(addition.antiFanon ?? [])]),
    };
  } else {
    characters.push(addition);
  }

  const archiveGroup = groups.find((group) => group.id === "archive-cast");
  if (!archiveGroup) {
    throw new Error("Run 1627 expected the archive-cast group.");
  }
  if (!archiveGroup.characterIds.includes("marsy")) {
    archiveGroup.characterIds.push("marsy");
  }
}
