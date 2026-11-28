import type { Character } from "./wiki";
import type { CastGroup } from "./cast-through-run1514";

type ArchiveCharacter = Character & {
  stableDiscordIds?: string[];
  claims?: string[];
  antiFanon?: string[];
};

const unique = <T>(values: T[]): T[] => [...new Set(values)];

export function applyRun1624BackroomReiinnaa(
  characters: Character[],
  groups: CastGroup[],
): void {
  const addition: ArchiveCharacter = {
    id: "reiinnaa",
    name: "Reiinnaa",
    aliases: ["Reinaa (Forsaken)", "sunniibee2666", "sunniibee1061"],
    billing: "guest",
    role: "Forsaken visitor",
    era: "2021",
    logline:
      "A Forsaken visitor whose Moments label reached Photoshoot the day after her Lobby introduction; thirteen days later, the new Discord account announced that the old one had died, and Gilli offered to kick the corpse.",
    tags: [
      "Lobby",
      "Forsaken",
      "Moments",
      "Photo Submissions",
      "Account return",
      "Archive / Extended Cast",
    ],
    stableDiscordIds: ["887039409122345010", "891157950629048371"],
    relationships: [
      {
        name: "Gabu",
        note: "Gabu welcomed the first account and said a Discord role had been assigned; the role itself is unnamed.",
        href: "/characters/gabu",
      },
      {
        name: "Anthos",
        note: "Anthos posted the named Moments entry; the image's maker, subjects, and route to Anthos remain unknown.",
        href: "/characters/anthos",
      },
      {
        name: "Gilli",
        note: "Gilli recognized the replacement-account explanation and offered to remove the old login.",
        href: "/characters/gilli",
      },
    ],
    quotes: [
      "my old acc died sooo new acc",
      "Gotcha in hun! Want me to kick the old acc?",
    ],
    claims: [
      "On 2021-09-13, account 887039409122345010 / sunniibee2666 self-identified as Reiinnaa / Forsaken; Gabu welcomed the account and said a Discord role was assigned (887091618992242740, 887091961109049395).",
      "On 2021-09-14, Anthos posted 'Moments submission: Reiinnaa' (887271925544546344); the attachment remains uninspected.",
      "On 2021-09-26, account 891157950629048371 / sunniibee1061 self-identified as Reiinnaa / Forsaken and said the old account had died; Gilli offered to kick the old account and the new account reacted with approval (891842910838988800, 891843127713890355).",
    ],
    antiFanon: [
      "The two September 2021 Discord accounts are joined by Reiinnaa's direct replacement-account self-identification; do not attach pooled Deleted User 456226577798135808.",
      "Forsaken is the visitor's self-reported club, not UL membership or a formal UL role.",
      "Gabu's Lobby role assignment is unnamed; do not infer Staff, VIP, or an in-game appointment.",
      "Anthos is POSTED BY only. Image creator, capturer, depicted subjects, and transfer route remain unknown; media is uninspected.",
      "The historical age field is intentionally omitted.",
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
    throw new Error("Run 1624 expected the archive-cast group.");
  }
  if (!archiveGroup.characterIds.includes("reiinnaa")) {
    archiveGroup.characterIds.push("reiinnaa");
  }
}
