import type { Character } from "./wiki";
import type { CastGroup } from "./cast-through-run1514";

type ArchiveCharacter = Character & {
  stableDiscordIds?: string[];
  claims?: string[];
  antiFanon?: string[];
};

const unique = <T>(items: T[]): T[] => [...new Set(items)];

/** Run 1630: add the named WALTZ partner without inventing an account bridge. */
export function applyRun1630PhotoSubmissionsKuroAren(
  characters: Character[],
  groups: CastGroup[],
): void {
  const addition: ArchiveCharacter = {
    id: "kuroaren",
    name: "KuroAren",
    billing: "guest",
    role: "Guest · WALTZ partner",
    era: "2021",
    logline: "Dora's July 10 WALTZ caption names KuroAren as her partner and adds a tiny doggo flourish.",
    tags: ["Photo Submissions", "WALTZ", "Guest appearance", "2021"],
    relationships: [
      {
        name: "Dora",
        note: "Dora's July 10 WALTZ caption names KuroAren: `with @KuroAren (Forsaken) :b_doggo:`. The doggo tag keeps the line playful; the partner mention is the point.",
        href: "/characters/dora",
      },
    ],
    quotes: ["with @KuroAren (Forsaken) :b_doggo:"],
    claims: [
      "Dora's July 10, 2021 WALTZ submission was captioned `with @KuroAren (Forsaken) :b_doggo:` (863453180250816562).",
    ],
    antiFanon: [
      "The Photo Submissions handoff has not normalized a stable account ID for KuroAren; do not merge another account on name similarity alone.",
      "The caption records a named creative pairing, not romance or a closeness ranking.",
      "POSTED BY Dora does not establish image maker, capturer, or depicted-avatar attribution.",
    ],
  };

  const index = characters.findIndex((character) => character.id === addition.id);
  if (index >= 0) {
    const current = characters[index] as ArchiveCharacter;
    characters[index] = {
      ...current,
      ...addition,
      aliases: unique([...(current.aliases ?? []), ...(addition.aliases ?? [])]),
      tags: unique([...(current.tags ?? []), ...(addition.tags ?? [])]),
      relationships: [...(current.relationships ?? []), ...(addition.relationships ?? [])],
      quotes: unique([...(current.quotes ?? []), ...(addition.quotes ?? [])]),
      claims: unique([...(current.claims ?? []), ...(addition.claims ?? [])]),
      antiFanon: unique([...(current.antiFanon ?? []), ...(addition.antiFanon ?? [])]),
    } as Character;
  } else {
    characters.push(addition as Character);
  }

  const archiveGroup = groups.find((group) => group.id === "archive-cast");
  if (!archiveGroup) throw new Error("Run 1630 expected the archive-cast group.");
  if (!archiveGroup.characterIds.includes("kuroaren")) {
    archiveGroup.characterIds.push("kuroaren");
  }
}
