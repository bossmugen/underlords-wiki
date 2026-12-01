import type { Character } from "./wiki";
import type { CastGroup } from "./cast-through-run1514";

type Relationship = NonNullable<Character["relationships"]>[number];

const bishop: Character = {
  id: "bishopthaguru",
  name: "BishopThaGuru",
  aliases: [],
  billing: "guest",
  role: "Archive-era cast · Photo Submissions entrant",
  era: "2021",
  logline: "Bishop gets a server map, says he gets lost anyway, and becomes Tofu's favourite Wall defendant; a few weeks later he is teaching her to waltz and admits the result was unexpectedly cute.",
  tags: ["Archive cast", "2021", "Wall", "Photo Submissions", "WALTZ", "Petty Crimes"],
  relationships: [
    {
      name: "Mugen",
      note: "Mugen handles the practical welcome—18+ check, role routing, server map—then supplies the imaginary office file when Bishop asks about the feds. She gets him into the room and keeps the bit moving.",
      href: "/characters/mugen",
    },
    {
      name: "Tofu",
      note: "Tofu calls Bishop inevitable Wall material; he asks whether the verdict is a compliment or warning, and she says both. The same pair later takes the WALTZ floor together. Their shorthand can prosecute him and teach him to dance without needing a label.",
      href: "/characters/tofu",
    },
  ],
  quotes: [
    "I get lost easily",
    "What have you heard? Who you talk to? You with the feds?",
    "W-which file?",
    "Too bad you don't love me no more. 🤷🏾‍♂️",
    "Teaching @Tofu🐝 to Waltz turned out to be a lot cuter than expected... ☺️",
    "Personally, I think we should bring back heiroglyohics.... Or... Yeah that word ....",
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

export function applyRun1634PhotoSubmissionsBishop(
  characters: Character[],
  groups: CastGroup[],
) {
  const existingIndex = characters.findIndex((character) => character.id === bishop.id);
  if (existingIndex === -1) {
    characters.push(bishop);
  } else {
    const existing = characters[existingIndex];
    characters[existingIndex] = {
      ...existing,
      ...bishop,
      aliases: [...new Set([...(existing.aliases ?? []), ...(bishop.aliases ?? [])])],
      tags: [...new Set([...(existing.tags ?? []), ...(bishop.tags ?? [])])],
      relationships: mergeRelationships(existing.relationships, bishop.relationships ?? []),
      quotes: [...new Set([...(existing.quotes ?? []), ...(bishop.quotes ?? [])])],
    };
  }

  const archiveCast = groups.find((group) => group.id === "archive-cast");
  if (!archiveCast) {
    throw new Error("Run1634 expected the existing archive-cast group.");
  }
  if (!archiveCast.characterIds.includes(bishop.id)) {
    archiveCast.characterIds.push(bishop.id);
  }

  const tofu = characters.find((character) => character.id === "tofu");
  if (tofu) {
    tofu.relationships = mergeRelationships(tofu.relationships, [
      {
        name: "BishopThaGuru",
        note: "Bishop's Wall-defendant routine with Tofu later turns into a WALTZ lesson. She calls him both a compliment and a warning; he lets the caption admit the dance was unexpectedly cute.",
        href: "/characters/bishopthaguru",
      },
    ]);
  }
}
