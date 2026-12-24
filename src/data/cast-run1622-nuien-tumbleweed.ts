import type { Character } from "./wiki";
import type { CastGroup } from "./cast-through-run1514";

type ArchiveCharacter = Character & {
  stableDiscordIds?: string[];
  claims?: string[];
  antiFanon?: string[];
};

const unique = <T>(values: T[]): T[] => [...new Set(values)];

export function applyRun1622NuienTumbleweed(
  characters: Character[],
  groups: CastGroup[],
): void {
  const addition: ArchiveCharacter = {
    id: "nuien",
    name: "Nuien",
    aliases: ["Nui", "papi"],
    billing: "recurring",
    role: "Staff",
    era: "2020 archive / current Staff",
    logline:
      "Nuien turns small room prompts into group bits: a shrinking `TWO SPOTS KEFT` signup, a `TOIT NUPS` loop with Anthos, and a family-map edit that gets an immediate audit when his line goes missing.",
    tags: ["Staff", "Tumbleweed", "TOIT NUPS", "Lobby", "Petty Crimes"],
    stableDiscordIds: ["709974359866998786"],
    relationships: [
      {
        name: "Anthos",
        note:
          "Their September 2020 `TOIT NUPS` call-and-response is a sustained shared bit; the later family-map label is joke grammar, not literal parenthood or a closeness ranking.",
        href: "/characters/anthos",
      },
      {
        name: "Ansun",
        note:
          "Ansun immediately asks what happened to Nuien during the live family-map edit; this is peer recognition, not formal authority.",
        href: "/characters/ansun",
      },
      {
        name: "Gabu",
        note: "Gabu's `i-` and `IM DYING` bracket the live edit chatter.",
        href: "/characters/gabu",
      },
      {
        name: "Ren",
        note:
          "Ren joins the live map-edit chatter with `And nui mommy?`; the family label is a joke, not literal kinship.",
        href: "/characters/ren",
      },
    ],
    quotes: [
      "MUGGY DE FAM TREE READY",
      "TWO SPOTS KEFT",
      "SOLD OUT",
      "TOIT NUPS",
      "And nui mommy?",
    ],
    claims: [
      "Current canon places Nuien on the Staff shelf; recovered 2020 account 709974359866998786 appears as `Nui` and is directly bridged to Nuien / `papi` in the September 29 family-map thread.",
      "On May 18, 2020, Nui turned an open `cc` call into a live `TWO SPOTS KEFT` → `ONE SPOT HURRYYYY` → `SOLD OUT` countdown; `cc` remains unresolved.",
      "On September 13, 2020, Nuien and Anthos performed the `TOIT NUPS` call-and-response; Zoshaa asked what it meant, and the bit continued.",
      "During the September 29, 2020 live Tumbleweed edit chatter, Ansun asks `WHAT HAPPEN TO NUIEN`, Gabu replies `i-`, Anthos says `MAYBE ONE DAY`, Ren asks `And nui mommy?`, and Gabu closes `IM DYING` (760568034443395122; 760568042370498661; 760568049546952705; 760568059839774811; 760568193902837761).",
      "The surviving later-edited pinned chart lists `Nuien (papi)` under Anthos and `ILLIEN - alcoholic noodle` separately (760564322182103111).",
    ],
    antiFanon: [
      "Nuien is not Illien. Do not merge the two by name or similar spelling.",
      "`papi`, `nui mommy?`, and family-map labels are UL joke-family language, not literal kinship, parenthood, romance, or rank.",
      "The pinned chart message 760564322182103111 was edited on 2020-10-19; its surviving wording is not a timestamped snapshot of the live September 29 conversation.",
      "The historical MIA export role is not appointment chronology.",
    ],
  };

  const existingIndex = characters.findIndex(
    (character) => character.id === addition.id,
  );
  if (existingIndex < 0) {
    characters.push(addition);
  } else {
    const current = characters[existingIndex] as ArchiveCharacter;
    const relationships = [...(current.relationships ?? [])];
    for (const incoming of addition.relationships ?? []) {
      const relationIndex = relationships.findIndex(
        (relationship) =>
          relationship.name.toLowerCase() === incoming.name.toLowerCase(),
      );
      if (relationIndex >= 0) {
        relationships[relationIndex] = {
          ...relationships[relationIndex],
          ...incoming,
        };
      } else {
        relationships.push(incoming);
      }
    }
    characters[existingIndex] = {
      ...current,
      ...addition,
      aliases: unique([...(current.aliases ?? []), ...(addition.aliases ?? [])]),
      tags: unique([...(current.tags ?? []), ...(addition.tags ?? [])]),
      relationships,
      quotes: unique([...(current.quotes ?? []), ...(addition.quotes ?? [])]),
      stableDiscordIds: unique([
        ...(current.stableDiscordIds ?? []),
        ...(addition.stableDiscordIds ?? []),
      ]),
      claims: unique([...(current.claims ?? []), ...(addition.claims ?? [])]),
      antiFanon: unique([
        ...(current.antiFanon ?? []),
        ...(addition.antiFanon ?? []),
      ]),
    } as ArchiveCharacter;
  }

  const archiveGroup = groups.find((group) => group.id === "archive-cast");
  if (!archiveGroup) {
    throw new Error("Run 1622 expected the archive-cast group.");
  }
  if (!archiveGroup.characterIds.includes("nuien")) {
    archiveGroup.characterIds.push("nuien");
  }
}
