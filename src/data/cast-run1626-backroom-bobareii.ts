import type { Character } from "./wiki";
import type { CastGroup } from "./cast-through-run1514";

type ArchiveCharacter = Character & {
  stableDiscordIds?: string[];
  claims?: string[];
  antiFanon?: string[];
};

const unique = <T>(values: T[]): T[] => [...new Set(values)];

export function applyRun1626BackroomBobaReii(
  characters: Character[],
  groups: CastGroup[],
): void {
  const addition: ArchiveCharacter = {
    id: "bobareii",
    name: "BobaReii",
    aliases: ["BobaReii - Forsaken", "milkbread7449"],
    billing: "guest",
    role: "Forsaken visitor",
    era: "2021",
    logline:
      "A Forsaken visitor whose named Moments entry outlived one Discord login. BobaReii returned under a replacement account, and Anayss welcomed the familiar name back.",
    tags: [
      "Lobby",
      "Forsaken",
      "Moments",
      "Photo Submissions",
      "Account return",
      "Archive / Extended Cast",
    ],
    stableDiscordIds: ["896820613996482662"],
    relationships: [
      {
        name: "Anthos",
        note: "Anthos posted the public Moments entry labeled for BobaReii; the route by which the image reached Anthos remains unknown.",
        href: "/characters/anthos",
      },
      {
        name: "Anayss",
        note: "Anayss welcomed the replacement account back and handled its access without making BobaReii start the introduction from scratch.",
        href: "/characters/anayss",
      },
    ],
    quotes: ["new acc, old one died", "Wb"],
    claims: [
      "On 2021-10-06, Anthos posted 'Moments submissions: BobaReii' in the public Photoshoot room (895299124923080754); the attachment remains uninspected.",
      "On 2021-10-14, account 896820613996482662 / milkbread7449 self-identified as BobaReii on a replacement account and named Forsaken as their club. Anayss welcomed the familiar name back and assigned access (898155892124581929, 898159542578319390, 898159601067896893).",
    ],
    antiFanon: [
      "The stable Discord ID belongs to the 2021 replacement account only; the original account ID remains unknown. Do not merge other accounts by similar name.",
      "Forsaken is the visitor's self-reported club, not UL membership or a formal UL role.",
      "The adjacent Passerby Pro/Recruiter wording has no resolved office meaning and is not promoted into a UL or Forsaken title.",
      "Anthos is POSTED BY for the Moments attachment. Its maker, capturer, subjects, and transfer route remain unresolved; the media is uninspected.",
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
    throw new Error("Run 1626 expected the archive-cast group.");
  }
  if (!archiveGroup.characterIds.includes("bobareii")) {
    archiveGroup.characterIds.push("bobareii");
  }
}
