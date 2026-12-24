import type { Character } from "./wiki";

export function applyRun1638SnowWall(characters: Character[]) {
  const snow = characters.find((character) => character.id === "snow");
  if (!snow) throw new Error("Run1638 expected the canonical Snow Cast entry.");

  snow.tags = [...new Set([...(snow.tags ?? []), "Wall screenshot-only rule", "Whiskey redirect"])];
  snow.quotes = [...new Set([...(snow.quotes ?? []), "please only put screen shots for wall of shame here", "moving this to whiskey for that purpose"])];
}
