import type { Character } from "./wiki";

export function applyRun1636AugustSnow(characters: Character[]) {
  const snow = characters.find((character) => character.id === "snow");
  if (!snow) throw new Error("Run1636 expected the canonical Snow Cast entry.");

  snow.logline = "Senior adviser, governance specialist, recurring legal department, and permanent target of the old-man allegations. In January 2022 he tried to turn Officer portraits into collectible pokeofficers; by the 2026 reunion the room had promoted him to the Mesozoic era.";
  snow.tags = [...new Set([...(snow.tags ?? []), "Old Man Snow", "Mesozoic", "Reunion callback", "Pokeofficer"])];
  snow.quotes = [...new Set([...(snow.quotes ?? []), "Mesozoic buddy", "Babylon tablet reader"])];
}
