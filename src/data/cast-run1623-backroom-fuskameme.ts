import type { Character } from "./wiki";
import type { CastGroup } from "./cast-through-run1514";

type ArchiveCharacter = Character & {
  stableDiscordIds?: string[];
  claims?: string[];
  antiFanon?: string[];
};

const unique = <T>(values: T[]): T[] => [...new Set(values)];

export function applyRun1623BackroomFuskameme(
  characters: Character[],
  groups: CastGroup[],
): void {
  const addition: ArchiveCharacter = {
    id: "fuskameme",
    name: "FUSKAmeme",
    aliases: ["fuskameme5708"],
    billing: "guest",
    role: "Photo Submissions entrant",
    era: "2021",
    logline:
      "One May 2021 Photoshoot post arrived without a caption and drew two custom reaction groups of eleven; the image stays undescribed, but the participant does not disappear.",
    tags: [
      "Photo Submissions",
      "2021",
      "Captionless entry",
      "Archive / Extended Cast",
    ],
    stableDiscordIds: ["690346766473887824"],
    claims: [
      "On May 13, 2021, stable account 690346766473887824 / fuskameme5708 posted an image attachment to Photo Submissions; at least two custom reaction groups reached eleven (842575530704371773).",
    ],
    antiFanon: [
      "This archive-cast entry describes a public Photoshoot contribution; it does not establish formal club membership or an Underlords role.",
      "POSTED BY only. The image creator, photographer, featured people, and visual contents remain unknown; the original attachment has not been inspected.",
      "Reaction counts do not establish contest judging, placement, or a win.",
    ],
  };

  const existingIndex = characters.findIndex(
    (character) =>
      character.id === addition.id ||
      ((character as ArchiveCharacter).stableDiscordIds ?? []).includes(
        "690346766473887824",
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
      claims: unique([...(current.claims ?? []), ...(addition.claims ?? [])]),
      antiFanon: unique([...(current.antiFanon ?? []), ...(addition.antiFanon ?? [])]),
    };
  } else {
    characters.push(addition);
  }

  const archiveGroup = groups.find((group) => group.id === "archive-cast");
  if (!archiveGroup) {
    throw new Error("Run 1623 expected the archive-cast group.");
  }
  if (!archiveGroup.characterIds.includes("fuskameme")) {
    archiveGroup.characterIds.push("fuskameme");
  }
}
