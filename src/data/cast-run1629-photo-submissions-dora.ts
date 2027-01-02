import type { Character } from "./wiki";
import type { CastGroup } from "./cast-through-run1514";

/** Run 1629: restore Dora as a public Cast person and connect her Photoshoot scenes. */
export function applyRun1629PhotoSubmissionsDora(
  characters: Character[],
  groups: CastGroup[],
): void {
  const addition: Character = {
    id: "dora",
    name: "Dora",
    aliases: ["dorαッ", "racoon3986"],
    billing: "guest",
    role: "Visitor · Photo Submissions entrant",
    era: "2021",
    logline: "A Forsaken visitor who took the Photoshoot invitation seriously: two WALTZ pairings, a gentle correction from Ren, and a POPSTAR return.",
    tags: ["Photo Submissions", "Forsaken", "WALTZ", "DUSK TIL DAWN", "POPSTAR", "Visitor"],
    relationships: [
      {
        name: "Anayss",
        note: "Anayss is the first hand at the door: hears `Forsaken`, welcomes Dora in Lobby, and points toward Photo Submissions. The invitation is practical and immediate.",
        href: "/characters/anayss",
      },
      {
        name: "Ren",
        note: "Ren keeps the contest door open while enforcing its rule: direct correction, concrete fix, warm greeting. Dora gets a way to continue, not a public shaming.",
        href: "/characters/ren",
      },
      {
        name: "Lapis",
        note: "Lapis adds Dora to a second WALTZ card two days after Dora's own entry. Ten Froggy_Blush reactions make the room's enthusiasm hard to miss.",
      },
      {
        name: "KuroAren",
        note: "The name Dora puts on the July 10 WALTZ card: `with @KuroAren (Forsaken) :b_doggo:`. The caption keeps the pairing playful without assigning it a relationship label.",
        href: "/characters/kuroaren",
      },
    ],
  };

  if (!characters.some((character) => character.id === addition.id)) {
    characters.push(addition);
  }

  const archiveGroup = groups.find((group) => group.id === "archive-cast");
  if (!archiveGroup) throw new Error("Run 1629 expected the archive-cast group.");
  if (!archiveGroup.characterIds.includes("dora")) {
    archiveGroup.characterIds.push("dora");
  }
}
