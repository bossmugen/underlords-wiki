import type { Character } from "./wiki";

type ArchiveCharacter = Character & {
  claims?: string[];
  antiFanon?: string[];
};

export function applyRun1641BackroomMugenRule92(characters: Character[]): void {
  const mugen = characters.find((character) => character.id === "mugen") as ArchiveCharacter | undefined;
  if (!mugen) throw new Error("Run 1641 expected the canonical Mugen Cast entry.");

  const claim = "At the June 30, 2025 club-decommissioning meeting, Mugen told Sye and Wolf to flip a coin, called it `UL rule #92`, then immediately admitted `Jk I just made that up` (1389238061359042570, 1389238147015118899, 1389238197795426396).";
  mugen.tags = [...new Set([...(mugen.tags ?? []), "Petty Crimes", "Fake law", "Club decommissioning"])];
  mugen.quotes = [...new Set([...(mugen.quotes ?? []), "You flip a coin", "UL rule #92", "Jk I just made that up"])];
  mugen.claims = [...new Set([...(mugen.claims ?? []), claim])];
  mugen.antiFanon = [...new Set([...(mugen.antiFanon ?? []), "UL Rule #92 was invented as a joke during the decommissioning conversation; it is not a real rule, governance provision, or evidence of a formal coin-flip procedure."])];
}
