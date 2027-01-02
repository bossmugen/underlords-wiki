import type { Character } from "./wiki";

type ArchiveCharacter = Character & {
  stableDiscordIds?: string[];
  claims?: string[];
  antiFanon?: string[];
};

type Relationship = NonNullable<Character["relationships"]>[number];

const unique = <T>(items: T[]): T[] => [...new Set(items)];

const replaceRelationship = (
  relationships: Relationship[],
  incoming: Relationship,
): Relationship[] => [
  ...relationships.filter((relationship) => relationship.name.toLowerCase() !== incoming.name.toLowerCase()),
  incoming,
];

/** Run 1628: make the Ghoulie ↔ Panda Wall relationship searchable from both Cast pages. */
export function applyRun1628BackroomGhouliePanda(characters: Character[]): void {
  const ghoulieIndex = characters.findIndex(
    (character) =>
      character.id === "baby-lyssa" ||
      (character as ArchiveCharacter).stableDiscordIds?.includes("537786238665621504"),
  );
  const pandaIndex = characters.findIndex(
    (character) =>
      character.id === "panda" ||
      (character as ArchiveCharacter).stableDiscordIds?.includes("356954091198480404"),
  );

  if (ghoulieIndex < 0 || pandaIndex < 0) {
    throw new Error("Run 1628 requires the existing Baby Lyssa/Ghoulie and Panda Cast records.");
  }

  const ghoulie = characters[ghoulieIndex] as ArchiveCharacter;
  const ghoulieRelationships = replaceRelationship(
    [...(ghoulie.relationships ?? [])] as Relationship[],
    {
      name: "Panda",
      href: "/characters/panda",
      note:
        "Ghoulie greets Panda's return with `Welcome home, panda`, then turns the Wall into a kitchen trial: Panda says the dishes are hers, she points out his food was on them, and he closes with `you cooked it`. The replies keep passing the blame instead of settling it; by September, Panda is happy to say their own Wall conversation `fits perfectly`. Familiar, reciprocal domestic-comedy language, not proof of a shared household or romance.",
    },
  );
  characters[ghoulieIndex] = {
    ...ghoulie,
    stableDiscordIds: unique([...(ghoulie.stableDiscordIds ?? []), "537786238665621504"]),
    relationships: ghoulieRelationships,
    claims: unique([
      ...(ghoulie.claims ?? []),
      "On June 4, 2021, Ghoulie welcomed Panda back with `Welcome home, panda`; on July 7, they traded a Wall kitchen/dishes argument ending with Panda's `you cooked it`.",
    ]),
    antiFanon: unique([
      ...(ghoulie.antiFanon ?? []),
      "The Ghoulie/Panda welcome-home and kitchen exchange is domestic-comedy banter, not evidence of cohabitation, a literal household, romance, or biological family.",
    ]),
  };

  const panda = characters[pandaIndex] as ArchiveCharacter;
  const pandaRelationships = replaceRelationship(
    [...(panda.relationships ?? [])] as Relationship[],
    {
      name: "Ghoulie",
      href: "/characters/baby-lyssa",
      note:
        "Ghoulie recognizes Panda's return with `Welcome home, panda`, then immediately gives him a kitchen case to defend. He moves the blame from dishes to food to the person who cooked it; by September he is happy to say their Wall conversation `fits perfectly`. The relationship reads as quick, comfortable shared banter, not a literal household or romance.",
    },
  );
  characters[pandaIndex] = {
    ...panda,
    stableDiscordIds: unique([...(panda.stableDiscordIds ?? []), "356954091198480404"]),
    relationships: pandaRelationships,
    claims: unique([
      ...(panda.claims ?? []),
      "On June 4, 2021, Ghoulie greeted Marian's return with `Welcome home, panda`; on July 7, they traded a Wall kitchen/dishes argument that ended with `you cooked it`.",
    ]),
    antiFanon: unique([
      ...(panda.antiFanon ?? []),
      "The Ghoulie/Panda welcome-home and kitchen exchange is domestic-comedy banter, not evidence of cohabitation, a literal household, romance, or biological family.",
    ]),
  };
}
