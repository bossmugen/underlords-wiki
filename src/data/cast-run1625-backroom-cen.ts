import type { Character } from "./wiki";
import type { CastGroup } from "./cast-through-run1514";

type ArchiveCharacter = Character & {
  stableDiscordIds?: string[];
  claims?: string[];
  antiFanon?: string[];
};

const unique = <T>(values: T[]): T[] => [...new Set(values)];

export function applyRun1625BackroomCen(
  characters: Character[],
  groups: CastGroup[],
): void {
  const addition: ArchiveCharacter = {
    id: "cen",
    name: "Cen",
    aliases: ["cen1129", "Сей"],
    billing: "guest",
    role: "Photoshoot visitor",
    era: "2021",
    logline:
      "A visitor from shy who found the Photoshoot circuit and entered two consecutive rounds, NightLife and Scary, in October 2021.",
    tags: [
      "Lobby",
      "Photo Submissions",
      "NightLife",
      "Scary",
      "Archive / Extended Cast",
    ],
    stableDiscordIds: ["786342670695661599"],
    relationships: [
      {
        name: "Gabu",
        note: "Gabu handled the human Lobby follow-up, completed the Discord role handoff, and sent the server map.",
        href: "/characters/gabu",
      },
    ],
    claims: [
      "On 2021-09-09, Cen (cen1129; stable ID 786342670695661599) self-reported IGN Сей and club shy in the Lobby intake. Gabu (whoamii_9; stable ID 407706805918105602) authored both human follow-ups, said the role was assigned, and sent the server map.",
      "On 2021-10-10, Cen posted an image-only entry in the public NightLife Photo Submissions round (message 896927530597097533; attachment 896927530269966366).",
      "On 2021-10-20, Cen posted an image-only entry in the public Scary Photo Submissions round (message 900473087999496212; attachment 900473087735234560).",
    ],
    antiFanon: [
      "shy is the club field from the Lobby intake, not a personality descriptor.",
      "The Lobby role assignment is an unnamed Discord role; it does not establish in-game Underlords membership or a historical Staff/VIP appointment.",
      "Both image posts are POSTED BY Cen only; image contents, creator, capturer, and featured subjects remain unresolved.",
      "Preserve the self-reported IGN Сей verbatim; do not normalize it or infer another person.",
      "Pass 51's Support Tech/Dean attribution is superseded by Pass 52: Gabu authored both human Lobby follow-ups.",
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
        ...(addition.relationships ?? []),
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
    throw new Error("Run 1625 expected the archive-cast group.");
  }
  if (!archiveGroup.characterIds.includes("cen")) {
    archiveGroup.characterIds.push("cen");
  }
}
