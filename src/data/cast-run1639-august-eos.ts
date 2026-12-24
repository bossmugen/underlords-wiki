import type { Character } from "./wiki";

export function applyRun1639AugustEos(characters: Character[]) {
  if (characters.some((character) => character.id === "eos")) return;
  characters.push({
    id: "eos",
    name: "Eos",
    aliases: ["Eos~", "EnyoCal", "astarosa"],
    billing: "recurring",
    role: "Wall regular · Photoshoot entrant",
    era: "2020–2023",
    logline: "Gilli was Eos's stated reason for joining UL. Eos could turn exhaustion into a corpse joke, let Mugs pluralize it into 'pretty corpses,' then come back as a 'ded corpse' still available for the taking. The Wall's mock prosecution and Marian/Panda's running household paperwork gave Eos plenty of chances to return the favor.",
    tags: ["Wall", "Corpse on duty", "Photoshoot", "Marian / Panda", "Gilli"],
    relationships: [
      { name: "Gilli", note: "Eos named Gilli as the reason for joining UL; Gilli also encouraged Eos to post more Wall material.", href: "/characters/gilli" },
      { name: "Mugen", note: "When Eos called themself a dead corpse from exhaustion, Mugs replied with a 'pretty corpses' toast. Eos later reused the corpse wording.", href: "/characters/mugen" },
      { name: "Marian / Panda", note: "A long-running Wall prosecution, shared games, advice, and deliberately ridiculous household paperwork; the family labels remain UL play.", href: "/characters/marian-kage" }
    ],
    quotes: ["so tired that i am a dead corpse", "this ded corpse always around for the taking"]
  });
}
