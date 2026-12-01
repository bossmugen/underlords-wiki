import type { Character } from "./wiki";
import type { CastGroup } from "./cast-through-run1514";

type ArchiveCharacter = Character & {
  stableDiscordIds?: string[];
  claims?: string[];
  antiFanon?: string[];
};

export function applyRun1620PhotoSubmissionsAizzy(
  characters: Character[],
  groups: CastGroup[],
): void {
  const stableId = "536863103342608385";
  const addition: ArchiveCharacter = {
    id: "aizzy",
    name: "Aizzy",
    aliases: ["aizzy92016"],
    billing: "guest",
    role: "Named companion in a POPSTAR Photoshoot entry",
    era: "2021",
    logline: "DarkAsrai names Aizzy as the person posing alongside her in a POPSTAR entry: one ferris wheel, one shared scene, and a name kept with the picture.",
    tags: ["Photo Submissions", "POPSTAR", "Ferris wheel", "Guest appearance"],
    stableDiscordIds: [stableId],
    relationships: [
      {
        name: "Rose",
        note: "Rose / DarkAsrai names Aizzy as the person posing alongside her in the August 17, 2021 POPSTAR entry. The caption preserves a shared staged scene, without assigning a relationship label beyond it.",
        href: "/characters/rose",
      },
    ],
    claims: [
      "The mention @Aizzy in DarkAsrai's August 17, 2021 POPSTAR caption resolves to stable account aizzy92016 / 536863103342608385 (entry 877411249099538502).",
    ],
    antiFanon: [
      "The caption names Aizzy as the person posing alongside DarkAsrai; it does not establish romance, exclusivity, or a formal creative role.",
      "POSTED BY DarkAsrai is distinct from image maker, capturer, and depicted-avatar attribution; the original image has not been independently inspected for this dossier.",
    ],
  };

  const existingIndex = characters.findIndex(
    (character) =>
      character.id === addition.id ||
      (character as ArchiveCharacter).stableDiscordIds?.includes(stableId),
  );

  if (existingIndex >= 0) {
    const current = characters[existingIndex] as ArchiveCharacter;
    const relationships = [...(current.relationships ?? [])];
    const relationshipIndex = relationships.findIndex(
      (relationship) => relationship.name.toLowerCase() === "rose",
    );
    if (relationshipIndex >= 0) {
      relationships[relationshipIndex] = addition.relationships![0];
    } else {
      relationships.push(addition.relationships![0]);
    }

    characters[existingIndex] = {
      ...current,
      ...addition,
      aliases: [...new Set([...(current.aliases ?? []), ...(addition.aliases ?? [])])],
      tags: [...new Set([...(current.tags ?? []), ...(addition.tags ?? [])])],
      relationships,
      stableDiscordIds: [...new Set([...(current.stableDiscordIds ?? []), stableId])],
      claims: [...new Set([...(current.claims ?? []), ...(addition.claims ?? [])])],
      antiFanon: [...new Set([...(current.antiFanon ?? []), ...(addition.antiFanon ?? [])])],
    };
  } else {
    characters.push(addition);
  }

  const archiveGroup = groups.find((group) => group.id === "archive-cast");
  if (!archiveGroup) throw new Error("Run 1620 expected the archive-cast group.");
  if (!archiveGroup.characterIds.includes("aizzy")) {
    archiveGroup.characterIds.push("aizzy");
  }

  const roseIndex = characters.findIndex(
    (character) =>
      character.id === "rose" ||
      (character as ArchiveCharacter).stableDiscordIds?.includes("659305268684783628"),
  );
  if (roseIndex < 0) {
    throw new Error("Run 1620 expected canonical Rose / DarkAsrai; refusing to leave the shared POPSTAR scene one-sided.");
  }

  const rose = characters[roseIndex] as ArchiveCharacter;
  const relationships = [...(rose.relationships ?? [])];
  const aizzyRelationship = {
    name: "Aizzy",
    note: "On August 17, 2021, Rose / DarkAsrai's POPSTAR caption names Aizzy as the person posing alongside her on the ferris wheel. A specific shared photo scene, not a relationship label or image-credit claim.",
    href: "/characters/aizzy",
  };
  const existingRelationshipIndex = relationships.findIndex(
    (relationship) => relationship.name.toLowerCase() === "aizzy",
  );
  if (existingRelationshipIndex >= 0) {
    relationships[existingRelationshipIndex] = {
      ...relationships[existingRelationshipIndex],
      ...aizzyRelationship,
    };
  } else {
    relationships.push(aizzyRelationship);
  }

  characters[roseIndex] = {
    ...rose,
    relationships,
    tags: [...new Set([...(rose.tags ?? []), "Photo Submissions", "POPSTAR"])],
    claims: [...new Set([
      ...(rose.claims ?? []),
      "On August 17, 2021, Rose / DarkAsrai's POPSTAR caption names Aizzy as the person posing alongside her on the ferris wheel.",
    ])],
    antiFanon: [...new Set([
      ...(rose.antiFanon ?? []),
      "The caption establishes a named shared pose only; it does not establish romance, exclusivity, image maker, capturer, or depicted-avatar identity.",
    ])],
  } as ArchiveCharacter;
}
