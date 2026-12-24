import type { Character } from "./wiki";

type ArchiveCharacter = Character & {
  stableDiscordIds?: string[];
  claims?: string[];
  antiFanon?: string[];
};

export function applyRun1641PhotoSubmissionsHamitteY(characters: Character[]): void {
  const stableId = "400116637266870273";
  const index = characters.findIndex(
    (character) =>
      character.id === "hamittey" ||
      (character as ArchiveCharacter).stableDiscordIds?.includes(stableId),
  );
  if (index < 0) throw new Error("Run 1641 expected the existing HamitteY cast entry.");

  const current = characters[index] as ArchiveCharacter;
  const relationship = {
    name: "Gilli",
    href: "/characters/gilli",
    note:
      "Gilli is part of HamitteY’s January 2021 Lobby orientation: the welcome prompt is followed by a request for IGN, club, and age, and Mugen later confirms that a role was assigned. The same account returns for a Flowers Photoshoot post in March. This is a dated Discord-entry-to-event sequence, not proof of an exact game-club admission or a particular assigned role.",
  };

  characters[index] = {
    ...current,
    role: "Early Underlords member; Wall regular; Photo Submissions entrant",
    tags: [...new Set([...(current.tags ?? []), "Photo Submissions", "Flowers", "Lobby", "Entry chronology"])],
    stableDiscordIds: [...new Set([...(current.stableDiscordIds ?? []), stableId])],
    relationships: [
      ...(current.relationships ?? []).filter(
        (item) => item.name.toLowerCase() !== relationship.name.toLowerCase(),
      ),
      relationship,
    ],
    claims: [
      ...new Set([
        ...(current.claims ?? []),
        "On 2021-01-17, stable account 400116637266870273 / hamittey answered the Lobby IGN / club / age prompt with Wichita / Underlords / 23 (800632681950871552). Mugen followed with “Yaaaay it worked xD Role assigned, server map here #🎫｜ul-discord-tour ❤️” (800632847504769055).",
        "The same stable account posted a Flowers Photoshoot entry on 2021-03-12 (819966871330750494), giving HamitteY a dated Lobby-orientation-to-Photoshoot sequence.",
      ]),
    ],
    antiFanon: [
      ...new Set([
        ...(current.antiFanon ?? []),
        "The January 17 Underlords club name is HamitteY’s self-report in that dated Lobby scene, not an independently established exact admission date. “Role assigned” does not identify the role.",
        "The Flowers row establishes POSTED BY HamitteY only. MADE BY / CAPTURED BY / FEATURING remain unresolved.",
        "Do not use exporter-time Staff / 18+ arrays to date an appointment or infer a historical role from this onboarding exchange.",
      ]),
    ],
  } as ArchiveCharacter;
}
