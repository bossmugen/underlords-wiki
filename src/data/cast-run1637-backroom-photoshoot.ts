import type { Character } from "./wiki";

export function applyRun1637BackroomPhotoshoot(characters: Character[]) {
  const ren = characters.find((character) => character.id === "ren");
  const anthos = characters.find((character) => character.id === "anthos");
  const sye = characters.find((character) => character.id === "sye");
  if (!ren || !anthos || !sye) {
    throw new Error("Run1637 expected the canonical Ren, Anthos, and Sye Cast entries.");
  }

  ren.logline = "Retrieval engine, relationship index, and one of the people most likely to remember exactly which old thing everyone is talking about. In 2021 Photoshoot, she also kept furnishing the Example Photos lane across six recovered openings from January through August: quiet visual direction before the submissions pile arrived.";
  ren.tags = [...new Set([...(ren.tags ?? []), "Photoshoot", "Example Photos", "Visual references"])];
  ren.quotes = [...new Set([...(ren.quotes ?? []), "Example Photos"])];

  anthos.logline = "Officer and family-map co-conspirator; one of the people who treats the Tumbleweed as editable social infrastructure instead of a sane diagram. Photoshoot had its own Anthos routine: stage the examples, mark the official-submissions lane, then open the gate; for STALKER she posted the three-image opening pack before announcing the round.";
  anthos.tags = [...new Set([...(anthos.tags ?? []), "Photoshoot", "Example Photos", "Event staging"])];
  anthos.quotes = [...new Set([...(anthos.quotes ?? []), "Official Submissions for photos"])];

  sye.logline = "Officer, late-era continuity voice, and one of the clearest bridges between the Dragon Raja club ending and the people not ending with it. Her Photoshoot trail has a small creative turn: a January entry she said took a hundred tries, then an Example Photos block for the next round twenty-five days later.";
  sye.tags = [...new Set([...(sye.tags ?? []), "Photoshoot", "Example Photos", "Creative contribution"])];
  sye.quotes = [...new Set([...(sye.quotes ?? []), "Took me a hundred tries..."]) ];
}
