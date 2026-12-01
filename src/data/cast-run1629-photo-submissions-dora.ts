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
        note: "Anayss is the first familiar hand at the door: she welcomes Dora in Lobby as a Forsaken visitor, then points her toward Photo Submissions.",
        href: "/characters/anayss",
      },
      {
        name: "Ren",
        note: "Ren catches the added sentence on Dora's DUSK TIL DAWN picture, keeps the no-outside-editing rule intact, and gives her a concrete way to continue: use the original picture without the sentence.",
        href: "/characters/ren",
      },
      {
        name: "Lapis",
        note: "Two days after Dora names KuroAren in her own WALTZ entry, Lapis names Dora as her partner in a separate entry. A second contest pairing, not a romance label.",
        href: "/characters/lapis",
      },
      {
        name: "KuroAren",
        note: "The person Dora names in her own July 10 WALTZ caption.",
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
