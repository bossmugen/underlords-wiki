import type { Character } from "./wiki";

export function applyRun1633Acoryuie(allCharacters: Character[]) {
  const index = allCharacters.findIndex((character) => character.id === "acoryuie");
  if (index < 0) throw new Error("Acoryuie cast entry is missing");

  const current = allCharacters[index];
  allCharacters[index] = {
    ...current,
    name: "Acoryuie",
    logline: "A quiet returner whose early Photoshoot entries, Mugen’s welcome-back, and Jas’s invitation all point to the same thing: the people mattered, even when the conversations were brief.",
    tags: [...new Set([...(current.tags ?? []), "Photoshoot", "Quiet returner"])],
    relationships: [
      {
        name: "Jas",
        note: "Jas knew Acoryuie from an earlier club and invited them into UL while they were looking for somewhere that fit. Acoryuie later remembered that invitation as part of what made the short conversations here worth keeping.",
        href: "/characters/jas"
      },
      {
        name: "Mugen",
        note: "Mugen greeted Acoryuie with `welcome back bb` and `you know your way uwu` on June 16, 2021. It is a familiar, low-ceremony welcome.",
        href: "/characters/mugen"
      }
    ],
    quotes: [...new Set([...(current.quotes ?? []), "no matter how brief our interactions may be"])]
  };
}
