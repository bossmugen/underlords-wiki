import type { Character } from "./wiki";
import type { CastGroup } from "./cast-through-run1514";

type ArchiveCharacter = Character & {
  stableDiscordIds?: string[];
  claims?: string[];
  antiFanon?: string[];
};

export function applyRun1632BackroomShimoko(
  characters: Character[],
  groups: CastGroup[],
): void {
  const addition: ArchiveCharacter = {
    id: "shimoko",
    name: "Shimoko",
    aliases: [
      "shimok05290",
      "Queen Shimoko",
      "~°♡𝒬𝓊𝑒𝑒𝓃 𝒮𝒽𝒾𝑚𝑜𝑘𝑜♡°~",
    ],
    billing: "guest",
    role: "Photo Submissions entrant",
    era: "2021",
    logline: "Ren greeted Shimoko with a six-emote scream; Shimoko wished adulthood were optional, then quietly joined the RELAX photoshoot two weeks later.",
    tags: [
      "Lobby",
      "Photo Submissions",
      "RELAX",
      "Recognized arrival",
      "Petty Crimes",
    ],
    stableDiscordIds: ["825953265430691860"],
    relationships: [
      {
        name: "Ren",
        note: "Ren spotted Shimoko before the welcome bot finished its questions: `SHI!!!!!!` and six happy emotes, followed by an immediate adulthood check. The recognition is obvious; its origin is not part of this little scene.",
        href: "/characters/ren",
      },
      {
        name: "Gabu",
        note: "Gabu laughed at Shimoko's adulthood answer, then welcomed them with `Welcome bb!!! Role assigned, server map: #🎫｜ul-discord-tour :loveuwu:`. The Discord role remains unnamed; the warm handoff is direct.",
        href: "/characters/gabu",
      },
    ],
    quotes: ["Wish to not be adult uwu", "Yeah i am", "Welcome bb!!! Role assigned, server map: #🎫｜ul-discord-tour :loveuwu:"],
    claims: [
      "Stable Discord account 825953265430691860 / shimok05290 is Shimoko.",
      "On April 28, 2021, Ren greeted Shimoko with `SHI!!!!!!` and six happy emotes, then asked whether Shimoko was an adult; Shimoko answered `Wish to not be adult uwu` and `Yeah i am`.",
      "On April 28, 2021, Gabu welcomed Shimoko with `Welcome bb!!! Role assigned, server map: #🎫｜ul-discord-tour :loveuwu:`; the Discord role itself remains unnamed.",
      "On May 12, 2021, the same account posted a captionless image entry in the May RELAX Photoshoot round.",
    ],
    antiFanon: [
      "The Lobby role assignment does not identify the role or establish an in-game admission date.",
      "The RELAX attachment is POSTED BY Shimoko only; maker, capturer, and depicted people remain unassigned, and the image has not been visually inspected.",
      "No contest placement or winner status is inferred.",
      "Ren's recognition establishes familiarity, not the exact relationship type or its origin.",
    ],
  };

  const existingIndex = characters.findIndex(
    (character) =>
      character.id === "shimoko" ||
      (character as ArchiveCharacter).stableDiscordIds?.includes("825953265430691860"),
  );

  if (existingIndex >= 0) {
    const current = characters[existingIndex] as ArchiveCharacter;
    const relationships = [...(current.relationships ?? [])];
    for (const relationship of addition.relationships ?? []) {
      const index = relationships.findIndex((item) => item.name === relationship.name);
      if (index >= 0) relationships[index] = relationship;
      else relationships.push(relationship);
    }
    const merged: ArchiveCharacter = {
      ...current,
      ...addition,
      aliases: [...new Set([...(current.aliases ?? []), ...(addition.aliases ?? [])])],
      tags: [...new Set([...(current.tags ?? []), ...(addition.tags ?? [])])],
      relationships,
      quotes: [...new Set([...(current.quotes ?? []), ...(addition.quotes ?? [])])],
      stableDiscordIds: [...new Set([...(current.stableDiscordIds ?? []), ...(addition.stableDiscordIds ?? [])])],
      claims: [...new Set([...(current.claims ?? []), ...(addition.claims ?? [])])],
      antiFanon: [...new Set([...(current.antiFanon ?? []), ...(addition.antiFanon ?? [])])],
    };
    characters[existingIndex] = merged;
  } else {
    characters.push(addition);
  }

  const archiveGroup = groups.find((group) => group.id === "archive-cast");
  if (!archiveGroup) throw new Error("Run 1632 expected the archive-cast group.");
  if (!archiveGroup.characterIds.includes("shimoko")) archiveGroup.characterIds.push("shimoko");
}
