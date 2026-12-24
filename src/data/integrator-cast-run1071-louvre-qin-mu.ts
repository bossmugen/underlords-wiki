import { allCharacters, castGroups, characterById } from "./cast";
import type { Character } from "./wiki";

type ExtendedCharacter = Character & {
  stableDiscordIds?: string[];
  claims?: string[];
  antiFanon?: string[];
};

const appendUnique = (items: string[] | undefined, additions: string[]) => [
  ...new Set([...(items ?? []), ...additions]),
];

const qinMuId = "qin-mu";
const qinMuIndex = allCharacters.findIndex((character) => character.id === qinMuId);

const qinMuCharacter: ExtendedCharacter = {
  id: qinMuId,
  name: "Yoza",
  aliases: ["Qin-Mu", "yoza6592", "YozoraYagami"],
  billing: "legacy",
  role: "Archive-era participant",
  era: "2021–2025+",
  logline:
    "Yoza got from Mugen's Lobby welcome to STALKER in twenty-one minutes, returned for WALTZ with Akariel, and years later came back asking where the Where Winds Meet guild was.",
  tags: [
    "Photoshoot",
    "STALKER",
    "WALTZ",
    "Where Winds Meet",
    "Returns",
    "Archive cast",
    "Petty Crimes",
  ],
  stableDiscordIds: ["489482344869396490"],
  relationships: [
    {
      name: "Akariel",
      note: "Yoza's July 7, 2021 WALTZ caption names Akariel as the partner in the entry.",
      href: "/characters/akariel",
    },
    {
      name: "Mugen",
      note:
        "Mugen welcomed Yoza as Yo in June 2021; in December 2025 she answered the Where Winds Meet guild question with a simple yes. Four years apart, same front door.",
      href: "/characters/mugen",
    },
  ],
  quotes: [
    "Yoza and @Akariel™",
    "I need a guild lol I miss you guys",
  ],
  claims: [
    "Stable Discord account 489482344869396490 appears as Qin-Mu / yoza6592 and introduced itself as YozoraYagami in the June 25, 2021 Lobby exchange. Mugen asked Over 18 or nah; the answer was 24; she called them Yo, assigned an unnamed Discord role, and pointed them to the tour. Receipts 858213570532737044, 858213623759765514, 858213646202044447, 858214084313612319.",
    "Qin-Mu posted a STALKER Photoshoot submission on June 25, 2021, 21 minutes and 14 seconds after the welcome-bot message. Receipt 858218763420827658; attachment 858218762905059338.",
    "On July 7, 2021, Qin-Mu returned for WALTZ and captioned the pairing Yoza and @Akariel™. Receipts 862475078327336980 and 862475248473210940.",
    "The assigned Qin-Mu archive body contains 85 staged rows across Louvre and Where Winds Meet, with 55 media-bearing posting events; these are posting events, not 55 attributed artworks.",
    "On December 21, 2025, Yoza asked whether UL had a Where Winds Meet branch, said I need a guild lol I miss you guys, and Mugen answered We have an Underlords guild yes.",
  ],
  antiFanon: [
    "Akariel and Zyrcant are separate people. Do not transfer Akariel, Akariel™, or akariel_star identity/material to Zyrcant.",
    "The 2021 Lobby exchange does not establish in-game Underlords membership, a Staff appointment, or the name of the assigned Discord role.",
    "The STALKER and WALTZ attachments remain uninspected. POSTED BY does not establish MADE BY, CAPTURED BY, or FEATURING.",
    "The WALTZ caption names a Photoshoot partner; do not turn it into a literal romance claim.",
    "The 2025 exchange does not establish a formal UL rejoin date, uninterrupted contact, or continuous closeness during the gap.",
    "OG dragon Raja days is remembered-era language, not an origin date for when Yoza first met UL.",
  ],
};

if (qinMuIndex >= 0) {
  const current = allCharacters[qinMuIndex] as ExtendedCharacter;
  allCharacters[qinMuIndex] = {
    ...current,
    ...qinMuCharacter,
    aliases: appendUnique(current.aliases, qinMuCharacter.aliases ?? []),
    tags: appendUnique(current.tags, qinMuCharacter.tags ?? []),
    stableDiscordIds: appendUnique(current.stableDiscordIds, qinMuCharacter.stableDiscordIds ?? []),
    quotes: appendUnique(current.quotes, qinMuCharacter.quotes ?? []),
    claims: appendUnique(current.claims, qinMuCharacter.claims ?? []),
    antiFanon: appendUnique(current.antiFanon, qinMuCharacter.antiFanon ?? []),
  } as ExtendedCharacter;
} else {
  allCharacters.push(qinMuCharacter);
}
characterById.set(qinMuId, allCharacters.find((character) => character.id === qinMuId)!);

const archiveCastGroup = castGroups.find((group) => group.id === "archive-cast");
if (archiveCastGroup && !archiveCastGroup.characterIds.includes(qinMuId)) {
  archiveCastGroup.characterIds.push(qinMuId);
}
