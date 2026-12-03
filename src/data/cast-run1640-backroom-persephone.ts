import type { Character } from "./wiki";

export function applyRun1640BackroomPersephone(characters: Character[]) {
  if (characters.some((character) => character.id === "persephone")) return;
  characters.push({
    id: "persephone",
    name: "Persephone",
    aliases: ["Persephone<3", "EmmaXoxo"],
    billing: "recurring",
    role: "Photoshoot entrant · returning reunion guest",
    era: "2021 · 2026",
    logline: "Persephone puts the picture in the room, then comes back seventeen seconds later to apologize for its imperfections. Five years on, Mugs can still call her home; she answers, says she had already eaten breakfast, and immediately reports being hungry again.",
    tags: ["Photoshoot", "FLOWERS", "FESTIVAL", "August reunion", "Petty Crimes"],
    relationships: [
      { name: "Mugen", note: "Mugs called persephone home during the August 2026 reunion. Persephone answered without a grand reintroduction and promptly resumed ordinary conversation.", href: "/characters/mugen" }
    ],
    quotes: ["my submission ^^ sorry if it’s not perfect lol", "persephone home"]
  });
}
