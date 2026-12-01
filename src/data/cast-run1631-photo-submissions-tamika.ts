import type { Character } from "./wiki";
import type { CastGroup } from "./cast-through-run1514";

type ArchiveCharacter = Character & {
  claims?: string[];
  antiFanon?: string[];
};

export function applyRun1631PhotoSubmissionsTamika(
  characters: Character[],
  groups: CastGroup[],
): void {
  const addition: ArchiveCharacter = {
    id: "tamika",
    name: "Tamika",
    billing: "guest",
    role: "Photo Submissions entrant",
    era: "2021",
    logline: "Answered the Lobby welcome with `Ok`, named `tamika` and Underlords, then posted to Flowers five days later. A quick entrance, no ceremony.",
    tags: ["Photo Submissions", "Flowers", "Lobby", "2021", "Captionless entry"],
    claims: [
      "On March 9, 2021, Tamika answered the Lobby welcome with IGN tamika and Club Underlords.",
      "On March 14, 2021, Tamika posted a blank-captioned Flowers Photoshoot image."
    ],
    antiFanon: [
      "March 9 is the Discord welcome and self-identification, not a proven in-game admission date; the age field is not carried forward.",
      "POSTED BY Tamika only; image maker, photographer, and depicted subject are not assigned."
    ]
  };

  const existingIndex = characters.findIndex((character) => character.id === addition.id);
  if (existingIndex >= 0) {
    const current = characters[existingIndex] as ArchiveCharacter;
    characters[existingIndex] = {
      ...current,
      ...addition,
      tags: [...new Set([...(current.tags ?? []), ...(addition.tags ?? [])])],
      claims: [...new Set([...(current.claims ?? []), ...(addition.claims ?? [])])],
      antiFanon: [...new Set([...(current.antiFanon ?? []), ...(addition.antiFanon ?? [])])]
    };
  } else {
    characters.push(addition);
  }

  const archiveGroup = groups.find((group) => group.id === "archive-cast");
  if (!archiveGroup) throw new Error("Run 1631 expected the archive-cast group.");
  if (!archiveGroup.characterIds.includes("tamika")) archiveGroup.characterIds.push("tamika");
}
