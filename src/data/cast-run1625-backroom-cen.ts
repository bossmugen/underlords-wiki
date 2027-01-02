import type { Character } from "./wiki";
import type { CastGroup } from "./cast-through-run1514";

type ArchiveCharacter = Character & {
  stableDiscordIds?: string[];
  claims?: string[];
  antiFanon?: string[];
};

type Relationship = NonNullable<Character["relationships"]>[number];

const unique = <T>(values: T[]): T[] => [...new Set(values)];

function mergeRelationships(
  current: Relationship[] = [],
  incoming: Relationship[] = [],
): Relationship[] {
  const merged = new Map<string, Relationship>();
  for (const relationship of current) {
    merged.set(relationship.name.toLowerCase(), relationship);
  }
  for (const relationship of incoming) {
    const key = relationship.name.toLowerCase();
    merged.set(key, { ...merged.get(key), ...relationship });
  }
  return [...merged.values()];
}

export function applyRun1625BackroomCen(
  characters: Character[],
  groups: CastGroup[],
): void {
  const stableId = "786342670695661599";

  // Pass 51/52's Cen account is the existing Staff member Ceen, not a second person.
  // Remove any prior duplicate entry before enriching the canonical cast record.
  for (let index = characters.length - 1; index >= 0; index -= 1) {
    const candidate = characters[index] as ArchiveCharacter;
    if (
      candidate.id === "cen" ||
      (candidate.id !== "ceen" && candidate.stableDiscordIds?.includes(stableId))
    ) {
      characters.splice(index, 1);
    }
  }

  const canonicalIndex = characters.findIndex((character) => character.id === "ceen");
  if (canonicalIndex < 0) {
    throw new Error("Run 1625 expected the canonical Ceen Staff entry.");
  }

  const current = characters[canonicalIndex] as ArchiveCharacter;
  const relationships = mergeRelationships(current.relationships ?? [], [
    {
      name: "Gabu",
      note:
        "Gabu gets Ceen through the Lobby front door: the intake prompt, the Discord role handoff, and the server map all arrive with a little plsss tks! warmth.",
      href: "/characters/gabu",
    },
    {
      name: "Han",
      note:
        "Ceen writes Ron the best boy on the Wall; Han answers with one frognod. A small, familiar exchange, not a friendship ranking.",
      href: "/characters/han",
    },
  ]);

  characters[canonicalIndex] = {
    ...current,
    logline:
      "Current Staff whose 2021 scenes run from Gabu's warm Lobby handoff to two captionless Photoshoot entries and a Wall verdict Han answers with a frog.",
    aliases: unique([...(current.aliases ?? []), "Cen", "cen1129"]),
    tags: unique([
      ...(current.tags ?? []),
      "Lobby",
      "Photo Submissions",
      "NightLife",
      "Scary",
      "Wall",
      "Petty Crimes",
    ]),
    stableDiscordIds: unique([...(current.stableDiscordIds ?? []), stableId]),
    relationships,
    quotes: unique([...(current.quotes ?? []), "Ron the best boy :emoji_29:"]),
    claims: unique([
      ...(current.claims ?? []),
      "Ceen's account cen1129 (stable Discord ID 786342670695661599) appears as Cen in the 2021 Lobby and Photo Submissions records; the canonical current roster name is Ceen.",
      "On 2021-09-09, Ceen answered the Lobby ign / club / age prompt with Сей/shy/20; shy is the club field. Gabu (whoamii_9; stable ID 407706805918105602) authored both human follow-ups, confirmed the Discord role assignment, and sent the server map.",
      "On 2021-10-10 and 2021-10-20, Ceen posted image-only entries in the public NightLife and Scary Photo Submissions rounds.",
      "On 2021-10-19, Ceen wrote Ron the best boy on the Wall; Han replied with frognod.",
    ]),
    antiFanon: unique([
      ...(current.antiFanon ?? []),
      "shy is the club field from the Lobby intake, not a personality descriptor.",
      "The Lobby role assignment is Discord onboarding; it does not establish in-game Underlords membership or a historical Staff/VIP appointment.",
      "The NightLife and Scary attachments remain uninspected. POSTED BY Ceen does not establish MADE BY, CAPTURED BY, or FEATURING.",
      "The one frognod is a direct reaction, not a closeness score.",
      "Ron remains unidentified.",
      "Сей is the one-off intake-form IGN, not a durable alias.",
      "Pass 51's Support Tech/Dean attribution is superseded by Pass 52: Gabu authored both human Lobby follow-ups.",
    ]),
  };

  // The old /characters/cen URL is handled by a static redirect page, not a second Cast card.
  for (const group of groups) {
    group.characterIds = group.characterIds.filter((id) => id !== "cen");
  }
}
